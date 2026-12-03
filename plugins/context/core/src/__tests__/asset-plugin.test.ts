import { beforeEach, describe, test, expect, vitest } from "vitest";
import { NodeType, Player } from "@player-ui/player";
import type {
  Asset,
  Flow,
  InProgressState,
  PlayerPlugin,
} from "@player-ui/player";
import { ReferenceAssetsPlugin } from "@player-ui/reference-assets-plugin";
import { ContextPlugin } from "../plugin";
import { defineAssetContext, prop } from "../asset-descriptor";
import type { AssetContext } from "../asset-descriptor";
import {
  AssetContextPlugin,
  assetContextKey,
  getAssetContextPlugin,
  viewAllAssetsContextKey,
  viewAssetIdsContextKey,
  viewAssetsContextKey,
} from "../asset-plugin";
import type { AssetContextRegistration } from "../asset-plugin";
import { AssetContextPluginSymbol } from "../symbols";
import { ACTION_HANDLERS_KEY, DATA_HANDLERS_KEY } from "../handlers/keywords";
import {
  callActionHandlerContextKey,
  callDataHandlerContextKey,
} from "../handlers/keys";
import { UnknownHandlerError } from "../handlers/UnknownHandlerError";

const textContext = defineAssetContext({ fields: { value: "value" } });

const inputContext = defineAssetContext({
  fields: {
    binding: "binding",
    value: "value",
    label: "label.asset.value",
    // Function-valued: never published.
    set: "set",
  },
});

const actionContext = defineAssetContext({
  fields: { value: "value", label: "label.asset.value", run: "run" },
});

const collectionContext = defineAssetContext({
  fields: { label: "label.asset.value" },
  children: ["values"],
});

const baseRegistrations: AssetContextRegistration[] = [
  [{ type: "text" }, textContext],
  [{ type: "input" }, inputContext],
  [{ type: "action" }, actionContext],
  [{ type: "collection" }, collectionContext],
];

const text = (id: string, value: string) => ({
  asset: { id, type: "text", value },
});

const input = (id: string, binding: string, label: string) => ({
  asset: { id, type: "input", binding, label: text(`${id}-label`, label) },
});

/** A single-view flow (plus an optional second view) around the given view. */
const makeFlow = (
  view: Asset & Record<string, unknown>,
  data: Record<string, unknown> = {},
  nextView?: Asset & Record<string, unknown>,
): Flow => ({
  id: "flow-assets",
  views: nextView ? [view, nextView] : [view],
  data,
  navigation: {
    BEGIN: "FLOW_1",
    FLOW_1: {
      startState: "VIEW_1",
      VIEW_1: {
        ref: view.id,
        state_type: "VIEW",
        transitions: nextView ? { "*": "VIEW_2" } : { "*": "END_Done" },
      },
      ...(nextView && {
        VIEW_2: {
          ref: nextView.id,
          state_type: "VIEW",
          transitions: { "*": "END_Done" },
        },
      }),
      END_Done: { state_type: "END", outcome: "done" },
    },
  },
});

const profileView = {
  id: "profile",
  type: "collection",
  label: text("profile-label", "Profile"),
  values: [
    input("name-input", "data.name", "Name"),
    input("email-input", "data.email", "Email"),
  ],
};

const profileData = { data: { name: "Ada", email: "ada@example.com" } };

const setup = (registrations: AssetContextRegistration[]) => {
  const ctx = new ContextPlugin();
  const player = new Player({
    plugins: [
      ctx,
      new ReferenceAssetsPlugin(),
      new AssetContextPlugin(registrations),
    ],
  });
  return { ctx, player };
};

const dataController = (player: Player) =>
  (player.getState() as InProgressState).controllers.data;

const transition = (player: Player) =>
  (player.getState() as InProgressState).controllers.flow.transition("Next");

const ids = (entries: ReadonlyArray<AssetContext> | undefined) =>
  (entries ?? []).map((entry) => entry.id);

