import { describe, test, expect, vitest } from "vitest";
import { Player } from "@player-ui/player";
import type { DataController, PlayerPlugin } from "@player-ui/player";
import { CommonTypesPlugin } from "@player-ui/common-types-plugin";
import { ReferenceAssetsPlugin } from "@player-ui/reference-assets-plugin";
import { ContextPlugin } from "../plugin";
import { ContextPluginSymbol, StateContextPluginSymbol } from "../symbols";
import {
  StateContextPlugin,
  dataContextKey,
  flowIdContextKey,
  flowStateContextKey,
  getDataActionKey,
  getStateContextPlugin,
  getValidationActionKey,
  playerStateContextKey,
  playerStatusContextKey,
  setDataActionKey,
  transitionActionKey,
  validationContextKey,
  viewContextKey,
  viewIdContextKey,
} from "../state-plugin";

/**
 * A flow with a required `data.name` binding rendered by an input asset.
 * Bindings are tracked by the reference-assets renderer and the `required`
 * validator comes from the common-types plugin, so validation activates on a
 * `change` trigger when the value is cleared.
 */
const validationFlow = {
  id: "flow-validation",
  views: [
    {
      id: "view-1",
      type: "input",
      binding: "data.name",
      label: { asset: { id: "label", type: "text", value: "Name" } },
    },
  ],
  data: { name: "Ada" },
  schema: {
    ROOT: { data: { type: "DataType" } },
    DataType: {
      name: {
        type: "StringType",
        validation: [{ type: "required", trigger: "change" }],
      },
    },
  },
  navigation: {
    BEGIN: "FLOW_1",
    FLOW_1: {
      startState: "VIEW_1",
      VIEW_1: {
        ref: "view-1",
        state_type: "VIEW",
        transitions: { "*": "END_Done" },
      },
      END_Done: { state_type: "END", outcome: "done" },
    },
  },
};

const minimalFlow = {
  id: "flow-state-test",
  views: [{ id: "view-1", type: "info" }],
  data: { name: "Ada" },
  navigation: {
    BEGIN: "FLOW_1",
    FLOW_1: {
      startState: "VIEW_1",
      VIEW_1: {
        ref: "view-1",
        state_type: "VIEW",
        transitions: { "*": "END_Done" },
      },
      END_Done: { state_type: "END", outcome: "done" },
    },
  },
};

const multiViewFlow = {
  id: "flow-multi",
  views: [
    { id: "view-1", type: "info" },
    { id: "view-2", type: "info" },
  ],
  navigation: {
    BEGIN: "FLOW_1",
    FLOW_1: {
      startState: "VIEW_1",
      VIEW_1: {
        ref: "view-1",
        state_type: "VIEW",
        transitions: { Next: "VIEW_2", "*": "END_Done" },
      },
      VIEW_2: {
        ref: "view-2",
        state_type: "VIEW",
        transitions: { "*": "END_Done" },
      },
      END_Done: { state_type: "END", outcome: "done" },
    },
  },
};

test("StateContextPlugin auto-registers a ContextPlugin if absent", () => {
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [state] });
  const ctx = player.findPlugin<ContextPlugin>(ContextPluginSymbol);
  expect(ctx).toBeInstanceOf(ContextPlugin);
});

test("StateContextPlugin reuses an existing ContextPlugin", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });
  expect(player.findPlugin<ContextPlugin>(ContextPluginSymbol)).toBe(ctx);
});

test("status is not-started immediately, before any flow starts", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  new Player({ plugins: [ctx, state] });

  expect(ctx.get(playerStatusContextKey)).toBe("not-started");
  expect(ctx.get(playerStateContextKey)!.status).toBe("not-started");
});

test("publishes flow id, view id, view, data, status on flow start", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  player.start(minimalFlow as any);

  expect(ctx.get(flowIdContextKey)).toBe("flow-state-test");
  expect(ctx.get(playerStatusContextKey)).toBe("in-progress");
  expect(ctx.get(flowStateContextKey)).toBe("VIEW_1");
  expect(ctx.get(viewIdContextKey)).toBe("view-1");
  expect(ctx.get(viewContextKey)).toMatchObject({
    id: "view-1",
    type: "info",
  });
  expect(ctx.get(dataContextKey)).toEqual({ name: "Ada" });
});

