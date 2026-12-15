import { describe, it, expect, vitest } from "vitest";
import { Player } from "@player-ui/player";
import type { Flow, Logger, PlayerPlugin } from "@player-ui/player";
import { ExternalStatePlugin } from "@player-ui/external-state-plugin";
import { StreamingDataPlugin } from "..";
import type {
  CommitResult,
  RecordBatch,
  RecordChanges,
  RecordSource,
  SourceContext,
} from "..";

interface Item {
  id: string;
  name: string;
}

const item = (id: string, name = id.toUpperCase()): Item => ({ id, name });

const RETURNS = {
  saved: "VIEW_main",
  partial: "VIEW_main",
  failed: "VIEW_main",
};

const flow: Flow = {
  id: "streaming-data-test",
  views: [
    {
      id: "main",
      type: "info",
      saving: {
        asset: {
          id: "saving",
          type: "text",
          value: "Saving: {{itemsStatus.committing}}",
        },
      },
    },
    { id: "form", type: "info" },
  ],
  schema: {
    ROOT: {
      items: {
        type: "ItemType",
        isArray: true,
        source: {
          ref: "items",
          status: "itemsStatus",
          params: { group: "{{group}}" },
        },
      },
    },
    ItemType: { id: { type: "StringType" }, name: { type: "StringType" } },
  },
  data: { group: "g1" },
  navigation: {
    BEGIN: "FLOW_1",
    FLOW_1: {
      startState: "VIEW_main",
      VIEW_main: {
        state_type: "VIEW",
        ref: "main",
        transitions: {
          Rename: "EXTERNAL_rename",
          Remove: "EXTERNAL_remove",
          Misplaced: "EXTERNAL_misplaced",
          Broken: "EXTERNAL_broken",
          Form: "VIEW_form",
          Done: "END_done",
        },
      },
      VIEW_form: {
        state_type: "VIEW",
        ref: "form",
        attributes: { overlay: true },
        transitions: { Rename: "EXTERNAL_rename" },
      },
      EXTERNAL_rename: {
        state_type: "EXTERNAL",
        ref: "commit-records",
        param: { binding: "items", update: "selected", rowBinding: "row" },
        eachRow: ["{{row.name}} = 'renamed'"],
        transitions: RETURNS,
      },
      EXTERNAL_remove: {
        state_type: "EXTERNAL",
        ref: "commit-records",
        param: { binding: "items", remove: "selected" },
        transitions: RETURNS,
      },
      EXTERNAL_misplaced: {
        state_type: "EXTERNAL",
        ref: "commit-records",
        param: {
          binding: "items",
          update: "selected",
          rowBinding: "row",
          eachRow: ["{{row.name}} = 'renamed'"],
        },
        transitions: RETURNS,
      },
      EXTERNAL_broken: {
        state_type: "EXTERNAL",
        ref: "commit-records",
        param: {
          binding: "items",
          update: "selected",
          remove: "doomed",
          rowBinding: "row",
        },
        eachRow: ["{{row.name}} = 'renamed'", "missing()"],
        transitions: RETURNS,
      },
      END_done: { state_type: "END", outcome: "done" },
    },
  },
};

/** Saves every change it's given */
const saveAll = (changes: RecordChanges<Item>): CommitResult<Item> => ({
  records: changes.update.map(({ record }) => record),
  removed: changes.remove.map(({ key }) => key),
  failed: [],
});