describe("registration", () => {
  test("publishes an entry for each described asset as it resolves", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(makeFlow(profileView, profileData) as any);

    expect(ctx.get(assetContextKey("name-input"))).toEqual({
      id: "name-input",
      type: "input",
      binding: "data.name",
      value: "Ada",
      label: "Name",
    });
    expect(ctx.get(assetContextKey("profile"))).toEqual({
      id: "profile",
      type: "collection",
      label: "Profile",
      children: { values: ["name-input", "email-input"] },
    });
    // Document order: a parent comes before the assets nested in it.
    expect(ctx.get(viewAssetIdsContextKey)).toEqual([
      "profile",
      "profile-label",
      "name-input",
      "name-input-label",
      "email-input",
      "email-input-label",
    ]);
  });

  test("ignores assets without a descriptor", () => {
    const { ctx, player } = setup([[{ type: "input" }, inputContext]]);
    player.start(makeFlow(profileView, profileData) as any);

    expect(ids(ctx.get(viewAllAssetsContextKey))).toEqual([
      "name-input",
      "email-input",
    ]);
    expect(ctx.has(assetContextKey("profile-label"))).toBe(false);
  });

  test("never publishes function-valued fields", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(
      makeFlow({
        id: "view-1",
        type: "collection",
        values: [
          {
            asset: {
              id: "next",
              type: "action",
              value: "Next",
              label: text("next-label", "Continue"),
            },
          },
        ],
      }) as any,
    );

    expect(ctx.get(assetContextKey("next"))).toEqual({
      id: "next",
      type: "action",
      value: "Next",
      label: "Continue",
    });
    expect(ctx.get(assetContextKey("name-input"))).toBeUndefined();
  });

  test("rewrites an entry only when its own data changes", async () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(makeFlow(profileView, profileData) as any);

    const onName = vitest.fn();
    const onEmail = vitest.fn();
    ctx.subscribe(assetContextKey("name-input"), onName);
    ctx.subscribe(assetContextKey("email-input"), onEmail);

    dataController(player).set([["data.name", "Grace"]]);

    // View updates are applied on a microtask.
    await vitest.waitFor(() => expect(onName).toHaveBeenCalled());
    expect(ctx.get(assetContextKey("name-input"))?.value).toBe("Grace");
    expect(onEmail).not.toHaveBeenCalled();
  });

  test("resets the asset set on each new view", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(
      makeFlow(profileView, profileData, {
        id: "done",
        type: "collection",
        values: [text("thanks", "Thanks")],
      }) as any,
    );

    transition(player);

    expect(ids(ctx.get(viewAssetsContextKey))).toEqual(["done", "thanks"]);
    // The previous view's entries are cleared.
    expect(ctx.get(assetContextKey("name-input"))).toBeUndefined();
    expect(ctx.get(assetContextKey("profile"))).toBeUndefined();
  });

  test("the most specific match wins", () => {
    const backContext = defineAssetContext({
      fields: { value: "value", role: prop("metaData.role") },
    });
    const { ctx, player } = setup([
      ...baseRegistrations,
      [{ type: "action", metaData: { role: "back" } }, backContext],
    ]);
    player.start(
      makeFlow({
        id: "view-1",
        type: "collection",
        values: [
          { asset: { id: "next", type: "action", value: "Next" } },
          {
            asset: {
              id: "back",
              type: "action",
              value: "Prev",
              metaData: { role: "back" },
            },
          },
        ],
      }) as any,
    );

    expect(ctx.get(assetContextKey("next"))).toEqual({
      id: "next",
      type: "action",
      value: "Next",
    });
    expect(ctx.get(assetContextKey("back"))).toEqual({
      id: "back",
      type: "action",
      value: "Prev",
      role: "back",
    });
  });

  test("merges registrations from several callers into one instance", () => {
    const first = new AssetContextPlugin([[{ type: "input" }, inputContext]]);
    const second = new AssetContextPlugin([[{ type: "text" }, textContext]]);
    const ctx = new ContextPlugin();
    const player = new Player({
      plugins: [ctx, new ReferenceAssetsPlugin(), first, second],
    });
    getAssetContextPlugin(player).register([
      [{ type: "collection" }, collectionContext],
    ]);

    expect(player.findPlugin(AssetContextPluginSymbol)).toBe(first);

    player.start(makeFlow(profileView, profileData) as any);

    expect(ctx.has(assetContextKey("name-input"))).toBe(true);
    expect(ctx.has(assetContextKey("profile-label"))).toBe(true);
    expect(ctx.has(assetContextKey("profile"))).toBe(true);
  });

  test("works when registered before the ContextPlugin", () => {
    const ctx = new ContextPlugin();
    const player = new Player({
      plugins: [
        new AssetContextPlugin(baseRegistrations),
        new ReferenceAssetsPlugin(),
        ctx,
      ],
    });
    player.start(makeFlow(profileView, profileData) as any);

    expect(ctx.get(assetContextKey("name-input"))?.value).toBe("Ada");
  });

  test("auto-registers a ContextPlugin when none is present", () => {
    const player = new Player({
      plugins: [
        new ReferenceAssetsPlugin(),
        new AssetContextPlugin(baseRegistrations),
      ],
    });
    player.start(makeFlow(profileView, profileData) as any);

    const ctx = player.findPlugin<ContextPlugin>(ContextPlugin.Symbol);
    expect(ctx?.get(assetContextKey("name-input"))?.value).toBe("Ada");
  });

  test("keeps nested entries when the view's own id doesn't resolve", async () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(
      makeFlow(
        // The id is an expression with nothing behind it.
        { ...profileView, id: "{{data.viewId}}" },
        profileData,
      ) as any,
    );

    expect(ctx.get(viewAssetIdsContextKey)).toContain("name-input");
    expect(ctx.get(assetContextKey("name-input"))?.value).toBe("Ada");

    // Still there after an update syncs the view again.
    dataController(player).set([["data.name", "Grace"]]);
    await vitest.waitFor(() =>
      expect(ctx.get(assetContextKey("name-input"))?.value).toBe("Grace"),
    );
    expect(ctx.get(viewAssetIdsContextKey)).toContain("email-input");
  });

  test("entries are readable by name for native consumers", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(makeFlow(profileView, profileData) as any);

    expect(ctx.getByName("player.asset.name-input")).toEqual(
      ctx.get(assetContextKey("name-input")),
    );
    expect(ctx.getByName("player.view.assets")).toEqual(
      ctx.get(viewAssetsContextKey),
    );
  });

  test("literal entries drop when the flow ends", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(makeFlow(profileView, profileData) as any);
    player.hooks.onEnd.call();

    expect(ctx.get(assetContextKey("name-input"))).toBeUndefined();
    expect(ctx.get(viewAssetsContextKey)).toEqual([]);
    expect(ctx.history()[0]?.get(assetContextKey("name-input"))?.value).toBe(
      "Ada",
    );
  });
});