test("data context entry updates when the data controller updates", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  let dataController: DataController | undefined;
  player.hooks.dataController.tap("test", (dc) => {
    dataController = dc;
  });

  player.start(minimalFlow as any);
  dataController!.set([["name", "Grace"]]);

  expect(ctx.get(dataContextKey)).toEqual({ name: "Grace" });
});

test("list() reports all six state-context descriptors after StateContextPlugin applies", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  new Player({ plugins: [ctx, state] });

  const descriptions = ctx.list().map((d) => d.description);
  expect(descriptions).toEqual(
    expect.arrayContaining([
      flowIdContextKey.description,
      flowStateContextKey.description,
      viewIdContextKey.description,
      viewContextKey.description,
      dataContextKey.description,
      playerStatusContextKey.description,
    ]),
  );
});

test("aggregate playerStateContextKey composes every published source", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  player.start(minimalFlow as any);

  const snapshot = ctx.get(playerStateContextKey);
  expect(snapshot).toMatchObject({
    status: "in-progress",
    flow: { id: "flow-state-test", state: "VIEW_1" },
    view: {
      id: "view-1",
      resolved: expect.objectContaining({ id: "view-1", type: "info" }),
    },
    data: { model: { name: "Ada" } },
  });
  // Actions are scoped to the construct they operate on.
  expect(typeof snapshot!.flow!.transition).toBe("function");
  expect(typeof snapshot!.data!.set).toBe("function");
});

test("aggregate player.state exposes invokable actions scoped to their constructs", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  player.start(multiViewFlow as any);
  const before = ctx.get(playerStateContextKey)!;
  expect(before.flow!.state).toBe("VIEW_1");

  // The scoped flow.transition action advances the running flow.
  before.flow!.transition!("Next");
  expect(ctx.get(flowStateContextKey)).toBe("VIEW_2");

  // The scoped data.set action drives the data model; reading the aggregate
  // back reflects the write through data.model.
  ctx.get(playerStateContextKey)!.data!.set!("name", "Grace");
  expect(ctx.get(playerStateContextKey)!.data!.model).toEqual({
    name: "Grace",
  });

  // Transitioning again drives the flow to its terminal END state.
  ctx.get(playerStateContextKey)!.flow!.transition!("Next");
  expect(ctx.get(flowStateContextKey)).toBe("END_Done");
});

test("aggregate subscribers fire when any source updates", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  let dataController: DataController | undefined;
  player.hooks.dataController.tap("test", (dc) => {
    dataController = dc;
  });

  const handler = vitest.fn();
  ctx.subscribe(playerStateContextKey, handler);

  player.start(minimalFlow as any);
  handler.mockClear();
  dataController!.set([["name", "Grace"]]);

  expect(handler).toHaveBeenCalled();
  const lastCall = handler.mock.calls[handler.mock.calls.length - 1];
  expect(lastCall[0]).toMatchObject({ data: { model: { name: "Grace" } } });
});

test("setData action is a function-valued context entry that writes to the data model", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  player.start(minimalFlow as any);
  const setData = ctx.get(setDataActionKey);
  expect(typeof setData).toBe("function");
  setData!("name", "Grace");

  expect(ctx.get(dataContextKey)).toEqual({ name: "Grace" });
});

test("transition action is a function-valued context entry that advances the flow", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  player.start(multiViewFlow as any);
  expect(ctx.get(flowStateContextKey)).toBe("VIEW_1");

  ctx.get(transitionActionKey)!("Next");

  expect(ctx.get(flowStateContextKey)).toBe("VIEW_2");
});

test("actions are absent until their controller instances exist", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  new Player({ plugins: [ctx, state] });

  // Before a flow starts there is no data/flow controller bound, so the
  // action entries hold no callable.
  expect(ctx.get(setDataActionKey)).toBeUndefined();
  expect(ctx.get(transitionActionKey)).toBeUndefined();
});