/** A source whose batches, failures, and saves the test controls */
const feed = (
  commitWith: ((changes: RecordChanges<Item>) => CommitResult<Item>) | null,
) => {
  const queue: Array<RecordBatch<Item> | Error | "end"> = [];
  let wake: (() => void) | undefined;
  const loads: SourceContext[] = [];
  const commits: Array<RecordChanges<Item>> = [];
  let held: Promise<void> | undefined;

  const send = (next: RecordBatch<Item> | Error | "end") => {
    queue.push(next);
    wake?.();
    wake = undefined;
  };
  const nextSent = () =>
    new Promise<void>((resolve) => {
      wake = resolve;
    });
  async function* batches(): AsyncGenerator<RecordBatch<Item>> {
    for (;;) {
      if (queue.length === 0) await nextSent();
      const next = queue.shift();
      if (next === "end" || next === undefined) return;
      if (next instanceof Error) throw next;
      yield next;
    }
  }
  const source: RecordSource<Item> = {
    key: ({ id }) => id,
    load: (context) => {
      loads.push(context);
      return batches();
    },
    ...(commitWith && {
      commit: async (changes) => {
        commits.push(changes);
        if (held) await held;
        return commitWith(changes);
      },
    }),
  };
  /** Makes saves wait until the function it returns is called */
  const holdSaves = () => {
    let release = () => {};
    held = new Promise((resolve) => {
      release = resolve;
    });
    return release;
  };
  return {
    source,
    loads,
    commits,
    holdSaves,
    push: (records: Item[], totalBatches?: number) =>
      send({ records, totalBatches }),
    end: () => send("end"),
    fail: (message: string, kind?: unknown) =>
      send(
        kind === undefined
          ? new Error(message)
          : Object.assign(new Error(message), { kind }),
      ),
  };
};

/** Reads data while the flow is being set up, before plugins after it tap the data pipeline */
class ReadsDataEarlyPlugin implements PlayerPlugin {
  name = "reads-data-early";

  apply(player: Player) {
    player.hooks.dataController.tap(this.name, (dataController) => {
      dataController.get("group");
    });
  }
}

interface SetupOptions {
  content?: Flow;
  commitWith?: ((changes: RecordChanges<Item>) => CommitResult<Item>) | null;
  pluginsBefore?: PlayerPlugin[];
}

const setup = ({
  content = flow,
  commitWith = saveAll,
  pluginsBefore = [],
}: SetupOptions = {}) => {
  const source = feed(commitWith);
  const plugin = new StreamingDataPlugin(
    { items: source.source },
    {
      isOverlay: (state) =>
        (state as { attributes?: { overlay?: boolean } }).attributes
          ?.overlay === true,
    },
  );
  const player = new Player({
    plugins: [
      ...pluginsBefore,
      plugin,
      new ExternalStatePlugin([plugin.commitRecordsHandler]),
    ],
  });
  const log = { warn: vitest.fn(), error: vitest.fn() };
  const ignore = () => undefined;
  const handler: Logger = {
    trace: ignore,
    debug: ignore,
    info: ignore,
    ...log,
  };
  player.logger.addHandler(handler);
  const announced: string[] = [];
  player.hooks.dataController.tap("test", (dataController) => {
    dataController.hooks.onUpdate.tap("test", (updates) =>
      updates.forEach(({ binding }) => announced.push(binding.asString())),
    );
  });
  const done = player.start(content).catch(() => undefined);
  /** Starts another flow on the same player, once the last one has ended */
  const startAgain = async (next: Flow = content) => {
    player.start(next).catch(() => undefined);
    await vitest.waitFor(() => {
      const state = player.getState();
      expect({
        status: state.status,
        error: state.status === "error" ? String(state.error) : undefined,
      }).toEqual({ status: "in-progress", error: undefined });
    });
  };

  const controllers = () => {
    const state = player.getState();
    if (state.status !== "in-progress")
      throw new Error(`The flow is ${state.status}`);
    return state.controllers;
  };
  const get = (binding: string) => controllers().data.get(binding);
  const status = () => get("itemsStatus");
  const evaluate = (expression: string) =>
    controllers().expression.evaluate(expression);
  const stateName = () => controllers().flow.current?.currentState?.name;
  const saving = () =>
    controllers().view.currentView?.lastUpdate?.saving?.asset?.value;
  const viewId = () => controllers().view.currentView?.lastUpdate?.id;
  return {
    ...source,
    plugin,
    player,
    done,
    startAgain,
    log,
    announced,
    get,
    status,
    evaluate,
    stateName,
    saving,
    viewId,
    controllers,
  };
};

type Setup = ReturnType<typeof setup>;

