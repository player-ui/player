# Context Plugin

A per-flow store of context entries, keyed by name, that lets external consumers
(automation, devtools, native hosts) read, derive, and observe Player state
without tapping every controller hook themselves.

The package ships three plugins:

- **`ContextPlugin`** — the store. Holds named entries, supports derived
  (transform) entries, a subscribe API, and a per-flow history of snapshots.
- **`StateContextPlugin`** — a consumer of `ContextPlugin` that mirrors Player
  runtime state (flow, view, data, status) into the store and publishes an
  aggregated `player.state` entry with scoped, callable actions.
- **`AssetContextPlugin`** — lets each asset type declare which of its resolved
  properties are published to the store, so consumers get a per-asset,
  per-view snapshot without walking the view tree.

## Concepts

- **Entry** — a value stored under a `ContextKey` (a `description` + a globally
  unique symbol derived from a name via `Symbol.for`).
- **Transform** — a derived entry computed from other entries. It declares its
  `sources` and recomputes (and notifies subscribers) whenever any source
  changes.
- **History** — on flow end the active store is frozen into a snapshot and
  pushed onto a history stack, then a fresh store is created for the next flow.
  Transforms and subscribers persist across rotations; literal values do not.

## Installation

| Platform      | Dependency                                     |
| ------------- | ---------------------------------------------- |
| Core / JS     | `@player-ui/context-plugin`                    |
| JVM / Android | `com.intuit.playerui.plugins:context:$VERSION` |
| iOS           | the `PlayerUIContextPlugin` target             |

---

## `ContextPlugin` (core)

```ts
import { Player } from "@player-ui/player";
import { ContextPlugin, defineContextKey } from "@player-ui/context-plugin";

const ctx = new ContextPlugin();
new Player({ plugins: [ctx] });

// Define a typed, globally-identifiable key.
const formStateKey = defineContextKey<{ name: string }>(
  "form.state",
  "Current form state",
);

ctx.set(formStateKey, { name: "Ada" });
ctx.has(formStateKey); // true
ctx.get(formStateKey); // { name: "Ada" }

// Remove a key, value and transform, as if it was never set. Subscribers are
// notified with `undefined`, and stay subscribed.
ctx.delete(formStateKey);
ctx.has(formStateKey); // false
```

### Derived entries (transforms)

A transform recomputes from its `sources` on read, and its subscribers fire when
any source updates.

```ts
const firstKey = defineContextKey<string>("first", "First name");
const lastKey = defineContextKey<string>("last", "Last name");
const fullNameKey = defineContextKey<string>("full", "Full name");

ctx.registerTransform(fullNameKey, {
  sources: [firstKey, lastKey],
  compute: (read) => `${read(firstKey)} ${read(lastKey)}`,
});

ctx.set(firstKey, "Ada");
ctx.set(lastKey, "Lovelace");
ctx.get(fullNameKey); // "Ada Lovelace"
```

### Function-valued entries

An entry's value may be a function. It is stored and read back as a directly
callable value — this is how `StateContextPlugin` exposes its actions.

```ts
const greetKey = defineContextKey<(name: string) => string>("greet", "Greeter");
ctx.set(greetKey, (name) => `hello ${name}`);
ctx.get(greetKey)?.("Ada"); // "hello Ada"
```

### Subscribing

```ts
// Per-key: fires whenever this entry (or, for a transform, one of its sources)
// changes. Returns a token for unsubscribe.
const token = ctx.subscribe(fullNameKey, (value) => console.log(value));

// Global: fires on every update with the changed key.
ctx.subscribeAll((value, key) => console.log(key.description, value));

ctx.unsubscribe(token);
```

### Introspection & history

```ts
ctx.list(); // [{ symbol, description, hasValue, hasTransform }, ...]

const [snapshot] = ctx.history(); // one frozen snapshot per ended flow
// Read a frozen entry by key — the same typed access as the live store:
snapshot.get(formStateKey); // { name: "Ada" } as it was when the flow ended
```

---

## `StateContextPlugin` (core)

Registering `StateContextPlugin` mirrors Player runtime state into the store. It
auto-registers a `ContextPlugin` if one isn't already present.

