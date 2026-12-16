# 1.6.1-next.0 (Wed Dec 16 2026)

### Release Notes

#### feat(streaming-data): keep collections across flows ([#993](https://github.com/player-ui/player/pull/993))

The Streaming Data Plugin keeps a collection's records across flows. Loading a collection with the params of its last completed load serves the kept records without calling the source. Call `clear()` on the plugin when the backend may have changed outside `commit-records` saves. The status's new `untrusted` field says when the records may be out of date, and `retryStreamingData` reloads them. The status's new `reused` field is true when a load served kept records.

---

#### 🐛 Bug Fix

- feat(streaming-data): keep collections across flows [#993](https://github.com/player-ui/player/pull/993) ([@shahabdsh](https://github.com/shahabdsh))

#### Authors: 1

- Shahab Deljoo ([@shahabdsh](https://github.com/shahabdsh))

---

# 1.6.0 (Tue Dec 15 2026)

### Release Notes

#### Fix template placement when inserting into an array ([#935](https://github.com/player-ui/player/pull/935))

Fix issue with template placement logic when expanding into an `Value` Node

---

#### 🚀 Enhancement

- Add get actions for data and validation to the context plugin [#997](https://github.com/player-ui/player/pull/997) ([@tmarmer](https://github.com/tmarmer))

#### 🐛 Bug Fix

- Release main [#998](https://github.com/player-ui/player/pull/998) ([@intuit-svc](https://github.com/intuit-svc))
- Release main [#996](https://github.com/player-ui/player/pull/996) ([@intuit-svc](https://github.com/intuit-svc))
- chore: update MODULE.bazel.lock after package.json patch change (PLAYA-11018) [#995](https://github.com/player-ui/player/pull/995) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Release main [#994](https://github.com/player-ui/player/pull/994) ([@intuit-svc](https://github.com/intuit-svc))
- fix(release): reset VERSION after next release; skip empty contributors commit [#990](https://github.com/player-ui/player/pull/990) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Fix template placement when inserting into an array [#935](https://github.com/player-ui/player/pull/935) ([@KetanReddy](https://github.com/KetanReddy) [@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 4

- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 1.5.1-next.1 (Tue Dec 15 2026)

#### 🐛 Bug Fix

- Add get actions for data and validation to the context plugin [#997](https://github.com/player-ui/player/pull/997) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 1.5.0 (Tue Dec 08 2026)

### Release Notes

#### Fix/context plugin spm swiftui dep ([#983](https://github.com/player-ui/player/pull/983))

The `PlayerUIContextPlugin` Swift package target now declares its `PlayerUISwiftUI` dependency, which fixes "no such module 'PlayerUISwiftUI'" build failures.

#### Add getStateContextPlugin helper to the context plugin ([#982](https://github.com/player-ui/player/pull/982))

`@player-ui/context-plugin` adds `getStateContextPlugin(player)`, which returns the registered `StateContextPlugin` or creates and registers one. `StateContextPlugin` also gets a symbol (`StateContextPluginSymbol`), and a second instance on the same player now defers to the first.

#### Clear Context on External State and on Teardown ([#980](https://github.com/player-ui/player/pull/980))

Clear context on `External` state and on teardown

#### feat(streaming-data): load large collections in batches outside the data model ([#968](https://github.com/player-ui/player/pull/968))

New `@player-ui/streaming-data-plugin-core` loads large collections in batches outside the data model and saves changes to them through `commit-records` `EXTERNAL` states. See the Streaming Data plugin docs.

---

#### 🚀 Enhancement

- feat(streaming-data): load large collections in batches outside the data model [#968](https://github.com/player-ui/player/pull/968) ([@shahabdsh](https://github.com/shahabdsh))

#### 🐛 Bug Fix

- Release main [#989](https://github.com/player-ui/player/pull/989) ([@intuit-svc](https://github.com/intuit-svc))
- Skip already-published packages in release script [#988](https://github.com/player-ui/player/pull/988) ([@KVSRoyal](https://github.com/KVSRoyal))
- Release main [#987](https://github.com/player-ui/player/pull/987) ([@intuit-svc](https://github.com/intuit-svc))
- Temporarily skip Maven releases [#986](https://github.com/player-ui/player/pull/986) ([@KVSRoyal](https://github.com/KVSRoyal))
- Release main [#985](https://github.com/player-ui/player/pull/985) ([@intuit-svc](https://github.com/intuit-svc))
- Release main [#984](https://github.com/player-ui/player/pull/984) ([@intuit-svc](https://github.com/intuit-svc))
- Fix/context plugin spm swiftui dep [#983](https://github.com/player-ui/player/pull/983) ([@KetanReddy](https://github.com/KetanReddy))
- feat(context): let assets publish data and action handlers [#981](https://github.com/player-ui/player/pull/981) ([@tmarmer](https://github.com/tmarmer))
- Add getStateContextPlugin helper to the context plugin [#982](https://github.com/player-ui/player/pull/982) ([@KetanReddy](https://github.com/KetanReddy))
- Clear Context on External State and on Teardown [#980](https://github.com/player-ui/player/pull/980) ([@KetanReddy](https://github.com/KetanReddy))
- Fix broken README images after docs move to Astro [#979](https://github.com/player-ui/player/pull/979) ([@KVSRoyal](https://github.com/KVSRoyal))
- tear down plugins on unload to fix crash in BaseBeaconPlugin.beacon [#977](https://github.com/player-ui/player/pull/977) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Move all contributing docs to docs site [#972](https://github.com/player-ui/player/pull/972) ([@KVSRoyal](https://github.com/KVSRoyal))
- Update README.md [#975](https://github.com/player-ui/player/pull/975) ([@KetanReddy](https://github.com/KetanReddy))
- Put back all-contributors plugin, retroactively update contributors [#973](https://github.com/player-ui/player/pull/973) ([@KVSRoyal](https://github.com/KVSRoyal))
- fix(core): rebuild data stages after the dataController hook [#967](https://github.com/player-ui/player/pull/967) ([@shahabdsh](https://github.com/shahabdsh))
- Merge branch 'fix/binding-tracker-resolved-node-map' into fix/late-resolve-data-stages [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))
- docs(core): say that a late data stage rebuilds the pipeline [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))
- fix(core): release replaced nodes in the validation binding tracker [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))
- fix(core): run data stages tapped after the pipeline is built [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))

#### Authors: 6

- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Shahab Deljoo ([@shahabdsh](https://github.com/shahabdsh))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 1.5.0-next.1 (Tue Dec 01 2026)

### Release Notes

#### Clear Context on External State and on Teardown ([#980](https://github.com/player-ui/player/pull/980))

Clear context on `External` state and on teardown

---

#### 🐛 Bug Fix

- Clear Context on External State and on Teardown [#980](https://github.com/player-ui/player/pull/980) ([@KetanReddy](https://github.com/KetanReddy))
- Fix broken README images after docs move to Astro [#979](https://github.com/player-ui/player/pull/979) ([@KVSRoyal](https://github.com/KVSRoyal))
- tear down plugins on unload to fix crash in BaseBeaconPlugin.beacon [#977](https://github.com/player-ui/player/pull/977) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Move all contributing docs to docs site [#972](https://github.com/player-ui/player/pull/972) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 3

- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.5.0-next.0 (Tue Nov 17 2026)

### Release Notes

#### feat(streaming-data): load large collections in batches outside the data model ([#968](https://github.com/player-ui/player/pull/968))

New `@player-ui/streaming-data-plugin-core` loads large collections in batches outside the data model and saves changes to them through `commit-records` `EXTERNAL` states. See the Streaming Data plugin docs.

---

#### 🚀 Enhancement

- feat(streaming-data): load large collections in batches outside the data model [#968](https://github.com/player-ui/player/pull/968) ([@shahabdsh](https://github.com/shahabdsh))

#### 🐛 Bug Fix

- Update README.md [#975](https://github.com/player-ui/player/pull/975) ([@KetanReddy](https://github.com/KetanReddy))
- Put back all-contributors plugin, retroactively update contributors [#973](https://github.com/player-ui/player/pull/973) ([@KVSRoyal](https://github.com/KVSRoyal))
- fix(core): rebuild data stages after the dataController hook [#967](https://github.com/player-ui/player/pull/967) ([@shahabdsh](https://github.com/shahabdsh))
- Merge branch 'fix/binding-tracker-resolved-node-map' into fix/late-resolve-data-stages [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))
- docs(core): say that a late data stage rebuilds the pipeline [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))
- fix(core): release replaced nodes in the validation binding tracker [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))
- fix(core): run data stages tapped after the pipeline is built [#966](https://github.com/player-ui/player/pull/966) ([@shahabdsh](https://github.com/shahabdsh))

#### Authors: 3

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Shahab Deljoo ([@shahabdsh](https://github.com/shahabdsh))

---

# 1.4.0 (Mon Nov 16 2026)

### Release Notes

#### Context Plugin Enhancements ([#961](https://github.com/player-ui/player/pull/961))

Adds the ability/pattern for assets to automatically register the context they provide as part of their definition

---

#### 🚀 Enhancement

- Context Plugin Enhancements [#961](https://github.com/player-ui/player/pull/961) ([@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- Release main [#971](https://github.com/player-ui/player/pull/971) ([@intuit-svc](https://github.com/intuit-svc))
- Release main [#970](https://github.com/player-ui/player/pull/970) ([@intuit-svc](https://github.com/intuit-svc))
- Converting JSON to DSL for: Beacon, External Action, and PubSub [#962](https://github.com/player-ui/player/pull/962) ([@maxXu0713](https://github.com/maxXu0713))

#### Authors: 3

- [@intuit-svc](https://github.com/intuit-svc)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- xumax3 ([@maxXu0713](https://github.com/maxXu0713))

---

# 1.4.0-next.0 (Mon Nov 16 2026)

### Release Notes

#### Context Plugin Enhancements ([#961](https://github.com/player-ui/player/pull/961))

Adds the ability/pattern for assets to automatically register the context they provide as part of their definition

---

#### 🚀 Enhancement

- Context Plugin Enhancements [#961](https://github.com/player-ui/player/pull/961) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 1

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 1.3.1-next.0 (Thu Nov 12 2026)

#### 🐛 Bug Fix

- Converting JSON to DSL for: Beacon, External Action, and PubSub [#962](https://github.com/player-ui/player/pull/962) ([@maxXu0713](https://github.com/maxXu0713))

#### Authors: 1

- xumax3 ([@maxXu0713](https://github.com/maxXu0713))

---

# 1.3.0 (Tue Oct 20 2026)

### Release Notes

#### Add Devtools to Storybook ([#959](https://github.com/player-ui/player/pull/959))

Adds devtools to Storybook Plugin to enable devtools debugging on all stories out of the box.

---

#### 🚀 Enhancement

- Add Devtools to Storybook [#959](https://github.com/player-ui/player/pull/959) ([@KetanReddy](https://github.com/KetanReddy))
- K2 upgrade [#951](https://github.com/player-ui/player/pull/951) ([@brocollie08](https://github.com/brocollie08))

#### 🐛 Bug Fix

- Release main [#960](https://github.com/player-ui/player/pull/960) ([@intuit-svc](https://github.com/intuit-svc))
- version-2 Config Changes [#956](https://github.com/player-ui/player/pull/956) ([@brocollie08](https://github.com/brocollie08))
- Feature/markdown non string value [#953](https://github.com/player-ui/player/pull/953) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 4

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 1.3.0-next.0 (Tue Oct 20 2026)

### Release Notes

#### Add Devtools to Storybook ([#959](https://github.com/player-ui/player/pull/959))

Adds devtools to Storybook Plugin to enable devtools debugging on all stories out of the box.

---

#### 🚀 Enhancement

- Add Devtools to Storybook [#959](https://github.com/player-ui/player/pull/959) ([@KetanReddy](https://github.com/KetanReddy))
- K2 upgrade [#951](https://github.com/player-ui/player/pull/951) ([@brocollie08](https://github.com/brocollie08))

#### 🐛 Bug Fix

- version-2 Config Changes [#956](https://github.com/player-ui/player/pull/956) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 2

- [@brocollie08](https://github.com/brocollie08)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 1.2.1-next.0 (Mon Sep 21 2026)

#### 🐛 Bug Fix

- Feature/markdown non string value [#953](https://github.com/player-ui/player/pull/953) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 1

- [@JunDangIntuit](https://github.com/JunDangIntuit)

---

# 1.2.0 (Wed Sep 09 2026)

### Release Notes

#### Add ContextPlugin: shared Player state for external consumers ([#891](https://github.com/player-ui/player/pull/891))

Adds the `ContextPlugin` family for sharing Player state with external consumers.

- **`@player-ui/context-plugin`** (new) — per-flow context store with symbol-keyed entries, derived transforms, subscriptions, and frozen per-flow history snapshots. `StateContextPlugin` publishes an aggregated `player.state` entry exposing flow/data/validation state plus callable `flow.transition` and `data.set` actions.
- **JVM / iOS** — `ContextPlugin` and `StateContextPlugin` wrappers with typed reads: `get<T>(name)` (JVM) and `get(name:as:)` (iOS) deserialize entries, including function-valued members, into typed objects. Typed `list()`, `history()`, and snapshot reads included.
- **Subscriptions on derived values fire on transitive source updates** — updating a root value notifies subscribers of every transform downstream of it, at any depth.
- [JVM]: **`NodeSerializableFunction`** is now `public` and resolves its backing node and serializer lazily, so delegates can be declared on plugin wrappers whose node is assigned during `apply`. Existing eager call sites are unaffected.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

#### XLR Docs ([#924](https://github.com/player-ui/player/pull/924))

Enhance XLR docs to document architecture and usage

#### first pass at core player docs ([#920](https://github.com/player-ui/player/pull/920))

Added docs for core player systems

---

#### 🚀 Enhancement

- Revert Android Asset Breaking Changes [#934](https://github.com/player-ui/player/pull/934) ([@brocollie08](https://github.com/brocollie08))
- Add ContextPlugin: shared Player state for external consumers [#891](https://github.com/player-ui/player/pull/891) ([@sugarmanz](https://github.com/sugarmanz))

#### 🐛 Bug Fix

- Release main [#949](https://github.com/player-ui/player/pull/949) ([@intuit-svc](https://github.com/intuit-svc))
- Swiftuiplayer refactor [#947](https://github.com/player-ui/player/pull/947) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Isolate setTimeout bridge key as a shared constant [#948](https://github.com/player-ui/player/pull/948) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- Consolidates repeated string literal hook names into extensio [#946](https://github.com/player-ui/player/pull/946) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- Consolidate duplicated pluginName string literals into shared constants [#944](https://github.com/player-ui/player/pull/944) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- Re-run flaky tests up to 3 times on CI (iOS only) [#940](https://github.com/player-ui/player/pull/940) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Extract JS bridging keys into CoreJSKeys enum [#941](https://github.com/player-ui/player/pull/941) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- HBC change file path lookup [#918](https://github.com/player-ui/player/pull/918) ([@brocollie08](https://github.com/brocollie08))
- Code quality fixes for swift UI player [#933](https://github.com/player-ui/player/pull/933) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Set trackUpdateTime in Android MetricPlugin [#928](https://github.com/player-ui/player/pull/928) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- XLR Docs [#924](https://github.com/player-ui/player/pull/924) ([@KetanReddy](https://github.com/KetanReddy))
- iOS uses the same shared mocks as other platforms [#929](https://github.com/player-ui/player/pull/929) ([@KVSRoyal](https://github.com/KVSRoyal))
- Use Normal Executor For Docs Build As They Are Timing Out Frequently [#931](https://github.com/player-ui/player/pull/931) ([@KetanReddy](https://github.com/KetanReddy))
- first pass at core player docs [#920](https://github.com/player-ui/player/pull/920) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 8

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Angela Villadiego ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- Chloe ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.2.0-next.8 (Wed Sep 09 2026)

#### 🚀 Enhancement

- Revert Android Asset Breaking Changes [#934](https://github.com/player-ui/player/pull/934) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 1.2.0-next.7 (Thu Sep 03 2026)

#### 🐛 Bug Fix

- Swiftuiplayer refactor [#947](https://github.com/player-ui/player/pull/947) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 1

- [@JunDangIntuit](https://github.com/JunDangIntuit)

---

# 1.2.0-next.6 (Thu Sep 03 2026)

#### 🐛 Bug Fix

- Isolate setTimeout bridge key as a shared constant [#948](https://github.com/player-ui/player/pull/948) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

#### Authors: 1

- Angela Villadiego ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

---

# 1.2.0-next.5 (Tue Sep 01 2026)

#### 🐛 Bug Fix

- Consolidates repeated string literal hook names into extensio [#946](https://github.com/player-ui/player/pull/946) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

#### Authors: 1

- Angela Villadiego ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

---

# 1.2.0-next.4 (Mon Aug 31 2026)

#### 🐛 Bug Fix

- Consolidate duplicated pluginName string literals into shared constants [#944](https://github.com/player-ui/player/pull/944) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

#### Authors: 1

- Angela Villadiego ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

---

# 1.2.0-next.3 (Wed Aug 26 2026)

#### 🐛 Bug Fix

- Re-run flaky tests up to 3 times on CI (iOS only) [#940](https://github.com/player-ui/player/pull/940) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 1

- [@JunDangIntuit](https://github.com/JunDangIntuit)

---

# 1.2.0-next.2 (Wed Aug 26 2026)

#### 🐛 Bug Fix

- Extract JS bridging keys into CoreJSKeys enum [#941](https://github.com/player-ui/player/pull/941) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

#### Authors: 1

- Angela Villadiego ([@AngelaVilladiego](https://github.com/AngelaVilladiego))

---

# 1.1.1-next.0 (Thu Aug 13 2026)

### Release Notes

#### XLR Docs ([#924](https://github.com/player-ui/player/pull/924))

Enhance XLR docs to document architecture and usage

#### first pass at core player docs ([#920](https://github.com/player-ui/player/pull/920))

Added docs for core player systems

---

#### 🐛 Bug Fix

- Set trackUpdateTime in Android MetricPlugin [#928](https://github.com/player-ui/player/pull/928) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- XLR Docs [#924](https://github.com/player-ui/player/pull/924) ([@KetanReddy](https://github.com/KetanReddy))
- iOS uses the same shared mocks as other platforms [#929](https://github.com/player-ui/player/pull/929) ([@KVSRoyal](https://github.com/KVSRoyal))
- Use Normal Executor For Docs Build As They Are Timing Out Frequently [#931](https://github.com/player-ui/player/pull/931) ([@KetanReddy](https://github.com/KetanReddy))
- first pass at core player docs [#920](https://github.com/player-ui/player/pull/920) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 3

- Chloe ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.1.0 (Thu Aug 06 2026)

### Release Notes

#### Add Docs around A2UI usage ([#910](https://github.com/player-ui/player/pull/910))

Add basic docs around how to use A2UI with Player

#### Misc A2UI Fixes ([#909](https://github.com/player-ui/player/pull/909))

Fix schema validations not firing (e.g when `required`/`regex`/`length`/`numeric`/`email` functions as Player validations)

#### Remove js-benchmarking from forked PR jobs ([#917](https://github.com/player-ui/player/pull/917))

Removes `js-benchmarking` job from forked PRs (they will never pass because forks don't have the require secrets).

#### No ios lint on main ([#915](https://github.com/player-ui/player/pull/915))

Wraps the CircleCI Lint step in a conditional block to run only when the pipeline is running on a non-main branch.

#### Start Adding Architecture Diagrams ([#902](https://github.com/player-ui/player/pull/902))

Add architecture diagrams to doc site for data change and render flows in player core. Raw mermaid files are available in docs/site/src/mermaid.

#### Input Agnostic Player and Native A2UI Support ([#866](https://github.com/player-ui/player/pull/866))

TBD

#### Stop Leaking Invalid Data After Forced Transition ([#904](https://github.com/player-ui/player/pull/904))

Stop invalid data from leaking into model with unrelated data sets after a forced navigation.

#### Update Android/iOS Managed Players to include `onStartedFlow` callback ([#896](https://github.com/player-ui/player/pull/896))

Brings the React Managed Player's onStartedFlow callback (added in #881) to iOS and Android. Consumers can now be notified when the managed player starts a flow, and receive the flow that was used to start it — without having to track it themselves. For performance, the callback hands back the in-memory flow String that was passed in, rather than reading it back out of Player (which would force a deserialization across the JS bridge).

---

#### 🚀 Enhancement

- Input Agnostic Player and Native A2UI Support [#866](https://github.com/player-ui/player/pull/866) ([@KetanReddy](https://github.com/KetanReddy))
- Update Android/iOS Managed Players to include `onStartedFlow` callback [#896](https://github.com/player-ui/player/pull/896) ([@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- Release main [#930](https://github.com/player-ui/player/pull/930) ([@intuit-svc](https://github.com/intuit-svc))
- Do not discard `undefined` matches when dedupeing [#926](https://github.com/player-ui/player/pull/926) ([@KVSRoyal](https://github.com/KVSRoyal))
- Bump rules_player to 2.6.7, regenerate Android ABI goldens [#927](https://github.com/player-ui/player/pull/927) ([@sugarmanz](https://github.com/sugarmanz))
- fix(async-node): preserve streamed async updates over stale hook results [#922](https://github.com/player-ui/player/pull/922) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- fix A2UI packages in storybook [#921](https://github.com/player-ui/player/pull/921) ([@KetanReddy](https://github.com/KetanReddy))
- Fix retain cycle and redundant task in managed player view model.next().clean [#919](https://github.com/player-ui/player/pull/919) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Update mock paths to fix flakey android build Null Pointer Exception [#911](https://github.com/player-ui/player/pull/911) ([@KetanReddy](https://github.com/KetanReddy))
- Add Docs around A2UI usage [#910](https://github.com/player-ui/player/pull/910) ([@KetanReddy](https://github.com/KetanReddy))
- Misc A2UI Fixes [#909](https://github.com/player-ui/player/pull/909) ([@KetanReddy](https://github.com/KetanReddy))
- Remove js-benchmarking from forked PR jobs [#917](https://github.com/player-ui/player/pull/917) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- No ios lint on main [#915](https://github.com/player-ui/player/pull/915) ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- Start Adding Architecture Diagrams [#902](https://github.com/player-ui/player/pull/902) ([@KetanReddy](https://github.com/KetanReddy))
- Use `rules_player`  2.6.6 [#906](https://github.com/player-ui/player/pull/906) ([@KVSRoyal](https://github.com/KVSRoyal))
- Run ios release after auto release [#900](https://github.com/player-ui/player/pull/900) ([@KVSRoyal](https://github.com/KVSRoyal))
- Core Plugins HBC Precompilation [#899](https://github.com/player-ui/player/pull/899) ([@brocollie08](https://github.com/brocollie08))
- Stop Leaking Invalid Data After Forced Transition [#904](https://github.com/player-ui/player/pull/904) ([@KetanReddy](https://github.com/KetanReddy))
- Automatically lint swift files in CI/CD, format on pre-commit [#854](https://github.com/player-ui/player/pull/854) ([@KVSRoyal](https://github.com/KVSRoyal))
- Log cold start time [#890](https://github.com/player-ui/player/pull/890) ([@KVSRoyal](https://github.com/KVSRoyal))
- Use `pnpm` with `husky` not `yarn` [#901](https://github.com/player-ui/player/pull/901) ([@KVSRoyal](https://github.com/KVSRoyal))
- Use `rules_player` 2.6.2 to get ios release notes [#898](https://github.com/player-ui/player/pull/898) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 7

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Angela Villadiego ([@AngelaVilladiego](https://github.com/AngelaVilladiego))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.1.0-next.5 (Mon Jul 20 2026)

#### 🐛 Bug Fix

- Run ios release after auto release [#900](https://github.com/player-ui/player/pull/900) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 1

- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.1.0-next.4 (Mon Jul 20 2026)

#### 🐛 Bug Fix

- Core Plugins HBC Precompilation [#899](https://github.com/player-ui/player/pull/899) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 1.1.0-next.2 (Thu Jul 16 2026)

### Release Notes

#### Stop Leaking Invalid Data After Forced Transition ([#904](https://github.com/player-ui/player/pull/904))

Stop invalid data from leaking into model with unrelated data sets after a forced navigation.

---

#### 🐛 Bug Fix

- Stop Leaking Invalid Data After Forced Transition [#904](https://github.com/player-ui/player/pull/904) ([@KetanReddy](https://github.com/KetanReddy))
- Automatically lint swift files in CI/CD, format on pre-commit [#854](https://github.com/player-ui/player/pull/854) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 2

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.1.0-next.1 (Thu Jul 09 2026)

#### 🐛 Bug Fix

- Log cold start time [#890](https://github.com/player-ui/player/pull/890) ([@KVSRoyal](https://github.com/KVSRoyal))
- Use `pnpm` with `husky` not `yarn` [#901](https://github.com/player-ui/player/pull/901) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 1

- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.1.0-next.0 (Mon Jul 06 2026)

### Release Notes

#### Update Android/iOS Managed Players to include `onStartedFlow` callback ([#896](https://github.com/player-ui/player/pull/896))

Brings the React Managed Player's onStartedFlow callback (added in #881) to iOS and Android. Consumers can now be notified when the managed player starts a flow, and receive the flow that was used to start it — without having to track it themselves. For performance, the callback hands back the in-memory flow String that was passed in, rather than reading it back out of Player (which would force a deserialization across the JS bridge).

---

#### 🚀 Enhancement

- Update Android/iOS Managed Players to include `onStartedFlow` callback [#896](https://github.com/player-ui/player/pull/896) ([@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- Use `rules_player` 2.6.2 to get ios release notes [#898](https://github.com/player-ui/player/pull/898) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 2

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 1.0.1 (Mon Jun 29 2026)

#### 🐛 Bug Fix

- Release main [#895](https://github.com/player-ui/player/pull/895) ([@intuit-svc](https://github.com/intuit-svc))
- Fix Android testutils publishing [#871](https://github.com/player-ui/player/pull/871) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 2

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)

---

# 1.0.0 (Mon Jun 29 2026)

### Release Notes

#### Player 1.0.0 ([#865](https://github.com/player-ui/player/pull/865))

Full release notes are available on the doc site

#### error controller ([#770](https://github.com/player-ui/player/pull/770))

### Error Controller

Player now has a built-in ErrorController, instantiated automatically when a flow starts and accessible via controllers.error on all platforms.

#### Core API

captureError(error) accepts any error implementing the PlayerErrorMetadata interface (type, optional severity, optional metadata). It fires the onError bail hook, writes to errorState in the data model, and navigates via errorTransitions. Returns true if the error was handled (hook bailed or an errorTransitions route was navigated), false if the flow was failed.

onError is a bail hook — returning true takes ownership of the error, preventing errorState from being written and navigation from occurring. Additional state inspection methods: getCurrentError(), getErrors(), clearErrors(), clearCurrentError().

#### Error Navigation

Flows can define errorTransitions at the node or flow level to route errors to dedicated error views instead of failing the flow:

{ "errorTransitions": { "render": "RENDER_ERROR_VIEW", "\*": "GENERIC_ERROR_VIEW" } }
Node-level takes precedence over flow-level. The "\*" wildcard matches any unhandled type.

#### Render-Time Error Capture

Capture asset render errors. Each platform provides an AssetRenderError / AssetRenderException with the failing asset id and full parent path in the error message

#### `ExternalStatePlugin` allows overrides ([#817](https://github.com/player-ui/player/pull/817))

### `ExternalActionPlugin` renamed to `ExternalStatePlugin` with new handler API

**The plugin has been renamed** from `ExternalActionPlugin` to `ExternalStatePlugin`. The name `ExternalState` better reflects what the plugin does — it handles `EXTERNAL` navigation states — and is now used consistently across all platforms.

**The handler API has changed.** Instead of a single function that receives all external states, you now provide an array of handlers. Each handler requires a `ref` (matching the external state's `ref` field) and a `handlerFunction`. An optional `match` object can be provided to match on additional state properties beyond `ref`. See docs site for full examples.

#### Handler matching and specificity

Handlers are matched against the external state using partial object matching on `ref` and any additional properties in `match`. When multiple handlers could match a state, the most specific one wins (the one with the most matching properties).

This allows you to register a general handler for a `ref` and a more specific one for a particular variant:

```typescript
new ExternalStatePlugin([
  // Matches any state with ref: "my-action"
  { ref: "my-action", handlerFunction: () => "default" },
  // Takes precedence when type: "special" is also present
  {
    ref: "my-action",
    match: { type: "special" },
    handlerFunction: () => "special",
  },
]);
```

#### Overriding handlers across plugins

Overriding handlers is now supported. When multiple `ExternalStatePlugin` instances register a handler for the same state, the **last registered handler wins**. A `debug` log is emitted when a handler is replaced, so you can tell when an override is happening.

To add more handlers after initial setup, register a new `ExternalStatePlugin` instance. Plugins are typically grouped together and easy to find by name. This makes it straightforward to determine the override order.

We considered allowing more handlers to be added to an `ExternalStatePlugin` after creation, however, this would make it more difficult to figure out the override order. So we do not support that.

#### Missing handlers

For now, If no handler matches an external state, the Player remains on that state and no transition occurs. Ensure every `EXTERNAL` state in your flow has a registered handler.

> [!NOTE]
> In a future release, unhandled external states will automatically report an error via the Error Controller.

#### Make AnyType Sendable ([#788](https://github.com/player-ui/player/pull/788))

### Breaking Change: `.anyArray` and `.anyDictionary` use `AnyType`

The `AnyType` enum now conforms to `Sendable` protocol and is concurrency-safe. This required removing all APIs that depended on the `Any` type:

```swift
// Before
case anyDictionary(data: [String: Any])
case anyArray(data: [Any])

// After
case anyDictionary(data: [String: AnyType])
case anyArray(data: [AnyType])
```

#### Migration

Use `AnyType` cases directly instead of converting from/to `Any`:

```swift
// Old (removed)
let anyType = AnyType.anyDictionary(data: ["key": "value"])
let anyArray = AnyType.anyArray(data: ["key", 2])

// New (Sendable-safe)
let anyType = AnyType.anyDictionary(data: ["key": .string(data: "value")])
let anyArray = AnyType.anyArray(data: [.string(data: "key"), .number(data: 2)])
```

### Breaking Change: `AnyType` will only decode `.unknownData` with `AnyTypeDecodingContext`

Users are required to provide `AnyTypeDecodingContext` when attempting to decode `anyArray` or `anyDictionary`. The decoder will throw if we need the context but one is not provided. As a side effect of this, `.unknownData` will only be returned when a context is provided. For example:

```swift
// Before, decoding data = "null"
let anyType = try? JSONDecoder() // no context
    .decode(AnyType.self, from: data) // This will return .unknownData

// After, decoding data = "null"
let anyType = try? JSONDecoder() // no context
    .decode(AnyType.self, from: data) // This will throw an error

let anyType = try? AnyTypeDecodingContext(rawData: data) // with context
            .inject(to: JSONDecoder())
            .decode(AnyType.self, from: data) // This will return .unknownData
```

### Breaking Change: `AnyTypeDecodingContext.objectFor` is no longer `public`.

All decoding of `AnyType` is now handled internally. So `AnyTypeDecodingContext.objectFor(path: [CodingKey]) throws -> Any` is no longer exposed to users.

### New Features

Added `as<T>(_:)` convenience method and `AnyType` (`anyDictionary`) subscripting for type-safe value extraction:

```swift
// Before
if case let .anyDictionary(myDict) = anyType,
    let title = myDict["title"] as? String {
    // Do a thing
}

// After
let title: String? = anyType["title"]?.as(String.self)
```

---

#### 💥 Breaking Change

- Player 1.0.0 [#865](https://github.com/player-ui/player/pull/865) ([@KetanReddy](https://github.com/KetanReddy) [@KVSRoyal](https://github.com/KVSRoyal) [@JunDangIntuit](https://github.com/JunDangIntuit) [@cehan-Chloe](https://github.com/cehan-Chloe) [@brocollie08](https://github.com/brocollie08) [@sugarmanz](https://github.com/sugarmanz))

#### 🐛 Bug Fix

- Release main [#894](https://github.com/player-ui/player/pull/894) ([@intuit-svc](https://github.com/intuit-svc))
- Update Module.bazel.lock [#893](https://github.com/player-ui/player/pull/893) ([@KetanReddy](https://github.com/KetanReddy))
- Release main [#892](https://github.com/player-ui/player/pull/892) ([@intuit-svc](https://github.com/intuit-svc))
- Migrate to Bazel 9 [#880](https://github.com/player-ui/player/pull/880) ([@KVSRoyal](https://github.com/KVSRoyal))
- Fix 1.0.0 Branch Issues [#889](https://github.com/player-ui/player/pull/889) ([@KetanReddy](https://github.com/KetanReddy))
- viewApply function for inflate API [#888](https://github.com/player-ui/player/pull/888) ([@brocollie08](https://github.com/brocollie08))
- move storybook icons dependency to correct BUILD file [#887](https://github.com/player-ui/player/pull/887) ([@tmarmer](https://github.com/tmarmer))
- Pass Started Flow Back via Managed Player [#881](https://github.com/player-ui/player/pull/881) ([@KetanReddy](https://github.com/KetanReddy))
- Handle `external-state` plugin errors with `ErrorController` [#868](https://github.com/player-ui/player/pull/868) ([@KVSRoyal](https://github.com/KVSRoyal) [@sugarmanz](https://github.com/sugarmanz))
- Revert the removal of clearExceptionHandler method [#869](https://github.com/player-ui/player/pull/869) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- [WIP] Android asset consolidation [#861](https://github.com/player-ui/player/pull/861) ([@brocollie08](https://github.com/brocollie08) [@sugarmanz](https://github.com/sugarmanz))
- iOS - cleanup unused methods [#864](https://github.com/player-ui/player/pull/864) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Sync with main on palyer 1 dot zero [#863](https://github.com/player-ui/player/pull/863) ([@intuit-svc](https://github.com/intuit-svc) [@JunDangIntuit](https://github.com/JunDangIntuit) [@sugarmanz](https://github.com/sugarmanz) [@justin-medeiros](https://github.com/justin-medeiros))
- error controller [#770](https://github.com/player-ui/player/pull/770) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@tmarmer](https://github.com/tmarmer))
- Tooling Major Changes [#860](https://github.com/player-ui/player/pull/860) ([@KetanReddy](https://github.com/KetanReddy) [@JunDangIntuit](https://github.com/JunDangIntuit) [@KVSRoyal](https://github.com/KVSRoyal))
- Remove unnecessary ios wrappers [#857](https://github.com/player-ui/player/pull/857) ([@KVSRoyal](https://github.com/KVSRoyal))
- Align Post Initialization Plugin Registration API [#834](https://github.com/player-ui/player/pull/834) ([@KetanReddy](https://github.com/KetanReddy))
- `ExternalStatePlugin` allows overrides [#817](https://github.com/player-ui/player/pull/817) ([@KVSRoyal](https://github.com/KVSRoyal))
- Fix Circular Dependencies [#840](https://github.com/player-ui/player/pull/840) ([@KetanReddy](https://github.com/KetanReddy))
- Return read only data model with CompletedState on JVM [#816](https://github.com/player-ui/player/pull/816) ([@KetanReddy](https://github.com/KetanReddy))
- Replace `sorted-array` dep with `fast-sort` dep [#818](https://github.com/player-ui/player/pull/818) ([@KVSRoyal](https://github.com/KVSRoyal))
- Drop CocoaPods support [#814](https://github.com/player-ui/player/pull/814) ([@KVSRoyal](https://github.com/KVSRoyal))
- Align FlowManager APIs across platforms [#805](https://github.com/player-ui/player/pull/805) ([@KVSRoyal](https://github.com/KVSRoyal))
- Make AnyType Sendable [#788](https://github.com/player-ui/player/pull/788) ([@JJ-Intuit](https://github.com/JJ-Intuit) [@KVSRoyal](https://github.com/KVSRoyal))
- iOS CompletedState includes a read-only data controller; omit `set` from core [#786](https://github.com/player-ui/player/pull/786) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 10

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Chloe ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Jeremy Jessup ([@JJ-Intuit](https://github.com/JJ-Intuit))
- Justin Medeiros ([@justin-medeiros](https://github.com/justin-medeiros))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 1.0.0-next.0 (Wed Jun 24 2026)

### Release Notes

#### Player 1.0.0 ([#865](https://github.com/player-ui/player/pull/865))

Full release notes are available on the doc site

#### error controller ([#770](https://github.com/player-ui/player/pull/770))

### Error Controller

Player now has a built-in ErrorController, instantiated automatically when a flow starts and accessible via controllers.error on all platforms.

#### Core API

captureError(error) accepts any error implementing the PlayerErrorMetadata interface (type, optional severity, optional metadata). It fires the onError bail hook, writes to errorState in the data model, and navigates via errorTransitions. Returns true if the error was handled (hook bailed or an errorTransitions route was navigated), false if the flow was failed.

onError is a bail hook — returning true takes ownership of the error, preventing errorState from being written and navigation from occurring. Additional state inspection methods: getCurrentError(), getErrors(), clearErrors(), clearCurrentError().

#### Error Navigation

Flows can define errorTransitions at the node or flow level to route errors to dedicated error views instead of failing the flow:

{ "errorTransitions": { "render": "RENDER_ERROR_VIEW", "\*": "GENERIC_ERROR_VIEW" } }
Node-level takes precedence over flow-level. The "\*" wildcard matches any unhandled type.

#### Render-Time Error Capture

Capture asset render errors. Each platform provides an AssetRenderError / AssetRenderException with the failing asset id and full parent path in the error message

#### `ExternalStatePlugin` allows overrides ([#817](https://github.com/player-ui/player/pull/817))

### `ExternalActionPlugin` renamed to `ExternalStatePlugin` with new handler API

**The plugin has been renamed** from `ExternalActionPlugin` to `ExternalStatePlugin`. The name `ExternalState` better reflects what the plugin does — it handles `EXTERNAL` navigation states — and is now used consistently across all platforms.

**The handler API has changed.** Instead of a single function that receives all external states, you now provide an array of handlers. Each handler requires a `ref` (matching the external state's `ref` field) and a `handlerFunction`. An optional `match` object can be provided to match on additional state properties beyond `ref`. See docs site for full examples.

#### Handler matching and specificity

Handlers are matched against the external state using partial object matching on `ref` and any additional properties in `match`. When multiple handlers could match a state, the most specific one wins (the one with the most matching properties).

This allows you to register a general handler for a `ref` and a more specific one for a particular variant:

```typescript
new ExternalStatePlugin([
  // Matches any state with ref: "my-action"
  { ref: "my-action", handlerFunction: () => "default" },
  // Takes precedence when type: "special" is also present
  {
    ref: "my-action",
    match: { type: "special" },
    handlerFunction: () => "special",
  },
]);
```

#### Overriding handlers across plugins

Overriding handlers is now supported. When multiple `ExternalStatePlugin` instances register a handler for the same state, the **last registered handler wins**. A `debug` log is emitted when a handler is replaced, so you can tell when an override is happening.

To add more handlers after initial setup, register a new `ExternalStatePlugin` instance. Plugins are typically grouped together and easy to find by name. This makes it straightforward to determine the override order.

We considered allowing more handlers to be added to an `ExternalStatePlugin` after creation, however, this would make it more difficult to figure out the override order. So we do not support that.

#### Missing handlers

For now, If no handler matches an external state, the Player remains on that state and no transition occurs. Ensure every `EXTERNAL` state in your flow has a registered handler.

> [!NOTE]
> In a future release, unhandled external states will automatically report an error via the Error Controller.

#### Make AnyType Sendable ([#788](https://github.com/player-ui/player/pull/788))

### Breaking Change: `.anyArray` and `.anyDictionary` use `AnyType`

The `AnyType` enum now conforms to `Sendable` protocol and is concurrency-safe. This required removing all APIs that depended on the `Any` type:

```swift
// Before
case anyDictionary(data: [String: Any])
case anyArray(data: [Any])

// After
case anyDictionary(data: [String: AnyType])
case anyArray(data: [AnyType])
```

#### Migration

Use `AnyType` cases directly instead of converting from/to `Any`:

```swift
// Old (removed)
let anyType = AnyType.anyDictionary(data: ["key": "value"])
let anyArray = AnyType.anyArray(data: ["key", 2])

// New (Sendable-safe)
let anyType = AnyType.anyDictionary(data: ["key": .string(data: "value")])
let anyArray = AnyType.anyArray(data: [.string(data: "key"), .number(data: 2)])
```

### Breaking Change: `AnyType` will only decode `.unknownData` with `AnyTypeDecodingContext`

Users are required to provide `AnyTypeDecodingContext` when attempting to decode `anyArray` or `anyDictionary`. The decoder will throw if we need the context but one is not provided. As a side effect of this, `.unknownData` will only be returned when a context is provided. For example:

```swift
// Before, decoding data = "null"
let anyType = try? JSONDecoder() // no context
    .decode(AnyType.self, from: data) // This will return .unknownData

// After, decoding data = "null"
let anyType = try? JSONDecoder() // no context
    .decode(AnyType.self, from: data) // This will throw an error

let anyType = try? AnyTypeDecodingContext(rawData: data) // with context
            .inject(to: JSONDecoder())
            .decode(AnyType.self, from: data) // This will return .unknownData
```

### Breaking Change: `AnyTypeDecodingContext.objectFor` is no longer `public`.

All decoding of `AnyType` is now handled internally. So `AnyTypeDecodingContext.objectFor(path: [CodingKey]) throws -> Any` is no longer exposed to users.

### New Features

Added `as<T>(_:)` convenience method and `AnyType` (`anyDictionary`) subscripting for type-safe value extraction:

```swift
// Before
if case let .anyDictionary(myDict) = anyType,
    let title = myDict["title"] as? String {
    // Do a thing
}

// After
let title: String? = anyType["title"]?.as(String.self)
```

---

#### 💥 Breaking Change

- Player 1.0.0 [#865](https://github.com/player-ui/player/pull/865) ([@KetanReddy](https://github.com/KetanReddy) [@KVSRoyal](https://github.com/KVSRoyal) [@JunDangIntuit](https://github.com/JunDangIntuit) [@cehan-Chloe](https://github.com/cehan-Chloe) [@brocollie08](https://github.com/brocollie08) [@sugarmanz](https://github.com/sugarmanz))

#### 🐛 Bug Fix

- Fix 1.0.0 Branch Issues [#889](https://github.com/player-ui/player/pull/889) ([@KetanReddy](https://github.com/KetanReddy))
- viewApply function for inflate API [#888](https://github.com/player-ui/player/pull/888) ([@brocollie08](https://github.com/brocollie08))
- Pass Started Flow Back via Managed Player [#881](https://github.com/player-ui/player/pull/881) ([@KetanReddy](https://github.com/KetanReddy))
- Handle `external-state` plugin errors with `ErrorController` [#868](https://github.com/player-ui/player/pull/868) ([@KVSRoyal](https://github.com/KVSRoyal) [@sugarmanz](https://github.com/sugarmanz))
- Revert the removal of clearExceptionHandler method [#869](https://github.com/player-ui/player/pull/869) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- [WIP] Android asset consolidation [#861](https://github.com/player-ui/player/pull/861) ([@brocollie08](https://github.com/brocollie08) [@sugarmanz](https://github.com/sugarmanz))
- iOS - cleanup unused methods [#864](https://github.com/player-ui/player/pull/864) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Sync with main on palyer 1 dot zero [#863](https://github.com/player-ui/player/pull/863) ([@intuit-svc](https://github.com/intuit-svc) [@JunDangIntuit](https://github.com/JunDangIntuit) [@sugarmanz](https://github.com/sugarmanz) [@justin-medeiros](https://github.com/justin-medeiros))
- error controller [#770](https://github.com/player-ui/player/pull/770) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@tmarmer](https://github.com/tmarmer))
- Tooling Major Changes [#860](https://github.com/player-ui/player/pull/860) ([@KetanReddy](https://github.com/KetanReddy) [@JunDangIntuit](https://github.com/JunDangIntuit) [@KVSRoyal](https://github.com/KVSRoyal))
- Remove unnecessary ios wrappers [#857](https://github.com/player-ui/player/pull/857) ([@KVSRoyal](https://github.com/KVSRoyal))
- Align Post Initialization Plugin Registration API [#834](https://github.com/player-ui/player/pull/834) ([@KetanReddy](https://github.com/KetanReddy))
- `ExternalStatePlugin` allows overrides [#817](https://github.com/player-ui/player/pull/817) ([@KVSRoyal](https://github.com/KVSRoyal))
- Fix Circular Dependencies [#840](https://github.com/player-ui/player/pull/840) ([@KetanReddy](https://github.com/KetanReddy))
- Return read only data model with CompletedState on JVM [#816](https://github.com/player-ui/player/pull/816) ([@KetanReddy](https://github.com/KetanReddy))
- Replace `sorted-array` dep with `fast-sort` dep [#818](https://github.com/player-ui/player/pull/818) ([@KVSRoyal](https://github.com/KVSRoyal))
- Drop CocoaPods support [#814](https://github.com/player-ui/player/pull/814) ([@KVSRoyal](https://github.com/KVSRoyal))
- Align FlowManager APIs across platforms [#805](https://github.com/player-ui/player/pull/805) ([@KVSRoyal](https://github.com/KVSRoyal))
- Make AnyType Sendable [#788](https://github.com/player-ui/player/pull/788) ([@JJ-Intuit](https://github.com/JJ-Intuit) [@KVSRoyal](https://github.com/KVSRoyal))
- iOS CompletedState includes a read-only data controller; omit `set` from core [#786](https://github.com/player-ui/player/pull/786) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 10

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Chloe ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Jeremy Jessup ([@JJ-Intuit](https://github.com/JJ-Intuit))
- Justin Medeiros ([@justin-medeiros](https://github.com/justin-medeiros))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.15.5-next.0 (Tue Jun 23 2026)

#### 🐛 Bug Fix

- move storybook icons dependency to correct BUILD file [#887](https://github.com/player-ui/player/pull/887) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.15.4 (Tue Jun 16 2026)

#### 🐛 Bug Fix

- Release main [#886](https://github.com/player-ui/player/pull/886) ([@intuit-svc](https://github.com/intuit-svc))
- Run release before bench_js to keep auto graduation working [#885](https://github.com/player-ui/player/pull/885) ([@sugarmanz](https://github.com/sugarmanz))
- Fix release failing when bench_js pushes baseline first [#883](https://github.com/player-ui/player/pull/883) ([@sugarmanz](https://github.com/sugarmanz))
- Release main [#882](https://github.com/player-ui/player/pull/882) ([@intuit-svc](https://github.com/intuit-svc))
- Fix Benchmark Updating on `main` [#877](https://github.com/player-ui/player/pull/877) ([@KetanReddy](https://github.com/KetanReddy))
- Update CI to Run Benchmark Comparisons and Persist Perf Data [#873](https://github.com/player-ui/player/pull/873) ([@KetanReddy](https://github.com/KetanReddy) [@sugarmanz](https://github.com/sugarmanz))
- Fixed: avoid destructive unload on ManagedPlayer onDisappear [#870](https://github.com/player-ui/player/pull/870) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Moved tapAndAssertElementAppears to AssetUITestCase [#867](https://github.com/player-ui/player/pull/867) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Propagate styles in composable asset [#835](https://github.com/player-ui/player/pull/835) ([@justin-medeiros](https://github.com/justin-medeiros))

#### Authors: 5

- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Justin Medeiros ([@justin-medeiros](https://github.com/justin-medeiros))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.15.4-next.2 (Tue Jun 16 2026)

#### 🐛 Bug Fix

- Run release before bench_js to keep auto graduation working [#885](https://github.com/player-ui/player/pull/885) ([@sugarmanz](https://github.com/sugarmanz))
- Fix release failing when bench_js pushes baseline first [#883](https://github.com/player-ui/player/pull/883) ([@sugarmanz](https://github.com/sugarmanz))
- Release main [#882](https://github.com/player-ui/player/pull/882) ([@intuit-svc](https://github.com/intuit-svc))
- Fix Benchmark Updating on `main` [#877](https://github.com/player-ui/player/pull/877) ([@KetanReddy](https://github.com/KetanReddy))
- Update CI to Run Benchmark Comparisons and Persist Perf Data [#873](https://github.com/player-ui/player/pull/873) ([@KetanReddy](https://github.com/KetanReddy) [@sugarmanz](https://github.com/sugarmanz))
- Fixed: avoid destructive unload on ManagedPlayer onDisappear [#870](https://github.com/player-ui/player/pull/870) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 4

- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.15.4-next.1 (Thu May 21 2026)

#### 🐛 Bug Fix

- Moved tapAndAssertElementAppears to AssetUITestCase [#867](https://github.com/player-ui/player/pull/867) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 1

- [@JunDangIntuit](https://github.com/JunDangIntuit)

---

# 0.15.4-next.0 (Wed Apr 29 2026)

#### 🐛 Bug Fix

- Propagate styles in composable asset [#835](https://github.com/player-ui/player/pull/835) ([@justin-medeiros](https://github.com/justin-medeiros))

#### Authors: 1

- Justin Medeiros ([@justin-medeiros](https://github.com/justin-medeiros))

---

# 0.15.3 (Tue Apr 28 2026)

### Release Notes

#### guard against async released exceptions when retrieving state ([#853](https://github.com/player-ui/player/pull/853))

Guard against released exceptions when retrieving state since we can turn that into a `ReleasedState`.

#### Fix HermesNode property access on released JSI objects ([#825](https://github.com/player-ui/player/pull/825))

Added a defensive guard in HermesNode so property reads on a released runtime/object fail safely by throwing a PlayerRuntimeException with context instead of a fatal native NPE.

Added regression tests:

- A deterministic unit test for “released JSI object property read”
- A small concurrency test that reads player.state while player.release() is happening

---

#### 🐛 Bug Fix

- Release main [#858](https://github.com/player-ui/player/pull/858) ([@intuit-svc](https://github.com/intuit-svc))
- guard against async released exceptions when retrieving state [#853](https://github.com/player-ui/player/pull/853) ([@sugarmanz](https://github.com/sugarmanz))
- Manage memory leak [#855](https://github.com/player-ui/player/pull/855) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Refactor stateType from String to NavigationFlowStateType enum [#850](https://github.com/player-ui/player/pull/850) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Add ios-review skill with iOS code conventions [#848](https://github.com/player-ui/player/pull/848) ([@KVSRoyal](https://github.com/KVSRoyal))
- Restore Xcode local development [#847](https://github.com/player-ui/player/pull/847) ([@KVSRoyal](https://github.com/KVSRoyal) [@spentacular](https://github.com/spentacular))
- fix: create ErrorState with error.message is undefined [#845](https://github.com/player-ui/player/pull/845) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Use Xcode 26.4.0 in CI/CD [#779](https://github.com/player-ui/player/pull/779) ([@KVSRoyal](https://github.com/KVSRoyal))
- Fix the memory leak for large payloads [#841](https://github.com/player-ui/player/pull/841) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Fix HermesNode property access on released JSI objects [#825](https://github.com/player-ui/player/pull/825) ([@kharrop](https://github.com/kharrop) [@brocollie08](https://github.com/brocollie08))

#### Authors: 8

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Chloe ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.3-next.3 (Tue Apr 28 2026)

### Release Notes

#### guard against async released exceptions when retrieving state ([#853](https://github.com/player-ui/player/pull/853))

Guard against released exceptions when retrieving state since we can turn that into a `ReleasedState`.

---

#### 🐛 Bug Fix

- guard against async released exceptions when retrieving state [#853](https://github.com/player-ui/player/pull/853) ([@sugarmanz](https://github.com/sugarmanz))
- Manage memory leak [#855](https://github.com/player-ui/player/pull/855) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 2

- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))

---

# 0.15.3-next.2 (Wed Apr 22 2026)

#### 🐛 Bug Fix

- Refactor stateType from String to NavigationFlowStateType enum [#850](https://github.com/player-ui/player/pull/850) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Add ios-review skill with iOS code conventions [#848](https://github.com/player-ui/player/pull/848) ([@KVSRoyal](https://github.com/KVSRoyal))
- Restore Xcode local development [#847](https://github.com/player-ui/player/pull/847) ([@KVSRoyal](https://github.com/KVSRoyal) [@spentacular](https://github.com/spentacular))

#### Authors: 3

- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.3-next.1 (Thu Apr 16 2026)

#### 🐛 Bug Fix

- fix: create ErrorState with error.message is undefined [#845](https://github.com/player-ui/player/pull/845) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Use Xcode 26.4.0 in CI/CD [#779](https://github.com/player-ui/player/pull/779) ([@KVSRoyal](https://github.com/KVSRoyal))
- Fix the memory leak for large payloads [#841](https://github.com/player-ui/player/pull/841) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 3

- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))

---

# 0.15.3-next.0 (Tue Apr 07 2026)

### Release Notes

#### Fix HermesNode property access on released JSI objects ([#825](https://github.com/player-ui/player/pull/825))

Added a defensive guard in HermesNode so property reads on a released runtime/object fail safely by throwing a PlayerRuntimeException with context instead of a fatal native NPE.

Added regression tests:

- A deterministic unit test for “released JSI object property read”
- A small concurrency test that reads player.state while player.release() is happening

---

#### 🐛 Bug Fix

- Fix HermesNode property access on released JSI objects [#825](https://github.com/player-ui/player/pull/825) ([@kharrop](https://github.com/kharrop) [@brocollie08](https://github.com/brocollie08))

#### Authors: 2

- [@brocollie08](https://github.com/brocollie08)
- Kelly Harrop ([@kharrop](https://github.com/kharrop))

---

# 0.15.2 (Mon Mar 30 2026)

### Release Notes

#### Use `workspace:^` for all internal workspace dependencies ([#804](https://github.com/player-ui/player/pull/804))

Update core/react packages to use use peer versions for all internal player dependencies.

---

#### 🐛 Bug Fix

- Release main [#833](https://github.com/player-ui/player/pull/833) ([@intuit-svc](https://github.com/intuit-svc))
- Refactor external action plugin [#832](https://github.com/player-ui/player/pull/832) ([@spentacular](https://github.com/spentacular))
- catch runtime released exceptions from lifecycle callbacks [#764](https://github.com/player-ui/player/pull/764) ([@sugarmanz](https://github.com/sugarmanz))
- Use `workspace:^` for all internal workspace dependencies [#804](https://github.com/player-ui/player/pull/804) ([@Copilot](https://github.com/Copilot) [@KetanReddy](https://github.com/KetanReddy) [@spentacular](https://github.com/spentacular))
- Cancel stale-map polyfill animation on page transition [#826](https://github.com/player-ui/player/pull/826) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Fix: Compose android view must launch on main thread [#820](https://github.com/player-ui/player/pull/820) ([@A1shK](https://github.com/A1shK) [@kharrop](https://github.com/kharrop))
- Removing docs-preview from forks [#824](https://github.com/player-ui/player/pull/824) ([@kharrop](https://github.com/kharrop))
- Add Claude Code GitHub Workflow [#822](https://github.com/player-ui/player/pull/822) ([@spentacular](https://github.com/spentacular))
- Use XLR pipeline for Common Types Plugin [#807](https://github.com/player-ui/player/pull/807) ([@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- Add CLAUDE.md with guidelines for reporting and reviewing pull requests [#827](https://github.com/player-ui/player/pull/827) ([@spentacular](https://github.com/spentacular))

#### Authors: 8

- [@A1shK](https://github.com/A1shK)
- [@Copilot](https://github.com/Copilot)
- [@intuit-svc](https://github.com/intuit-svc)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.2-next.3 (Mon Mar 30 2026)

### Release Notes

#### Use `workspace:^` for all internal workspace dependencies ([#804](https://github.com/player-ui/player/pull/804))

Update core/react packages to use use peer versions for all internal player dependencies.

---

#### 🐛 Bug Fix

- Refactor external action plugin [#832](https://github.com/player-ui/player/pull/832) ([@spentacular](https://github.com/spentacular))
- catch runtime released exceptions from lifecycle callbacks [#764](https://github.com/player-ui/player/pull/764) ([@sugarmanz](https://github.com/sugarmanz))
- Use `workspace:^` for all internal workspace dependencies [#804](https://github.com/player-ui/player/pull/804) ([@Copilot](https://github.com/Copilot) [@KetanReddy](https://github.com/KetanReddy) [@spentacular](https://github.com/spentacular))

#### Authors: 4

- [@Copilot](https://github.com/Copilot)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.2-next.2 (Thu Mar 19 2026)

#### 🐛 Bug Fix

- Cancel stale-map polyfill animation on page transition [#826](https://github.com/player-ui/player/pull/826) ([@cehan-Chloe](https://github.com/cehan-Chloe))

#### 📝 Documentation

- Add CLAUDE.md with guidelines for reporting and reviewing pull requests [#827](https://github.com/player-ui/player/pull/827) ([@spentacular](https://github.com/spentacular))

#### Authors: 2

- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.2-next.1 (Mon Mar 16 2026)

#### 🐛 Bug Fix

- Fix: Compose android view must launch on main thread [#820](https://github.com/player-ui/player/pull/820) ([@A1shK](https://github.com/A1shK) [@kharrop](https://github.com/kharrop))
- Removing docs-preview from forks [#824](https://github.com/player-ui/player/pull/824) ([@kharrop](https://github.com/kharrop))
- Add Claude Code GitHub Workflow [#822](https://github.com/player-ui/player/pull/822) ([@spentacular](https://github.com/spentacular))

#### Authors: 3

- [@A1shK](https://github.com/A1shK)
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.1 (Mon Mar 16 2026)

#### 🐛 Bug Fix

- Release main [#823](https://github.com/player-ui/player/pull/823) ([@intuit-svc](https://github.com/intuit-svc))
- Add beforeTransition hook to Flow and parity test [iOS] [#803](https://github.com/player-ui/player/pull/803) ([@bsatyani](https://github.com/bsatyani) [@spentacular](https://github.com/spentacular))
- Fix flaky tests in ManagedPlayerUITest [#813](https://github.com/player-ui/player/pull/813) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- fix autoscroll issue due to stale scrollableMap [#815](https://github.com/player-ui/player/pull/815) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- HBC [#808](https://github.com/player-ui/player/pull/808) ([@sugarmanz](https://github.com/sugarmanz) [@brocollie08](https://github.com/brocollie08))
- CI: Consolidate Test/Coverage Steps for JS/JVM targets [#810](https://github.com/player-ui/player/pull/810) ([@KetanReddy](https://github.com/KetanReddy))
- Updated CollectionAsset to render the label [#811](https://github.com/player-ui/player/pull/811) ([@JunDangIntuit](https://github.com/JunDangIntuit))
- Snapshot API nested list recursive processing [#809](https://github.com/player-ui/player/pull/809) ([@brocollie08](https://github.com/brocollie08))
- Publicize Node.snapshot API [#806](https://github.com/player-ui/player/pull/806) ([@brocollie08](https://github.com/brocollie08))
- Cleanup Managed Player tests and remove async act [#795](https://github.com/player-ui/player/pull/795) ([@spentacular](https://github.com/spentacular))
- Add Player Base Image for Codespaces [#800](https://github.com/player-ui/player/pull/800) ([@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- Add guide to creating a CLI Preset [#801](https://github.com/player-ui/player/pull/801) ([@KVSRoyal](https://github.com/KVSRoyal))
- Document guide to writing DSL Plugin and Player CLI Plugin [#792](https://github.com/player-ui/player/pull/792) ([@KVSRoyal](https://github.com/KVSRoyal))
- Document `PlayerLanguageService` [#787](https://github.com/player-ui/player/pull/787) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 9

- [@brocollie08](https://github.com/brocollie08)
- [@bsatyani](https://github.com/bsatyani)
- [@intuit-svc](https://github.com/intuit-svc)
- [@JunDangIntuit](https://github.com/JunDangIntuit)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.1-next.6 (Mon Mar 16 2026)

#### 🐛 Bug Fix

- Add beforeTransition hook to Flow and parity test [iOS] [#803](https://github.com/player-ui/player/pull/803) ([@bsatyani](https://github.com/bsatyani) [@spentacular](https://github.com/spentacular))

#### Authors: 2

- [@bsatyani](https://github.com/bsatyani)
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.1-next.5 (Mon Mar 16 2026)

#### 🐛 Bug Fix

- Fix flaky tests in ManagedPlayerUITest [#813](https://github.com/player-ui/player/pull/813) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 1

- [@JunDangIntuit](https://github.com/JunDangIntuit)

---

# 0.15.1-next.4 (Fri Mar 13 2026)

#### 🐛 Bug Fix

- fix autoscroll issue due to stale scrollableMap [#815](https://github.com/player-ui/player/pull/815) ([@cehan-Chloe](https://github.com/cehan-Chloe))

#### Authors: 1

- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))

---

# 0.15.1-next.3 (Thu Mar 12 2026)

#### 🐛 Bug Fix

- HBC [#808](https://github.com/player-ui/player/pull/808) ([@sugarmanz](https://github.com/sugarmanz) [@brocollie08](https://github.com/brocollie08))
- CI: Consolidate Test/Coverage Steps for JS/JVM targets [#810](https://github.com/player-ui/player/pull/810) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 3

- [@brocollie08](https://github.com/brocollie08)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.15.1-next.2 (Tue Mar 10 2026)

#### 🐛 Bug Fix

- Updated CollectionAsset to render the label [#811](https://github.com/player-ui/player/pull/811) ([@JunDangIntuit](https://github.com/JunDangIntuit))

#### Authors: 1

- [@JunDangIntuit](https://github.com/JunDangIntuit)

---

# 0.15.1-next.1 (Wed Mar 04 2026)

#### 🐛 Bug Fix

- Snapshot API nested list recursive processing [#809](https://github.com/player-ui/player/pull/809) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.15.1-next.0 (Wed Feb 25 2026)

#### 🐛 Bug Fix

- Publicize Node.snapshot API [#806](https://github.com/player-ui/player/pull/806) ([@brocollie08](https://github.com/brocollie08))
- Cleanup Managed Player tests and remove async act [#795](https://github.com/player-ui/player/pull/795) ([@spentacular](https://github.com/spentacular))
- Add Player Base Image for Codespaces [#800](https://github.com/player-ui/player/pull/800) ([@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- Add guide to creating a CLI Preset [#801](https://github.com/player-ui/player/pull/801) ([@KVSRoyal](https://github.com/KVSRoyal))
- Document guide to writing DSL Plugin and Player CLI Plugin [#792](https://github.com/player-ui/player/pull/792) ([@KVSRoyal](https://github.com/KVSRoyal))
- Document `PlayerLanguageService` [#787](https://github.com/player-ui/player/pull/787) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 4

- [@brocollie08](https://github.com/brocollie08)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.15.0 (Tue Feb 10 2026)

### Release Notes

#### Remove async node tracking from core and rely on node-based caching ([#777](https://github.com/player-ui/player/pull/777))

- Remove async node references from player core resolver.
- Allow the resolver to update using node changes instead of just data changes
- Add `markAsChanged` function to the `ViewController` to support triggering updates caused by node changes.
- Update `AsyncNodePlugin` and `AsyncNodePluginPlugin` to make use of the above.
- Fixed a bug causing assets loaded using the `AsyncNodePlugin` to crash on android

#### Expand Docs on Using XLRs for Validations ([#784](https://github.com/player-ui/player/pull/784))

Docs: Expanded content validation Docs

#### Remove chakra/emotion and unused Storybook components ([#776](https://github.com/player-ui/player/pull/776))

- Remove Chakra/Emotion dependencies in Storybook.

#### feat(storybook): upgrade to version 10.1.4 ([#767](https://github.com/player-ui/player/pull/767))

Upgraded Storybook from version `7.6.10` to latest `10.1.4`. Also fixed broken images within stories and initial value for dark mode for the editors.

#### Add Back in Stamping for JavaScript Builds ([#761](https://github.com/player-ui/player/pull/761))

Fix stamping in core/react builds for Player version and commit used to build the bundle

#### Markdown handle empty ([#752](https://github.com/player-ui/player/pull/752))

Add option to provide a handler for when where nothing is returned from the markdown mapping.

#### Maintainance: Dependency Updates ([#745](https://github.com/player-ui/player/pull/745))

Minor dependency updates to address security bulletins

---

#### 🚀 Enhancement

- add asset render errors to each platform [#765](https://github.com/player-ui/player/pull/765) ([@tmarmer](https://github.com/tmarmer))
- feat(storybook): upgrade to version 10.1.4 [#767](https://github.com/player-ui/player/pull/767) ([@dtychshenko](https://github.com/dtychshenko))
- Markdown handle empty [#752](https://github.com/player-ui/player/pull/752) ([@shahabdsh](https://github.com/shahabdsh) [@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- Release main [#799](https://github.com/player-ui/player/pull/799) ([@intuit-svc](https://github.com/intuit-svc))
- fix ios player not detecting view change when same flow reloads [#796](https://github.com/player-ui/player/pull/796) ([@nancywu1](https://github.com/nancywu1))
- Fix: CI Timeout During Docs Build [#794](https://github.com/player-ui/player/pull/794) ([@kharrop](https://github.com/kharrop))
- Remove async node tracking from core and rely on node-based caching [#777](https://github.com/player-ui/player/pull/777) ([@tmarmer](https://github.com/tmarmer))
- Expand Docs on Using XLRs for Validations [#784](https://github.com/player-ui/player/pull/784) ([@KetanReddy](https://github.com/KetanReddy) [@kharrop](https://github.com/kharrop))
- Remove chakra/emotion and unused Storybook components [#776](https://github.com/player-ui/player/pull/776) ([@KetanReddy](https://github.com/KetanReddy))
- fix tests with broken context mocks in android/player [#774](https://github.com/player-ui/player/pull/774) ([@tmarmer](https://github.com/tmarmer))
- fix(react-player): expose viewUpdateSubscription to render alt comp's [#762](https://github.com/player-ui/player/pull/762) ([@dtychshenko](https://github.com/dtychshenko))
- Add Back in Stamping for JavaScript Builds [#761](https://github.com/player-ui/player/pull/761) ([@KetanReddy](https://github.com/KetanReddy))
- Turn verbose back on for publishing while pipeline is unstable [#759](https://github.com/player-ui/player/pull/759) ([@KetanReddy](https://github.com/KetanReddy))
- Set timeout of publish stage to 40m [#758](https://github.com/player-ui/player/pull/758) ([@KetanReddy](https://github.com/KetanReddy))
- add full checkout for both stages and remove all contribs from auto [#757](https://github.com/player-ui/player/pull/757) ([@spentacular](https://github.com/spentacular))
- fix circle checkout to not use blobless [#756](https://github.com/player-ui/player/pull/756) ([@spentacular](https://github.com/spentacular))
- Maintainance: Dependency Updates [#745](https://github.com/player-ui/player/pull/745) ([@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- Docs: Plugin Architecture/Hooks + Landing Page Fix [#780](https://github.com/player-ui/player/pull/780) ([@kharrop](https://github.com/kharrop))

#### Authors: 8

- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Dmitriy Tychshenko ([@dtychshenko](https://github.com/dtychshenko))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Shahab Deljoo ([@shahabdsh](https://github.com/shahabdsh))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.15.0-next.8 (Tue Feb 10 2026)

#### 🐛 Bug Fix

- fix ios player not detecting view change when same flow reloads [#796](https://github.com/player-ui/player/pull/796) ([@nancywu1](https://github.com/nancywu1))

#### Authors: 1

- [@nancywu1](https://github.com/nancywu1)

---

# 0.15.0-next.7 (Tue Feb 03 2026)

#### 🐛 Bug Fix

- Fix: CI Timeout During Docs Build [#794](https://github.com/player-ui/player/pull/794) ([@kharrop](https://github.com/kharrop))

#### Authors: 1

- Kelly Harrop ([@kharrop](https://github.com/kharrop))

---

# 0.15.0-next.6 (Thu Jan 29 2026)

### Release Notes

#### Remove async node tracking from core and rely on node-based caching ([#777](https://github.com/player-ui/player/pull/777))

- Remove async node references from player core resolver.
- Allow the resolver to update using node changes instead of just data changes
- Add `markAsChanged` function to the `ViewController` to support triggering updates caused by node changes.
- Update `AsyncNodePlugin` and `AsyncNodePluginPlugin` to make use of the above.
- Fixed a bug causing assets loaded using the `AsyncNodePlugin` to crash on android

---

#### 🐛 Bug Fix

- Remove async node tracking from core and rely on node-based caching [#777](https://github.com/player-ui/player/pull/777) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.15.0-next.5 (Thu Jan 29 2026)

### Release Notes

#### Expand Docs on Using XLRs for Validations ([#784](https://github.com/player-ui/player/pull/784))

Docs: Expanded content validation Docs

---

#### 🐛 Bug Fix

- Expand Docs on Using XLRs for Validations [#784](https://github.com/player-ui/player/pull/784) ([@KetanReddy](https://github.com/KetanReddy) [@kharrop](https://github.com/kharrop))

#### 📝 Documentation

- Docs: Plugin Architecture/Hooks + Landing Page Fix [#780](https://github.com/player-ui/player/pull/780) ([@kharrop](https://github.com/kharrop))

#### Authors: 2

- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.15.0-next.4 (Fri Jan 16 2026)

### Release Notes

#### Remove chakra/emotion and unused Storybook components ([#776](https://github.com/player-ui/player/pull/776))

- Remove Chakra/Emotion dependencies in Storybook.

---

#### 🚀 Enhancement

- add asset render errors to each platform [#765](https://github.com/player-ui/player/pull/765) ([@tmarmer](https://github.com/tmarmer))

#### 🐛 Bug Fix

- Remove chakra/emotion and unused Storybook components [#776](https://github.com/player-ui/player/pull/776) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.15.0-next.3 (Sun Dec 21 2025)

### Release Notes

#### feat(storybook): upgrade to version 10.1.4 ([#767](https://github.com/player-ui/player/pull/767))

Upgraded Storybook from version `7.6.10` to latest `10.1.4`. Also fixed broken images within stories and initial value for dark mode for the editors.

---

#### 🚀 Enhancement

- feat(storybook): upgrade to version 10.1.4 [#767](https://github.com/player-ui/player/pull/767) ([@dtychshenko](https://github.com/dtychshenko))

#### 🐛 Bug Fix

- fix tests with broken context mocks in android/player [#774](https://github.com/player-ui/player/pull/774) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 2

- Dmitriy Tychshenko ([@dtychshenko](https://github.com/dtychshenko))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.15.0-next.2 (Mon Dec 01 2025)

#### 🐛 Bug Fix

- fix(react-player): expose viewUpdateSubscription to render alt comp's [#762](https://github.com/player-ui/player/pull/762) ([@dtychshenko](https://github.com/dtychshenko))

#### Authors: 1

- Dmitriy Tychshenko ([@dtychshenko](https://github.com/dtychshenko))

---

# 0.15.0-next.1 (Fri Nov 21 2025)

### Release Notes

#### Add Back in Stamping for JavaScript Builds ([#761](https://github.com/player-ui/player/pull/761))

Fix stamping in core/react builds for Player version and commit used to build the bundle

---

#### 🐛 Bug Fix

- Add Back in Stamping for JavaScript Builds [#761](https://github.com/player-ui/player/pull/761) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 1

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.15.0-next.0 (Thu Nov 13 2025)

### Release Notes

#### Markdown handle empty ([#752](https://github.com/player-ui/player/pull/752))

Add option to provide a handler for when where nothing is returned from the markdown mapping.

#### Maintainance: Dependency Updates ([#745](https://github.com/player-ui/player/pull/745))

Minor dependency updates to address security bulletins

---

#### 🚀 Enhancement

- Markdown handle empty [#752](https://github.com/player-ui/player/pull/752) ([@shahabdsh](https://github.com/shahabdsh) [@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- Turn verbose back on for publishing while pipeline is unstable [#759](https://github.com/player-ui/player/pull/759) ([@KetanReddy](https://github.com/KetanReddy))
- Set timeout of publish stage to 40m [#758](https://github.com/player-ui/player/pull/758) ([@KetanReddy](https://github.com/KetanReddy))
- add full checkout for both stages and remove all contribs from auto [#757](https://github.com/player-ui/player/pull/757) ([@spentacular](https://github.com/spentacular))
- fix circle checkout to not use blobless [#756](https://github.com/player-ui/player/pull/756) ([@spentacular](https://github.com/spentacular))
- Maintainance: Dependency Updates [#745](https://github.com/player-ui/player/pull/745) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 3

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Shahab Deljoo ([@shahabdsh](https://github.com/shahabdsh))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.14.1 (Mon Nov 03 2025)

### Release Notes

#### iOS ManagedPlayer only call unload in loading state ([#749](https://github.com/player-ui/player/pull/749))

#### iOS Managed Player fix for SwiftuiPlayer's context unload being called in loaded state

- Fix: Only call context.unload if we are in a loading state not when its in loaded state

#### refactor: replace default exports with named exports ([#732](https://github.com/player-ui/player/pull/732))

All default exports have been replaced with named exports across core packages, plugins, and React components.

Affected packages:

- `@player-ui/make-flow`: identify function
- `@player-ui/partial-match-registry`: createObjectMatcher function
- `@player-ui/player`: Logger classes and view plugins
- `@player-ui/react`: ReactPlayer component and OnUpdatePlugin
- `@player-ui/metrics-plugin`: MetricsCorePlugin class
- `@player-ui/auto-scroll-manager-plugin-react`: scrollIntoViewWithOffset

#### Fix Broken Links in Doc Site ([#737](https://github.com/player-ui/player/pull/737))

Fix a handful of broken links on the doc site

#### Codecov Bundle Analysis for JS Targets ([#736](https://github.com/player-ui/player/pull/736))

Upload JS bundle size analysis to codecov

#### Adding docs-preview workflow, Canary release PR comments ([#720](https://github.com/player-ui/player/pull/720))

This PR contains a few docs-related quality of life improvements, details below:

- Adds a **pr-comment workflow** that supports command-triggered PR comments - including: `/canary`, `/docs`
- Adds a **docs preview workflow** that is triggered when a collaborator adds a comment including `/docs`, similar to our `/canary` workflow. This workflow will push static docs files to https://github.com/player-ui/player-ui.github.io and publish a URL that includes PR docs changes.
- Adds a **pr-closed workflow** that will run when a PR is either closed manually or merged, which will automatically clean up the pr folder in the https://github.com/player-ui/player-ui.github.io. This workflow can be expanded on in the future if needed.
- Adds a PR comment that includes Canary release information after the "/canary" workflow is done and a new release becomes available, making it more clear to users which version is tied to when the command was run.
- Updated full release job to be dependent on docs build success
- Updated maybe_release to depend on android tests as well

#### export soloader from hermes ([#733](https://github.com/player-ui/player/pull/733))

Export `com.facebook.soloader:soloader` from `hermes` artifacts

#### replace parallel hook with series hook in async node ([#718](https://github.com/player-ui/player/pull/718))

- make the `onAsyncNode` hook of `AsyncNodePlugin` an `AsyncSeriesBailHook` to allow taps to return `undefined` in order to skip resolving the node.
- Remove `asyncNode` hook from `AsyncNodePluginPlugin` because it never gets called or tapped.

#### allow for arrays of expressions in reference action asset dsl ([#726](https://github.com/player-ui/player/pull/726))

- Extend type on `Action` dsl component props to allow for `exp` to be an array of expressions.

#### fix caching issues with resolved async nodes. ([#716](https://github.com/player-ui/player/pull/716))

- fix an issue where resolving async nodes directly would sometimes not track correctly for the purpose of invalidating the cache.

---

#### 🐛 Bug Fix

- Release main [#751](https://github.com/player-ui/player/pull/751) ([@intuit-svc](https://github.com/intuit-svc))
- iOS ManagedPlayer only call unload in loading state [#749](https://github.com/player-ui/player/pull/749) ([@nancywu1](https://github.com/nancywu1))
- enable logs during cache check for android tests [#747](https://github.com/player-ui/player/pull/747) ([@sugarmanz](https://github.com/sugarmanz))
- Improve PNPM security for installing packages [#729](https://github.com/player-ui/player/pull/729) ([@spentacular](https://github.com/spentacular) [@KetanReddy](https://github.com/KetanReddy) [@KVSRoyal](https://github.com/KVSRoyal))
- refactor: replace default exports with named exports [#732](https://github.com/player-ui/player/pull/732) ([@dtychshenko](https://github.com/dtychshenko))
- Add docs for consuming Swift package [#739](https://github.com/player-ui/player/pull/739) ([@KVSRoyal](https://github.com/KVSRoyal))
- Update codeowners [#743](https://github.com/player-ui/player/pull/743) ([@spentacular](https://github.com/spentacular))
- Lowercase URLs for docs preview [#741](https://github.com/player-ui/player/pull/741) ([@KVSRoyal](https://github.com/KVSRoyal))
- Codecov Bundle Analysis for JS Targets [#736](https://github.com/player-ui/player/pull/736) ([@KetanReddy](https://github.com/KetanReddy))
- Adding docs-preview workflow, Canary release PR comments [#720](https://github.com/player-ui/player/pull/720) ([@kharrop](https://github.com/kharrop))
- add asyncnodeplugin to podspec and package.swift [#734](https://github.com/player-ui/player/pull/734) ([@nancywu1](https://github.com/nancywu1) [@spentacular](https://github.com/spentacular))
- export soloader from hermes [#733](https://github.com/player-ui/player/pull/733) ([@sugarmanz](https://github.com/sugarmanz))
- replace parallel hook with series hook in async node [#718](https://github.com/player-ui/player/pull/718) ([@tmarmer](https://github.com/tmarmer))
- allow for arrays of expressions in reference action asset dsl [#726](https://github.com/player-ui/player/pull/726) ([@tmarmer](https://github.com/tmarmer))
- fix caching issues with resolved async nodes. [#716](https://github.com/player-ui/player/pull/716) ([@tmarmer](https://github.com/tmarmer))

#### 📝 Documentation

- Fix Broken Links in Doc Site [#737](https://github.com/player-ui/player/pull/737) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 9

- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Dmitriy Tychshenko ([@dtychshenko](https://github.com/dtychshenko))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.14.1-next.7 (Mon Nov 03 2025)

### Release Notes

#### iOS ManagedPlayer only call unload in loading state ([#749](https://github.com/player-ui/player/pull/749))

#### iOS Managed Player fix for SwiftuiPlayer's context unload being called in loaded state

- Fix: Only call context.unload if we are in a loading state not when its in loaded state

#### refactor: replace default exports with named exports ([#732](https://github.com/player-ui/player/pull/732))

All default exports have been replaced with named exports across core packages, plugins, and React components.

Affected packages:

- `@player-ui/make-flow`: identify function
- `@player-ui/partial-match-registry`: createObjectMatcher function
- `@player-ui/player`: Logger classes and view plugins
- `@player-ui/react`: ReactPlayer component and OnUpdatePlugin
- `@player-ui/metrics-plugin`: MetricsCorePlugin class
- `@player-ui/auto-scroll-manager-plugin-react`: scrollIntoViewWithOffset

---

#### 🐛 Bug Fix

- iOS ManagedPlayer only call unload in loading state [#749](https://github.com/player-ui/player/pull/749) ([@nancywu1](https://github.com/nancywu1))
- enable logs during cache check for android tests [#747](https://github.com/player-ui/player/pull/747) ([@sugarmanz](https://github.com/sugarmanz))
- Improve PNPM security for installing packages [#729](https://github.com/player-ui/player/pull/729) ([@spentacular](https://github.com/spentacular) [@KetanReddy](https://github.com/KetanReddy) [@KVSRoyal](https://github.com/KVSRoyal))
- refactor: replace default exports with named exports [#732](https://github.com/player-ui/player/pull/732) ([@dtychshenko](https://github.com/dtychshenko))

#### Authors: 6

- [@nancywu1](https://github.com/nancywu1)
- Dmitriy Tychshenko ([@dtychshenko](https://github.com/dtychshenko))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.14.1-next.4 (Fri Oct 24 2025)

#### 🐛 Bug Fix

- add asyncnodeplugin to podspec and package.swift [#734](https://github.com/player-ui/player/pull/734) ([@nancywu1](https://github.com/nancywu1) [@spentacular](https://github.com/spentacular))

#### Authors: 2

- [@nancywu1](https://github.com/nancywu1)
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.14.1-next.3 (Thu Oct 23 2025)

### Release Notes

#### export soloader from hermes ([#733](https://github.com/player-ui/player/pull/733))

Export `com.facebook.soloader:soloader` from `hermes` artifacts

---

#### 🐛 Bug Fix

- export soloader from hermes [#733](https://github.com/player-ui/player/pull/733) ([@sugarmanz](https://github.com/sugarmanz))

#### Authors: 1

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))

---

# 0.14.1-next.2 (Thu Oct 16 2025)

### Release Notes

#### replace parallel hook with series hook in async node ([#718](https://github.com/player-ui/player/pull/718))

- make the `onAsyncNode` hook of `AsyncNodePlugin` an `AsyncSeriesBailHook` to allow taps to return `undefined` in order to skip resolving the node.
- Remove `asyncNode` hook from `AsyncNodePluginPlugin` because it never gets called or tapped.

---

#### 🐛 Bug Fix

- replace parallel hook with series hook in async node [#718](https://github.com/player-ui/player/pull/718) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.14.1-next.1 (Wed Oct 08 2025)

### Release Notes

#### allow for arrays of expressions in reference action asset dsl ([#726](https://github.com/player-ui/player/pull/726))

- Extend type on `Action` dsl component props to allow for `exp` to be an array of expressions.

---

#### 🐛 Bug Fix

- allow for arrays of expressions in reference action asset dsl [#726](https://github.com/player-ui/player/pull/726) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.14.1-next.0 (Fri Oct 03 2025)

### Release Notes

#### fix caching issues with resolved async nodes. ([#716](https://github.com/player-ui/player/pull/716))

- fix an issue where resolving async nodes directly would sometimes not track correctly for the purpose of invalidating the cache.

---

#### 🐛 Bug Fix

- fix caching issues with resolved async nodes. [#716](https://github.com/player-ui/player/pull/716) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.14.0 (Mon Sep 15 2025)

### Release Notes

#### Remove support for J2V8 on Android ([#712](https://github.com/player-ui/player/pull/712))

With the [Android 15 16 KB page size requirement](https://android-developers.googleblog.com/2025/05/prepare-play-apps-for-devices-with-16kb-page-size.html), Android Player is dropping support for [J2V8](https://github.com/eclipsesource/J2V8) as it fails to meet those requirements. It will no longer be a transitive dependency, requiring the desired runtime module to be declared explicitly as a dependency of the app.

For example, [Hermes](https://github.com/facebook/hermes) is now the recommended runtime for Android Player use cases, and can be configured simply via including the dependency:

```kotlin
dependencies {
    implementation("com.intuit.playerui", "hermes-android", $PLAYER_VERSION)
}
```

#### add asyncNodePosition to createAsyncTransform options ([#714](https://github.com/player-ui/player/pull/714))

- Added `asyncNodePosition` as an option to `createAsyncTransform`. This lets user choose if the generated async node goes to the top or bottom of the generated multi-node.

#### update createAsyncTransform to allow for different node types ([#708](https://github.com/player-ui/player/pull/708))

- Update the `createAsyncTransform` util to consider different incoming node types coming from `getNestedAsset` option. Originally, this assumed that it would always be an `asset` node type and would asset-wrap the node, but to allow for some additional flexibility, the following rules are applied:
  - Asset nodes and Applicability nodes with a value that is an asset node get asset wrapped like before.
  - multi-nodes have their values spread into the initialized multi-node to keep the structure flat
  - everything else gets added to the initialized multi-node as-is.

#### Migrate to Bazel 8 ([#700](https://github.com/player-ui/player/pull/700))

- Update to Bazel 8
- Android SDK/NDK now only needed for Android targets
  - Applicable to CI and local development
- Coverage for JVM modules
- Updated `just` commands and documentation

#### improve async node flattening and apply resolver cache to async nodes ([#694](https://github.com/player-ui/player/pull/694))

- Simplify async node flattening to just check for multi-nodes inside multi-nodes after async nodes are resolved.
- Introduce async node id cache in the resolver to allow async nodes to be marked as dirty and limit scope of resolver update to the specific node and use cache for the rest of the update.

#### support boolean values in binding queries ([#703](https://github.com/player-ui/player/pull/703))

- Update binding parser to allow for boolean value nodes
- Only use boolean values in query values as parts of the path should always be strings or numbers

---

#### 🚀 Enhancement

- Remove support for J2V8 on Android [#712](https://github.com/player-ui/player/pull/712) ([@sugarmanz](https://github.com/sugarmanz))
- improve async node flattening and apply resolver cache to async nodes [#694](https://github.com/player-ui/player/pull/694) ([@tmarmer](https://github.com/tmarmer))

#### 🐛 Bug Fix

- Release main [#722](https://github.com/player-ui/player/pull/722) ([@intuit-svc](https://github.com/intuit-svc))
- Release main [#721](https://github.com/player-ui/player/pull/721) ([@intuit-svc](https://github.com/intuit-svc))
- add asyncNodePosition to createAsyncTransform options [#714](https://github.com/player-ui/player/pull/714) ([@tmarmer](https://github.com/tmarmer))
- Fix Android publishing [#715](https://github.com/player-ui/player/pull/715) ([@sugarmanz](https://github.com/sugarmanz))
- Docs: Adding pages for complexity and metrics plugins, fixing redirects, restoring getting-started content [#707](https://github.com/player-ui/player/pull/707) ([@kharrop](https://github.com/kharrop))
- update createAsyncTransform to allow for different node types [#708](https://github.com/player-ui/player/pull/708) ([@tmarmer](https://github.com/tmarmer))
- Migrate to Bazel 8 [#700](https://github.com/player-ui/player/pull/700) ([@sugarmanz](https://github.com/sugarmanz) [@KetanReddy](https://github.com/KetanReddy) [@KVSRoyal](https://github.com/KVSRoyal))
- Document common iOS Cache error and how to fix it [#706](https://github.com/player-ui/player/pull/706) ([@KVSRoyal](https://github.com/KVSRoyal))
- support boolean values in binding queries [#703](https://github.com/player-ui/player/pull/703) ([@tmarmer](https://github.com/tmarmer))

#### ⚠️ Pushed to `main`

- fix docs build ([@sugarmanz](https://github.com/sugarmanz))

#### 📝 Documentation

- Supplement Android + JVM platform documentation [#719](https://github.com/player-ui/player/pull/719) ([@sugarmanz](https://github.com/sugarmanz))

#### Authors: 6

- [@intuit-svc](https://github.com/intuit-svc)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.14.0-next.5 (Mon Sep 15 2025)

#### 🐛 Bug Fix

- Release main [#721](https://github.com/player-ui/player/pull/721) ([@intuit-svc](https://github.com/intuit-svc))

#### ⚠️ Pushed to `main`

- fix docs build ([@sugarmanz](https://github.com/sugarmanz))

#### 📝 Documentation

- Supplement Android + JVM platform documentation [#719](https://github.com/player-ui/player/pull/719) ([@sugarmanz](https://github.com/sugarmanz))

#### Authors: 2

- [@intuit-svc](https://github.com/intuit-svc)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))

---

# 0.14.0-next.4 (Mon Sep 08 2025)

### Release Notes

#### Remove support for J2V8 on Android ([#712](https://github.com/player-ui/player/pull/712))

With the [Android 15 16 KB page size requirement](https://android-developers.googleblog.com/2025/05/prepare-play-apps-for-devices-with-16kb-page-size.html), Android Player is dropping support for [J2V8](https://github.com/eclipsesource/J2V8) as it fails to meet those requirements. It will no longer be a transitive dependency, requiring the desired runtime module to be declared explicitly as a dependency of the app.

For example, [Hermes](https://github.com/facebook/hermes) is now the recommended runtime for Android Player use cases, and can be configured simply via including the dependency:

```kotlin
dependencies {
    implementation("com.intuit.playerui", "hermes-android", $PLAYER_VERSION)
}
```

---

#### 🚀 Enhancement

- Remove support for J2V8 on Android [#712](https://github.com/player-ui/player/pull/712) ([@sugarmanz](https://github.com/sugarmanz))

#### Authors: 1

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))

---

# 0.14.0-next.3 (Thu Sep 04 2025)

### Release Notes

#### add asyncNodePosition to createAsyncTransform options ([#714](https://github.com/player-ui/player/pull/714))

- Added `asyncNodePosition` as an option to `createAsyncTransform`. This lets user choose if the generated async node goes to the top or bottom of the generated multi-node.

---

#### 🐛 Bug Fix

- add asyncNodePosition to createAsyncTransform options [#714](https://github.com/player-ui/player/pull/714) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.14.0-next.2 (Fri Aug 29 2025)

#### 🐛 Bug Fix

- Fix Android publishing [#715](https://github.com/player-ui/player/pull/715) ([@sugarmanz](https://github.com/sugarmanz))
- Docs: Adding pages for complexity and metrics plugins, fixing redirects, restoring getting-started content [#707](https://github.com/player-ui/player/pull/707) ([@kharrop](https://github.com/kharrop))

#### Authors: 2

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))

---

# 0.14.0-next.1 (Thu Aug 28 2025)

### Release Notes

#### update createAsyncTransform to allow for different node types ([#708](https://github.com/player-ui/player/pull/708))

- Update the `createAsyncTransform` util to consider different incoming node types coming from `getNestedAsset` option. Originally, this assumed that it would always be an `asset` node type and would asset-wrap the node, but to allow for some additional flexibility, the following rules are applied:
  - Asset nodes and Applicability nodes with a value that is an asset node get asset wrapped like before.
  - multi-nodes have their values spread into the initialized multi-node to keep the structure flat
  - everything else gets added to the initialized multi-node as-is.

#### Migrate to Bazel 8 ([#700](https://github.com/player-ui/player/pull/700))

- Update to Bazel 8
- Android SDK/NDK now only needed for Android targets
  - Applicable to CI and local development
- Coverage for JVM modules
- Updated `just` commands and documentation

---

#### 🐛 Bug Fix

- update createAsyncTransform to allow for different node types [#708](https://github.com/player-ui/player/pull/708) ([@tmarmer](https://github.com/tmarmer))
- Migrate to Bazel 8 [#700](https://github.com/player-ui/player/pull/700) ([@sugarmanz](https://github.com/sugarmanz) [@KetanReddy](https://github.com/KetanReddy) [@KVSRoyal](https://github.com/KVSRoyal))
- Document common iOS Cache error and how to fix it [#706](https://github.com/player-ui/player/pull/706) ([@KVSRoyal](https://github.com/KVSRoyal))

#### Authors: 4

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Koriann South ([@KVSRoyal](https://github.com/KVSRoyal))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.14.0-next.0 (Fri Aug 15 2025)

### Release Notes

#### improve async node flattening and apply resolver cache to async nodes ([#694](https://github.com/player-ui/player/pull/694))

- Simplify async node flattening to just check for multi-nodes inside multi-nodes after async nodes are resolved.
- Introduce async node id cache in the resolver to allow async nodes to be marked as dirty and limit scope of resolver update to the specific node and use cache for the rest of the update.

#### support boolean values in binding queries ([#703](https://github.com/player-ui/player/pull/703))

- Update binding parser to allow for boolean value nodes
- Only use boolean values in query values as parts of the path should always be strings or numbers

---

#### 🚀 Enhancement

- improve async node flattening and apply resolver cache to async nodes [#694](https://github.com/player-ui/player/pull/694) ([@tmarmer](https://github.com/tmarmer))

#### 🐛 Bug Fix

- support boolean values in binding queries [#703](https://github.com/player-ui/player/pull/703) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0 (Wed Aug 13 2025)

### Release Notes

#### update reference assets to support chat-ui demo from core plugin ([#702](https://github.com/player-ui/player/pull/702))

- Update core reference assets plugin to handle chat-ui mock across platforms, including setup the async node plugin at the core level

#### add option to report unused disable directives in eslint ([#697](https://github.com/player-ui/player/pull/697))

- add `linterOptions.reportUnusedDisableDirectives: "error"` to eslint config

#### Docs: Updating Astro/Starlight, PageFind, Sidebar Enhancements ([#698](https://github.com/player-ui/player/pull/698))

Updating Astro and Starlight to support linkable headers and other features, updating pagefind to support search enhancements, and updated sidebar navigation to simplify logic and highlight getting started.

#### track inProgressNodes to prevent duplicate async processes ([#693](https://github.com/player-ui/player/pull/693))

- fix an issue where promises generated by `onAsyncNode` could be generated multiple times if a view update caused the same async node to get resolved again before the promise completed.

#### update core async node plugins to catch and handle errors ([#666](https://github.com/player-ui/player/pull/666))

- Update the `AsyncNodePlugin` to include a new hook `onAsyncNodeError` for catching errors triggered when resolving async nodes.
- Not using the hook or failing to return fallback content will allow the error to bubble up and fail the player state.
- Fix cyclic deps between `//plugins/async-node/core` and `//plugins/reference-assets/core`
- Scope the content cache on the `async-node` to the view that generated it to prevent re-use of the cache across views, flows or player instances.

#### Build Tweaks ([#685](https://github.com/player-ui/player/pull/685))

- Update codecov and android orb to latest
- Run iOS lint as a separate parallel step
- Remove rosetta and JDK install from mac stage

#### Fix `ASYNC_ACTION` Expressions Being Fired Multiple Times ([#691](https://github.com/player-ui/player/pull/691))

Fix Issue with awaited `ASYNC_ACTION` state's expressions being fired multiple times if the Previous State was as `ACTION` state by deferring the awaited execution results rather than handling them in an async tap

#### add bench test for streaming player ([#680](https://github.com/player-ui/player/pull/680))

- Add initial bench test to async-node plugin
- Add step to run bench tests in `just` and in CI.

#### remove DefaultViewPlugins and move implementation into ViewController ([#689](https://github.com/player-ui/player/pull/689))

- Remove `DefaultViewPlugins` and add all plugins it uses into the `ViewController`
- Add and export types for the hooks on the `ViewController` and `ViewInstance`

#### Async Expression Support ([#649](https://github.com/player-ui/player/pull/649))

Adds experimental support for asynchronous expressions within Player. This functionality should be consider in beta and effectively an unstable API, however the API of the `ASYNC_ACTION` itself should be considered stable.

The new built-in expression `await` can be used to block execution of expressions until the underlying Promise is resolved. The `await` expression can only be used when the expression-evaluator enables _async_ expressions to be evaluated, which is currently only supported on `ASYNC_ACTION` navigation nodes. Async expressions can be used in a regular `ACTION` node but they can not be awaited on. Using `await` in an `ACTION` node will cause a runtime exception.

#### Fixes for manager becoming stale ([#683](https://github.com/player-ui/player/pull/683))

Updates to the React Managed Player to ensure updates to the `manager` terminate the running instance and start a brand new instance.

---

#### 🚀 Enhancement

- update core async node plugins to catch and handle errors [#666](https://github.com/player-ui/player/pull/666) ([@tmarmer](https://github.com/tmarmer) [@KetanReddy](https://github.com/KetanReddy))
- Async Expression Support [#649](https://github.com/player-ui/player/pull/649) ([@adierkens](https://github.com/adierkens) [@rafbcampos](https://github.com/rafbcampos) [@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- Release main [#704](https://github.com/player-ui/player/pull/704) ([@intuit-svc](https://github.com/intuit-svc))
- iOS: calling onupdate in main thread [#701](https://github.com/player-ui/player/pull/701) ([@nancywu1](https://github.com/nancywu1) [@tmarmer](https://github.com/tmarmer) [@intuit-svc](https://github.com/intuit-svc))
- update reference assets to support chat-ui demo from core plugin [#702](https://github.com/player-ui/player/pull/702) ([@tmarmer](https://github.com/tmarmer))
- add option to report unused disable directives in eslint [#697](https://github.com/player-ui/player/pull/697) ([@tmarmer](https://github.com/tmarmer) [@KetanReddy](https://github.com/KetanReddy))
- Docs: Updating Astro/Starlight, PageFind, Sidebar Enhancements [#698](https://github.com/player-ui/player/pull/698) ([@KetanReddy](https://github.com/KetanReddy) [@kharrop](https://github.com/kharrop))
- track inProgressNodes to prevent duplicate async processes [#693](https://github.com/player-ui/player/pull/693) ([@tmarmer](https://github.com/tmarmer))
- fix: import queueMicrotask [#696](https://github.com/player-ui/player/pull/696) ([@sugarmanz](https://github.com/sugarmanz))
- Fix iOS Build Stage [#695](https://github.com/player-ui/player/pull/695) ([@KetanReddy](https://github.com/KetanReddy))
- Build Tweaks [#685](https://github.com/player-ui/player/pull/685) ([@KetanReddy](https://github.com/KetanReddy))
- Fix `ASYNC_ACTION` Expressions Being Fired Multiple Times [#691](https://github.com/player-ui/player/pull/691) ([@KetanReddy](https://github.com/KetanReddy))
- add bench test for streaming player [#680](https://github.com/player-ui/player/pull/680) ([@tmarmer](https://github.com/tmarmer))
- remove DefaultViewPlugins and move implementation into ViewController [#689](https://github.com/player-ui/player/pull/689) ([@tmarmer](https://github.com/tmarmer))
- fix iOS ManagedPlayerViewModel memory leak [#688](https://github.com/player-ui/player/pull/688) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Fixes for manager becoming stale [#683](https://github.com/player-ui/player/pull/683) ([@spentacular](https://github.com/spentacular))
- update codeowners file with teams [#682](https://github.com/player-ui/player/pull/682) ([@spentacular](https://github.com/spentacular))

#### Authors: 10

- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Rafael Campos ([@rafbcampos](https://github.com/rafbcampos))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0-next.7 (Wed Aug 13 2025)

#### 🐛 Bug Fix

- iOS: calling onupdate in main thread [#701](https://github.com/player-ui/player/pull/701) ([@nancywu1](https://github.com/nancywu1) [@tmarmer](https://github.com/tmarmer) [@intuit-svc](https://github.com/intuit-svc))

#### Authors: 3

- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0-next.6 (Fri Aug 08 2025)

### Release Notes

#### update reference assets to support chat-ui demo from core plugin ([#702](https://github.com/player-ui/player/pull/702))

- Update core reference assets plugin to handle chat-ui mock across platforms, including setup the async node plugin at the core level

#### add option to report unused disable directives in eslint ([#697](https://github.com/player-ui/player/pull/697))

- add `linterOptions.reportUnusedDisableDirectives: "error"` to eslint config

---

#### 🐛 Bug Fix

- update reference assets to support chat-ui demo from core plugin [#702](https://github.com/player-ui/player/pull/702) ([@tmarmer](https://github.com/tmarmer))
- add option to report unused disable directives in eslint [#697](https://github.com/player-ui/player/pull/697) ([@tmarmer](https://github.com/tmarmer) [@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0-next.5 (Thu Jul 31 2025)

### Release Notes

#### Docs: Updating Astro/Starlight, PageFind, Sidebar Enhancements ([#698](https://github.com/player-ui/player/pull/698))

Updating Astro and Starlight to support linkable headers and other features, updating pagefind to support search enhancements, and updated sidebar navigation to simplify logic and highlight getting started.

---

#### 🐛 Bug Fix

- Docs: Updating Astro/Starlight, PageFind, Sidebar Enhancements [#698](https://github.com/player-ui/player/pull/698) ([@KetanReddy](https://github.com/KetanReddy) [@kharrop](https://github.com/kharrop))

#### Authors: 2

- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.13.0-next.4 (Wed Jul 30 2025)

### Release Notes

#### track inProgressNodes to prevent duplicate async processes ([#693](https://github.com/player-ui/player/pull/693))

- fix an issue where promises generated by `onAsyncNode` could be generated multiple times if a view update caused the same async node to get resolved again before the promise completed.

---

#### 🐛 Bug Fix

- track inProgressNodes to prevent duplicate async processes [#693](https://github.com/player-ui/player/pull/693) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0-next.3 (Mon Jul 28 2025)

### Release Notes

#### update core async node plugins to catch and handle errors ([#666](https://github.com/player-ui/player/pull/666))

- Update the `AsyncNodePlugin` to include a new hook `onAsyncNodeError` for catching errors triggered when resolving async nodes.
- Not using the hook or failing to return fallback content will allow the error to bubble up and fail the player state.
- Fix cyclic deps between `//plugins/async-node/core` and `//plugins/reference-assets/core`
- Scope the content cache on the `async-node` to the view that generated it to prevent re-use of the cache across views, flows or player instances.

#### Build Tweaks ([#685](https://github.com/player-ui/player/pull/685))

- Update codecov and android orb to latest
- Run iOS lint as a separate parallel step
- Remove rosetta and JDK install from mac stage

---

#### 🚀 Enhancement

- update core async node plugins to catch and handle errors [#666](https://github.com/player-ui/player/pull/666) ([@tmarmer](https://github.com/tmarmer) [@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- fix: import queueMicrotask [#696](https://github.com/player-ui/player/pull/696) ([@sugarmanz](https://github.com/sugarmanz))
- Fix iOS Build Stage [#695](https://github.com/player-ui/player/pull/695) ([@KetanReddy](https://github.com/KetanReddy))
- Build Tweaks [#685](https://github.com/player-ui/player/pull/685) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 3

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0-next.2 (Thu Jul 24 2025)

### Release Notes

#### Fix `ASYNC_ACTION` Expressions Being Fired Multiple Times ([#691](https://github.com/player-ui/player/pull/691))

Fix Issue with awaited `ASYNC_ACTION` state's expressions being fired multiple times if the Previous State was as `ACTION` state by deferring the awaited execution results rather than handling them in an async tap

#### add bench test for streaming player ([#680](https://github.com/player-ui/player/pull/680))

- Add initial bench test to async-node plugin
- Add step to run bench tests in `just` and in CI.

---

#### 🐛 Bug Fix

- Fix `ASYNC_ACTION` Expressions Being Fired Multiple Times [#691](https://github.com/player-ui/player/pull/691) ([@KetanReddy](https://github.com/KetanReddy))
- add bench test for streaming player [#680](https://github.com/player-ui/player/pull/680) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 2

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0-next.1 (Wed Jul 16 2025)

### Release Notes

#### remove DefaultViewPlugins and move implementation into ViewController ([#689](https://github.com/player-ui/player/pull/689))

- Remove `DefaultViewPlugins` and add all plugins it uses into the `ViewController`
- Add and export types for the hooks on the `ViewController` and `ViewInstance`

---

#### 🐛 Bug Fix

- remove DefaultViewPlugins and move implementation into ViewController [#689](https://github.com/player-ui/player/pull/689) ([@tmarmer](https://github.com/tmarmer))

#### Authors: 1

- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.13.0-next.0 (Wed Jul 16 2025)

### Release Notes

#### Async Expression Support ([#649](https://github.com/player-ui/player/pull/649))

Adds experimental support for asynchronous expressions within Player. This functionality should be consider in beta and effectively an unstable API, however the API of the `ASYNC_ACTION` itself should be considered stable.

The new built-in expression `await` can be used to block execution of expressions until the underlying Promise is resolved. The `await` expression can only be used when the expression-evaluator enables _async_ expressions to be evaluated, which is currently only supported on `ASYNC_ACTION` navigation nodes. Async expressions can be used in a regular `ACTION` node but they can not be awaited on. Using `await` in an `ACTION` node will cause a runtime exception.

---

#### 🚀 Enhancement

- Async Expression Support [#649](https://github.com/player-ui/player/pull/649) ([@adierkens](https://github.com/adierkens) [@rafbcampos](https://github.com/rafbcampos) [@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- fix iOS ManagedPlayerViewModel memory leak [#688](https://github.com/player-ui/player/pull/688) ([@cehan-Chloe](https://github.com/cehan-Chloe))

#### Authors: 4

- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Rafael Campos ([@rafbcampos](https://github.com/rafbcampos))

---

# 0.12.1-next.0 (Fri Jul 11 2025)

### Release Notes

#### Fixes for manager becoming stale ([#683](https://github.com/player-ui/player/pull/683))

Updates to the React Managed Player to ensure updates to the `manager` terminate the running instance and start a brand new instance.

---

#### 🐛 Bug Fix

- Fixes for manager becoming stale [#683](https://github.com/player-ui/player/pull/683) ([@spentacular](https://github.com/spentacular))
- update codeowners file with teams [#682](https://github.com/player-ui/player/pull/682) ([@spentacular](https://github.com/spentacular))

#### Authors: 1

- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.12.0 (Thu Jul 10 2025)

### Release Notes

#### Fix default-view-plugin sort order ([#679](https://github.com/player-ui/player/pull/679))

Change how `player.hooks.view` `call` is handled to ensure tap order comes from default plugins first.

#### Revert "Asset deprecation (#639)" + add async hydration tracker plugin as default ([#676](https://github.com/player-ui/player/pull/676))

- Revert #639 for performance reasons
- `AsyncHydrationTrackerPlugin` is now a default `AndroidPlayerPlugin`

#### fix issues with react 18 suspense ([#670](https://github.com/player-ui/player/pull/670))

- Fix dependencies using React 17 in Player
- Fix `Suspense` staying triggered via `useEffect` callbacks
- Convert `useSubscribedState` to use `useSyncExternalStore` instead of `useEffect` for callbacks

#### feat(common-expressions): add substr and split string functions ([#671](https://github.com/player-ui/player/pull/671))

Added `substr` and `split` functions to common expressions plugin that mirror their javascript implementation

#### Fix transforms on assets with `applicability` ([#668](https://github.com/player-ui/player/pull/668))

Move `AssetTransformCorePlugin` application after `applicability` and `switch` view plugins to ensure transforms properly apply to conditional assets.

#### Updated docs, platform param ([#660](https://github.com/player-ui/player/pull/660))

Updated contributing docs to include information around how the docs site is generated, re-added platform param capability so that the URL updates based on platform tab, updated team page.

#### Export Underlying Expressions from Common Expression Plugin ([#657](https://github.com/player-ui/player/pull/657))

Update Common Expressions Plugin to export underlying functions to allow them to be converted to DSL functions as well as export them as XLRs for consumption by the XLR SDK.

---

#### 🚀 Enhancement

- Revert "Asset deprecation (#639)" + add async hydration tracker plugin as default [#676](https://github.com/player-ui/player/pull/676) ([@sugarmanz](https://github.com/sugarmanz))
- Renew hydration scope, wrap composableAsset and apply the modifiers to all assets through the compose call [#630](https://github.com/player-ui/player/pull/630) ([@A1shK](https://github.com/A1shK) [@brocollie08](https://github.com/brocollie08) [@nancywu1](https://github.com/nancywu1))

#### 🐛 Bug Fix

- Release main [#681](https://github.com/player-ui/player/pull/681) ([@intuit-svc](https://github.com/intuit-svc))
- Fix default-view-plugin sort order [#679](https://github.com/player-ui/player/pull/679) ([@spentacular](https://github.com/spentacular))
- fix issues with react 18 suspense [#670](https://github.com/player-ui/player/pull/670) ([@spentacular](https://github.com/spentacular))
- Revert "Fix/react 18 cleanup" [#675](https://github.com/player-ui/player/pull/675) ([@spentacular](https://github.com/spentacular))
- Fix/react 18 cleanup [#674](https://github.com/player-ui/player/pull/674) ([@spentacular](https://github.com/spentacular) [@KetanReddy](https://github.com/KetanReddy))
- feat(common-expressions): add substr and split string functions [#671](https://github.com/player-ui/player/pull/671) ([@tusharagrawa](https://github.com/tusharagrawa) [@KetanReddy](https://github.com/KetanReddy))
- Update Mac Build Executor to use M4 Pro Medium over M2 Pro Medium [#673](https://github.com/player-ui/player/pull/673) ([@KetanReddy](https://github.com/KetanReddy))
- Fix transforms on assets with `applicability` [#668](https://github.com/player-ui/player/pull/668) ([@sugarmanz](https://github.com/sugarmanz))
- Updated docs, platform param [#660](https://github.com/player-ui/player/pull/660) ([@kharrop](https://github.com/kharrop))
- Central Portal Migration [#662](https://github.com/player-ui/player/pull/662) ([@sugarmanz](https://github.com/sugarmanz))
- Prebuild Publishing Targets to Miinimize Chances of Releases Breaking [#650](https://github.com/player-ui/player/pull/650) ([@KetanReddy](https://github.com/KetanReddy))
- Export Underlying Expressions from Common Expression Plugin [#657](https://github.com/player-ui/player/pull/657) ([@KetanReddy](https://github.com/KetanReddy))
- Compose compile only [#642](https://github.com/player-ui/player/pull/642) ([@brocollie08](https://github.com/brocollie08))
- remove new line at end of VERSION file [#659](https://github.com/player-ui/player/pull/659) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 9

- [@A1shK](https://github.com/A1shK)
- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))
- Tushar Agrawal ([@tusharagrawa](https://github.com/tusharagrawa))

---

# 0.12.0-next.10 (Thu Jul 10 2025)

### Release Notes

#### Fix default-view-plugin sort order ([#679](https://github.com/player-ui/player/pull/679))

Change how `player.hooks.view` `call` is handled to ensure tap order comes from default plugins first.

---

#### 🐛 Bug Fix

- Fix default-view-plugin sort order [#679](https://github.com/player-ui/player/pull/679) ([@spentacular](https://github.com/spentacular))

#### Authors: 1

- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.12.0-next.9 (Thu Jul 10 2025)

### Release Notes

#### Revert "Asset deprecation (#639)" + add async hydration tracker plugin as default ([#676](https://github.com/player-ui/player/pull/676))

- Revert #639 for performance reasons
- `AsyncHydrationTrackerPlugin` is now a default `AndroidPlayerPlugin`

---

#### 🚀 Enhancement

- Revert "Asset deprecation (#639)" + add async hydration tracker plugin as default [#676](https://github.com/player-ui/player/pull/676) ([@sugarmanz](https://github.com/sugarmanz))

#### Authors: 1

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))

---

# 0.12.0-next.8 (Tue Jul 08 2025)

### Release Notes

#### fix issues with react 18 suspense ([#670](https://github.com/player-ui/player/pull/670))

- Fix dependencies using React 17 in Player
- Fix `Suspense` staying triggered via `useEffect` callbacks
- Convert `useSubscribedState` to use `useSyncExternalStore` instead of `useEffect` for callbacks

---

#### 🐛 Bug Fix

- fix issues with react 18 suspense [#670](https://github.com/player-ui/player/pull/670) ([@spentacular](https://github.com/spentacular))

#### Authors: 1

- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.12.0-next.7 (Mon Jul 07 2025)

#### 🐛 Bug Fix

- Revert "Fix/react 18 cleanup" [#675](https://github.com/player-ui/player/pull/675) ([@spentacular](https://github.com/spentacular))
- Fix/react 18 cleanup [#674](https://github.com/player-ui/player/pull/674) ([@spentacular](https://github.com/spentacular) [@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.12.0-next.6 (Mon Jul 07 2025)

### Release Notes

#### feat(common-expressions): add substr and split string functions ([#671](https://github.com/player-ui/player/pull/671))

Added `substr` and `split` functions to common expressions plugin that mirror their javascript implementation

---

#### 🐛 Bug Fix

- feat(common-expressions): add substr and split string functions [#671](https://github.com/player-ui/player/pull/671) ([@tusharagrawa](https://github.com/tusharagrawa) [@KetanReddy](https://github.com/KetanReddy))
- Update Mac Build Executor to use M4 Pro Medium over M2 Pro Medium [#673](https://github.com/player-ui/player/pull/673) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Tushar Agrawal ([@tusharagrawa](https://github.com/tusharagrawa))

---

# 0.12.0-next.5 (Tue Jun 24 2025)

### Release Notes

#### Fix transforms on assets with `applicability` ([#668](https://github.com/player-ui/player/pull/668))

Move `AssetTransformCorePlugin` application after `applicability` and `switch` view plugins to ensure transforms properly apply to conditional assets.

---

#### 🐛 Bug Fix

- Fix transforms on assets with `applicability` [#668](https://github.com/player-ui/player/pull/668) ([@sugarmanz](https://github.com/sugarmanz))

#### Authors: 1

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))

---

# 0.12.0-next.4 (Wed Jun 18 2025)

### Release Notes

#### Updated docs, platform param ([#660](https://github.com/player-ui/player/pull/660))

Updated contributing docs to include information around how the docs site is generated, re-added platform param capability so that the URL updates based on platform tab, updated team page.

---

#### 🐛 Bug Fix

- Updated docs, platform param [#660](https://github.com/player-ui/player/pull/660) ([@kharrop](https://github.com/kharrop))

#### Authors: 1

- Kelly Harrop ([@kharrop](https://github.com/kharrop))

---

# 0.12.0-next.3 (Tue Jun 10 2025)

#### 🐛 Bug Fix

- Central Portal Migration [#662](https://github.com/player-ui/player/pull/662) ([@sugarmanz](https://github.com/sugarmanz))
- Prebuild Publishing Targets to Miinimize Chances of Releases Breaking [#650](https://github.com/player-ui/player/pull/650) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.12.0-next.2 (Wed Jun 04 2025)

### Release Notes

#### Export Underlying Expressions from Common Expression Plugin ([#657](https://github.com/player-ui/player/pull/657))

Update Common Expressions Plugin to export underlying functions to allow them to be converted to DSL functions as well as export them as XLRs for consumption by the XLR SDK.

---

#### 🐛 Bug Fix

- Export Underlying Expressions from Common Expression Plugin [#657](https://github.com/player-ui/player/pull/657) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 1

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.12.0-next.1 (Mon Jun 02 2025)

#### 🐛 Bug Fix

- Compose compile only [#642](https://github.com/player-ui/player/pull/642) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.12.0-next.0 (Wed May 28 2025)

#### 🚀 Enhancement

- Renew hydration scope, wrap composableAsset and apply the modifiers to all assets through the compose call [#630](https://github.com/player-ui/player/pull/630) ([@A1shK](https://github.com/A1shK) [@brocollie08](https://github.com/brocollie08) [@nancywu1](https://github.com/nancywu1))

#### 🐛 Bug Fix

- remove new line at end of VERSION file [#659](https://github.com/player-ui/player/pull/659) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 3

- [@A1shK](https://github.com/A1shK)
- [@brocollie08](https://github.com/brocollie08)
- [@nancywu1](https://github.com/nancywu1)

---

# 0.11.2 (Thurs May 22 2025)

### Release Notes

#### fix: CheckPathPlugin throws error with chained AsyncNode ([#621](https://github.com/player-ui/player/pull/621))

fix CheckPathPlugin throws error with chained AsyncNode

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

---

#### 🐛 Bug Fix

- iOS Anytype make unknowndata equatable [#654](https://github.com/player-ui/player/pull/654) ([@nancywu1](https://github.com/nancywu1))
- fix: CheckPathPlugin throws error with chained AsyncNode [#621](https://github.com/player-ui/player/pull/621) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@brocollie08](https://github.com/brocollie08))
- Async node structure reorg [#623](https://github.com/player-ui/player/pull/623) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 3

- [@brocollie08](https://github.com/brocollie08)
- [@nancywu1](https://github.com/nancywu1)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))

---

# 0.11.2-next.1 (Wed May 21 2025)

#### 🐛 Bug Fix

- iOS Anytype make unknowndata equatable [#654](https://github.com/player-ui/player/pull/654) ([@nancywu1](https://github.com/nancywu1))

#### Authors: 1

- [@nancywu1](https://github.com/nancywu1)

---

# 0.11.2-next.0 (Tue May 20 2025)

### Release Notes

#### fix: CheckPathPlugin throws error with chained AsyncNode ([#621](https://github.com/player-ui/player/pull/621))

fix CheckPathPlugin throws error with chained AsyncNode

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

---

#### 🐛 Bug Fix

- fix: CheckPathPlugin throws error with chained AsyncNode [#621](https://github.com/player-ui/player/pull/621) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@brocollie08](https://github.com/brocollie08))
- Async node structure reorg [#623](https://github.com/player-ui/player/pull/623) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 2

- [@brocollie08](https://github.com/brocollie08)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))

---

# 0.11.1 (Thu May 15 2025)

### Release Notes

#### Pull in PRs 636 and 637 ([#646](https://github.com/player-ui/player/pull/646))

- Add GA back to doc site
- Fix stamping of variables during core/react builds

---

#### 🐛 Bug Fix

- Release main [#652](https://github.com/player-ui/player/pull/652) ([@intuit-svc](https://github.com/intuit-svc))
- Revert "Merge pull request #646 from player-ui/ops/merge-636-and-637" [#648](https://github.com/player-ui/player/pull/648) ([@KetanReddy](https://github.com/KetanReddy))
- Pull in PRs 636 and 637 [#646](https://github.com/player-ui/player/pull/646) ([@adierkens](https://github.com/adierkens) [@KetanReddy](https://github.com/KetanReddy))

#### Authors: 3

- [@intuit-svc](https://github.com/intuit-svc)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.11.1-next.0 (Thu May 15 2025)

### Release Notes

#### Pull in PRs 636 and 637 ([#646](https://github.com/player-ui/player/pull/646))

- Add GA back to doc site
- Fix stamping of variables during core/react builds

---

#### 🐛 Bug Fix

- Revert "Merge pull request #646 from player-ui/ops/merge-636-and-637" [#648](https://github.com/player-ui/player/pull/648) ([@KetanReddy](https://github.com/KetanReddy))
- Pull in PRs 636 and 637 [#646](https://github.com/player-ui/player/pull/646) ([@adierkens](https://github.com/adierkens) [@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.11.0 (Mon May 12 2025)

### Release Notes

#### Pull in PRs 636 and 637 ([#646](https://github.com/player-ui/player/pull/646))

- Add GA back to doc site
- Fix stamping of variables during core/react builds

#### Template ordering ([#614](https://github.com/player-ui/player/pull/614))

Adds support so that content authors can pass in `placement: "append" | "prepend"` to templates so that they can specify the order they should expand in relation to non-template data when everything is transformed into JSON.

This logic works for both static and dynamic templates.

#### Async node constructor consistency ([#618](https://github.com/player-ui/player/pull/618))

Have consistent `AsyncNodePlugin` constructor api across all platforms allowing both tapping the handler to `onAsyncNode` hook after initializing `asyncNodePlugin` and initializing `asyncNodePlugin` with handlers

#### Hermes Build Fixes and Upgrade, Better Cache Uses, and ESLint v9 Upgrade ([#632](https://github.com/player-ui/player/pull/632))

Update React Native JSI and Hermes binaries, compiled with `HERMES_UNICODE_LITE` flag to avoid Java `localeCompare` implementation. Change log for React Native from [here](https://github.com/facebook/react-native/blob/main/CHANGELOG.md#v0781) to [here](https://github.com/facebook/react-native/blob/main/CHANGELOG.md#v0742)

#### Doc Site Updates ([#615](https://github.com/player-ui/player/pull/615))

Doc site:

- Fix dark mode styling of next button on landing page demo
- Fix missing favicon
- Add more custom styling
- Close #574
- Close #493

#### chat ui storybook ([#611](https://github.com/player-ui/player/pull/611))

- Add new storybook for chat
- Allow pass in custom plugins for DSL stories
- fix flatten issue

---

#### 🚀 Enhancement

- Template ordering [#614](https://github.com/player-ui/player/pull/614) ([@kharrop](https://github.com/kharrop) [@KetanReddy](https://github.com/KetanReddy))
- Jetpack Compose [#609](https://github.com/player-ui/player/pull/609) ([@A1shK](https://github.com/A1shK) [@brocollie08](https://github.com/brocollie08))

#### 🐛 Bug Fix

- Release main [#647](https://github.com/player-ui/player/pull/647) ([@intuit-svc](https://github.com/intuit-svc))
- Pull in PRs 636 and 637 [#646](https://github.com/player-ui/player/pull/646) ([@adierkens](https://github.com/adierkens) [@KetanReddy](https://github.com/KetanReddy))
- Fully disable cache for forked builds [#645](https://github.com/player-ui/player/pull/645) ([@KetanReddy](https://github.com/KetanReddy))
- Fix name of forked bazelrc job [#643](https://github.com/player-ui/player/pull/643) ([@KetanReddy](https://github.com/KetanReddy))
- Asset deprecation [#639](https://github.com/player-ui/player/pull/639) ([@A1shK](https://github.com/A1shK) [@brocollie08](https://github.com/brocollie08))
- Bazel 6.5 [#641](https://github.com/player-ui/player/pull/641) ([@brocollie08](https://github.com/brocollie08))
- Use Readonly Key for Forked Builds [#638](https://github.com/player-ui/player/pull/638) ([@KetanReddy](https://github.com/KetanReddy))
- remove runtime specification [#634](https://github.com/player-ui/player/pull/634) ([@brocollie08](https://github.com/brocollie08))
- move renderIntoPlayerCanvas onto the correct thread [#633](https://github.com/player-ui/player/pull/633) ([@brocollie08](https://github.com/brocollie08))
- Async node constructor consistency [#618](https://github.com/player-ui/player/pull/618) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@KetanReddy](https://github.com/KetanReddy))
- Hermes Build Fixes and Upgrade, Better Cache Uses, and ESLint v9 Upgrade [#632](https://github.com/player-ui/player/pull/632) ([@brocollie08](https://github.com/brocollie08) [@KetanReddy](https://github.com/KetanReddy))
- a bit of docs for building hermes libs [#629](https://github.com/player-ui/player/pull/629) ([@brocollie08](https://github.com/brocollie08))
- Update Bazel Docker Image [#620](https://github.com/player-ui/player/pull/620) ([@brocollie08](https://github.com/brocollie08))
- Doc Site Updates [#615](https://github.com/player-ui/player/pull/615) ([@KetanReddy](https://github.com/KetanReddy) [@kharrop](https://github.com/kharrop))
- chat ui storybook [#611](https://github.com/player-ui/player/pull/611) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- enable blocking logs by default [#613](https://github.com/player-ui/player/pull/613) ([@brocollie08](https://github.com/brocollie08))
- Expose FlowInstance afterTransition hook for jvm [#610](https://github.com/player-ui/player/pull/610) ([@mrigankmg](https://github.com/mrigankmg))
- iOS: expose onStart hook [#612](https://github.com/player-ui/player/pull/612) ([@nancywu1](https://github.com/nancywu1))
- iOS: expose metrics plugin hooks [#607](https://github.com/player-ui/player/pull/607) ([@nancywu1](https://github.com/nancywu1))
- Update CODEOWNERS File [#608](https://github.com/player-ui/player/pull/608) ([@KetanReddy](https://github.com/KetanReddy))

#### 🏠 Internal

- Merge branch 'fix-version-stamping' of github.com:adierkens/player into docs-analytics [#637](https://github.com/player-ui/player/pull/637) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 9

- [@A1shK](https://github.com/A1shK)
- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))

---

# 0.11.0-next.5 (Thu May 08 2025)

### Release Notes

#### Pull in PRs 636 and 637 ([#646](https://github.com/player-ui/player/pull/646))

- Add GA back to doc site
- Fix stamping of variables during core/react builds

---

#### 🐛 Bug Fix

- Pull in PRs 636 and 637 [#646](https://github.com/player-ui/player/pull/646) ([@adierkens](https://github.com/adierkens) [@KetanReddy](https://github.com/KetanReddy))
- Fully disable cache for forked builds [#645](https://github.com/player-ui/player/pull/645) ([@KetanReddy](https://github.com/KetanReddy))
- Fix name of forked bazelrc job [#643](https://github.com/player-ui/player/pull/643) ([@KetanReddy](https://github.com/KetanReddy))
- Asset deprecation [#639](https://github.com/player-ui/player/pull/639) ([@A1shK](https://github.com/A1shK) [@brocollie08](https://github.com/brocollie08))
- Bazel 6.5 [#641](https://github.com/player-ui/player/pull/641) ([@brocollie08](https://github.com/brocollie08))
- Use Readonly Key for Forked Builds [#638](https://github.com/player-ui/player/pull/638) ([@KetanReddy](https://github.com/KetanReddy))

#### 🏠 Internal

- Merge branch 'fix-version-stamping' of github.com:adierkens/player into docs-analytics [#637](https://github.com/player-ui/player/pull/637) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 4

- [@A1shK](https://github.com/A1shK)
- [@brocollie08](https://github.com/brocollie08)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.11.0-next.4 (Wed Apr 30 2025)

### Release Notes

#### Template ordering ([#614](https://github.com/player-ui/player/pull/614))

Adds support so that content authors can pass in `placement: "append" | "prepend"` to templates so that they can specify the order they should expand in relation to non-template data when everything is transformed into JSON.

This logic works for both static and dynamic templates.

---

#### 🚀 Enhancement

- Template ordering [#614](https://github.com/player-ui/player/pull/614) ([@kharrop](https://github.com/kharrop) [@KetanReddy](https://github.com/KetanReddy))

#### 🐛 Bug Fix

- remove runtime specification [#634](https://github.com/player-ui/player/pull/634) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 3

- [@brocollie08](https://github.com/brocollie08)
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.11.0-next.3 (Thu Apr 17 2025)

#### 🐛 Bug Fix

- move renderIntoPlayerCanvas onto the correct thread [#633](https://github.com/player-ui/player/pull/633) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.11.0-next.2 (Wed Apr 16 2025)

### Release Notes

#### Async node constructor consistency ([#618](https://github.com/player-ui/player/pull/618))

Have consistent `AsyncNodePlugin` constructor api across all platforms allowing both tapping the handler to `onAsyncNode` hook after initializing `asyncNodePlugin` and initializing `asyncNodePlugin` with handlers

<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

---

#### 🐛 Bug Fix

- Async node constructor consistency [#618](https://github.com/player-ui/player/pull/618) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.11.0-next.1 (Wed Apr 16 2025)

### Release Notes

#### Hermes Build Fixes and Upgrade, Better Cache Uses, and ESLint v9 Upgrade ([#632](https://github.com/player-ui/player/pull/632))

Update React Native JSI and Hermes binaries, compiled with `HERMES_UNICODE_LITE` flag to avoid Java `localeCompare` implementation. Change log for React Native from [here](https://github.com/facebook/react-native/blob/main/CHANGELOG.md#v0781) to [here](https://github.com/facebook/react-native/blob/main/CHANGELOG.md#v0742)

---

#### 🐛 Bug Fix

- Hermes Build Fixes and Upgrade, Better Cache Uses, and ESLint v9 Upgrade [#632](https://github.com/player-ui/player/pull/632) ([@brocollie08](https://github.com/brocollie08) [@KetanReddy](https://github.com/KetanReddy))
- a bit of docs for building hermes libs [#629](https://github.com/player-ui/player/pull/629) ([@brocollie08](https://github.com/brocollie08))
- Update Bazel Docker Image [#620](https://github.com/player-ui/player/pull/620) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 2

- [@brocollie08](https://github.com/brocollie08)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.11.0-next.0 (Tue Mar 18 2025)

### Release Notes

#### Doc Site Updates ([#615](https://github.com/player-ui/player/pull/615))

Doc site:

- Fix dark mode styling of next button on landing page demo
- Fix missing favicon
- Add more custom styling
- Close #574
- Close #493

#### chat ui storybook ([#611](https://github.com/player-ui/player/pull/611))

- Add new storybook for chat
- Allow pass in custom plugins for DSL stories
- fix flatten issue

---

#### 🚀 Enhancement

- Jetpack Compose [#609](https://github.com/player-ui/player/pull/609) ([@A1shK](https://github.com/A1shK) [@brocollie08](https://github.com/brocollie08))

#### 🐛 Bug Fix

- Doc Site Updates [#615](https://github.com/player-ui/player/pull/615) ([@KetanReddy](https://github.com/KetanReddy) [@kharrop](https://github.com/kharrop))
- chat ui storybook [#611](https://github.com/player-ui/player/pull/611) ([@cehan-Chloe](https://github.com/cehan-Chloe))

#### Authors: 5

- [@A1shK](https://github.com/A1shK)
- [@brocollie08](https://github.com/brocollie08)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Kelly Harrop ([@kharrop](https://github.com/kharrop))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.10.5-next.2 (Mon Mar 10 2025)

#### 🐛 Bug Fix

- enable blocking logs by default [#613](https://github.com/player-ui/player/pull/613) ([@brocollie08](https://github.com/brocollie08))
- Expose FlowInstance afterTransition hook for jvm [#610](https://github.com/player-ui/player/pull/610) ([@mrigankmg](https://github.com/mrigankmg))

#### Authors: 2

- [@brocollie08](https://github.com/brocollie08)
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))

---

# 0.10.5-next.1 (Fri Mar 07 2025)

#### 🐛 Bug Fix

- iOS: expose onStart hook [#612](https://github.com/player-ui/player/pull/612) ([@nancywu1](https://github.com/nancywu1))

#### Authors: 1

- [@nancywu1](https://github.com/nancywu1)

---

# 0.10.5-next.0 (Tue Mar 04 2025)

#### 🐛 Bug Fix

- iOS: expose metrics plugin hooks [#607](https://github.com/player-ui/player/pull/607) ([@nancywu1](https://github.com/nancywu1))
- Update CODEOWNERS File [#608](https://github.com/player-ui/player/pull/608) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 2

- [@nancywu1](https://github.com/nancywu1)
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.10.4 (Mon Mar 03 2025)

### Release Notes

#### Example asset and transform for async content streaming ([#575](https://github.com/player-ui/player/pull/575))

Player streaming enhancement

1. Changes

- Added new `chat-message` asset in `ReferenceAssetsPlugin` as async streaming example
- Added generic function in `AsyncNodePlugin` to generate async asset transform

2. New functionality
   Instead of adding `{async: true}` in content, replace it with a special type of asset, eg. `chat-message` associated with a transform function to add asyncNode

<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

---

#### 🐛 Bug Fix

- Release main [#605](https://github.com/player-ui/player/pull/605) ([@intuit-svc](https://github.com/intuit-svc))
- Example asset and transform for async content streaming [#575](https://github.com/player-ui/player/pull/575) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@sakuntala-motukuri](https://github.com/sakuntala-motukuri) [@brocollie08](https://github.com/brocollie08))
- Convert Flow to NodeWrapper [#594](https://github.com/player-ui/player/pull/594) ([@mrigankmg](https://github.com/mrigankmg) [@brocollie08](https://github.com/brocollie08))
- Execution Environment Resource Bump + Android TestUtils [#602](https://github.com/player-ui/player/pull/602) ([@brocollie08](https://github.com/brocollie08))
- Hermes perf optimization [#598](https://github.com/player-ui/player/pull/598) ([@brocollie08](https://github.com/brocollie08))
- Expose metrics plugin hooks android [#591](https://github.com/player-ui/player/pull/591) ([@mrigankmg](https://github.com/mrigankmg))

#### Authors: 5

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))
- Niharika Motukuri ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))

---

# 0.10.4-next.2 (Fri Feb 28 2025)

#### 🐛 Bug Fix

- Convert Flow to NodeWrapper [#594](https://github.com/player-ui/player/pull/594) ([@mrigankmg](https://github.com/mrigankmg) [@brocollie08](https://github.com/brocollie08))

#### Authors: 2

- [@brocollie08](https://github.com/brocollie08)
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))

---

# 0.10.4-next.1 (Fri Feb 28 2025)

#### 🐛 Bug Fix

- Execution Environment Resource Bump + Android TestUtils [#602](https://github.com/player-ui/player/pull/602) ([@brocollie08](https://github.com/brocollie08))
- Hermes perf optimization [#598](https://github.com/player-ui/player/pull/598) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.10.4-next.0 (Tue Feb 25 2025)

#### 🐛 Bug Fix

- Expose metrics plugin hooks android [#591](https://github.com/player-ui/player/pull/591) ([@mrigankmg](https://github.com/mrigankmg))

#### Authors: 1

- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))

---

# 0.10.3 (Tue Feb 25 2025)

### Release Notes

#### Data change listener fix ([#572](https://github.com/player-ui/player/pull/572))

Fixed an issue in `common-exprssion-plugin` where the array update via concat didn't trigger the `data-change-listener` and view update

#### Update to explicitly call out the default value for dataPath ([#584](https://github.com/player-ui/player/pull/584))

Updated docs for Shared Constants Plugin to highlight the default dataPath used for overriding values

---

#### 🐛 Bug Fix

- Release main [#601](https://github.com/player-ui/player/pull/601) ([@intuit-svc](https://github.com/intuit-svc))
- Added typescript plugins dev guide [#497](https://github.com/player-ui/player/pull/497) ([@mrigankmg](https://github.com/mrigankmg))
- Update CONTRIBUTING.md [#596](https://github.com/player-ui/player/pull/596) ([@brocollie08](https://github.com/brocollie08))
- Data change listener fix [#572](https://github.com/player-ui/player/pull/572) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Update CODEOWNERS [#592](https://github.com/player-ui/player/pull/592) ([@KetanReddy](https://github.com/KetanReddy))
- Moved AssetTest and Assertions into an android testutils package [#586](https://github.com/player-ui/player/pull/586) ([@mrigankmg](https://github.com/mrigankmg))
- Expose onStart player hook for Android [#587](https://github.com/player-ui/player/pull/587) ([@mrigankmg](https://github.com/mrigankmg))
- Revert "vector common scope" [#587](https://github.com/player-ui/player/pull/587) ([@brocollie08](https://github.com/brocollie08))
- Support Smoother Experience When Loading a Viewless Flow on iOS [#570](https://github.com/player-ui/player/pull/570) ([@nancywu1](https://github.com/nancywu1))
- Update to explicitly call out the default value for dataPath [#584](https://github.com/player-ui/player/pull/584) ([@A1shK](https://github.com/A1shK))
- Hermes tracker update [#580](https://github.com/player-ui/player/pull/580) ([@brocollie08](https://github.com/brocollie08))

#### ⚠️ Pushed to `main`

- vector common scope ([@brocollie08](https://github.com/brocollie08))

#### Authors: 7

- [@A1shK](https://github.com/A1shK)
- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))

---

# 0.10.3-next.4 (Mon Feb 24 2025)

### Release Notes

#### Data change listener fix ([#572](https://github.com/player-ui/player/pull/572))

Fixed an issue in `common-exprssion-plugin` where the array update via concat didn't trigger the `data-change-listener` and view update

---

#### 🐛 Bug Fix

- Added typescript plugins dev guide [#497](https://github.com/player-ui/player/pull/497) ([@mrigankmg](https://github.com/mrigankmg))
- Update CONTRIBUTING.md [#596](https://github.com/player-ui/player/pull/596) ([@brocollie08](https://github.com/brocollie08))
- Data change listener fix [#572](https://github.com/player-ui/player/pull/572) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Update CODEOWNERS [#592](https://github.com/player-ui/player/pull/592) ([@KetanReddy](https://github.com/KetanReddy))
- Moved AssetTest and Assertions into an android testutils package [#586](https://github.com/player-ui/player/pull/586) ([@mrigankmg](https://github.com/mrigankmg))

#### Authors: 4

- [@brocollie08](https://github.com/brocollie08)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))

---

# 0.10.3-next.3 (Tue Feb 11 2025)

#### 🐛 Bug Fix

- Expose onStart player hook for Android [#587](https://github.com/player-ui/player/pull/587) ([@mrigankmg](https://github.com/mrigankmg))

#### Authors: 1

- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))

---

# 0.10.3-next.2 (Mon Feb 10 2025)

#### 🐛 Bug Fix

- vector common scope ([@brocollie08](https://github.com/brocollie08))

#### ⚠️ Pushed to `main`

- Revert "vector common scope" ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.10.3-next.1 (Tue Feb 04 2025)

### Release Notes

#### Update to explicitly call out the default value for dataPath ([#584](https://github.com/player-ui/player/pull/584))

Updated docs for Shared Constants Plugin to highlight the default dataPath used for overriding values

---

#### 🐛 Bug Fix

- Support Smoother Experience When Loading a Viewless Flow on iOS [#570](https://github.com/player-ui/player/pull/570) ([@nancywu1](https://github.com/nancywu1))
- Update to explicitly call out the default value for dataPath [#584](https://github.com/player-ui/player/pull/584) ([@A1shK](https://github.com/A1shK))

#### Authors: 2

- [@A1shK](https://github.com/A1shK)
- [@nancywu1](https://github.com/nancywu1)

---

# 0.10.3-next.0 (Fri Jan 31 2025)

#### 🐛 Bug Fix

- Hermes tracker update [#580](https://github.com/player-ui/player/pull/580) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.10.2 (Wed Jan 29 2025)

### Release Notes

#### Fix Duplicate Date in Title for `next` Changelog Entries ([#569](https://github.com/player-ui/player/pull/569))

fix duplicate date in title for next changelogs

#### Fix Binding Instantiation of Escaped Numerical Bindings ([#565](https://github.com/player-ui/player/pull/565))

Fixed instantiation of `BindingInstance`s with escaped numerical segments

---

#### 🐛 Bug Fix

- Release main [#581](https://github.com/player-ui/player/pull/581) ([@intuit-svc](https://github.com/intuit-svc))
- Check scope active for awaiting player [#578](https://github.com/player-ui/player/pull/578) ([@brocollie08](https://github.com/brocollie08))
- iOS: JavascriptCore Exceptions when finding classes [#577](https://github.com/player-ui/player/pull/577) ([@hborawski](https://github.com/hborawski))
- Broken links fix for docs [#573](https://github.com/player-ui/player/pull/573) ([@chetanddesai](https://github.com/chetanddesai))
- J2V8 Config from Consumer [#576](https://github.com/player-ui/player/pull/576) ([@brocollie08](https://github.com/brocollie08))
- Only mutate ManagedPlayerViewModel.loadingState on main thread [#566](https://github.com/player-ui/player/pull/566) ([@ap-for-work](https://github.com/ap-for-work) [@hborawski](https://github.com/hborawski))
- Fix Binding Instantiation of Escaped Numerical Bindings [#565](https://github.com/player-ui/player/pull/565) ([@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- Fix Duplicate Date in Title for `next` Changelog Entries [#569](https://github.com/player-ui/player/pull/569) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 6

- [@ap-for-work](https://github.com/ap-for-work)
- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- Chetan Desai ([@chetanddesai](https://github.com/chetanddesai))
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.10.2-next.4 (Wed Jan 22 2025)

#### 🐛 Bug Fix

- Check scope active for awaiting player [#578](https://github.com/player-ui/player/pull/578) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.10.2-next.3 (Tue Jan 21 2025)

#### 🐛 Bug Fix

- iOS: JavascriptCore Exceptions when finding classes [#577](https://github.com/player-ui/player/pull/577) ([@hborawski](https://github.com/hborawski))
- Broken links fix for docs [#573](https://github.com/player-ui/player/pull/573) ([@chetanddesai](https://github.com/chetanddesai))

#### Authors: 2

- Chetan Desai ([@chetanddesai](https://github.com/chetanddesai))
- Harris Borawski ([@hborawski](https://github.com/hborawski))

---

# 0.10.2-next.2 (Thu Jan 16 2025)

#### 🐛 Bug Fix

- J2V8 Config from Consumer [#576](https://github.com/player-ui/player/pull/576) ([@brocollie08](https://github.com/brocollie08))

#### Authors: 1

- [@brocollie08](https://github.com/brocollie08)

---

# 0.10.2-next.1 (Mon Jan 06 2025)

### Release Notes

#### Fix Duplicate Date in Title for `next` Changelog Entries ([#569](https://github.com/player-ui/player/pull/569))

fix duplicate date in title for next changelogs

---

#### 🐛 Bug Fix

- Only mutate ManagedPlayerViewModel.loadingState on main thread [#566](https://github.com/player-ui/player/pull/566) ([@ap-for-work](https://github.com/ap-for-work) [@hborawski](https://github.com/hborawski))

#### 📝 Documentation

- Fix Duplicate Date in Title for `next` Changelog Entries [#569](https://github.com/player-ui/player/pull/569) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 3

- [@ap-for-work](https://github.com/ap-for-work)
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.10.2-next.0 (Fri Jan 03 2025)

### Release Notes

#### Fix Binding Instantiation of Escaped Numerical Bindings ([#565](https://github.com/player-ui/player/pull/565))

Fixed instantiation of `BindingInstance`s with escaped numerical segments

---

#### 🐛 Bug Fix

- Fix Binding Instantiation of Escaped Numerical Bindings [#565](https://github.com/player-ui/player/pull/565) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 1

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.10.1 (Thu Jan 02 2025)

### Release Notes

#### More Release Fixes ([#558](https://github.com/player-ui/player/pull/558))

- Fix git push of changelog for next builds
- Fix stamping of search config for latest doc site releases

---

#### 🐛 Bug Fix

- Release main [#568](https://github.com/player-ui/player/pull/568) ([@intuit-svc](https://github.com/intuit-svc))
- Hermes reference tracking [#563](https://github.com/player-ui/player/pull/563) ([@sugarmanz](https://github.com/sugarmanz) [@brocollie08](https://github.com/brocollie08))
- Use m2 Medium executor [#560](https://github.com/player-ui/player/pull/560) ([@KetanReddy](https://github.com/KetanReddy))
- More Release Fixes [#558](https://github.com/player-ui/player/pull/558) ([@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- Updated Authoring content section in docs.mdx [#567](https://github.com/player-ui/player/pull/567) ([@AkshayArora-repo](https://github.com/AkshayArora-repo))

#### Authors: 5

- [@AkshayArora-repo](https://github.com/AkshayArora-repo)
- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.10.0 (Wed Dec 04 2024)

### Release Notes

#### Fix Releases ([#556](https://github.com/player-ui/player/pull/556))

Push up new changelog before continuing release process so new version is tagged to a commit that exists

### Change Type (required)

Indicate the type of change your pull request is:

<!--
  We use semantic versioning: https://semver.org/. Review that documentation for
  more detailed guidelines.
-->

- [x] `patch`
- [ ] `minor`
- [ ] `major`
- [ ] `N/A`

### Does your PR have any documentation updates?

- [ ] Updated docs
- [x] No Update needed
- [ ] Unable to update docs
<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

#### Miscellaneous Maintainance Fixes ([#555](https://github.com/player-ui/player/pull/555))

- Internal: Fix changelog creation for next releases
- Internal: Align on test file location for js packages
- Internal: Omit config files from coverage

#### Add Changelogs from `next` releases to CHANGELOG.md file ([#554](https://github.com/player-ui/player/pull/554))

Preserve `next` releases in CHANGELOG.md file

#### Add Missing DSL Docs ([#548](https://github.com/player-ui/player/pull/548))

Docs - Add DSL docs

#### Applicability docs ([#544](https://github.com/player-ui/player/pull/544))

- Update applicability docs to reflect desired patterns and behaviors
- Fix flaky react reference asset test
- Fix misc vitest issues when running outside of bazel (cjs environment, excluded directories)

### Change Type (required)

Indicate the type of change your pull request is:

<!--
  We use semantic versioning: https://semver.org/. Review that documentation for
  more detailed guidelines.
-->

- [x] `patch`
- [ ] `minor`
- [ ] `major`

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

### Does your PR have any documentation updates?

- [x] Updated docs
- [ ] No Update needed
- [ ] Unable to update docs
<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

#### Remove unneeded dependency on `pubsub-js` ([#547](https://github.com/player-ui/player/pull/547))

Remove dead dependencies

### Change Type (required)

Indicate the type of change your pull request is:

<!--
  We use semantic versioning: https://semver.org/. Review that documentation for
  more detailed guidelines.
-->

- [ ] `patch`
- [ ] `minor`
- [ ] `major`

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

### Does your PR have any documentation updates?

- [ ] Updated docs
- [ ] No Update needed
- [ ] Unable to update docs
<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

#### Minor Docs Fixes ([#538](https://github.com/player-ui/player/pull/538))

- Fix search on `next` subdomain searching against and redirecting to `latest`
- Update page description on the landing page

### Change Type (required)

Indicate the type of change your pull request is:

<!--
  We use semantic versioning: https://semver.org/. Review that documentation for
  more detailed guidelines.
-->

- [ ] `patch`
- [ ] `minor`
- [ ] `major`

### Does your PR have any documentation updates?

- [x] Updated docs
- [ ] No Update needed
- [ ] Unable to update docs
<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

#### More Doc Fixes ([#532](https://github.com/player-ui/player/pull/532))

- Fix links for `latest` and `next` pages
- Add package manager tabs for js install instructions
- Fix version selector breaking on main page

### Change Type (required)

Indicate the type of change your pull request is:

<!--
  We use semantic versioning: https://semver.org/. Review that documentation for
  more detailed guidelines.
-->

- [x] `patch`
- [ ] `minor`
- [ ] `major`

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

### Does your PR have any documentation updates?

- [ ] Updated docs
- [ ] No Update needed
- [ ] Unable to update docs
<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

#### Fix docs build visibility ([#531](https://github.com/player-ui/player/pull/531))

Fix visibility of docs build

#### ios: enhance tapable logger to handle variadic args from the JS log ([#524](https://github.com/player-ui/player/pull/524))

Prefixing message with the format `[Player] [\(logLevel)]:` moved out of the Tapable logger and moved to PrintLoggerPlugin. Any consumers using their own LoggerPlugin will need to append the logLevel if they want to print it

Before

```swift
public class CustomLoggingPlugin: NativePlugin {

    public let pluginName = "CustomLoggingPlugin"

    public func apply<P>(player: P) where P: HeadlessPlayer {
        guard let player = player as? SwiftUIPlayer else { return }
        player.logger.logLevel = .trace
        player.logger.hooks.trace.tap(name: pluginName, { print("Custom message")\(($0))" ) })
        ...
    }
```

After

```swift
public class CustomLoggingPlugin: NativePlugin {

    public let pluginName = "CustomLoggingPlugin"

    public func apply<P>(player: P) where P: HeadlessPlayer {
        guard let player = player as? SwiftUIPlayer else { return }
        player.logger.logLevel = .trace
        let prefixedMessage = "[Player] [trace]: "
        player.logger.hooks.trace.tap(name: pluginName, { print("\(prefixedMessage) Custom message \(($0))" ) })
        ...
    }
```

## Breaking Changes

Any usage of the `player.logger.hooks` taps will have breaking changes in the callback because the calls have been changed to provide a `[Any]` type instead of `String` so it can be returned in the form of messages instead of a single message. Unless nothing is done in the callback to access the value but just to print it, there should be breaking changes

Example:

```swift

// this should be no breaking change
player.logger.hooks.trace.tap(name: "log", { print("\(($0))" ) })

// if `values` should be accessed in anyway, i.e want the first value, or want to seperate the values
 player.logger.hooks.debug.tap(name: "log") { values in
            // values is of type [Any], if you want to print only the first value
            print("\((message as? [String])?.first))" )
        }
```

---

#### 🚀 Enhancement

- ios: enhance tapable logger to handle variadic args from the JS log [#524](https://github.com/player-ui/player/pull/524) ([@nancywu1](https://github.com/nancywu1))

#### 🐛 Bug Fix

- Release main [#557](https://github.com/player-ui/player/pull/557) ([@intuit-svc](https://github.com/intuit-svc))
- Fix Releases [#556](https://github.com/player-ui/player/pull/556) ([@KetanReddy](https://github.com/KetanReddy))
- Miscellaneous Maintainance Fixes [#555](https://github.com/player-ui/player/pull/555) ([@KetanReddy](https://github.com/KetanReddy))
- Implemented cancelBeacon and buildBeacon hooks for Android [#542](https://github.com/player-ui/player/pull/542) ([@mrigankmg](https://github.com/mrigankmg) [@brocollie08](https://github.com/brocollie08))
- Add Changelogs from `next` releases to CHANGELOG.md file [#554](https://github.com/player-ui/player/pull/554) ([@KetanReddy](https://github.com/KetanReddy))
- iOS ExternalActionViewModifierPlugin: make apply func open [#539](https://github.com/player-ui/player/pull/539) ([@nancywu1](https://github.com/nancywu1))
- JVM ConsoleLoggerPlugin [#552](https://github.com/player-ui/player/pull/552) ([@brocollie08](https://github.com/brocollie08))
- Applicability docs [#544](https://github.com/player-ui/player/pull/544) ([@KetanReddy](https://github.com/KetanReddy) [@nancywu1](https://github.com/nancywu1))
- iOS: Expose builldBeacon and cancelBeacon hooks inside of BaseBeaconPlugin and make BeaconPlugin open class [#536](https://github.com/player-ui/player/pull/536) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))
- Remove unneeded dependency on `pubsub-js` [#547](https://github.com/player-ui/player/pull/547) ([@KetanReddy](https://github.com/KetanReddy))
- remove unneeded HTML report generation steps from build [#545](https://github.com/player-ui/player/pull/545) ([@nancywu1](https://github.com/nancywu1))
- Fix parsing of Bindings with Escaped Numbers [#533](https://github.com/player-ui/player/pull/533) ([@KetanReddy](https://github.com/KetanReddy))
- Update getting-started.mdx [#534](https://github.com/player-ui/player/pull/534) ([@aarora-pm](https://github.com/aarora-pm))
- More Doc Fixes [#532](https://github.com/player-ui/player/pull/532) ([@KetanReddy](https://github.com/KetanReddy))
- Fix docs build visibility [#531](https://github.com/player-ui/player/pull/531) ([@KetanReddy](https://github.com/KetanReddy))
- Fix CJS support for React Player [#525](https://github.com/player-ui/player/pull/525) ([@KetanReddy](https://github.com/KetanReddy))
- iOS: Expand AnyType to handle deeply nested AnyType for beacon encoding [#519](https://github.com/player-ui/player/pull/519) ([@hborawski](https://github.com/hborawski))
- Updating Main Page Content [#508](https://github.com/player-ui/player/pull/508) ([@KetanReddy](https://github.com/KetanReddy) [@adierkens](https://github.com/adierkens))

#### 🏠 Internal

- Fix circleci badge in README [#480](https://github.com/player-ui/player/pull/480) ([@adierkens](https://github.com/adierkens) [@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- Add Missing DSL Docs [#548](https://github.com/player-ui/player/pull/548) ([@KetanReddy](https://github.com/KetanReddy))
- improve prominence of bazel build guidance for iOS targets [#546](https://github.com/player-ui/player/pull/546) ([@hborawski](https://github.com/hborawski))
- Minor Docs Fixes [#538](https://github.com/player-ui/player/pull/538) ([@KetanReddy](https://github.com/KetanReddy))
- fix exports in docs [#511](https://github.com/player-ui/player/pull/511) ([@spentacular](https://github.com/spentacular) [@KetanReddy](https://github.com/KetanReddy))
- Docs refresh with Astro [#506](https://github.com/player-ui/player/pull/506) ([@adierkens](https://github.com/adierkens) [@KetanReddy](https://github.com/KetanReddy))

#### Authors: 10

- [@aarora-pm](https://github.com/aarora-pm)
- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))
- Niharika Motukuri ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))
- Spencer Hamm ([@spentacular](https://github.com/spentacular))

---

# 0.10.1 (Tue Dec 03 2024)

### Release Notes

#### Add Changelogs from `next` releases to CHANGELOG.md file ([#554](https://github.com/player-ui/player/pull/554))

Preserve `next` releases in CHANGELOG.md file

---

#### 🐛 Bug Fix

- Add Changelogs from `next` releases to CHANGELOG.md file [#554](https://github.com/player-ui/player/pull/554) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 1

- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.9.1 (Thu Sep 26 2024)

#### 🐛 Bug Fix

- Release main [#518](https://github.com/player-ui/player/pull/518) ([@intuit-svc](https://github.com/intuit-svc))
- hermes_jni linkopt select [#517](https://github.com/player-ui/player/pull/517) ([@brocollie08](https://github.com/brocollie08))
- Remove FBJNI local binaries [#516](https://github.com/player-ui/player/pull/516) ([@brocollie08](https://github.com/brocollie08))
- revert async node flatten [#512](https://github.com/player-ui/player/pull/512) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Hermes support Android 15 [#509](https://github.com/player-ui/player/pull/509) ([@brocollie08](https://github.com/brocollie08))
- Fix js Package Releases [#507](https://github.com/player-ui/player/pull/507) ([@KetanReddy](https://github.com/KetanReddy))
- Update Custom Asset doc page with use cases on asset registering [#348](https://github.com/player-ui/player/pull/348) (nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))
- iOS: move HeadlessPlayerImpl from PlayerUIInternalTestUtilities to PlayerUITestUtilitiesCore [#500](https://github.com/player-ui/player/pull/500) ([@nancywu1](https://github.com/nancywu1))

#### Authors: 6

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- nancywu1 (nancy_wu1@intuit.com)

---

# 0.9.0 (Wed Sep 04 2024)

### Release Notes

#### Update Rules Versions ([#496](https://github.com/player-ui/player/pull/496))

Update JS Rules to latest Aspect major

#### Android/JVM - expose constantController ([#489](https://github.com/player-ui/player/pull/489))

Expose the core Player [constantsController](https://github.com/player-ui/player/blob/9efce22c0cf315568213f7d2811b81096c1806df/core/player/src/player.ts#L91) to Android/JVM consumers

AndroidPlayer provides top-level api and plugins access including `constantsController` with [AssetContext](https://github.com/player-ui/player/blob/bfd6a11a8d6c7138daec4724a8f08e9d9c4b370b/android/player/src/main/java/com/intuit/playerui/android/AssetContext.kt#L19-L23)

Sample usage:
`assetContext.player.constantsController.getConstants(key, namespace)`

#### Storybook Addon Fixes ([#449](https://github.com/player-ui/player/pull/449))

- Re-adds the ability to render Asset properties as a tab in storybook
- Re-adds the flow-refresh addon
- Fixes the dependencies & package layout for the storybook addon
- Fix dark-mode support

#### [Hermes] Android integration ([#410](https://github.com/player-ui/player/pull/410))

Initial integration with the [Hermes](https://github.com/facebook/hermes) JavaScript runtime. This shows a tremendous size improvement over the existing [J2V8](https://github.com/eclipsesource/J2V8) integration of ~70% (7.6 MB -> 2.3 MB, architecture dependent).

### Opt-in

For now, the default runtime integration provided by the Android Player will still be `com.intuit.playerui:j2v8-android`, but Hermes can be opted in manually by excluding the J2V8 transitive dependency and including the Hermes artifact:

```kotlin
dependencies {
    // Android Player dependency
    implementation("com.intuit.playerui", "android", PLAYER_VERSION) {
        // J2V8 included for release versions
        exclude(group = "com.intuit.playerui", module = "j2v8-android")
        // Debuggable J2V8 included for canary versions
        exclude(group = "com.intuit.playerui", module = "j2v8-android-debug")
    }
    // Override with Hermes runtime
    implementation("com.intuit.playerui", "hermes-android", PLAYER_VERSION)
}

// Exclude J2V8 transitive dependency for all configurations in this module
configurations {
    all {
        exclude(group = "com.intuit.playerui", module = "j2v8-android")
        // Debuggable J2V8 included for canary versions
        exclude(group = "com.intuit.playerui", module = "j2v8-android-debug")
    }
}
```

> [!TIP]
> If your application includes dependencies that may transitively depend on `com.intuit.playerui:android`, you would likely need to ensure the default runtime is transitively excluded from those as well, either manually or as a global strategy.
>
> The `AndroidPlayer` will pick the first runtime it finds on the classpath - you can at least verify which runtime was used for the `Player` with a new log: `Player created using $runtime`. But that won't tell you for certain if the other runtimes were successfully excluded. You'll need to examine your APK, or your apps dependency tree, to tell for sure that redundant runtimes aren't unintentionally included.

Most of the setup for this integration is done simply by including the right dependency (and excluding the wrong one), however, the `hermes-android` integration also relies on the [SoLoader](https://github.com/facebook/SoLoader) for loading the native libraries. All that's needed is to initialize the `SoLoader` (should be on your classpath with the `hermes-android` dependency) with an Android `Context` somewhere before you use the `AndroidPlayer`, potentially in your activities `onCreate`:

```kotlin
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    SoLoader.init(this, false)
    // ...
}
```

---

#### 🚀 Enhancement

- Storybook Addon Fixes [#449](https://github.com/player-ui/player/pull/449) ([@adierkens](https://github.com/adierkens))
- [Hermes] Android integration [#410](https://github.com/player-ui/player/pull/410) ([@sugarmanz](https://github.com/sugarmanz) [@brocollie08](https://github.com/brocollie08))

#### 🐛 Bug Fix

- Release main [#501](https://github.com/player-ui/player/pull/501) ([@intuit-svc](https://github.com/intuit-svc))
- jvm and ios-async-node-ability-to-remove-resolved-async-node [#488](https://github.com/player-ui/player/pull/488) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri) [@cehan-Chloe](https://github.com/cehan-Chloe))
- Update Rules Versions [#496](https://github.com/player-ui/player/pull/496) ([@KetanReddy](https://github.com/KetanReddy))
- fix:no matching toolchains:ninja_toolchain [#490](https://github.com/player-ui/player/pull/490) ([@cehan-Chloe](https://github.com/cehan-Chloe) [@KetanReddy](https://github.com/KetanReddy) [@brocollie08](https://github.com/brocollie08))
- Android/JVM - expose constantController [#489](https://github.com/player-ui/player/pull/489) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- ios expose constantsController #446 [#487](https://github.com/player-ui/player/pull/487) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- On update race condition [#471](https://github.com/player-ui/player/pull/471) ([@brocollie08](https://github.com/brocollie08))
- iOS: fix memory leak issues [#486](https://github.com/player-ui/player/pull/486) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri) [@nancywu1](https://github.com/nancywu1))
- Remove async node dsl component [#484](https://github.com/player-ui/player/pull/484) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))
- [CI] Swap release script to use `config=ci` [#482](https://github.com/player-ui/player/pull/482) ([@sugarmanz](https://github.com/sugarmanz))
- Async node android [#469](https://github.com/player-ui/player/pull/469) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))

#### 🏠 Internal

- Add recipes for just [#468](https://github.com/player-ui/player/pull/468) ([@adierkens](https://github.com/adierkens))

#### Authors: 8

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Chloeeeeeee ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Niharika Motukuri ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))

---

# 0.8.0 (Sun Aug 04 2024)

### Release Notes

#### Docs and Release Fixes ([#474](https://github.com/player-ui/player/pull/474))

- Fix next releases being tagged as latest on npm
- Fix doc site issues with github pages
- Fix missing dsl plugins page

#### Update to use TypeScript 5.5 and enable `isolatedDeclarations` ([#431](https://github.com/player-ui/player/pull/431))

Update to use TypeScript 5.5 and enable `isolatedDeclarations`

#### bump js rules, use node 20 ([#430](https://github.com/player-ui/player/pull/430))

Use Node 20 for builds

#### JS Package Cleanup ([#442](https://github.com/player-ui/player/pull/442))

Fix migration issues in JS packages

### Does your PR have any documentation updates?

- [ ] Updated docs
- [x] No Update needed
- [ ] Unable to update docs
<!--
In an effort to standardize our process and code, please make sure you include documentation and/or update any existing documentation.
Please refer to our site https://player-ui.github.io/latest/about, and include any neccesary information that would be helpful to coders, developers, and learners.

If you are unable to update the current documents, please create an issue for us to get back to it.

-->

#### Bazel 6 Migration ([#252](https://github.com/player-ui/player/pull/252))

Swaps the repo internals to use `bazel@6`, `rules_js`, bazel modules, `vitest` and `tsup` for the core + plugin builds

---

#### 🚀 Enhancement

- Bazel 6 Migration [#252](https://github.com/player-ui/player/pull/252) ([@adierkens](https://github.com/adierkens) [@hborawski](https://github.com/hborawski) [@brocollie08](https://github.com/brocollie08) [@KetanReddy](https://github.com/KetanReddy) [@sugarmanz](https://github.com/sugarmanz) nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1) [@mercillo](https://github.com/mercillo) [@mrigankmg](https://github.com/mrigankmg) [@sakuntala-motukuri](https://github.com/sakuntala-motukuri))

#### 🐛 Bug Fix

- Release main [#476](https://github.com/player-ui/player/pull/476) ([@intuit-svc](https://github.com/intuit-svc))
- Docsite Fixes [#475](https://github.com/player-ui/player/pull/475) ([@KetanReddy](https://github.com/KetanReddy) [@mercillo](https://github.com/mercillo))
- Docs and Release Fixes [#474](https://github.com/player-ui/player/pull/474) ([@KetanReddy](https://github.com/KetanReddy) [@mercillo](https://github.com/mercillo))
- Update rules1.1.2 [#473](https://github.com/player-ui/player/pull/473) ([@mercillo](https://github.com/mercillo))
- Update to rules player 1.1.1 [#472](https://github.com/player-ui/player/pull/472) ([@mercillo](https://github.com/mercillo))
- bazel - added rules player back for docs site [#470](https://github.com/player-ui/player/pull/470) ([@KetanReddy](https://github.com/KetanReddy) [@mercillo](https://github.com/mercillo))
- Fix J2V8 Debugger [#443](https://github.com/player-ui/player/pull/443) ([@brocollie08](https://github.com/brocollie08))
- fix: replace fuse.js with leven to fix no similar matching name error [#452](https://github.com/player-ui/player/pull/452) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Fixed switch parsing syntax issue for dynamic switches [#458](https://github.com/player-ui/player/pull/458) ([@mrigankmg](https://github.com/mrigankmg))
- View Parser Plugin Decomposition [#413](https://github.com/player-ui/player/pull/413) ([@mrigankmg](https://github.com/mrigankmg))
- Ability to remove a resolved async node [#404](https://github.com/player-ui/player/pull/404) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri) [@brocollie08](https://github.com/brocollie08))
- ReactAsset improve error messages [#444](https://github.com/player-ui/player/pull/444) ([@cehan-Chloe](https://github.com/cehan-Chloe))
- JS Package Cleanup [#442](https://github.com/player-ui/player/pull/442) ([@KetanReddy](https://github.com/KetanReddy))
- Specific Temurin Version [#445](https://github.com/player-ui/player/pull/445) ([@brocollie08](https://github.com/brocollie08))
- iOS: Canary release support + SPM automated releases [#434](https://github.com/player-ui/player/pull/434) ([@hborawski](https://github.com/hborawski))
- apply strategy from pr builds to main & release builds [#440](https://github.com/player-ui/player/pull/440) ([@sugarmanz](https://github.com/sugarmanz))
- Add dsl component to async node [#439](https://github.com/player-ui/player/pull/439) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))
- Bazel clean up [#435](https://github.com/player-ui/player/pull/435) ([@brocollie08](https://github.com/brocollie08))
- [JVM] Publish next releases to release repository (fixed versions) [#428](https://github.com/player-ui/player/pull/428) ([@sugarmanz](https://github.com/sugarmanz))
- This PR enables to add footer component to info reference asset in android [#411](https://github.com/player-ui/player/pull/411) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))
- Fix NPM Registry URL [#427](https://github.com/player-ui/player/pull/427) ([@KetanReddy](https://github.com/KetanReddy))

#### 🏠 Internal

- Use smaller docker image for circle setup [#456](https://github.com/player-ui/player/pull/456) ([@adierkens](https://github.com/adierkens))
- Log debug info for npm next release [#454](https://github.com/player-ui/player/pull/454) ([@adierkens](https://github.com/adierkens))
- Remove alternate binding parsers from bundle [#432](https://github.com/player-ui/player/pull/432) ([@adierkens](https://github.com/adierkens))
- Revert "[JVM] Publish next releases to release repository" [#429](https://github.com/player-ui/player/pull/429) ([@sugarmanz](https://github.com/sugarmanz))
- [JVM] Publish next releases to release repository [#426](https://github.com/player-ui/player/pull/426) ([@sugarmanz](https://github.com/sugarmanz))

#### 📝 Documentation

- Update CONTRIBUTING.md [#433](https://github.com/player-ui/player/pull/433) ([@brocollie08](https://github.com/brocollie08))

#### 🔩 Dependency Updates

- Update to use TypeScript 5.5 and enable `isolatedDeclarations` [#431](https://github.com/player-ui/player/pull/431) ([@KetanReddy](https://github.com/KetanReddy))
- bump js rules, use node 20 [#430](https://github.com/player-ui/player/pull/430) ([@KetanReddy](https://github.com/KetanReddy) [@hborawski](https://github.com/hborawski) [@mercillo](https://github.com/mercillo))

#### Authors: 12

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Chloe ([@cehan-Chloe](https://github.com/cehan-Chloe))
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Marlon "Marky" Ercillo ([@mercillo](https://github.com/mercillo))
- Mrigank Mehta ([@mrigankmg](https://github.com/mrigankmg))
- nancywu1 (nancy_wu1@intuit.com)
- Niharika Motukuri ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))

---

# 0.7.4 (Tue Jul 02 2024)

#### 🐛 Bug Fix

- Release main [#409](https://github.com/player-ui/player/pull/409) ([@intuit-svc](https://github.com/intuit-svc))
- ios buildabling on arm mac with rosetta + Aish's Android fixes [#402](https://github.com/player-ui/player/pull/402) ([@A1shK](https://github.com/A1shK) nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))
- Update getting-started.mdx [#393](https://github.com/player-ui/player/pull/393) ([@brocollie08](https://github.com/brocollie08))
- Fix binding tracking for validations within nested multi-nodes [#382](https://github.com/player-ui/player/pull/382) ([@tmarmer](https://github.com/tmarmer))
- Adding troubleshooting info for `Module not found: six.moves` error [#381](https://github.com/player-ui/player/pull/381) ([@A1shK](https://github.com/A1shK))
- Update CONTRIBUTING.md to include python dependency. [#380](https://github.com/player-ui/player/pull/380) ([@A1shK](https://github.com/A1shK))
- Player 8901 - Fix typings for onAsyncNode hook [#371](https://github.com/player-ui/player/pull/371) ([@sakuntala-motukuri](https://github.com/sakuntala-motukuri))
- Add Info on Commit Signing to Docs. [#375](https://github.com/player-ui/player/pull/375) ([@KetanReddy](https://github.com/KetanReddy))
- [Android] Allowing timeout to be configured through PlayerRuntimeConfig [#359](https://github.com/player-ui/player/pull/359) ([@A1shK](https://github.com/A1shK))
- Fix false positive binding with opening { [#342](https://github.com/player-ui/player/pull/342) ([@DukeManh](https://github.com/DukeManh))

#### Authors: 9

- [@A1shK](https://github.com/A1shK)
- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- [@sakuntala-motukuri](https://github.com/sakuntala-motukuri)
- Duc Manh ([@DukeManh](https://github.com/DukeManh))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- nancywu1 (nancy_wu1@intuit.com)
- Thomas Marmer ([@tmarmer](https://github.com/tmarmer))

---

# 0.7.3 (Thu May 02 2024)

#### 🐛 Bug Fix

- Release main [#353](https://github.com/player-ui/player/pull/353) ([@intuit-svc](https://github.com/intuit-svc))
- Trigger prerelease [#352](https://github.com/player-ui/player/pull/352) ([@sugarmanz](https://github.com/sugarmanz))
- Parse multi node switch fixv1 [#347](https://github.com/player-ui/player/pull/347) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo))
- [Android] Reorganize `PlayerFragment` state updates [#343](https://github.com/player-ui/player/pull/343) ([@sugarmanz](https://github.com/sugarmanz))
- iOS: expose data controller onUpdate hook [#336](https://github.com/player-ui/player/pull/336) (nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))

#### 📝 Documentation

- Android Build Optimization Docs [#308](https://github.com/player-ui/player/pull/308) (sentony03@gmail.com [@brocollie08](https://github.com/brocollie08))
- Add bazelisk to list of requirements; be more specific in Android build instructions [#344](https://github.com/player-ui/player/pull/344) (paul_millerd@intuit.com)
- [Docs] DSL docs additions [#339](https://github.com/player-ui/player/pull/339) ([@lexfm](https://github.com/lexfm))

#### Authors: 10

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- Alex Fimbres ([@lexfm](https://github.com/lexfm))
- brocollie08 (sentony03@gmail.com)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- marky ercillo (marlon_ercillo@intuit.com)
- Marlon "Marky" Ercillo ([@mercillo](https://github.com/mercillo))
- nancywu1 (nancy_wu1@intuit.com)
- Paul Millerd ([@paulmillerd](https://github.com/paulmillerd))

---

# 0.7.2 (Wed Apr 10 2024)

### Release Notes

#### Update Player Tools Version ([#334](https://github.com/player-ui/player/pull/334))

- Update Player Tools to latest

### Does your PR have any documentation updates?

- [ ] Updated docs
- [x] No Update needed
- [ ] Unable to update docs

#### Version Selector Fixes ([#330](https://github.com/player-ui/player/pull/330))

Docs - Fix version selector not working and preserve route when changing versions

#### [Docs] Update the DSL Benefits in Schema Section ([#326](https://github.com/player-ui/player/pull/326))

Docs - Update DSL Schema benefits section

### Does your PR have any documentation updates?

- [x] Updated docs
- [ ] No Update needed
- [ ] Unable to update docs

#### Expose More Information About Expression Parsing Errors ([#328](https://github.com/player-ui/player/pull/328))

Types - Expose types/utilities around expression parsing errors

### Does your PR have any documentation updates?

- [ ] Updated docs
- [x] No Update needed
- [ ] Unable to update docs

#### Fix `commaNumber` Formatting when Using a Precision of 0 ([#319](https://github.com/player-ui/player/pull/319))

Common Types Plugin - Fix `commaNumber` Formatting when Using a Precision of 0

#### Expression Parser Strictness ([#315](https://github.com/player-ui/player/pull/315))

Expose Expression Parser's strictness option via the `resolveOptions` hook

---

#### 🐛 Bug Fix

- Release main [#335](https://github.com/player-ui/player/pull/335) ([@intuit-svc](https://github.com/intuit-svc))
- Update Player Tools Version [#334](https://github.com/player-ui/player/pull/334) ([@KetanReddy](https://github.com/KetanReddy))
- Version Selector Fixes [#330](https://github.com/player-ui/player/pull/330) ([@KetanReddy](https://github.com/KetanReddy))
- Move managed player mock flows to shared reference asset mocks [#217](https://github.com/player-ui/player/pull/217) (nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))
- Android: Preserve old rendering path for non-suspendable assets [#314](https://github.com/player-ui/player/pull/314) ([@sugarmanz](https://github.com/sugarmanz) [@brocollie08](https://github.com/brocollie08))
- Expose More Information About Expression Parsing Errors [#328](https://github.com/player-ui/player/pull/328) ([@KetanReddy](https://github.com/KetanReddy))
- update iOS contributing guide [#323](https://github.com/player-ui/player/pull/323) ([@hborawski](https://github.com/hborawski))
- update rules_player to latest 0.12.0 [#322](https://github.com/player-ui/player/pull/322) ([@hborawski](https://github.com/hborawski) [@brocollie08](https://github.com/brocollie08))
- Fix `commaNumber` Formatting when Using a Precision of 0 [#319](https://github.com/player-ui/player/pull/319) ([@KetanReddy](https://github.com/KetanReddy))
- Expression Parser Strictness [#315](https://github.com/player-ui/player/pull/315) ([@KetanReddy](https://github.com/KetanReddy))
- Common Types Plugin restoring old dataRefs [#302](https://github.com/player-ui/player/pull/302) (alejandro_fimbres@intuit.com [@lexfm](https://github.com/lexfm) [@KetanReddy](https://github.com/KetanReddy))

#### 📝 Documentation

- [Docs] Update the DSL Benefits in Schema Section [#326](https://github.com/player-ui/player/pull/326) ([@KetanReddy](https://github.com/KetanReddy))
- refactor nav docs slightly to better call out onEnd expressions [#321](https://github.com/player-ui/player/pull/321) ([@hborawski](https://github.com/hborawski))
- PR Checklist update [#309](https://github.com/player-ui/player/pull/309) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo))
- add syntax examples for default expressions [#317](https://github.com/player-ui/player/pull/317) ([@hborawski](https://github.com/hborawski))

#### Authors: 11

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- afimbres (alejandro_fimbres@intuit.com)
- Alex Fimbres ([@lexfm](https://github.com/lexfm))
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Marlon "Marky" Ercillo ([@mercillo](https://github.com/mercillo))
- mercillo (marlon_ercillo@intuit.com)
- zwu01 (nancy_wu1@intuit.com)

---

# 0.7.1 (Tue Mar 05 2024)

### Release Notes

#### [Android] `AsyncHydrationTrackerPlugin` ([#296](https://github.com/player-ui/player/pull/296))

Introduction of `AsyncHydrationTrackerPlugin` to provide a mechanism for reacting when `SuspendableAsset` hydration is completely finished.

```kotlin
androidPlayer.asyncHydrationTrackerPlugin!!.hooks.onHydrationComplete.tap(this::class.java.name) {
    // process effects after hydration is complete
}
```

#### [Sync] Performance and Bugfix ([#306](https://github.com/player-ui/player/pull/306))

- Skip view updates for silent data changes
- Replace `reduce` calls for performance reasons
- Fix data change events not cascading properly when setting data

---

#### 🐛 Bug Fix

- Release main [#313](https://github.com/player-ui/player/pull/313) ([@intuit-svc](https://github.com/intuit-svc))
- bump @player-tools packages to 0.5.1 [#312](https://github.com/player-ui/player/pull/312) ([@hborawski](https://github.com/hborawski))
- iOS: prefix resource bundles to prevent naming collisions [#310](https://github.com/player-ui/player/pull/310) ([@hborawski](https://github.com/hborawski))
- [Android] `AsyncHydrationTrackerPlugin` [#296](https://github.com/player-ui/player/pull/296) ([@sugarmanz](https://github.com/sugarmanz))
- [Docs] Platform consolidation [#287](https://github.com/player-ui/player/pull/287) ([@sugarmanz](https://github.com/sugarmanz) nancy_wu1@intuit.com)
- [JVM] Handle invalid JSON as Player error [#303](https://github.com/player-ui/player/pull/303) ([@sugarmanz](https://github.com/sugarmanz))
- [Sync] Performance and Bugfix [#306](https://github.com/player-ui/player/pull/306) (ketan_reddy@intuit.com)

#### 📝 Documentation

- Fix documentation error on custom asset [#311](https://github.com/player-ui/player/pull/311) ([@ktamilvanan](https://github.com/ktamilvanan))
- [Docs] Update: DSLSchema [#304](https://github.com/player-ui/player/pull/304) (alejandro_fimbres@intuit.com [@lexfm](https://github.com/lexfm))

#### Authors: 8

- [@intuit-svc](https://github.com/intuit-svc)
- afimbres (alejandro_fimbres@intuit.com)
- Alex Fimbres ([@lexfm](https://github.com/lexfm))
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- KT ([@ktamilvanan](https://github.com/ktamilvanan))
- nancywu1 (nancy_wu1@intuit.com)

---

# 0.7.0 (Thu Feb 15 2024)

### Release Notes

#### `com.intuit.playerui` publishing scope ([#253](https://github.com/player-ui/player/pull/253))

Embracing the `player-ui` namespace, the base group ID, and correlating package scopes, have changed:
`com.intuit.player` -> `com.intuit.playerui`

1. Dropping `.jvm` from non-android artifacts
   - This was originally done to leave room for intermediate JS resource artifacts. This is no longer necessary due to improvements in our build process, and enables us to remove this redundancy.

| Artifact        | Internal                                                                                                | External                      |
| --------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Headless Player | `com.intuit.player.jvm:core`                                                                            | `com.intuit.playerui:core`    |
| Android Player  | `com.intuit.player.android:player`                                                                      | `com.intuit.playerui:android` |
| Plugins         | `com.intuit.player.plugins`<br/>`com.intuit.player.jvm.plugins`<br/>`com.intuit.player.android.plugins` | `com.intuit.playerui.plugins` |

#### Refactor existing DSL docs. ([#288](https://github.com/player-ui/player/pull/288))

Update DSL docs

#### Remove Applitools ([#277](https://github.com/player-ui/player/pull/277))

Enhance `AsyncViewStub.awaitView()` to ensure any child `AsyncViewStub`s are resolved as well. This really only affects initial hydration, preventing weird isolated rendering jank by ensuring everything is ready to be shown on screen before actually rendering the top-level asset.

<!--
  To include release notes in the automatic changelong, just add a level 1 markdown header below
  and include any markdown notes to go into the changelog: https://intuit.github.io/auto/docs/generated/changelog#additional-release-notes

  Example:

  # Release Notes
  Added new plugin, to use it:
  ```typescript
  const plugin = new Plugin(...)
  ```
-->

---

#### 🚀 Enhancement

- `com.intuit.playerui` publishing scope [#253](https://github.com/player-ui/player/pull/253) ([@sugarmanz](https://github.com/sugarmanz))
- feat: add github.dev links to docs [#278](https://github.com/player-ui/player/pull/278) (rafael_campos@intuit.com [@rafbcampos](https://github.com/rafbcampos))

#### 🐛 Bug Fix

- Release main [#301](https://github.com/player-ui/player/pull/301) ([@intuit-svc](https://github.com/intuit-svc))
- iOS: add asyncnodeplugin resource path to bazel.build zip [#300](https://github.com/player-ui/player/pull/300) (nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))
- fix: missing docs/site on docs links [#299](https://github.com/player-ui/player/pull/299) (rafael_campos@intuit.com [@rafbcampos](https://github.com/rafbcampos))
- fix: help to improve docs links with relative path [#298](https://github.com/player-ui/player/pull/298) (rafael_campos@intuit.com [@rafbcampos](https://github.com/rafbcampos))
- Refactor existing DSL docs. [#288](https://github.com/player-ui/player/pull/288) ([@KetanReddy](https://github.com/KetanReddy))
- AsyncNodePlugin- use named export, port iOS plugin [#295](https://github.com/player-ui/player/pull/295) (nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))
- Fix broken link in CONTRIBUTING.md [#291](https://github.com/player-ui/player/pull/291) ([@KetanReddy](https://github.com/KetanReddy))
- Remove Applitools [#277](https://github.com/player-ui/player/pull/277) ([@sugarmanz](https://github.com/sugarmanz) [@hborawski](https://github.com/hborawski))

#### 📝 Documentation

- [Docs] plugin and cli updates, links fix [#294](https://github.com/player-ui/player/pull/294) (alejandro_fimbres@intuit.com [@lexfm](https://github.com/lexfm))
- AssetProviderPlugin - Docs update [#283](https://github.com/player-ui/player/pull/283) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo))
- Plugins android clean up [#290](https://github.com/player-ui/player/pull/290) (sentony03@gmail.com nancy_wu1@intuit.com [@brocollie08](https://github.com/brocollie08))
- docDays/updated FAQS [#282](https://github.com/player-ui/player/pull/282) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo))
- iOS: Update plugin documentation [#284](https://github.com/player-ui/player/pull/284) ([@hborawski](https://github.com/hborawski) nancy_wu1@intuit.com)
- Update Team Page with New Members [#280](https://github.com/player-ui/player/pull/280) ([@KetanReddy](https://github.com/KetanReddy))
- iOS: Update Writing Plugins guide [#279](https://github.com/player-ui/player/pull/279) ([@hborawski](https://github.com/hborawski))
- [JVM] pom with minimal oss requirements [#275](https://github.com/player-ui/player/pull/275) ([@sugarmanz](https://github.com/sugarmanz))
- Fix SwiftUIPendingTransactionPlugin Docs Page [#276](https://github.com/player-ui/player/pull/276) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 14

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- afimbres (alejandro_fimbres@intuit.com)
- Alex Fimbres ([@lexfm](https://github.com/lexfm))
- brocollie08 (sentony03@gmail.com)
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))
- Marlon "Marky" Ercillo ([@mercillo](https://github.com/mercillo))
- mercillo (marlon_ercillo@intuit.com)
- nancywu1 (nancy_wu1@intuit.com)
- Rafael Campos ([@rafbcampos](https://github.com/rafbcampos))
- rcampos2 (rafael_campos@intuit.com)

---

# 0.6.0 (Thu Jan 25 2024)

#### 🚀 Enhancement

- Latest sync including AsyncNodePlugin [#263](https://github.com/player-ui/player/pull/263) (sentony03@gmail.com [@nancywu1](https://github.com/nancywu1) [@brocollie08](https://github.com/brocollie08))

#### 🐛 Bug Fix

- Release main [#274](https://github.com/player-ui/player/pull/274) ([@intuit-svc](https://github.com/intuit-svc))
- Playa 8756 - iOS add callTryCatchWrapper function on JSValue [#270](https://github.com/player-ui/player/pull/270) (nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))
- Release main [#273](https://github.com/player-ui/player/pull/273) ([@intuit-svc](https://github.com/intuit-svc))
- Fix `com.intuit.player:j2v8` transitive deps [#256](https://github.com/player-ui/player/pull/256) ([@sugarmanz](https://github.com/sugarmanz))
- update iOS StageRevertDataPluginTests [#264](https://github.com/player-ui/player/pull/264) (nancy_wu1@intuit.com [@nancywu1](https://github.com/nancywu1))

#### 📝 Documentation

- DSL documentation changes [#266](https://github.com/player-ui/player/pull/266) (rafael_campos@intuit.com [@rafbcampos](https://github.com/rafbcampos))

#### Authors: 9

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- brocollie08 (sentony03@gmail.com)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- nancywu1 (nancy_wu1@intuit.com)
- Rafael Campos ([@rafbcampos](https://github.com/rafbcampos))
- rcampos2 (rafael_campos@intuit.com)
- zwu01 (nancy_wu1@intuit.com)

---

# 0.5.1 (Thu Dec 07 2023)

#### 🐛 Bug Fix

- Release main [#259](https://github.com/player-ui/player/pull/259) ([@intuit-svc](https://github.com/intuit-svc))
- iOS - allow navigationFlowViewState attributes to take Any instead of string [#258](https://github.com/player-ui/player/pull/258) ([@zwu011](https://github.com/zwu011) [@nancywu1](https://github.com/nancywu1))

#### Authors: 3

- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- [@zwu011](https://github.com/zwu011)

---

# 0.5.0 (Tue Dec 05 2023)

### Release Notes

#### Sync Android and JVM packages to latest ([#222](https://github.com/player-ui/player/pull/222))

---

#### 🚀 Enhancement

- Sync Android and JVM packages to latest [#222](https://github.com/player-ui/player/pull/222) ([@Kiwiegg](https://github.com/Kiwiegg) [@sugarmanz](https://github.com/sugarmanz))

#### 🐛 Bug Fix

- Release main [#254](https://github.com/player-ui/player/pull/254) ([@intuit-svc](https://github.com/intuit-svc))

#### Authors: 3

- [@intuit-svc](https://github.com/intuit-svc)
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Larry ([@Kiwiegg](https://github.com/Kiwiegg))

---

# 0.4.5 (Mon Nov 27 2023)

#### 🐛 Bug Fix

- Release main [#251](https://github.com/player-ui/player/pull/251) ([@intuit-svc](https://github.com/intuit-svc))
- 177/ add plugin examples and managed player to demo app [#215](https://github.com/player-ui/player/pull/215) ([@zwu011](https://github.com/zwu011) [@nancywu1](https://github.com/nancywu1))
- iOS: add SwiftUIPendingTransactionPlugin to reference asset dependencies [#250](https://github.com/player-ui/player/pull/250) ([@hborawski](https://github.com/hborawski))
- Mocks for plugins [#206](https://github.com/player-ui/player/pull/206) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo) [@zwu011](https://github.com/zwu011) [@hborawski](https://github.com/hborawski) [@brocollie08](https://github.com/brocollie08) [@adierkens](https://github.com/adierkens) [@intuit-svc](https://github.com/intuit-svc))
- store cancellables in ManagedPlayerViewModelTests [#210](https://github.com/player-ui/player/pull/210) ([@hborawski](https://github.com/hborawski))
- apply swift 6 warning fix to flaky iOS tests [#207](https://github.com/player-ui/player/pull/207) ([@hborawski](https://github.com/hborawski))
- iOS: make AssetBeacon equatable and add public init for metadata [#248](https://github.com/player-ui/player/pull/248) ([@hborawski](https://github.com/hborawski))
- Singular workflow for CI [#214](https://github.com/player-ui/player/pull/214) (sentony03@gmail.com [@brocollie08](https://github.com/brocollie08))
- update Gemfile.lock [#208](https://github.com/player-ui/player/pull/208) ([@hborawski](https://github.com/hborawski))

#### 🏠 Internal

- Update ruby version in build [#246](https://github.com/player-ui/player/pull/246) ([@adierkens](https://github.com/adierkens))

#### Authors: 9

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- [@zwu011](https://github.com/zwu011)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- brocollie08 (sentony03@gmail.com)
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Marlon "Marky" Ercillo ([@mercillo](https://github.com/mercillo))
- mercillo (marlon_ercillo@intuit.com)

---

# 0.4.4 (Mon Nov 20 2023)

#### 🐛 Bug Fix

- Release main [#249](https://github.com/player-ui/player/pull/249) ([@intuit-svc](https://github.com/intuit-svc))
- iOS: make AssetBeacon equatable and add public init for metadata [#248](https://github.com/player-ui/player/pull/248) ([@hborawski](https://github.com/hborawski))

#### 🏠 Internal

- Update ruby version in build [#246](https://github.com/player-ui/player/pull/246) ([@adierkens](https://github.com/adierkens))

#### Authors: 3

- [@intuit-svc](https://github.com/intuit-svc)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Harris Borawski ([@hborawski](https://github.com/hborawski))

---

# 0.4.3 (Fri Nov 17 2023)

### Release Notes

#### Add Automation ID to Error Element in Storybook ([#245](https://github.com/player-ui/player/pull/245))

Storybook error element has a `data-automation-id` property which allows it to be programmably found in tests

---

#### 🐛 Bug Fix

- Release main [#247](https://github.com/player-ui/player/pull/247) ([@intuit-svc](https://github.com/intuit-svc))
- Add Automation ID to Error Element in Storybook [#245](https://github.com/player-ui/player/pull/245) ([@KetanReddy](https://github.com/KetanReddy))
- iOS: port async WrappedFunction update [#244](https://github.com/player-ui/player/pull/244) ([@hborawski](https://github.com/hborawski))
- iOS: rewrite publisher assertions to be async [#234](https://github.com/player-ui/player/pull/234) ([@hborawski](https://github.com/hborawski))
- Fix PR Titles Created During Release [#242](https://github.com/player-ui/player/pull/242) ([@KetanReddy](https://github.com/KetanReddy))

#### 🏠 Internal

- Update auto version. Filter release trigger from changelogs [#243](https://github.com/player-ui/player/pull/243) ([@adierkens](https://github.com/adierkens))

#### 📝 Documentation

- Update broken link in contributing docs [#238](https://github.com/player-ui/player/pull/238) ([@adierkens](https://github.com/adierkens))

#### Authors: 4

- [@intuit-svc](https://github.com/intuit-svc)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.4.2 (Thu Nov 16 2023)

### Release Notes

#### Add better error messaging for failed expression eval and parsing ([#239](https://github.com/player-ui/player/pull/239))

Improved error messages for parse and eval failures for expressions

---

#### 🐛 Bug Fix

- Release ${GITHUB_REF##\*/} [#241](https://github.com/player-ui/player/pull/241) ([@intuit-svc](https://github.com/intuit-svc))
- adding swiftuipendingtransactionplugin [#237](https://github.com/player-ui/player/pull/237) ([@zwu011](https://github.com/zwu011) [@nancywu1](https://github.com/nancywu1))
- Add better error messaging for failed expression eval and parsing [#239](https://github.com/player-ui/player/pull/239) ([@adierkens](https://github.com/adierkens))

#### Authors: 4

- [@intuit-svc](https://github.com/intuit-svc)
- [@nancywu1](https://github.com/nancywu1)
- [@zwu011](https://github.com/zwu011)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))

---

# 0.4.1 (Wed Nov 15 2023)

### Release Notes

#### Pin @moncao-editor/react to non `.mjs` Only Version ([#230](https://github.com/player-ui/player/pull/230))

Pin `@moncao-editor/react` to `4.3.1`

---

#### 🐛 Bug Fix

- Release ${GITHUB_REF##\*/} [#236](https://github.com/player-ui/player/pull/236) ([@intuit-svc](https://github.com/intuit-svc))
- build: comment out major doc deploy for now [#235](https://github.com/player-ui/player/pull/235) ([@hborawski](https://github.com/hborawski))
- Release ${GITHUB_REF##\*/} [#233](https://github.com/player-ui/player/pull/233) ([@intuit-svc](https://github.com/intuit-svc))
- remove version prefix from doc release path [#232](https://github.com/player-ui/player/pull/232) ([@hborawski](https://github.com/hborawski))
- iOS: Update precompile script to source zshrc [#226](https://github.com/player-ui/player/pull/226) ([@hborawski](https://github.com/hborawski))
- Release ${GITHUB_REF##\*/} [#231](https://github.com/player-ui/player/pull/231) ([@intuit-svc](https://github.com/intuit-svc))
- Pin @moncao-editor/react to non `.mjs` Only Version [#230](https://github.com/player-ui/player/pull/230) ([@KetanReddy](https://github.com/KetanReddy))

#### Authors: 3

- [@intuit-svc](https://github.com/intuit-svc)
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Ketan Reddy ([@KetanReddy](https://github.com/KetanReddy))

---

# 0.3.0 (Thu Nov 03 2022)

#### 🚀 Enhancement

- Core package organization, and renaming to `ReactPlayer` [#93](https://github.com/player-ui/player/pull/93) ([@adierkens](https://github.com/adierkens))
- Enhancement/Parser Rewrite for plugins [#80](https://github.com/player-ui/player/pull/80) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo))

#### 🐛 Bug Fix

- Release main [#101](https://github.com/player-ui/player/pull/101) ([@intuit-svc](https://github.com/intuit-svc))
- Update documentation [#96](https://github.com/player-ui/player/pull/96) ([@KVSRoyal](https://github.com/KVSRoyal))
- run a separate workflow for forked PRs without write capable cache keys [#97](https://github.com/player-ui/player/pull/97) ([@hborawski](https://github.com/hborawski))
- [iOS] relax requirements for sending beacon metadata [#88](https://github.com/player-ui/player/pull/88) ([@hborawski](https://github.com/hborawski))
- [iOS] fix TestPlayer test helper dependency [#83](https://github.com/player-ui/player/pull/83) ([@hborawski](https://github.com/hborawski))
- [iOS] fix runtime warnings for published variables in Xcode14 [#84](https://github.com/player-ui/player/pull/84) ([@hborawski](https://github.com/hborawski))
- [iOS] make some additional properties public [#82](https://github.com/player-ui/player/pull/82) ([@hborawski](https://github.com/hborawski))
- change platform groupid [#81](https://github.com/player-ui/player/pull/81) (sentony03@gmail.com [@brocollie08](https://github.com/brocollie08))
- [iOS] add registerPlugin(\_:) to HeadlessPlayer API [#79](https://github.com/player-ui/player/pull/79) ([@hborawski](https://github.com/hborawski))
- Cleanup Android dependencies [#77](https://github.com/player-ui/player/pull/77) ([@sugarmanz](https://github.com/sugarmanz))

#### 📝 Documentation

- Docs: fix sidenav scrolling on mobile [#100](https://github.com/player-ui/player/pull/100) ([@adierkens](https://github.com/adierkens))
- Add algolia search to /latest/ site [#76](https://github.com/player-ui/player/pull/76) ([@adierkens](https://github.com/adierkens))

#### Authors: 9

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- brocollie08 (sentony03@gmail.com)
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Kori South ([@KVSRoyal](https://github.com/KVSRoyal))
- Marlon Ercillo ([@mercillo](https://github.com/mercillo))
- mercillo (marlon_ercillo@intuit.com)

---

# 0.2.0 (Tue Aug 30 2022)

#### 🚀 Enhancement

- Sync changes up to 57537b9 [#69](https://github.com/player-ui/player/pull/69) ([@adierkens](https://github.com/adierkens))

#### 🐛 Bug Fix

- Remove exit on error flag in release script [#75](https://github.com/player-ui/player/pull/75) ([@adierkens](https://github.com/adierkens))
- Release main [#73](https://github.com/player-ui/player/pull/73) ([@intuit-svc](https://github.com/intuit-svc))
- add delay before screenshotting for animations to finish [#72](https://github.com/player-ui/player/pull/72) ([@hborawski](https://github.com/hborawski))
- Release main [#71](https://github.com/player-ui/player/pull/71) ([@intuit-svc](https://github.com/intuit-svc))
- split out test helper functionality so XCTest isn't a hard requirement [#70](https://github.com/player-ui/player/pull/70) ([@hborawski](https://github.com/hborawski))
- Remove unused react-types package [#68](https://github.com/player-ui/player/pull/68) ([@adierkens](https://github.com/adierkens))
- switch removal from empty node [#67](https://github.com/player-ui/player/pull/67) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo))
- upgrade to xcode 13.4.1 [#65](https://github.com/player-ui/player/pull/65) ([@hborawski](https://github.com/hborawski))
- dont use bazel to push since the stamping wont work after shipit [#63](https://github.com/player-ui/player/pull/63) ([@hborawski](https://github.com/hborawski))
- try/catch pod push in plugin [#62](https://github.com/player-ui/player/pull/62) ([@hborawski](https://github.com/hborawski))
- move pod push to afterShipIt to have upload-assets finish first [#61](https://github.com/player-ui/player/pull/61) ([@hborawski](https://github.com/hborawski))
- Add workflow for fixing tags after failed release [#60](https://github.com/player-ui/player/pull/60) ([@adierkens](https://github.com/adierkens))
- fix pod release plugin [#59](https://github.com/player-ui/player/pull/59) ([@hborawski](https://github.com/hborawski))
- add local auto plugin to run bazel pod push after release [#57](https://github.com/player-ui/player/pull/57) ([@hborawski](https://github.com/hborawski))
- Fix the bin entry for the cli [#58](https://github.com/player-ui/player/pull/58) ([@adierkens](https://github.com/adierkens))
- allow caching ios tests again [#56](https://github.com/player-ui/player/pull/56) ([@hborawski](https://github.com/hborawski))
- set applitools env variables for iOS tests [#27](https://github.com/player-ui/player/pull/27) ([@hborawski](https://github.com/hborawski))
- fix IR backend for kotlinx serialization [#55](https://github.com/player-ui/player/pull/55) ([@sugarmanz](https://github.com/sugarmanz))
- Add subpath support for published docs [#54](https://github.com/player-ui/player/pull/54) ([@adierkens](https://github.com/adierkens))
- enhance error state deserialization & stacktrace logging in player view model [#50](https://github.com/player-ui/player/pull/50) ([@sugarmanz](https://github.com/sugarmanz))

#### 📝 Documentation

- added templates to content navigation, fixed the link to reference as… [#51](https://github.com/player-ui/player/pull/51) (marlon_ercillo@intuit.com [@mercillo](https://github.com/mercillo))

#### Authors: 6

- [@intuit-svc](https://github.com/intuit-svc)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
- Marlon Ercillo ([@mercillo](https://github.com/mercillo))
- mercillo (marlon_ercillo@intuit.com)

---

# 0.1.0 (Tue Aug 02 2022)

### Release Notes

#### Fix version stamping. Add stamping to nextjs docs ([#11](https://github.com/player-ui/player/pull/11))

- Fixes the stamping for version and sha in `core` and `web` modules
- Stamps the nextjs docs for analytics id

#### NPM publishing support ([#3](https://github.com/player-ui/player/pull/3))

Adding build integration to publish all js packages to `npm`

---

#### 🚀 Enhancement

- Migrate from tapable to tapable-ts [#14](https://github.com/player-ui/player/pull/14) ([@adierkens](https://github.com/adierkens))

#### 🐛 Bug Fix

- Release main [#45](https://github.com/player-ui/player/pull/45) ([@intuit-svc](https://github.com/intuit-svc))
- rebuild pod zip in release [#43](https://github.com/player-ui/player/pull/43) ([@hborawski](https://github.com/hborawski))
- Publish vscode extension [#42](https://github.com/player-ui/player/pull/42) ([@adierkens](https://github.com/adierkens))
- persist iOS zip from iOS part of build [#41](https://github.com/player-ui/player/pull/41) ([@hborawski](https://github.com/hborawski))
- remove version prefix [#40](https://github.com/player-ui/player/pull/40) ([@hborawski](https://github.com/hborawski))
- add release flag to run command [#39](https://github.com/player-ui/player/pull/39) ([@hborawski](https://github.com/hborawski))
- add proper flag to build for podspec stamping [#38](https://github.com/player-ui/player/pull/38) ([@hborawski](https://github.com/hborawski))
- rebuild the podspec, not the pod [#37](https://github.com/player-ui/player/pull/37) ([@hborawski](https://github.com/hborawski))
- change version to placeholder for stamping [#36](https://github.com/player-ui/player/pull/36) ([@hborawski](https://github.com/hborawski))
- change version to placeholder for stamping [#35](https://github.com/player-ui/player/pull/35) ([@hborawski](https://github.com/hborawski))
- update rules_player to 0.5.1 [#34](https://github.com/player-ui/player/pull/34) ([@hborawski](https://github.com/hborawski))
- read sha as batch id [#31](https://github.com/player-ui/player/pull/31) ([@sugarmanz](https://github.com/sugarmanz))
- Update default sideEffects flag for npm packages [#33](https://github.com/player-ui/player/pull/33) ([@adierkens](https://github.com/adierkens))
- get directory of script instead of relative path [#30](https://github.com/player-ui/player/pull/30) ([@hborawski](https://github.com/hborawski))
- Port android changes [#29](https://github.com/player-ui/player/pull/29) (sentony03@gmail.com [@brocollie08](https://github.com/brocollie08))
- dont persist everything, just the ios-build-number [#28](https://github.com/player-ui/player/pull/28) ([@hborawski](https://github.com/hborawski))
- CocoaPod publishing [#20](https://github.com/player-ui/player/pull/20) ([@hborawski](https://github.com/hborawski))
- Applitools Test [#10](https://github.com/player-ui/player/pull/10) (sentony03@gmail.com [@sugarmanz](https://github.com/sugarmanz) [@brocollie08](https://github.com/brocollie08))
- Sync updates [#26](https://github.com/player-ui/player/pull/26) ([@adierkens](https://github.com/adierkens))
- Fix validation namespace collision in compiled module [#25](https://github.com/player-ui/player/pull/25) ([@adierkens](https://github.com/adierkens))
- bring over latest jvm code [#22](https://github.com/player-ui/player/pull/22) ([@sugarmanz](https://github.com/sugarmanz))
- Use remote caching for bazel targets [#21](https://github.com/player-ui/player/pull/21) ([@adierkens](https://github.com/adierkens))
- Add missing package.json attrs [#15](https://github.com/player-ui/player/pull/15) ([@adierkens](https://github.com/adierkens))
- fix maven repos [#18](https://github.com/player-ui/player/pull/18) ([@sugarmanz](https://github.com/sugarmanz))
- import GPG key [#17](https://github.com/player-ui/player/pull/17) ([@sugarmanz](https://github.com/sugarmanz))
- configure JAR publishing to Maven Central via rules [#16](https://github.com/player-ui/player/pull/16) ([@sugarmanz](https://github.com/sugarmanz))
- Fix version stamping. Add stamping to nextjs docs [#11](https://github.com/player-ui/player/pull/11) ([@adierkens](https://github.com/adierkens))
- Analytics for docs [#9](https://github.com/player-ui/player/pull/9) ([@adierkens](https://github.com/adierkens))
- Fix peer dependency in metrics plugin [#6](https://github.com/player-ui/player/pull/6) ([@adierkens](https://github.com/adierkens))
- Bump rules_player. Fix package.json generation [#5](https://github.com/player-ui/player/pull/5) ([@adierkens](https://github.com/adierkens))
- Add registry to cli pkg [#4](https://github.com/player-ui/player/pull/4) ([@adierkens](https://github.com/adierkens))
- NPM publishing support [#3](https://github.com/player-ui/player/pull/3) ([@adierkens](https://github.com/adierkens))

#### ⚠️ Pushed to `main`

- Update build dependencies ([@adierkens](https://github.com/adierkens))
- project scaffold ([@intuit-svc](https://github.com/intuit-svc))

#### 🏠 Internal

- Reorder docs match for CODEOWNERS [#23](https://github.com/player-ui/player/pull/23) ([@adierkens](https://github.com/adierkens))
- Update code-owners [#8](https://github.com/player-ui/player/pull/8) ([@adierkens](https://github.com/adierkens))

#### 📝 Documentation

- Fix formatting in getting-started docs [#7](https://github.com/player-ui/player/pull/7) ([@adierkens](https://github.com/adierkens))

#### Authors: 6

- [@brocollie08](https://github.com/brocollie08)
- [@intuit-svc](https://github.com/intuit-svc)
- Adam Dierkens ([@adierkens](https://github.com/adierkens))
- brocollie08 (sentony03@gmail.com)
- Harris Borawski ([@hborawski](https://github.com/hborawski))
- Jeremiah Zucker ([@sugarmanz](https://github.com/sugarmanz))