const loadAll = async (test: Setup, items: Item[]) => {
  test.evaluate("loadStreamingData('items')");
  test.push(items);
  test.end();
  await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));
};

const names = (test: Setup) => test.get("items").map(({ name }: Item) => name);

const endFlow = async (test: Setup) => {
  test.controllers().flow.transition("Done");
  await vitest.waitFor(() =>
    expect(test.player.getState().status).toBe("completed"),
  );
};

/** The flow, with group set to `group` */
const flowFor = (group: string): Flow => ({ ...flow, data: { group } });

/** The flow, where the flow can end while a rename is saving */
const leavableFlow: Flow = JSON.parse(JSON.stringify(flow));
leavableFlow.navigation.FLOW_1 = {
  ...(leavableFlow.navigation.FLOW_1 as object),
  EXTERNAL_rename: {
    state_type: "EXTERNAL",
    ref: "commit-records",
    param: { binding: "items", update: "selected", rowBinding: "row" },
    eachRow: ["{{row.name}} = 'renamed'"],
    transitions: { ...RETURNS, Done: "END_done" },
  },
} as Flow["navigation"]["FLOW_1"];

describe("StreamingDataPlugin", () => {
  it("loads only when content asks, with its params resolved, and serves the records by reference", async () => {
    const test = setup();
    await vitest.waitFor(() =>
      expect(test.status()).toMatchObject({ started: false, loading: false }),
    );
    expect(test.get("items")).toEqual([]);
    expect(test.loads).toHaveLength(0);

    test.evaluate("loadStreamingData('items')");
    test.push([item("a"), item("b")], 2);
    await vitest.waitFor(() =>
      expect(test.status()).toMatchObject({ loadedBatches: 1 }),
    );

    expect(test.loads[0]?.params).toEqual({ group: "g1" });
    expect(test.status()).toMatchObject({
      started: true,
      loading: true,
      completed: false,
      totalBatches: 2,
      loadedRecords: 2,
    });
    expect(test.get("items")).toBe(test.plugin.getCollection("items")?.records);
    expect(test.get("items.1.name")).toBe("B");
    expect(Object.isFrozen(test.get("items.0"))).toBe(true);

    test.push([item("c")]);
    test.end();
    await vitest.waitFor(() =>
      expect(test.status()).toMatchObject({ completed: true, loading: false }),
    );
    expect(test.status()).toMatchObject({ loadedBatches: 2, loadedRecords: 3 });
    expect(test.player.getState().status).toBe("in-progress");
  });

  it("serves the collection when a plugin registered before it already read data", async () => {
    const test = setup({ pluginsBefore: [new ReadsDataEarlyPlugin()] });
    await loadAll(test, [item("a")]);

    expect(test.get("items")).toHaveLength(1);
    expect(test.get("items.0.name")).toBe("A");
  });

  it("keeps the collection read-only and out of the serialized data", async () => {
    const test = setup();
    await loadAll(test, [item("a")]);

    test.controllers().data.set([["items.0.name", "changed"]]);

    expect(test.get("items.0.name")).toBe("A");
    expect(test.log.warn).toHaveBeenCalledWith(
      "[StreamingDataPlugin] Ignoring a write to read-only items.0.name",
    );

    test.controllers().data.delete("items.0");

    expect(test.get("items")).toHaveLength(1);
    expect(test.log.warn).toHaveBeenCalledWith(
      "[StreamingDataPlugin] Ignoring a delete of read-only items.0",
    );
    expect(test.controllers().data.serialize()).not.toHaveProperty("items");
  });

  it("logs mistakes in declared sources, and ignores what they would have declared", async () => {
    const test = setup({
      content: {
        ...flow,
        schema: {
          ...flow.schema,
          ROOT: {
            ...flow.schema?.ROOT,
            broken: { type: "ItemType", isArray: true, source: { ref: "" } },
            copies: {
              type: "ItemType",
              isArray: true,
              source: { ref: "items", status: "itemsStatus" },
            },
            nested: {
              type: "ItemType",
              isArray: true,
              source: { ref: "items", status: "nested.status" },
            },
            unknown: {
              type: "ItemType",
              isArray: true,
              source: { ref: "nowhere" },
            },
          },
        },
      },
    });
    await vitest.waitFor(() =>
      expect(test.status()).toMatchObject({ started: false }),
    );

    expect(test.log.error.mock.calls.map(([message]) => message)).toEqual([
      "[StreamingDataPlugin] Ignoring the source declared at 'broken': `ref` must name a source",
      "[StreamingDataPlugin] Ignoring 'copies': it or its status overlaps 'itemsStatus'",
      "[StreamingDataPlugin] Ignoring 'nested': it or its status overlaps 'nested.status'",
    ]);

    test.evaluate("loadStreamingData('copies')");
    expect(test.log.warn).toHaveBeenCalledWith(
      "[StreamingDataPlugin] No collection is declared at 'copies'",
    );

    test.evaluate("loadStreamingData('unknown')");
    await vitest.waitFor(() =>
      expect(test.get("unknownStatus")).toMatchObject({
        loading: false,
        error: { message: "No source is registered as 'nowhere'" },
      }),
    );
  });

  it("announces appends at the length and replaced records at their indexes, so readers of other records stay put", async () => {
    const test = setup();
    test.evaluate("loadStreamingData('items')");
    test.push([item("a"), item("b"), item("c")]);
    await vitest.waitFor(() => expect(test.status()?.loadedRecords).toBe(3));
    expect(test.announced).toContain("items.length");
    expect(test.announced).not.toContain("items");

    test.announced.length = 0;
    test.plugin.merge("items", [item("b", "B2")]);
    expect(test.announced).toContain("items.1");
    expect(test.announced).not.toContain("items");
    expect(test.announced).not.toContain("items.length");

    test.announced.length = 0;
    test.plugin.merge("items", [], ["a"]);
    expect(test.announced).toContain("items");
  });

  it("ignores a second load with the same params, and starts over when the params change", async () => {
    const test = setup();
    await loadAll(test, [item("a")]);

    test.evaluate("loadStreamingData('items')");
    await Promise.resolve();
    expect(test.loads).toHaveLength(1);

    test.controllers().data.set([["group", "g2"]]);
    test.evaluate("loadStreamingData('items')");
    await vitest.waitFor(() => expect(test.loads).toHaveLength(2));

    expect(test.loads[0]?.signal.aborted).toBe(true);
    expect(test.loads[1]?.params).toEqual({ group: "g2" });
    expect(test.get("items")).toEqual([]);
    expect(test.status()).toMatchObject({ loading: true, loadedRecords: 0 });
  });

  it("starts over when Try again follows a failed load", async () => {
    const test = setup();
    test.evaluate("loadStreamingData('items')");
    test.push([item("a")], 3);
    test.fail("Offline");
    await vitest.waitFor(() =>
      expect(test.status()?.error).toStrictEqual({ message: "Offline" }),
    );
    expect(test.status()).toMatchObject({ loading: false, loadedRecords: 1 });

    test.evaluate("retryStreamingData('items')");
    await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
    expect(test.status()).toMatchObject({
      started: true,
      loading: true,
      loadedBatches: 0,
      loadedRecords: 0,
    });
    expect(test.status()?.error).toBeUndefined();
    expect(test.status()?.totalBatches).toBeUndefined();
    expect(test.get("items")).toEqual([]);

    test.push([item("a")]);
    test.end();
    await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));
    expect(test.get("items")).toHaveLength(1);
  });

  it("puts a string kind from a failed load on the status's error, and drops it with the error", async () => {
    const test = setup();
    test.evaluate("loadStreamingData('items')");
    test.fail("Busy", "throttled");
    await vitest.waitFor(() =>
      expect(test.status()?.error).toStrictEqual({
        message: "Busy",
        kind: "throttled",
      }),
    );

    test.evaluate("retryStreamingData('items')");
    await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
    expect(test.status()?.error).toBeUndefined();

    test.fail("Odd", 42);
    await vitest.waitFor(() =>
      expect(test.status()?.error).toStrictEqual({ message: "Odd" }),
    );
  });

  it("cancels an unfinished load when the flow ends, and doesn't keep its records", async () => {
    const test = setup();
    test.evaluate("loadStreamingData('items')");
    test.push([item("a")], 2);
    await vitest.waitFor(() => expect(test.status()?.loadedRecords).toBe(1));

    test.controllers().flow.transition("Done");
    await test.done;

    await vitest.waitFor(() =>
      expect(test.loads[0]?.signal.aborted).toBe(true),
    );
    expect(test.plugin.getCollection("items")).toBeUndefined();

    await test.startAgain();
    expect(test.get("items")).toEqual([]);
    test.evaluate("loadStreamingData('items')");
    await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
    expect(test.status()).toMatchObject({ loading: true, loadedRecords: 0 });
  });

  it("runs a flow that declares no collection where AbortController doesn't exist", async () => {
    vitest.stubGlobal("AbortController", undefined);
    try {
      const test = setup({ content: { ...flow, schema: undefined } });
      await vitest.waitFor(() =>
        expect(test.player.getState().status).toBe("in-progress"),
      );
      test.controllers().flow.transition("Done");
      await test.done;
      expect(test.player.getState().status).toBe("completed");
    } finally {
      vitest.unstubAllGlobals();
    }
  });

  it("saves the changes eachRow makes to each selected record, merges what the source returns, and transitions by outcome", async () => {
    const test = setup();
    await loadAll(test, [item("a"), item("b"), item("c")]);
    test.controllers().data.set([["selected", ["a", "c"]]]);

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("saved"),
    );
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));

    expect(test.commits).toHaveLength(1);
    expect(test.commits[0]?.update).toEqual([
      {
        key: "a",
        patch: { name: "renamed" },
        record: { id: "a", name: "renamed" },
      },
      {
        key: "c",
        patch: { name: "renamed" },
        record: { id: "c", name: "renamed" },
      },
    ]);
    expect(names(test)).toEqual(["renamed", "B", "renamed"]);
    expect(test.status()).toMatchObject({
      committing: false,
      lastCommit: { outcome: "saved", saved: 2, failed: 0, failedKeys: [] },
    });
    expect(test.get("row")).toBeUndefined();
  });

  it("removes the records the source removed", async () => {
    const test = setup();
    await loadAll(test, [item("a"), item("b"), item("c")]);
    test.controllers().data.set([["selected", ["b", "missing"]]]);

    test.controllers().flow.transition("Remove");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("saved"),
    );

    expect(test.commits[0]).toEqual({
      create: [],
      update: [],
      remove: [{ key: "b", record: { id: "b", name: "B" } }],
    });
    expect(names(test)).toEqual(["A", "C"]);
    expect(test.plugin.getCollection("items")?.indexOf("c")).toBe(1);
    expect(test.status()).toMatchObject({
      loadedRecords: 2,
      lastCommit: { saved: 1 },
    });
  });

  it("saves nothing, and calls it saved, when nothing changed", async () => {
    const test = setup();
    await loadAll(test, [item("a")]);
    test.controllers().data.set([["selected", []]]);

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("saved"),
    );

    expect(test.commits).toHaveLength(0);
    expect(test.status()?.lastCommit).toEqual({
      outcome: "saved",
      saved: 0,
      failed: 0,
      failedKeys: [],
    });
  });

  it("reports a partial save, keeping the records that failed as they were", async () => {
    const test = setup({
      commitWith: (changes) => ({
        records: changes.update
          .filter(({ key }) => key === "a")
          .map(({ record }) => record),
        removed: [],
        failed: [{ key: "c", reason: "Locked" }],
      }),
    });
    await loadAll(test, [item("a"), item("b"), item("c")]);
    test.controllers().data.set([["selected", ["a", "c"]]]);

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("partial"),
    );

    expect(names(test)).toEqual(["renamed", "B", "C"]);
    expect(test.status()?.lastCommit).toEqual({
      outcome: "partial",
      saved: 1,
      failed: 1,
      failedKeys: ["c"],
    });
  });

  it("fails a save the source rejects, without changing any record", async () => {
    const test = setup({
      commitWith: () => {
        throw new Error("Offline");
      },
    });
    await loadAll(test, [item("a"), item("b")]);
    test.controllers().data.set([["selected", ["a", "b"]]]);

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("failed"),
    );
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));

    expect(names(test)).toEqual(["A", "B"]);
    expect(test.status()).toMatchObject({
      committing: false,
      lastCommit: {
        outcome: "failed",
        saved: 0,
        failed: 2,
        failedKeys: ["a", "b"],
      },
    });
    expect(test.status()?.lastCommit?.error).toStrictEqual({
      message: "Offline",
    });
    expect(test.log.error).toHaveBeenCalledWith(
      "[StreamingDataPlugin] Saving 'items' failed: Offline",
    );
  });

  it("puts a string kind from a rejected save on lastCommit's error, and drops it on the next save", async () => {
    let rejection: Error | undefined = Object.assign(new Error("Signed out"), {
      kind: "session-expired",
    });
    const test = setup({
      commitWith: (changes) => {
        if (rejection) throw rejection;
        return saveAll(changes);
      },
    });
    await loadAll(test, [item("a")]);
    test.controllers().data.set([["selected", ["a"]]]);

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("failed"),
    );
    expect(test.status()?.lastCommit?.error).toStrictEqual({
      message: "Signed out",
      kind: "session-expired",
    });

    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
    rejection = undefined;
    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("saved"),
    );
    expect(test.status()?.lastCommit).not.toHaveProperty("error");
  });

  it("fails a save when the collection's source can't save", async () => {
    const test = setup({ commitWith: null });
    await loadAll(test, [item("a")]);
    test.controllers().data.set([["selected", ["a"]]]);

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("failed"),
    );

    expect(test.status()?.lastCommit).toMatchObject({
      failedKeys: ["a"],
      error: { message: "This collection's source can't save." },
    });
    expect(names(test)).toEqual(["A"]);
  });

  it("sends nothing, not even removals, when an eachRow expression fails, and fails every record the save names", async () => {
    const test = setup();
    await loadAll(test, [item("a"), item("b"), item("c")]);
    test.controllers().data.set([
      ["selected", ["a", "b", "missing"]],
      ["doomed", "c"],
    ]);

    test.controllers().flow.transition("Broken");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("failed"),
    );
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));

    expect(test.commits).toHaveLength(0);
    expect(names(test)).toEqual(["A", "B", "C"]);
    expect(test.get("row")).toBeUndefined();
    expect(test.status()).toMatchObject({
      committing: false,
      lastCommit: {
        outcome: "failed",
        saved: 0,
        failed: 3,
        failedKeys: ["a", "b", "c"],
      },
    });
    expect(test.status()?.lastCommit?.error?.message).toContain(
      "Error evaluating expression: missing()",
    );
    expect(test.player.getState().status).toBe("in-progress");
  });

  it("keeps the view that started a save current, so it can show the save running", async () => {
    const test = setup();
    await loadAll(test, [item("a")]);
    test.controllers().data.set([["selected", ["a"]]]);
    const release = test.holdSaves();

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() => expect(test.saving()).toBe("Saving: true"));
    expect(test.stateName()).toBe("EXTERNAL_rename");

    release();
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
    await vitest.waitFor(() => expect(test.saving()).toBe("Saving: false"));
  });

  it("shows the view underneath while a save started from an overlay runs", async () => {
    const test = setup();
    await loadAll(test, [item("a")]);
    test.controllers().data.set([["selected", ["a"]]]);
    test.controllers().flow.transition("Form");
    await vitest.waitFor(() => expect(test.viewId()).toBe("form"));
    const release = test.holdSaves();

    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() => expect(test.saving()).toBe("Saving: true"));
    expect(test.viewId()).toBe("main");
    expect(test.stateName()).toBe("EXTERNAL_rename");

    release();
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
    expect(test.get("items.0.name")).toBe("renamed");
  });

  it("fails a save whose eachRow sits inside param, where Player resolves its templates", async () => {
    const test = setup();
    await loadAll(test, [item("a")]);
    test.controllers().data.set([["selected", ["a"]]]);

    test.controllers().flow.transition("Misplaced");
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));

    expect(test.commits).toHaveLength(0);
    expect(test.log.error).toHaveBeenCalledWith(
      "[StreamingDataPlugin] Can't save: `eachRow` goes on the state beside `param`, where Player leaves it as written",
    );
  });

  describe("across flows", () => {
    it("serves a completed collection to a later flow without calling the source", async () => {
      const test = setup();
      await loadAll(test, [item("a"), item("b")]);
      const collection = test.plugin.getCollection("items");
      await endFlow(test);

      await test.startAgain();
      expect(test.status()).toMatchObject({ started: false, completed: false });

      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() =>
        expect(test.status()).toMatchObject({
          started: true,
          loading: false,
          completed: true,
          reused: true,
          loadedRecords: 2,
        }),
      );
      expect(test.loads).toHaveLength(1);
      expect(test.plugin.getCollection("items")).toBe(collection);
      expect(names(test)).toEqual(["A", "B"]);
      expect(test.announced).toContain("items");
    });

    it("keeps the saves made in earlier flows", async () => {
      const test = setup();
      await loadAll(test, [item("a"), item("b")]);
      test.controllers().data.set([["selected", ["a"]]]);
      test.controllers().flow.transition("Rename");
      await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
      await endFlow(test);

      await test.startAgain();
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));

      expect(test.loads).toHaveLength(1);
      expect(names(test)).toEqual(["renamed", "B"]);
    });

    it("loads from the source when a later flow's params differ", async () => {
      const test = setup();
      await loadAll(test, [item("a")]);
      await endFlow(test);

      await test.startAgain(flowFor("g2"));
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
      expect(test.loads[1]?.params).toEqual({ group: "g2" });
      expect(test.get("items")).toEqual([]);

      test.push([item("z")]);
      test.end();
      await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));
      expect(names(test)).toEqual(["Z"]);
      expect(test.status()?.reused).toBe(false);
    });

    it("loads from the source after a load that failed", async () => {
      const test = setup();
      test.evaluate("loadStreamingData('items')");
      test.push([item("a")]);
      test.fail("Offline");
      await vitest.waitFor(() => expect(test.status()?.error).toBeDefined());
      await endFlow(test);

      await test.startAgain();
      expect(test.get("items")).toEqual([]);
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
    });

    it("marks the records untrusted after a save the source threw on, and loads them in the next flow, since the backend may have saved it", async () => {
      const test = setup({
        commitWith: () => {
          throw new Error("Timed out");
        },
      });
      await loadAll(test, [item("a")]);
      test.controllers().data.set([["selected", ["a"]]]);
      test.controllers().flow.transition("Rename");
      await vitest.waitFor(() =>
        expect(test.status()?.lastCommit?.outcome).toBe("failed"),
      );
      await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
      expect(test.status()?.untrusted).toBe(true);
      expect(names(test)).toEqual(["A"]);
      await endFlow(test);

      await test.startAgain();
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
      expect(test.status()?.untrusted).toBe(false);
    });

    it("loads untrusted records again in the same flow when content retries", async () => {
      let rejection: Error | undefined = new Error("Timed out");
      const test = setup({
        commitWith: (changes) => {
          if (rejection) throw rejection;
          return saveAll(changes);
        },
      });
      await loadAll(test, [item("a")]);
      test.evaluate("retryStreamingData('items')");
      await Promise.resolve();
      expect(test.loads).toHaveLength(1);

      test.controllers().data.set([["selected", ["a"]]]);
      test.controllers().flow.transition("Rename");
      await vitest.waitFor(() => expect(test.status()?.untrusted).toBe(true));
      await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
      rejection = undefined;

      test.evaluate("retryStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
      expect(test.status()).toMatchObject({ loading: true, untrusted: false });
      test.push([item("a", "saved by the backend")]);
      test.end();
      await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));
      expect(names(test)).toEqual(["saved by the backend"]);
      await endFlow(test);

      await test.startAgain();
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));
      expect(test.loads).toHaveLength(2);
    });

    it("serves the kept records after a save whose failures the source reported", async () => {
      const test = setup({
        commitWith: (changes) => ({
          records: [],
          removed: [],
          failed: changes.update.map(({ key }) => ({ key, reason: "Locked" })),
        }),
      });
      await loadAll(test, [item("a")]);
      test.controllers().data.set([["selected", ["a"]]]);
      test.controllers().flow.transition("Rename");
      await vitest.waitFor(() =>
        expect(test.status()?.lastCommit?.outcome).toBe("failed"),
      );
      await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
      await endFlow(test);

      await test.startAgain();
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));
      expect(test.loads).toHaveLength(1);
    });

    it("merges a save that finishes after its flow ended, and serves it to the next flow", async () => {
      const test = setup({ content: leavableFlow });
      await loadAll(test, [item("a"), item("b")]);
      test.controllers().data.set([["selected", ["a"]]]);
      const release = test.holdSaves();
      test.controllers().flow.transition("Rename");
      await vitest.waitFor(() => expect(test.saving()).toBe("Saving: true"));
      await endFlow(test);

      release();
      await test.startAgain();
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));

      expect(test.loads).toHaveLength(1);
      expect(test.commits[0]?.update).toHaveLength(1);
      await vitest.waitFor(() => expect(names(test)).toEqual(["renamed", "B"]));
    });

    it("loads from the source on reloadStreamingData, even with records it could serve", async () => {
      const test = setup();
      await loadAll(test, [item("a")]);
      await endFlow(test);

      await test.startAgain();
      test.evaluate("reloadStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
      expect(test.status()).toMatchObject({ loading: true, reused: false });
      test.push([item("a", "changed elsewhere")]);
      test.end();
      await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));
      expect(names(test)).toEqual(["changed elsewhere"]);

      test.evaluate("reloadStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(3));
    });

    it("drops everything kept on clear()", async () => {
      const test = setup();
      await loadAll(test, [item("a")]);
      await endFlow(test);

      test.plugin.clear();
      await test.startAgain();
      expect(test.get("items")).toEqual([]);
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
    });

    it("marks the current flow's records untrusted on clear(), and doesn't keep them", async () => {
      const test = setup();
      await loadAll(test, [item("a")]);

      test.plugin.clear();
      expect(names(test)).toEqual(["A"]);
      expect(test.status()?.untrusted).toBe(true);
      await endFlow(test);

      await test.startAgain();
      test.evaluate("loadStreamingData('items')");
      await vitest.waitFor(() => expect(test.loads).toHaveLength(2));
    });
  });

  it("keeps a record saved during a load from going back to an older copy a later batch holds", async () => {
    const test = setup();
    test.evaluate("loadStreamingData('items')");
    test.push([item("a"), item("b"), item("c")], 2);
    await vitest.waitFor(() => expect(test.status()?.loadedRecords).toBe(3));

    test.controllers().data.set([["selected", ["a"]]]);
    test.controllers().flow.transition("Rename");
    await vitest.waitFor(() =>
      expect(test.status()?.lastCommit?.outcome).toBe("saved"),
    );
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));
    test.controllers().data.set([["selected", ["b"]]]);
    test.controllers().flow.transition("Remove");
    await vitest.waitFor(() => expect(test.status()?.loadedRecords).toBe(2));
    await vitest.waitFor(() => expect(test.stateName()).toBe("VIEW_main"));

    test.push([item("a"), item("b"), item("d")]);
    test.end();
    await vitest.waitFor(() => expect(test.status()?.completed).toBe(true));

    expect(names(test)).toEqual(["renamed", "C", "D"]);
  });
});