```ts
import { Player } from "@player-ui/player";
import { ContextPlugin, StateContextPlugin } from "@player-ui/context-plugin";

const ctx = new ContextPlugin();
new Player({ plugins: [ctx, new StateContextPlugin()] });
```

It publishes these standard keys (each also importable):

| Key                      | Description                                                             |
| ------------------------ | ----------------------------------------------------------------------- |
| `flowIdContextKey`       | `player.flow.id` — running flow id                                      |
| `flowStateContextKey`    | `player.flow.state` — current FSM (finite state machine) state          |
| `viewIdContextKey`       | `player.view.id` — resolved view id                                     |
| `viewContextKey`         | `player.view` — resolved view object                                    |
| `dataContextKey`         | `player.data` — data model tree                                         |
| `playerStatusContextKey` | `player.status` — not-started / in-progress / completed / error         |
| `validationContextKey`   | `player.validation` — active validations per binding + `canTransition`  |
| `setDataActionKey`       | `player.data.set` — callable that sets a binding                        |
| `getDataActionKey`       | `player.data.get` — callable that reads a binding                       |
| `getValidationActionKey` | `player.validation.get` — callable that returns a binding's validations |
| `transitionActionKey`    | `player.flow.transition` — callable that transitions the flow           |

### Aggregated `player.state`

`playerStateContextKey` is a separate, importable key — not one of the
standard keys in the table above — backed by a transform that rolls
everything up into one `PlayerStateContext`. Actions are scoped to the
construct they operate on: `transition` under `flow`, `set` and `get` under
`data`, `get` under `validation`.
Actions are bound to the live controllers, so they are absent until a flow is
in-progress.

```ts
import { playerStateContextKey } from "@player-ui/context-plugin";

const state = ctx.get(playerStateContextKey)!;

state.status; // "not-started" | "in-progress" | "completed" | "error"
state.flow?.state; // current FSM (finite state machine) state name
state.data?.model; // serialized data model

// Validation state for the running view, keyed by binding:
state.validation?.canTransition; // false if a blocking validation is active
state.validation?.byBinding["data.name"]; // [{ severity, message, displayTarget?, blocking? }]

// Drive the running Player through the scoped actions:
state.data?.set?.("name", "Grace");
state.flow?.transition?.("Next");

// Read through the Player's binding parser rather than walking the serialized
// model or the `byBinding` keys yourself:
state.data?.get?.("items.{{current}}.name"); // nested and query segments resolve to indexes
state.data?.get?.('items[id="b"].name', { formatted: true });
state.validation?.get?.("items.{{current}}.name"); // [{ severity, message, ... }], [] if none
```

### Reading bindings with `get`

The serialized `player.data` tree and the `byBinding` keys of
`player.validation` are plain snapshots. A binding string can contain segments
that only Player's binding parser can resolve (a nested `{{path}}` reference or
a query such as `items[id="b"]`), and reads through the data controller also apply
default values and formatting. Splitting such a string on `.` and walking the
snapshot bypasses all of that.

`getDataActionKey` (`player.data.get`) and `getValidationActionKey`
(`player.validation.get`) are callable entries, like `setDataActionKey`, so they
survive where object entries are stripped of functions. They are bound to the
live controllers and absent until a flow is in-progress; they are cleared when
the flow ends. In the aggregate, `validation.get` sits alongside the validation
snapshot, so it is absent whenever that snapshot is (no active view); the key
itself stays readable.

```ts
import {
  getDataActionKey,
  getValidationActionKey,
} from "@player-ui/context-plugin";

// (binding: string, options?: DataModelOptions) => unknown
ctx.get(getDataActionKey)?.("items.{{current}}.name", { formatted: true });

// (binding: string) => ReadonlyArray<ContextValidation>
ctx.get(getValidationActionKey)?.("items.{{current}}.name");
```

> **Validation requires binding tracking.** `player.validation` mirrors the
> validation controller, which only has state for bindings that the rendering
> layer tracks (e.g. via the reference-assets plugin). Without a renderer
> tracking bindings, validation is empty and `canTransition` is `true`. The
> mirror is a passive, side-effect-free read — it never triggers validation.

### Requiring it from another plugin

A plugin that reads the entries above can call `getStateContextPlugin` from its
`apply` instead of requiring the host to register `StateContextPlugin`. It
returns the registered instance, or creates and registers one if there isn't
one yet. If several `StateContextPlugin` instances are registered, only the
first one mirrors state.