test("action entries are re-bound to the live controllers when a flow starts", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  player.start(minimalFlow as any);
  expect(typeof ctx.get(setDataActionKey)).toBe("function");
  expect(typeof ctx.get(transitionActionKey)).toBe("function");
});

test("validation context is empty and transitionable with no failing validations", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({
    plugins: [ctx, state, new CommonTypesPlugin(), new ReferenceAssetsPlugin()],
  });

  player.start(validationFlow as any);

  expect(ctx.get(validationContextKey)).toEqual({
    canTransition: true,
    byBinding: {},
  });
});

test("validation context reflects a failing binding and blocks transition", async () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({
    plugins: [ctx, state, new CommonTypesPlugin(), new ReferenceAssetsPlugin()],
  });

  player.start(validationFlow as any);
  const dataController = (player.getState() as any).controllers.data;
  dataController.set([["data.name", ""]]); // required → fails when empty

  await vitest.waitFor(() => {
    const validation = ctx.get(validationContextKey)!;
    expect(validation.canTransition).toBe(false);
    expect(validation.byBinding["data.name"]?.[0]).toMatchObject({
      severity: "error",
      message: expect.any(String),
      blocking: true,
    });
  });

  // The aggregate surfaces it too.
  expect(ctx.get(playerStateContextKey)!.validation!.canTransition).toBe(false);

  // Fixing the value clears the validation and re-enables transition.
  dataController.set([["data.name", "Ada"]]);
  await vitest.waitFor(() => {
    expect(ctx.get(validationContextKey)).toEqual({
      canTransition: true,
      byBinding: {},
    });
  });
});

test("status flips to completed after the flow ends", () => {
  const ctx = new ContextPlugin();
  const state = new StateContextPlugin();
  const player = new Player({ plugins: [ctx, state] });

  player.start(minimalFlow as any);
  player.hooks.state.call({
    status: "completed",
    flow: minimalFlow as any,
  } as any);

  expect(ctx.get(playerStatusContextKey)).toBe("completed");
});

const externalFlow = {
  id: "flow-external",
  views: [{ id: "view-1", type: "info" }],
  data: { name: "Ada" },
  navigation: {
    BEGIN: "FLOW_1",
    FLOW_1: {
      startState: "VIEW_1",
      VIEW_1: {
        ref: "view-1",
        state_type: "VIEW",
        transitions: { "*": "EXTERNAL_1" },
      },
      EXTERNAL_1: {
        ref: "host-step",
        state_type: "EXTERNAL",
        transitions: { "*": "END_Done" },
      },
      END_Done: { state_type: "END", outcome: "done" },
    },
  },
};

test("clears view and validation context when transitioning to an external state", () => {
  const ctx = new ContextPlugin();
  const player = new Player({ plugins: [ctx, new StateContextPlugin()] });
  player.start(externalFlow as any);
  expect(ctx.get(viewIdContextKey)).toBe("view-1");
  expect(ctx.get(viewContextKey)).toBeDefined();

  const onView = vitest.fn();
  ctx.subscribe(viewContextKey, onView);

  (player.getState() as any).controllers.flow.transition("Next");

  expect(ctx.get(flowStateContextKey)).toBe("EXTERNAL_1");
  expect(ctx.get(viewIdContextKey)).toBeUndefined();
  expect(ctx.get(viewContextKey)).toBeUndefined();
  expect(ctx.get(validationContextKey)).toBeUndefined();
  expect(ctx.get(playerStateContextKey)!.view).toBeUndefined();
  expect(ctx.get(playerStateContextKey)!.validation).toBeUndefined();
  expect(onView).toHaveBeenLastCalledWith(undefined, expect.anything());
});