describe("collation", () => {
  const collatingCollection = (
    options: Record<string, unknown> = {},
  ): AssetContextRegistration => [
    { type: "collection" },
    defineAssetContext({
      fields: { label: "label.asset.value" },
      collate: [{ slot: "values", as: "items", ...options }],
    }),
  ];

  const nestedView = {
    id: "settings",
    type: "collection",
    label: text("settings-label", "Settings"),
    values: [
      {
        asset: {
          id: "contact",
          type: "collection",
          label: text("contact-label", "Contact"),
          values: [input("email-input", "data.email", "Email")],
        },
      },
      input("name-input", "data.name", "Name"),
    ],
  };

  test("embeds the whole described subtree by default", () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      [{ type: "collection", id: "contact" }, collectionContext],
      collatingCollection(),
    ]);
    player.start(makeFlow(nestedView, profileData) as any);

    expect(ctx.get(assetContextKey("settings"))).toEqual({
      id: "settings",
      type: "collection",
      label: "Settings",
      items: [
        {
          id: "contact",
          type: "collection",
          label: "Contact",
          children: {
            values: [
              {
                id: "email-input",
                type: "input",
                binding: "data.email",
                value: "ada@example.com",
                label: "Email",
              },
            ],
          },
        },
        {
          id: "name-input",
          type: "input",
          binding: "data.name",
          value: "Ada",
          label: "Name",
        },
      ],
    });
  });

  test("depth: 1 embeds only the nearest described descendants", () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      [{ type: "collection", id: "contact" }, collectionContext],
      collatingCollection({ depth: 1 }),
    ]);
    player.start(makeFlow(nestedView, profileData) as any);

    const [contact] = ctx.get(assetContextKey("settings"))
      ?.items as AssetContext[];
    expect(contact?.children).toEqual({ values: ["email-input"] });
    // Only the embedded level is hidden; deeper assets stay top-level.
    expect(ids(ctx.get(viewAssetsContextKey))).toEqual([
      "settings",
      "email-input",
    ]);
  });

  test("walks through assets without a descriptor", () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      collatingCollection(),
    ]);
    player.start(
      makeFlow(
        {
          id: "view-1",
          type: "collection",
          values: [
            // `group` has no descriptor; its input is collated directly.
            {
              asset: {
                id: "group",
                type: "group",
                content: input("name-input", "data.name", "Name"),
              },
            },
          ],
        },
        profileData,
      ) as any,
    );

    expect(ids(ctx.get(assetContextKey("view-1"))?.items as any)).toEqual([
      "name-input",
    ]);
  });

  test("hides collated descendants from the top-level list by default", () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      collatingCollection(),
    ]);
    player.start(makeFlow(profileView, profileData) as any);

    expect(ids(ctx.get(viewAssetsContextKey))).toEqual(["profile"]);
    expect(ids(ctx.get(viewAllAssetsContextKey))).toEqual([
      "profile",
      "name-input",
      "email-input",
    ]);
    // Still readable by id.
    expect(ctx.get(assetContextKey("email-input"))?.value).toBe(
      "ada@example.com",
    );
  });

  test("hide: false keeps descendants in the top-level list", () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      collatingCollection({ hide: false }),
    ]);
    player.start(makeFlow(profileView, profileData) as any);

    expect(ids(ctx.get(viewAssetsContextKey))).toEqual([
      "profile",
      "name-input",
      "email-input",
    ]);
  });

  test("the parent updates when a child changes", async () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      collatingCollection(),
    ]);
    player.start(makeFlow(profileView, profileData) as any);

    const onParent = vitest.fn();
    ctx.subscribe(assetContextKey("profile"), onParent);

    dataController(player).set([["data.email", "grace@example.com"]]);

    await vitest.waitFor(() => expect(onParent).toHaveBeenCalled());
    const items = ctx.get(assetContextKey("profile"))?.items as AssetContext[];
    expect(items[1]?.value).toBe("grace@example.com");
  });

  test("reduce summarizes instead of embedding", () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      collatingCollection({
        as: "summary",
        reduce: (entries: ReadonlyArray<AssetContext>) =>
          entries.map((entry) => entry.value).join(", "),
      }),
    ]);
    player.start(makeFlow(profileView, profileData) as any);

    expect(ctx.get(assetContextKey("profile"))).toEqual({
      id: "profile",
      type: "collection",
      label: "Profile",
      summary: "Ada, ada@example.com",
    });
  });

  test("nested collators compose", () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      collatingCollection(),
    ]);
    player.start(makeFlow(nestedView, profileData) as any);

    const [contact] = ctx.get(assetContextKey("settings"))
      ?.items as AssetContext[];
    expect(contact?.id).toBe("contact");
    expect(ids(contact?.items as AssetContext[])).toEqual(["email-input"]);
    expect(ids(ctx.get(viewAssetsContextKey))).toEqual(["settings"]);
  });
});

describe("collating plain items", () => {
  const tableView = {
    id: "tasks",
    type: "table",
    title: text("tasks-title", "Tasks"),
    items: [
      {
        id: "task-1",
        status: "done",
        label: text("task-1-label", "Write docs"),
        // No described assets and no picked field: dropped.
        style: { compact: true },
      },
      {
        id: "task-2",
        status: "open",
        label: text("task-2-label", "{{data.name}} reviews"),
      },
    ],
  };

  const registrations = (
    options: Record<string, unknown> = {},
  ): AssetContextRegistration[] => [
    [{ type: "text" }, textContext],
    [
      { type: "table" },
      defineAssetContext({
        collate: [{ slot: "items", ...options }],
      }),
    ],
  ];

  test("keeps each item's shape, with nested entries in place", () => {
    const { ctx, player } = setup(registrations());
    player.start(makeFlow(tableView, profileData) as any);

    expect(ctx.get(assetContextKey("tasks"))).toEqual({
      id: "tasks",
      type: "table",
      items: [
        { label: { id: "task-1-label", type: "text", value: "Write docs" } },
        { label: { id: "task-2-label", type: "text", value: "Ada reviews" } },
      ],
    });
    // The labels are rolled up, so only the title is listed separately.
    expect(ids(ctx.get(viewAssetsContextKey))).toEqual([
      "tasks",
      "tasks-title",
    ]);
  });

  test("fields picks plain values off each item", () => {
    const { ctx, player } = setup(
      registrations({ fields: { id: "id", status: "status" } }),
    );
    player.start(makeFlow(tableView, profileData) as any);

    expect(ctx.get(assetContextKey("tasks"))?.items).toEqual([
      {
        id: "task-1",
        status: "done",
        label: { id: "task-1-label", type: "text", value: "Write docs" },
      },
      {
        id: "task-2",
        status: "open",
        label: { id: "task-2-label", type: "text", value: "Ada reviews" },
      },
    ]);
  });

  test("items with only picked fields are kept", () => {
    const { ctx, player } = setup([
      [
        { type: "table" },
        defineAssetContext({
          collate: [{ slot: "items", fields: { status: "status" } }],
        }),
      ],
    ]);
    player.start(makeFlow(tableView, profileData) as any);

    expect(ctx.get(assetContextKey("tasks"))?.items).toEqual([
      { status: "done" },
      { status: "open" },
    ]);
  });

  test("a single-asset slot collates to that asset's entry", () => {
    const { ctx, player } = setup([
      [{ type: "text" }, textContext],
      [{ type: "table" }, defineAssetContext({ collate: ["title"] })],
    ]);
    player.start(makeFlow(tableView, profileData) as any);

    expect(ctx.get(assetContextKey("tasks"))?.title).toEqual({
      id: "tasks-title",
      type: "text",
      value: "Tasks",
    });
  });

  test("nested entries stay live", async () => {
    const { ctx, player } = setup(registrations());
    player.start(makeFlow(tableView, profileData) as any);

    const onTable = vitest.fn();
    ctx.subscribe(assetContextKey("tasks"), onTable);
    dataController(player).set([["data.name", "Grace"]]);

    await vitest.waitFor(() => expect(onTable).toHaveBeenCalled());
    const items = ctx.get(assetContextKey("tasks"))?.items as any[];
    expect(items[1]?.label?.value).toBe("Grace reviews");
  });
});