```ts
import type { Player, PlayerPlugin } from "@player-ui/player";
import {
  getContextPlugin,
  getStateContextPlugin,
  playerStateContextKey,
} from "@player-ui/context-plugin";

class MyPlugin implements PlayerPlugin {
  name = "my-plugin";

  apply(player: Player) {
    getStateContextPlugin(player);
    getContextPlugin(player).subscribe(playerStateContextKey, (state) => {
      /* ... */
    });
  }
}
```

---

## `AssetContextPlugin` (core)

Asset types opt in with a **descriptor**: a small, declarative description of
which resolved properties to publish. The plugin taps the view resolver and,
after each view update in which a described asset (or view) resolved, writes
its entry to the store.
Assets without a descriptor are ignored. It auto-registers a `ContextPlugin` if
one isn't already present, and never modifies the resolved view.

```ts
import { Player } from "@player-ui/player";
import { ReferenceAssetsPlugin } from "@player-ui/reference-assets-plugin";
import {
  ContextPlugin,
  AssetContextPlugin,
  defineAssetContext,
  assetContextKey,
  viewAssetsContextKey,
} from "@player-ui/context-plugin";

const inputContext = defineAssetContext({
  fields: { binding: "binding", value: "value", label: "label.asset.value" },
});
const textContext = defineAssetContext({ fields: { value: "value" } });

const ctx = new ContextPlugin();
const player = new Player({
  plugins: [
    ctx,
    new ReferenceAssetsPlugin(),
    new AssetContextPlugin([
      [{ type: "input" }, inputContext],
      [{ type: "text" }, textContext],
    ]),
  ],
});

player.start(flow);

ctx.get(assetContextKey("name-input"));
// { id: "name-input", type: "input", binding: "data.name", value: "Ada", label: "Name" }

ctx.get(viewAssetsContextKey);
// [{ id: "name-input-label", type: "text", value: "Name" }, { id: "name-input", ... }]
```

Descriptors are matched against the asset with the same partial-match rules as
asset transforms, so a more specific match wins over a less specific one:

```ts
new AssetContextPlugin([
  [{ type: "action" }, actionContext],
  [{ type: "action", metaData: { role: "back" } }, backActionContext],
]);
```

Any plugin can contribute more descriptors at any time. If several
`AssetContextPlugin` instances are registered, they share the first one's
registry.

```ts
import { getAssetContextPlugin } from "@player-ui/context-plugin";

getAssetContextPlugin(player).register([[{ type: "image" }, imageContext]]);
```

### Descriptor reference

`defineAssetContext<T>(descriptor)` types a descriptor against an asset shape.