test("clears live context when the player ends", async () => {
  const ctx = new ContextPlugin();
  const player = new Player({ plugins: [ctx, new StateContextPlugin()] });
  player.start(minimalFlow as any);
  (player.getState() as any).controllers.flow.transition("Next");

  await vitest.waitFor(() => expect(ctx.history()).toHaveLength(1));

  expect(ctx.get(viewIdContextKey)).toBeUndefined();
  expect(ctx.get(viewContextKey)).toBeUndefined();
  expect(ctx.get(dataContextKey)).toBeUndefined();
  expect(ctx.get(transitionActionKey)).toBeUndefined();
  expect(ctx.get(setDataActionKey)).toBeUndefined();
  expect(ctx.get(flowIdContextKey)).toBeUndefined();
  expect(ctx.get(playerStateContextKey)!.view).toBeUndefined();
  expect(ctx.get(playerStateContextKey)!.flow).toBeUndefined();
});

describe("getStateContextPlugin", () => {
  test("is findable by its symbol", () => {
    const state = new StateContextPlugin();
    const player = new Player({ plugins: [state] });

    expect(state.symbol).toBe(StateContextPluginSymbol);
    expect(StateContextPlugin.Symbol).toBe(StateContextPluginSymbol);
    expect(
      player.findPlugin<StateContextPlugin>(StateContextPluginSymbol),
    ).toBe(state);
  });

  test("returns the existing plugin when one is registered", () => {
    const player = new Player();
    const state = new StateContextPlugin();
    player.registerPlugin(state);

    expect(getStateContextPlugin(player)).toBe(state);
  });

  test("returns the plugin passed to the Player constructor", () => {
    const ctx = new ContextPlugin();
    const state = new StateContextPlugin();
    const player = new Player({ plugins: [ctx, state] });

    expect(getStateContextPlugin(player)).toBe(state);
    expect(
      player
        .getPlugins()
        .filter((plugin) => plugin instanceof StateContextPlugin),
    ).toEqual([state]);
  });

  test("registers a new plugin when none is present", () => {
    const ctx = new ContextPlugin();
    const player = new Player({ plugins: [ctx] });
    expect(ctx.has(playerStatusContextKey)).toBe(false);

    const created = getStateContextPlugin(player);

    expect(created).toBeInstanceOf(StateContextPlugin);
    expect(
      player.findPlugin<StateContextPlugin>(StateContextPluginSymbol),
    ).toBe(created);
    expect(ctx.get(playerStatusContextKey)).toBe("not-started");

    player.start(minimalFlow as any);

    expect(ctx.get(flowIdContextKey)).toBe("flow-state-test");
    expect(ctx.get(playerStateContextKey)).toMatchObject({
      status: "in-progress",
      view: { id: "view-1" },
    });
  });

  test("registers a ContextPlugin too when neither is present", () => {
    const player = new Player();

    getStateContextPlugin(player);

    const ctx = player.findPlugin<ContextPlugin>(ContextPluginSymbol);
    expect(ctx).toBeInstanceOf(ContextPlugin);
    expect(ctx!.get(playerStatusContextKey)).toBe("not-started");
  });

  test("returns the same instance when called twice", () => {
    const player = new Player();

    const first = getStateContextPlugin(player);
    const second = getStateContextPlugin(player);

    expect(second).toBe(first);
    expect(
      player
        .getPlugins()
        .filter((plugin) => plugin instanceof StateContextPlugin),
    ).toHaveLength(1);
  });

  test("a second StateContextPlugin defers to the registered one", () => {
    const ctx = new ContextPlugin();
    const player = new Player({ plugins: [ctx] });
    const first = getStateContextPlugin(player);

    const handler = vitest.fn();
    ctx.subscribe(transitionActionKey, handler);
    player.registerPlugin(new StateContextPlugin());
    player.start(minimalFlow as any);

    expect(getStateContextPlugin(player)).toBe(first);
    // Only one instance binds the transition action for the running flow.
    expect(handler).toHaveBeenCalledTimes(1);
  });

  test("finds a plugin listed after the caller in the Player constructor", () => {
    const state = new StateContextPlugin();
    let found: StateContextPlugin | undefined;
    const consumer: PlayerPlugin = {
      name: "consumer",
      apply: (player) => {
        found = getStateContextPlugin(player);
      },
    };

    const player = new Player({ plugins: [consumer, state] });

    expect(found).toBe(state);
    expect(
      player
        .getPlugins()
        .filter((plugin) => plugin instanceof StateContextPlugin),
    ).toEqual([state]);
  });
});