describe("applicability", () => {
  const conditionalView = {
    id: "profile",
    type: "collection",
    label: text("profile-label", "Profile"),
    values: [
      input("name-input", "data.name", "Name"),
      {
        applicability: "{{data.showEmail}}",
        ...input("email-input", "data.email", "Email"),
      },
    ],
  };

  const conditionalData = {
    data: { ...profileData.data, showEmail: true },
  };

  // Labels aren't described, to keep the id lists short.
  const registrations = baseRegistrations.filter(
    ([match]) => match.type !== "text",
  );

  const setShowEmail = (player: Player, value: boolean) =>
    dataController(player).set([["data.showEmail", value]]);

  test("clears an asset that stops being applicable", async () => {
    const { ctx, player } = setup(registrations);
    player.start(makeFlow(conditionalView, conditionalData) as any);
    expect(ctx.get(viewAssetIdsContextKey)).toContain("email-input");

    setShowEmail(player, false);

    await vitest.waitFor(() =>
      expect(ctx.get(viewAssetIdsContextKey)).not.toContain("email-input"),
    );
    expect(ctx.get(assetContextKey("email-input"))).toBeUndefined();
    expect(ids(ctx.get(viewAllAssetsContextKey))).toEqual([
      "profile",
      "name-input",
    ]);
    expect(ctx.get(assetContextKey("profile"))?.children).toEqual({
      values: ["name-input"],
    });
  });

  test("republishes an asset that becomes applicable again", async () => {
    const { ctx, player } = setup(registrations);
    player.start(makeFlow(conditionalView, conditionalData) as any);

    setShowEmail(player, false);
    await vitest.waitFor(() =>
      expect(ctx.get(assetContextKey("email-input"))).toBeUndefined(),
    );

    setShowEmail(player, true);
    await vitest.waitFor(() =>
      expect(ctx.get(assetContextKey("email-input"))?.value).toBe(
        "ada@example.com",
      ),
    );
    // Back in document order, not appended.
    expect(ctx.get(viewAssetIdsContextKey)).toEqual([
      "profile",
      "name-input",
      "email-input",
    ]);
  });

  test("notifies subscribers when an asset is cleared", async () => {
    const { ctx, player } = setup(registrations);
    player.start(makeFlow(conditionalView, conditionalData) as any);

    const onEmail = vitest.fn();
    ctx.subscribe(assetContextKey("email-input"), onEmail);
    setShowEmail(player, false);

    await vitest.waitFor(() => expect(onEmail).toHaveBeenCalled());
    expect(onEmail).toHaveBeenLastCalledWith(undefined, expect.anything());
  });

  test("drops an inapplicable asset from its collating parent", async () => {
    const { ctx, player } = setup([
      [{ type: "input" }, inputContext],
      [
        { type: "collection" },
        defineAssetContext({
          fields: { label: "label.asset.value" },
          collate: [{ slot: "values", as: "items" }],
        }),
      ],
    ]);
    player.start(makeFlow(conditionalView, conditionalData) as any);
    expect(
      ids(ctx.get(assetContextKey("profile"))?.items as AssetContext[]),
    ).toEqual(["name-input", "email-input"]);

    setShowEmail(player, false);

    await vitest.waitFor(() =>
      expect(
        ids(ctx.get(assetContextKey("profile"))?.items as AssetContext[]),
      ).toEqual(["name-input"]),
    );
    expect(ids(ctx.get(viewAssetsContextKey))).toEqual(["profile"]);
    expect(ids(ctx.get(viewAllAssetsContextKey))).toEqual([
      "profile",
      "name-input",
    ]);
  });

  test("clears every descendant when a parent stops being applicable", async () => {
    const { ctx, player } = setup(registrations);
    player.start(
      makeFlow(
        {
          id: "view-1",
          type: "collection",
          values: [
            {
              applicability: "{{data.showEmail}}",
              asset: {
                id: "contact",
                type: "collection",
                values: [input("email-input", "data.email", "Email")],
              },
            },
          ],
        },
        conditionalData,
      ) as any,
    );
    expect(ctx.get(viewAssetIdsContextKey)).toEqual([
      "view-1",
      "contact",
      "email-input",
    ]);

    setShowEmail(player, false);

    await vitest.waitFor(() =>
      expect(ctx.get(viewAssetIdsContextKey)).toEqual(["view-1"]),
    );
    expect(ctx.get(assetContextKey("contact"))).toBeUndefined();
    expect(ctx.get(assetContextKey("email-input"))).toBeUndefined();
  });
});