| Option     | Purpose                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------- |
| `fields`   | Output key → property path (`"value"`, `"metaData.role"`) or extractor `(asset) => unknown` |
| `children` | Slot paths whose nested asset ids are recorded under `children`                             |
| `collate`  | Slots whose nested assets are rolled up into this entry (see [Collation](#collation))       |
| `extract`  | Escape hatch: `(asset) => object`, merged last                                              |

Every entry has the asset's `id` and `type`; nothing else is published unless a
descriptor asks for it. Extracted values that are `undefined` or functions are
skipped, so callables like an action's `run` never reach the store — act on the
running Player through `StateContextPlugin`'s scoped actions instead.

Helpers for building fields:

```ts
import { constant, each, prop } from "@player-ui/context-plugin";

const choiceContext = defineAssetContext({
  fields: {
    // Property path, same as the "binding" string shorthand.
    binding: prop("binding"),
    // A fixed value.
    kind: constant("single-select"),
    // Map every item of an array through its own fields.
    options: each("choices", { id: "id", label: "label.asset.value" }),
  },
});
```

`each` copies the values you name. To embed whatever nested assets publish
through their own descriptors, collate the property instead. See
[Choosing `each` or `collate`](#choosing-each-or-collate).

`children` records the ids of the nearest described assets under each slot.
Assets without a descriptor are walked through, so a wrapper asset with no
descriptor of its own doesn't hide what's inside it:

```ts
const collectionContext = defineAssetContext({
  fields: { label: "label.asset.value" },
  children: ["values"],
});
// { id: "profile", type: "collection", label: "Profile",
//   children: { values: ["name-input", "email-input"] } }
```

#### Keeping field types

`defineAssetContext<T>` checks a descriptor against `T`, but its return type is
the general `AssetContextDescriptor<T>`, so the names of the declared fields are
lost. If you want to derive types from a descriptor, declare it with
`satisfies` instead. The descriptor is still checked against the asset shape,
extractors still get a typed `asset` parameter, and the object keeps its
literal type:

```ts
import type { InputAsset } from "@player-ui/reference-assets-plugin";
import type { AssetContextDescriptor } from "@player-ui/context-plugin";

const inputContext = {
  fields: {
    binding: "binding",
    label: (asset) => asset.label?.asset.id, // asset: InputAsset
  },
} satisfies AssetContextDescriptor<InputAsset>;

type InputFields = keyof typeof inputContext.fields; // "binding" | "label"
type InputLabel = ReturnType<typeof inputContext.fields.label>; // string | undefined
```

Path strings such as `"binding"` widen to `string`, so only an extractor
carries its value type. Registration is the same either way.

### Published keys

| Key                                                          | Value                                                                        |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `assetContextKey(id)` — `player.asset.<id>`                  | One asset's entry: `{ id, type, ...fields }`                                 |
| `viewAssetIdsContextKey`                                     | Ids of every described asset in the current view                             |
| `viewAssetsContextKey`                                       | Top-level entries; collated descendants are nested instead                   |
| `viewAllAssetsContextKey`                                    | Every entry, flat, including collated descendants                            |
| `callDataHandlerContextKey` — `player.handlers.callData`     | Function `(id: string, value: unknown) => unknown` that calls a data handler |
| `callActionHandlerContextKey` — `player.handlers.callAction` | Function `(id: string) => unknown` that calls an action handler              |

View-level lists follow document order, so a parent comes before the assets
nested in it.

Entries track what's actually on screen. After each view update, an asset that
is no longer in the resolved view has its entry removed from the store (it
drops out of `has`, `list` and snapshots), and subscribers are notified with
`undefined`. This covers assets removed by applicability, or by a parent that
stops rendering them (e.g. a list showing one page of its items). An asset
that comes back is published again, in its original position, even when
Player serves it from its cache rather than resolving it again.

The previous view's entries are removed on a new view, and when the flow moves
to a state without a view, such as an `EXTERNAL` state the host handles. An
`ACTION` or `FLOW` state passes straight on to the next state, so it leaves
them in place, and so does an `END` state: the last view's entries are kept in
the flow's history snapshot.

Entries are built from the final resolved view, once the update completes, so
changes other plugins make in their own `afterResolve` taps are always
reflected, wherever those plugins are registered.

An entry is rewritten only when that asset's resolved value changes: Player's
own dependency tracking decides what re-resolves, and an asset that resolves
to the same value keeps its entry. So an unrelated data change doesn't touch
it:

```ts
ctx.subscribe(assetContextKey("email-input"), onEmail);
dataController.set([["data.name", "Grace"]]); // onEmail is not called
```

### Collation

Some assets are only meaningful inside their parent — a label is just a string
until you know what it labels. A parent can roll its descendants up into its
own entry with `collate`. The children keep their own descriptors and don't
need to know they're being collated.

```ts
const collectionContext = defineAssetContext({
  fields: { label: "label.asset.value" },
  collate: [{ slot: "values", as: "items" }],
});
```

```jsonc
// player.asset.profile
{
  "id": "profile",
  "type": "collection",
  "label": "Profile",
  "items": [
    {
      "id": "name-input",
      "type": "input",
      "binding": "data.name",
      "value": "Ada",
    },
    {
      "id": "email-input",
      "type": "input",
      "binding": "data.email",
      "value": "ada@example.com",
    },
  ],
}
```

| Option   | Default   | Meaning                                                         |
| -------- | --------- | --------------------------------------------------------------- |
| `slot`   | —         | Where to look under the parent (`"values"`, `["a", "b"]`)       |
| `as`     | slot name | Output key on the parent entry                                  |
| `fields` | —         | Plain values to pick off each item of the slot                  |
| `depth`  | `"all"`   | How many described levels to embed; `1` embeds the nearest only |
| `hide`   | `true`    | Omit collated descendants from `viewAssetsContextKey`           |
| `reduce` | —         | `(entries) => unknown` to summarize instead of embedding        |

A string spec is shorthand for `{ slot }` with every other option defaulted:
`collate: ["values"]`.

The collated value keeps the slot's shape. Each described asset is replaced by
its entry, so you get whatever its own descriptor publishes without listing
those fields again. Plain objects and arrays around the assets are kept, and
branches that contain no described assets are dropped:

- A list of assets, like `values` above, becomes a list of entries.
- A single asset, such as `collate: ["label"]`, becomes that asset's entry.
- A list of plain items becomes one object per item, with each nested asset's
  entry at its original property.

`fields` adds plain values from each item alongside its nested assets. Paths
are relative to the item:

```ts
// A "table" whose rows are plain objects holding a text label:
// items: [{ id: "task-1", status: "done", label: { asset: { type: "text", ... } } }]
const tableContext = defineAssetContext({
  collate: [{ slot: "items", fields: { id: "id", status: "status" } }],
});
```

```jsonc
// player.asset.tasks
{
  "id": "tasks",
  "type": "table",
  "items": [
    {
      "id": "task-1",
      "status": "done",
      "label": { "id": "task-1-label", "type": "text", "value": "Write docs" },
    },
  ],
}
```

Items that have picked `fields` but no described assets are kept. Assets
without a descriptor are transparent: their nearest described descendants
take their place.

- **Depth.** With the default `"all"`, each embedded entry carries its own
  collated properties under `children`, keyed by property and shaped the same
  way, all the way down. With `depth: 1`, only the nearest described
  descendants are embedded; anything below them stays a top-level entry.
- **Nesting.** A descendant that has its own `collate` is embedded as-is — its
  entry already carries its rolled-up descendants.
- **Liveness.** The parent's entry is a transform over its descendants' entries,
  so it updates whenever one of them does.
- **Visibility.** Collated descendants are always readable at
  `player.asset.<id>` and listed in `viewAllAssetsContextKey`. With
  `hide: false` they're also kept in `viewAssetsContextKey`.

Summarize instead of embedding with `reduce`. It receives the nearest collated
entries as a flat list, in document order:

```ts
const collectionContext = defineAssetContext({
  fields: { label: "label.asset.value" },
  collate: [
    {
      slot: "values",
      as: "summary",
      reduce: (entries) => entries.map((entry) => entry.value).join(", "),
    },
  ],
});
// { id: "profile", type: "collection", label: "Profile",
//   summary: "Ada, ada@example.com" }
```

A descendant that stops rendering, for example because it's no longer
applicable, drops out of its parent's collated entries on the same update.

### Choosing `each` or `collate`

Both turn an array into one context value per item. They differ in where the
values come from:

- `each` copies exactly the values you name.
- `collate` embeds whatever the nested assets' own descriptors publish.

Take a `table` asset whose rows are plain objects, each holding a `text` asset
as its label:

```jsonc
// resolved "tasks" table
{
  "id": "tasks",
  "type": "table",
  "items": [
    {
      "id": "task-1",
      "status": "done",
      "label": {
        "asset": {
          "id": "task-1-label",
          "type": "text",
          "value": "Write docs",
        },
      },
    },
  ],
}
```

With `each`, you name every value, and the label is read by path into a plain
string:

```ts
const tableContext = defineAssetContext({
  fields: {
    items: each("items", {
      id: "id",
      status: "status",
      label: "label.asset.value",
    }),
  },
});
// items: [{ id: "task-1", status: "done", label: "Write docs" }]
```

With `collate`, the label is embedded as the text asset's own entry. You only
name the item's plain values:

```ts
const textContext = defineAssetContext({ fields: { value: "value" } });
const tableContext = defineAssetContext({
  collate: [{ slot: "items", fields: { id: "id", status: "status" } }],
});
// items: [{ id: "task-1", status: "done",
//           label: { id: "task-1-label", type: "text", value: "Write docs" } }]
```

|                                    | `each`                                       | `collate`                                                            |
| ---------------------------------- | -------------------------------------------- | -------------------------------------------------------------------- |
| Declared in                        | `fields`                                     | `collate`                                                            |
| Nested assets                      | Read by path; their descriptors are ignored  | Embedded as their own entries                                        |
| Nested asset needs a descriptor    | No                                           | Yes: an undescribed asset contributes only its described descendants |
| Nested asset changes its fields    | Update every `each` that reads it            | Picked up automatically                                              |
| Nested entries in the view's lists | Listed separately, if they have a descriptor | Hidden from `viewAssetsContextKey` (unless `hide: false`)            |
| Plain item values                  | The fields you name                          | The `fields` you name                                                |

Use `each` when the items are plain data, such as a choice's options, or when
you want a small fixed shape. Use `collate` when the items hold assets that
already have descriptors, so each asset's context is defined once and appears
inside its parent instead of beside it.

A common mistake is collating a slot whose assets have no descriptor. In the
example above, if `text` isn't registered, `collate` yields only
`{ id, status }` for each row. Register a descriptor for the nested type, or
read its value with `each` or `fields`.

### Asset handlers

A descriptor can also register **handlers**: functions a consumer calls by id
instead of reaching into the asset. An asset registers them by publishing two
reserved fields, `$dataHandlers` and `$actionHandlers` (exported as
`DATA_HANDLERS_KEY` and `ACTION_HANDLERS_KEY`). Each is an array of
`{ id, handler }`. The plugin lifts both off the entry, so they never appear in
`player.asset.<id>` or the view lists.

- A **data handler** takes one value: `(value) => unknown`.
- An **action handler** takes no arguments: `() => unknown`.

An input registers one handler. A checkbox group registers one per checkbox:

```ts
import type { Asset } from "@player-ui/player";
import {
  ACTION_HANDLERS_KEY,
  DATA_HANDLERS_KEY,
  defineAssetContext,
} from "@player-ui/context-plugin";

// Your own code, called when a consumer uses a handler.
declare function setValue(assetId: string, value: unknown): void;
declare function toggle(optionId: string): void;

const inputContext = defineAssetContext({
  fields: {
    binding: "binding",
    [DATA_HANDLERS_KEY]: (asset) => [
      { id: asset.id, handler: (value: unknown) => setValue(asset.id, value) },
    ],
  },
});

type CheckboxGroupAsset = Asset<"checkbox-group"> & {
  options: Array<{ id: string }>;
};

const checkboxGroupContext = defineAssetContext<CheckboxGroupAsset>({
  fields: {
    [ACTION_HANDLERS_KEY]: (asset) =>
      asset.options.map((option) => ({
        id: option.id,
        handler: () => toggle(option.id),
      })),
  },
});
```

Consumers call handlers through two published keys:

```ts
import {
  callActionHandlerContextKey,
  callDataHandlerContextKey,
} from "@player-ui/context-plugin";

ctx.get(callDataHandlerContextKey)?.("name-input", "Grace");
ctx.get(callActionHandlerContextKey)?.("option-a");
```

The signatures are listed under [Published keys](#published-keys).

Data and action handlers are kept in separate maps, so the same id can be used
in each.

- **Unknown ids throw.** Calling an id that isn't registered throws
  `UnknownHandlerError` (exported, with the requested `id` on it).
- **Ids are used as-is.** Nothing is namespaced, so keeping ids unique is the
  caller's responsibility. If two assets register the same id, the later
  registration wins and the earlier asset no longer holds it. This happens
  silently: no error or warning is raised.
- **Handlers are synchronous.** The return value is passed through unchanged,
  and an error a handler throws propagates to the caller as it is.
- **Malformed items are ignored.** An item without a string `id` and a function
  `handler`, or a reserved field that isn't an array, is dropped and logged as
  a warning.

Handlers follow the asset they came from:

- When an asset leaves the view, its handlers are removed. They are registered
  again if it comes back.
- Publishing an asset again replaces the handlers it registered before.
- A new view clears every handler, and so does a transition to a state that
  keeps no view (the same states that clear the view's entries). The end of the
  flow clears them too. The call keys stay in place for the next flow.

---

## Native consumers (JVM & iOS)

Native wrappers read entries by name and deserialize them into typed objects.
Function-valued members cross the bridge as callables, so the scoped actions are
invoked directly off the typed result.

### JVM / Kotlin

```kotlin
import com.intuit.playerui.plugins.context.ContextPlugin
import com.intuit.playerui.plugins.context.StateContextPlugin
import com.intuit.playerui.plugins.context.PlayerStateContext
import com.intuit.playerui.plugins.context.contextPlugin

val context = ContextPlugin()
val player = HeadlessPlayer(context, StateContextPlugin())
player.start(flow)

// Typed read; `get<T>` deserializes objects (incl. function members) and
// passes primitives through.
val state = player.contextPlugin?.get<PlayerStateContext>("player.state")
state?.data?.set?.invoke("name", "Grace")
state?.flow?.transition?.invoke("Next")

// Introspection / history — read a frozen entry by name, typed
val snapshot = player.contextPlugin?.history()?.last()
snapshot?.get<PlayerStateContext>("player.state")
```

### iOS / Swift

```swift
import PlayerUIContextPlugin

let context = ContextPlugin()
let player = HeadlessPlayerImpl(plugins: [context, StateContextPlugin()])
player.start(flow: flow) { _ in }

// `get<T>` decodes into a Decodable type; WrappedFunction members are callable.
let state = context.get(name: "player.state", as: PlayerStateContext.self)
state?.data?.set?("name", "Grace")
state?.flow?.transition?("Next")

// Introspection / history — read a frozen entry by name, typed
context.list() // [ContextEntryDescriptor]
let snapshot = context.history().last
snapshot?.get(name: "player.state", as: PlayerStateContext.self)
```

### Asset context

`AssetContextPlugin` doesn't have typed native wrappers yet. When it's
registered in the core JS bundle, its entries are plain objects and can be read
by name like any other entry, e.g. `player.view.assets` or
`player.asset.<id>`.

The handler call keys, `player.handlers.callData` (`(id, value)`) and
`player.handlers.callAction` (`(id)`), hold plain functions and are read by name
like any other entry. How a top-level function entry is read natively comes from
reading the source (the JVM `ContextPlugin.get` and V8 value handling, and the
iOS `get(name:as:)` decoding). The existing native tests only cover function
members of an object, not a top-level function entry, so this path is not
exercised by them.

On the JVM, read the entry as `Invokable`
(`com.intuit.playerui.core.bridge.Invokable`), not as a function type: a
function-typed `T` may fail Kotlin's arity cast. `get<T>` returns `T?`, so call
it with `?.invoke(...)`:

```kotlin
import com.intuit.playerui.core.bridge.Invokable

val callData = player.contextPlugin?.get<Invokable<Any?>>("player.handlers.callData")
val callAction = player.contextPlugin?.get<Invokable<Any?>>("player.handlers.callAction")

callData?.invoke("name-input", "Grace")
callAction?.invoke("option-a")
```

On iOS, the untyped `get(name:)` decodes a function to an empty object, so use
the typed read with a `WrappedFunction`, which is in `PlayerUISwiftUI`:

```swift
import PlayerUISwiftUI

let callData = context.get(name: "player.handlers.callData", as: WrappedFunction<Any>.self)
let callAction = context.get(name: "player.handlers.callAction", as: WrappedFunction<Any>.self)

callData?("name-input", "Grace")
callAction?("option-a")
```

---

## Flow-end semantics

On flow end the active store is **frozen into a history snapshot and then
rotated** (a fresh store is created, with transforms re-applied and literals
dropped). Two consequences:

- **Functions become tombstones in snapshots.** A frozen entry keeps its key and
  description, but a captured function is replaced by a stub that throws if
  invoked — preserving the distinction between "context that never held this
  action" and "an action that is no longer valid".
- **Live reads right after a terminating transition are racy.** Flow end runs
  asynchronously, so reading `player.state` immediately after a transition that
  ends the flow may observe either the pre-rotation or post-rotation store. For
  end-of-flow state, read the **history snapshot** instead — `snapshot.get(key)`
  (or `get(name)` natively) gives the same typed access as the live store.

> **Reading snapshot entry values.** Across all platforms, read a frozen
> entry's value with the typed `snapshot.get(key)` / `get(name)` — `entries`
> exposes only the per-entry descriptor (`name`, `description`). The typed read
> is the one path that correctly surfaces function-valued entries (tombstones)
> on every platform.