/**
 * A list whose rows are addressed through binding segments the parser
 * resolves to an index: a nested `{{current}}` reference and a query. A plain
 * dotted-path read of the serialized model cannot resolve either.
 */
const indexedFlow = {
  id: "flow-indexed",
  views: [
    {
      id: "view-1",
      type: "input",
      binding: "items.{{current}}.name",
      label: { asset: { id: "label", type: "text", value: "Name" } },
    },
  ],
  data: {
    current: 1,
    items: [
      { id: "a", name: "Ada" },
      { id: "b", name: "" },
    ],
  },
  schema: {
    ROOT: { items: { type: "ItemType", isArray: true } },
    ItemType: {
      name: {
        type: "StringType",
        validation: [{ type: "required", trigger: "load" }],
      },
    },
  },
  navigation: validationFlow.navigation,
};

test("get actions are absent until a flow starts and cleared when it ends", async () => {
  const ctx = new ContextPlugin();
  const player = new Player({ plugins: [ctx, new StateContextPlugin()] });

  expect(ctx.get(getDataActionKey)).toBeUndefined();
  expect(ctx.get(getValidationActionKey)).toBeUndefined();

  player.start(minimalFlow as any);
  expect(typeof ctx.get(getDataActionKey)).toBe("function");
  expect(typeof ctx.get(getValidationActionKey)).toBe("function");

  (player.getState() as any).controllers.flow.transition("Next");
  await vitest.waitFor(() => expect(ctx.history()).toHaveLength(1));

  expect(ctx.get(getDataActionKey)).toBeUndefined();
  expect(ctx.get(getValidationActionKey)).toBeUndefined();
});

test("aggregate surfaces data.get and validation.get", () => {
  const ctx = new ContextPlugin();
  const player = new Player({
    plugins: [
      ctx,
      new StateContextPlugin(),
      new CommonTypesPlugin(),
      new ReferenceAssetsPlugin(),
    ],
  });

  // Other tests mutate the shared flow's data in place; reset it here.
  player.start({ ...validationFlow, data: { data: { name: "Ada" } } } as any);

  const snapshot = ctx.get(playerStateContextKey)!;
  expect(snapshot.data!.get!("data.name")).toBe("Ada");
  expect(snapshot.validation!.get!("data.name")).toEqual([]);
  expect(snapshot.validation!.canTransition).toBe(true);
});

test("get actions resolve index placeholders the way the parser does", () => {
  const ctx = new ContextPlugin();
  const player = new Player({
    plugins: [
      ctx,
      new StateContextPlugin(),
      new CommonTypesPlugin(),
      new ReferenceAssetsPlugin(),
    ],
  });

  player.start(structuredClone(indexedFlow) as any);

  const getData = ctx.get(getDataActionKey)!;
  const getValidation = ctx.get(getValidationActionKey)!;
  const model = ctx.get(dataContextKey) as {
    items: Array<{ name: string }>;
  };

  // A naive dotted-path walk of the serialized model finds nothing.
  const naive = "items.{{current}}.name"
    .split(".")
    .reduce<any>((acc, segment) => acc?.[segment], model);
  expect(naive).toBeUndefined();

  expect(getData("items.{{current}}.name")).toBe("");
  expect(getData('items[id="a"].name')).toBe("Ada");
  expect(getData("items.1.name")).toBe("");

  const nested = getValidation("items.{{current}}.name");
  expect(nested).toHaveLength(1);
  expect(nested[0]).toMatchObject({ severity: "error", blocking: true });
  expect(getValidation('items[id="b"].name')).toEqual(nested);
  expect(getValidation('items[id="a"].name')).toEqual([]);
});