describe("update timing", () => {
  /** A plugin that changes resolved values in its own afterResolve tap. */
  const afterResolvePlugin = (
    name: string,
    change: (resolved: any, read: (binding: string) => unknown) => any,
  ): PlayerPlugin => ({
    name,
    apply: (player) => {
      player.hooks.viewController.tap(name, (viewController) => {
        viewController.hooks.view.tap(name, (view) => {
          view.hooks.resolver.tap(name, (resolver) => {
            resolver.hooks.afterResolve.tap(name, (resolved, node, options) =>
              node.type === NodeType.Asset || node.type === NodeType.View
                ? change(resolved, (binding) => options.data.model.get(binding))
                : resolved,
            );
          });
        });
      });
    },
  });

  test("reflects afterResolve changes from plugins registered later", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.registerPlugin(
      afterResolvePlugin("shout", (resolved) =>
        resolved?.type === "text"
          ? { ...resolved, value: String(resolved.value).toUpperCase() }
          : resolved,
      ),
    );
    player.start(makeFlow(profileView, profileData) as any);

    expect(ctx.get(assetContextKey("name-input-label"))?.value).toBe("NAME");
    expect(ctx.get(assetContextKey("name-input"))?.label).toBe("NAME");
  });

  test("reflects afterResolve changes from plugins registered later on updates", async () => {
    const { ctx, player } = setup(baseRegistrations);
    player.registerPlugin(
      afterResolvePlugin("shout", (resolved) =>
        resolved?.type === "text"
          ? { ...resolved, value: String(resolved.value).toUpperCase() }
          : resolved,
      ),
    );
    player.start(
      makeFlow(
        { ...profileView, values: [text("greeting", "Hi {{data.name}}")] },
        profileData,
      ) as any,
    );
    expect(ctx.get(assetContextKey("greeting"))?.value).toBe("HI ADA");

    dataController(player).set([["data.name", "Grace"]]);

    await vitest.waitFor(() =>
      expect(ctx.get(assetContextKey("greeting"))?.value).toBe("HI GRACE"),
    );
  });

  test("reflects a later afterResolve change Player doesn't count as an update", async () => {
    let suffix = "";
    const { ctx, player } = setup(baseRegistrations);
    player.registerPlugin(
      afterResolvePlugin("suffix", (resolved) =>
        resolved?.id === "summary" && suffix
          ? { ...resolved, value: `${resolved.value}${suffix}` }
          : resolved,
      ),
    );
    player.start(
      makeFlow(
        {
          ...profileView,
          values: [
            ...profileView.values,
            text("summary", "@[ {{data.count}} > 0 ? 'Some' : 'None' ]@"),
          ],
        },
        { data: { ...profileData.data, count: 1 } },
      ) as any,
    );

    // The summary resolves to the same text, so Player doesn't count it as
    // updated, but the name changes too, so the view shows the new suffix.
    suffix = "!";
    dataController(player).set([
      ["data.count", 2],
      ["data.name", "Grace"],
    ]);

    await vitest.waitFor(() =>
      expect(ctx.get(assetContextKey("name-input"))?.value).toBe("Grace"),
    );
    expect(ctx.get(assetContextKey("summary"))?.value).toBe("Some!");
  });

  test("keeps the entry of an asset that re-resolves to the same value", async () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(
      makeFlow(
        {
          ...profileView,
          values: [
            ...profileView.values,
            text("summary", "@[ {{data.count}} > 0 ? 'Some' : 'None' ]@"),
          ],
        },
        { data: { ...profileData.data, count: 1 } },
      ) as any,
    );
    expect(ctx.get(assetContextKey("summary"))?.value).toBe("Some");
    const onName = vitest.fn();
    const onSummary = vitest.fn();
    ctx.subscribe(assetContextKey("name-input"), onName);
    ctx.subscribe(assetContextKey("summary"), onSummary);

    // The summary reads `data.count`, so it re-resolves, to the same text.
    dataController(player).set([
      ["data.count", 2],
      ["data.name", "Grace"],
    ]);

    await vitest.waitFor(() => expect(onName).toHaveBeenCalled());
    expect(ctx.get(assetContextKey("summary"))?.value).toBe("Some");
    expect(onSummary).not.toHaveBeenCalled();
  });

  test("republishes assets that come back into view without re-resolving", async () => {
    // Shows one of the profile's values at a time, chosen by `data.page`.
    const pager = afterResolvePlugin("pager", (resolved, read) => {
      if (resolved?.id !== "profile") {
        return resolved;
      }
      const page = Number(read("data.page") ?? 0);
      return { ...resolved, values: resolved.values.slice(page, page + 1) };
    });
    const { ctx, player } = setup([[{ type: "input" }, inputContext]]);
    player.registerPlugin(pager);
    player.start(
      makeFlow(profileView, {
        data: { ...profileData.data, page: 0 },
      }) as any,
    );
    const visible = () => ids(ctx.get(viewAllAssetsContextKey));
    expect(visible()).toEqual(["name-input"]);

    dataController(player).set([["data.page", 1]]);
    await vitest.waitFor(() => expect(visible()).toEqual(["email-input"]));
    expect(ctx.get(assetContextKey("name-input"))).toBeUndefined();
    expect(ctx.get(assetContextKey("email-input"))?.value).toBe(
      "ada@example.com",
    );

    // Back to the first page: name-input comes back from the cache.
    dataController(player).set([["data.page", 0]]);
    await vitest.waitFor(() => expect(visible()).toEqual(["name-input"]));
    expect(ctx.get(assetContextKey("name-input"))?.value).toBe("Ada");
    expect(ctx.get(assetContextKey("email-input"))).toBeUndefined();
  });
});

describe("view transitions", () => {
  const thanksView = {
    id: "done",
    type: "collection",
    values: [text("thanks", "Thanks")],
  };

  /** The profile view, then a state the host handles, without a view. */
  const externalFlow = {
    id: "flow-external",
    views: [profileView],
    data: profileData,
    navigation: {
      BEGIN: "FLOW_1",
      FLOW_1: {
        startState: "VIEW_1",
        VIEW_1: {
          ref: profileView.id,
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

  /** Names of the asset entries the store holds, as a snapshot lists them. */
  const assetEntryNames = (ctx: ContextPlugin) =>
    ctx
      .snapshot()
      .entries.map((entry) => entry.name ?? "")
      .filter((name) => name.startsWith("player.asset."))
      .sort();

  test("clears the view's entries when the flow leaves it for a state without a view", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(externalFlow as any);
    expect(ids(ctx.get(viewAssetsContextKey))).toContain("name-input");
    const onName = vitest.fn();
    ctx.subscribe(assetContextKey("name-input"), onName);

    transition(player);

    expect(
      (player.getState() as InProgressState).controllers.view.currentView,
    ).toBeUndefined();
    expect(ctx.get(viewAssetIdsContextKey)).toEqual([]);
    expect(ctx.get(viewAssetsContextKey)).toEqual([]);
    expect(ctx.get(viewAllAssetsContextKey)).toEqual([]);
    expect(ctx.has(assetContextKey("name-input"))).toBe(false);
    expect(onName).toHaveBeenLastCalledWith(undefined, expect.anything());
  });

  test("keeps the last view's entries for the flow's history when it ends", async () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(makeFlow(profileView, profileData) as any);

    transition(player);

    await vitest.waitFor(() => expect(ctx.history()).toHaveLength(1));
    expect(ctx.history()[0]?.get(assetContextKey("name-input"))?.value).toBe(
      "Ada",
    );
    expect(ctx.get(assetContextKey("name-input"))).toBeUndefined();
  });

  test("removes the previous view's entries from the store, not only their values", () => {
    const { ctx, player } = setup(baseRegistrations);
    player.start(makeFlow(profileView, profileData, thanksView) as any);

    transition(player);

    expect(ctx.has(assetContextKey("name-input"))).toBe(false);
    expect(ctx.has(assetContextKey("profile"))).toBe(false);
    expect(assetEntryNames(ctx)).toEqual([
      "player.asset.done",
      "player.asset.thanks",
    ]);
  });

  test("publishes an asset whose id the previous view used with another descriptor", () => {
    const infoContext = defineAssetContext({ collate: ["primaryInfo"] });
    const first = {
      id: "first",
      type: "collection",
      values: [text("summary", "Plain text")],
    };
    const second = {
      id: "second",
      type: "collection",
      values: [
        {
          asset: {
            id: "summary",
            type: "info",
            primaryInfo: text("summary-detail", "Detail"),
          },
        },
      ],
    };
    const { ctx, player } = setup([
      ...baseRegistrations,
      [{ type: "info" }, infoContext],
    ]);
    player.start(makeFlow(first, {}, second) as any);
    expect(ctx.get(assetContextKey("summary"))).toEqual({
      id: "summary",
      type: "text",
      value: "Plain text",
    });

    transition(player);

    expect(ctx.get(assetContextKey("summary"))).toMatchObject({
      id: "summary",
      type: "info",
      primaryInfo: { id: "summary-detail", value: "Detail" },
    });
  });
});

describe("handlers", () => {
  const dataSpy = vitest.fn((value: unknown) => `saw ${String(value)}`);
  const actionSpy = vitest.fn(() => "done");

  beforeEach(() => {
    dataSpy.mockClear();
    actionSpy.mockClear();
  });

  const handlerRegistrations = (
    fields: Record<string, (asset: Asset) => unknown>,
  ): AssetContextRegistration[] => [
    [{ type: "text" }, defineAssetContext({ fields })],
    [{ type: "input" }, inputContext],
    [{ type: "collection" }, collectionContext],
  ];

  const startText = (
    registrations: AssetContextRegistration[],
    view: Asset & Record<string, unknown> = {
      id: "a",
      type: "text",
      value: "hi",
    },
    data: Record<string, unknown> = {},
  ) => {
    const { ctx, player } = setup(registrations);
    player.start(makeFlow(view, data));
    return { ctx, player };
  };

  const callData = (ctx: ContextPlugin) => {
    const call = ctx.get(callDataHandlerContextKey);
    if (!call) {
      throw new Error("no data handler map");
    }
    return call;
  };

  const callAction = (ctx: ContextPlugin) => {
    const call = ctx.get(callActionHandlerContextKey);
    if (!call) {
      throw new Error("no action handler map");
    }
    return call;
  };

  test("lifts handlers off the entry", () => {
    const { ctx } = startText(
      handlerRegistrations({
        value: (asset) => asset.value,
        [DATA_HANDLERS_KEY]: () => [{ id: "d", handler: dataSpy }],
        [ACTION_HANDLERS_KEY]: () => [{ id: "x", handler: actionSpy }],
      }),
    );

    const entry = ctx.get(assetContextKey("a"));
    expect(entry).toEqual({ id: "a", type: "text", value: "hi" });
    expect(entry).not.toHaveProperty(DATA_HANDLERS_KEY);
    expect(entry).not.toHaveProperty(ACTION_HANDLERS_KEY);
  });

  test("calls a data handler by id with the value", () => {
    const { ctx } = startText(
      handlerRegistrations({
        [DATA_HANDLERS_KEY]: () => [{ id: "d", handler: dataSpy }],
      }),
    );

    expect(callData(ctx)("d", "Grace")).toBe("saw Grace");
    expect(dataSpy.mock.calls).toEqual([["Grace"]]);
  });

  test("calls an action handler by id with no arguments", () => {
    const { ctx } = startText(
      handlerRegistrations({
        [ACTION_HANDLERS_KEY]: () => [{ id: "x", handler: actionSpy }],
      }),
    );

    expect(callAction(ctx)("x")).toBe("done");
    expect(actionSpy.mock.calls[0]).toEqual([]);
  });

  test("an asset can register several handlers", () => {
    const groupA = vitest.fn(() => "A");
    const groupB = vitest.fn(() => "B");
    const { ctx } = startText(
      handlerRegistrations({
        [ACTION_HANDLERS_KEY]: () => [
          { id: "group-a", handler: groupA },
          { id: "group-b", handler: groupB },
        ],
      }),
    );

    expect(callAction(ctx)("group-a")).toBe("A");
    expect(callAction(ctx)("group-b")).toBe("B");
    expect(groupA).toHaveBeenCalledTimes(1);
    expect(groupB).toHaveBeenCalledTimes(1);
  });

  test("throws UnknownHandlerError for an unknown id from both maps", () => {
    const { ctx } = startText(handlerRegistrations({}));

    expect(() => callData(ctx)("nope", 1)).toThrow(UnknownHandlerError);
    expect(() => callAction(ctx)("nope")).toThrow(UnknownHandlerError);
  });

  test("a handler's own error propagates unchanged", () => {
    const boom = new Error("boom");
    const { ctx } = startText(
      handlerRegistrations({
        [DATA_HANDLERS_KEY]: () => [
          {
            id: "d",
            handler: () => {
              throw boom;
            },
          },
        ],
        [ACTION_HANDLERS_KEY]: () => [
          {
            id: "x",
            handler: () => {
              throw boom;
            },
          },
        ],
      }),
    );

    const catchError = (run: () => unknown): unknown => {
      try {
        run();
      } catch (error) {
        return error;
      }
      throw new Error("expected the handler to throw");
    };

    for (const run of [
      () => callData(ctx)("d", 1),
      () => callAction(ctx)("x"),
    ]) {
      const caught = catchError(run);
      expect(caught).toBe(boom);
      expect(caught).not.toBeInstanceOf(UnknownHandlerError);
    }
  });

  test("drops a malformed reserved value and keeps the view working", () => {
    const { ctx, player } = setup(
      handlerRegistrations({
        value: (asset) => asset.value,
        [DATA_HANDLERS_KEY]: (asset) => (asset.id === "a" ? "nope" : []),
      }),
    );
    const warn = vitest.spyOn(player.logger, "warn");
    player.start(
      makeFlow({
        id: "profile",
        type: "collection",
        values: [text("a", "hi"), text("b", "there")],
      }),
    );

    expect(ctx.get(assetContextKey("a"))).toEqual({
      id: "a",
      type: "text",
      value: "hi",
    });
    expect(ctx.get(assetContextKey("a"))).not.toHaveProperty(DATA_HANDLERS_KEY);
    expect(ctx.get(assetContextKey("b"))?.value).toBe("there");
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]?.[0]).toContain('"a"');
  });

  test("warns once for a single asset with a malformed reserved value", () => {
    const { ctx, player } = setup(
      handlerRegistrations({ [ACTION_HANDLERS_KEY]: () => 42 }),
    );
    const warn = vitest.spyOn(player.logger, "warn");
    player.start(makeFlow({ id: "a", type: "text", value: "hi" }));

    expect(ctx.get(assetContextKey("a"))).toEqual({ id: "a", type: "text" });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  test("re-publishing replaces the handlers", async () => {
    const { ctx, player } = startText(
      [
        [
          { type: "input" },
          defineAssetContext({
            fields: { value: "value" },
            extract: (asset: Asset) => ({
              [DATA_HANDLERS_KEY]: [
                { id: "current", handler: () => asset.value },
              ],
            }),
          }),
        ],
      ],
      { id: "name-input", type: "input", binding: "data.name" },
      { data: { name: "Ada" } },
    );
    expect(callData(ctx)("current", undefined)).toBe("Ada");

    dataController(player).set([["data.name", "Grace"]]);

    await vitest.waitFor(() =>
      expect(callData(ctx)("current", undefined)).toBe("Grace"),
    );
  });

  test("collating parent: parent and child handlers are callable and neither appears in the parent's entry", () => {
    const parentSpy = vitest.fn(() => "parent");
    const childSpy = vitest.fn(() => "child");
    const { ctx } = startText(
      [
        [
          { type: "collection" },
          defineAssetContext({
            fields: {
              [ACTION_HANDLERS_KEY]: () => [
                { id: "parent-action", handler: parentSpy },
              ],
            },
            collate: [{ slot: "values", as: "items" }],
          }),
        ],
        [
          { type: "input" },
          defineAssetContext({
            fields: {
              binding: "binding",
              [ACTION_HANDLERS_KEY]: () => [
                { id: "child-action", handler: childSpy },
              ],
            },
          }),
        ],
      ],
      profileView,
      profileData,
    );

    expect(callAction(ctx)("parent-action")).toBe("parent");
    expect(callAction(ctx)("child-action")).toBe("child");

    const parent = ctx.get(assetContextKey("profile"));
    expect(parent).not.toHaveProperty(ACTION_HANDLERS_KEY);
    const items = parent?.items;
    if (!Array.isArray(items)) {
      throw new Error("expected collated items");
    }
    expect(items.length).toBeGreaterThan(0);
    items.forEach((item) =>
      expect(item).not.toHaveProperty(ACTION_HANDLERS_KEY),
    );
  });

  test("the maps outlive a flow ending", () => {
    const { ctx, player } = startText(
      handlerRegistrations({
        [ACTION_HANDLERS_KEY]: () => [{ id: "x", handler: actionSpy }],
      }),
    );
    transition(player);

    expect(() => callAction(ctx)("unknown-id")).toThrow(UnknownHandlerError);
    expect(() => callData(ctx)("unknown-id", 1)).toThrow(UnknownHandlerError);
  });

  describe("lifecycle", () => {
    /** Every described asset registers a data and an action handler named after its id. */
    const perAssetHandlers = (): AssetContextRegistration[] => {
      const withHandler = (type: string, extra: Record<string, string>) =>
        [
          { type },
          defineAssetContext({
            fields: {
              ...extra,
              [DATA_HANDLERS_KEY]: (asset: Asset) => [
                { id: `${asset.id}-h`, handler: dataSpy },
              ],
              [ACTION_HANDLERS_KEY]: (asset: Asset) => [
                { id: `${asset.id}-h`, handler: actionSpy },
              ],
            },
          }),
        ] satisfies AssetContextRegistration;
      return [
        withHandler("text", { value: "value" }),
        withHandler("input", { binding: "binding" }),
        withHandler("collection", {}),
      ];
    };

    const conditionalView = {
      id: "profile",
      type: "collection",
      values: [
        input("name-input", "data.name", "Name"),
        {
          applicability: "{{data.showEmail}}",
          ...input("email-input", "data.email", "Email"),
        },
      ],
    };
    const conditionalData = { data: { name: "Ada", showEmail: true } };

    const setShowEmail = (player: Player, value: boolean) =>
      dataController(player).set([["data.showEmail", value]]);

    test("removes handlers when the asset stops being applicable", async () => {
      const { ctx, player } = startText(
        perAssetHandlers(),
        conditionalView,
        conditionalData,
      );
      expect(() => callData(ctx)("email-input-h", 1)).not.toThrow();
      expect(() => callAction(ctx)("email-input-h")).not.toThrow();

      setShowEmail(player, false);

      await vitest.waitFor(() =>
        expect(() => callData(ctx)("email-input-h", 1)).toThrow(
          UnknownHandlerError,
        ),
      );
      expect(() => callAction(ctx)("email-input-h")).toThrow(
        UnknownHandlerError,
      );
      expect(() => callData(ctx)("name-input-h", 1)).not.toThrow();
      expect(() => callAction(ctx)("name-input-h")).not.toThrow();
    });

    test("restores handlers when the asset comes back", async () => {
      const { ctx, player } = startText(
        perAssetHandlers(),
        conditionalView,
        conditionalData,
      );
      setShowEmail(player, false);
      await vitest.waitFor(() =>
        expect(() => callData(ctx)("email-input-h", 1)).toThrow(
          UnknownHandlerError,
        ),
      );

      setShowEmail(player, true);

      await vitest.waitFor(() =>
        expect(() => callData(ctx)("email-input-h", 1)).not.toThrow(),
      );
      expect(() => callAction(ctx)("email-input-h")).not.toThrow();
    });

    test("removes the previous view's handlers on a new view", () => {
      const { ctx, player } = setup(perAssetHandlers());
      player.start(
        makeFlow(
          { id: "first", type: "text", value: "1" },
          {},
          { id: "second", type: "text", value: "2" },
        ),
      );
      expect(() => callData(ctx)("first-h", 1)).not.toThrow();
      expect(() => callAction(ctx)("first-h")).not.toThrow();

      transition(player);

      expect(() => callData(ctx)("first-h", 1)).toThrow(UnknownHandlerError);
      expect(() => callAction(ctx)("first-h")).toThrow(UnknownHandlerError);
      expect(() => callData(ctx)("second-h", 1)).not.toThrow();
      expect(() => callAction(ctx)("second-h")).not.toThrow();
    });

    test("removes handlers when the flow moves to a state without a view", () => {
      const { ctx, player } = setup(perAssetHandlers());
      const externalFlow: Flow = {
        id: "flow-external",
        views: [{ id: "first", type: "text", value: "1" }],
        data: {},
        navigation: {
          BEGIN: "FLOW_1",
          FLOW_1: {
            startState: "VIEW_1",
            VIEW_1: {
              ref: "first",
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
      player.start(externalFlow);
      expect(() => callData(ctx)("first-h", 1)).not.toThrow();
      expect(() => callAction(ctx)("first-h")).not.toThrow();

      transition(player);

      expect(() => callData(ctx)("first-h", 1)).toThrow(UnknownHandlerError);
      expect(() => callAction(ctx)("first-h")).toThrow(UnknownHandlerError);
    });

    test("removes handlers when the flow ends", () => {
      const { ctx, player } = startText(perAssetHandlers());
      const callData1 = callData(ctx);
      const callAction1 = callAction(ctx);
      expect(() => callData1("a-h", 1)).not.toThrow();
      expect(() => callAction1("a-h")).not.toThrow();

      player.hooks.onEnd.call();

      expect(() => callData1("a-h", 1)).toThrow(UnknownHandlerError);
      expect(() => callAction1("a-h")).toThrow(UnknownHandlerError);
    });

    test("the maps work again in a second flow on the same player", async () => {
      const { ctx, player } = startText(perAssetHandlers());
      transition(player);
      await vitest.waitFor(() =>
        expect(player.getState().status).toBe("completed"),
      );
      expect(() => callData(ctx)("a-h", 1)).toThrow(UnknownHandlerError);
      expect(() => callAction(ctx)("a-h")).toThrow(UnknownHandlerError);

      player.start(makeFlow({ id: "again", type: "text", value: "2" }));

      expect(callData(ctx)("again-h", 5)).toBe("saw 5");
      expect(callAction(ctx)("again-h")).toBe("done");
    });
  });
});
