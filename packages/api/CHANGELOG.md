# @lapis-notes/api

## 0.15.0

### Minor Changes

- [#261](https://github.com/lapismd/lapis-notes/pull/261)
  [`870ee40`](https://github.com/lapismd/lapis-notes/commit/870ee4051559547bec77e61bd26b0392cfb854fb)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Register enabled plugins'
  workflow actions with the native workflows engine (`register_plugin_actions`),
  export `pluginActionDeclarations`, and stop the workflow declaration
  registrars when the workspace session closes.

## 0.14.0

### Minor Changes

- [#259](https://github.com/lapismd/lapis-notes/pull/259)
  [`c593e0a`](https://github.com/lapismd/lapis-notes/commit/c593e0a66e0a54774e37f487ca82f2a3cff54607)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Register enabled plugins'
  declarative workflow triggers with the admitted native workflows port. The
  plugin manager now sends one replacing `register_plugin_triggers` on plugin
  load, enable, disable and unload and when a port is admitted. The new
  `@lapis-notes/api/workflow-contributions` export provides
  `pluginTriggerDeclarations`, `validateWorkflowContributions` and the
  contribution types.

## 0.13.0

### Minor Changes

- [#257](https://github.com/lapismd/lapis-notes/pull/257)
  [`1ead1ea`](https://github.com/lapismd/lapis-notes/commit/1ead1ea5b4b00493b09f50f3af03d3e269e0b2dd)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Let plugins contribute
  declarative workflow triggers and actions through
  `lapis.contributes.workflowTriggers` and `workflowActions`, and add the
  `register_plugin_triggers` and `plugin_triggers` commands to the admitted
  native workflows port.

## 0.12.0

### Minor Changes

- [#254](https://github.com/lapismd/lapis-notes/pull/254)
  [`cdcf02f`](https://github.com/lapismd/lapis-notes/commit/cdcf02f8cf9061effbdc6f6b2ed75e8e2f6701a8)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Type the
  `criteria_preview` command and reply on the `NativeWorkflows` port, with the
  `WorkflowCriteria` and `WorkflowCriteriaPreview` DTOs, and validate that reply
  in `NativeWorkflowsSession`.

## 0.11.0

### Minor Changes

- [#245](https://github.com/lapismd/lapis-notes/pull/245)
  [`0715681`](https://github.com/lapismd/lapis-notes/commit/071568126cc37c35c5fc65e6db2d81b01f3833d0)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Share every public Design
  Core entry, `@lapismd/mira`, `@lapismd/mira-editor`, `bits-ui`, `@dnd-kit/*`
  and `yaml` with plugins through the host-module catalogue and the browser
  import map, so plugins that declare them no longer bundle their own copies.
  Hosts that build their own import map must depend on these packages.

### Patch Changes

- [#248](https://github.com/lapismd/lapis-notes/pull/248)
  [`a764687`](https://github.com/lapismd/lapis-notes/commit/a7646878dd51c61fb782c50c92ae1b2adaf90be9)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Build against
  `@lapismd/design-core` 0.16 and accept 0.15 and 0.16 as peers. Design Core
  0.16 adds a hover/focus close button to Bottom Panel tabs, puts the active
  tab's highlight on the strip's divider, and turns on grayscale font smoothing
  for the app.
- Updated dependencies
  [[`a764687`](https://github.com/lapismd/lapis-notes/commit/a7646878dd51c61fb782c50c92ae1b2adaf90be9)]:
  - @lapis-notes/ui@0.2.11

## 0.10.1

### Patch Changes

- [#243](https://github.com/lapismd/lapis-notes/pull/243)
  [`4061ebe`](https://github.com/lapismd/lapis-notes/commit/4061ebed44814edbb8e39dd11657c23adaa22b4d)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add `identityScopes` to
  OAuth provider configuration so consent also requests the scopes the user-info
  endpoint needs, such as `openid email` for Google, without granting them to
  the plugin.

## 0.10.0

### Minor Changes

- [#239](https://github.com/lapismd/lapis-notes/pull/239)
  [`b982f82`](https://github.com/lapismd/lapis-notes/commit/b982f822b616f9d1c3edd351cb0fca1ad4c32d4c)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add the admitted native
  workflows port. `@lapis-notes/api/native-workflows` exports the workflow DTOs,
  the `NativeWorkflows` interface and `NativeWorkflowsSession`, plus
  `admitNativeWorkflows(app, transport)` and `nativeWorkflowsOf(app)`. The
  session validates each reply, never retries a mutation and fences late replies
  when the App is disposed, without cancelling native work.

## 0.9.0

### Minor Changes

- [#238](https://github.com/lapismd/lapis-notes/pull/238)
  [`a2a1ce3`](https://github.com/lapismd/lapis-notes/commit/a2a1ce3b5d7354cb080c2ca72c4a77d6ae9e718a)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add
  `createPluginOAuthHost`, a portable authorization-code OAuth host with PKCE,
  token refresh and origin fencing, plus `createPopupAuthorizer` and
  `completeOAuthPopup` for web consent popups.

## 0.8.0

### Minor Changes

- [#235](https://github.com/lapismd/lapis-notes/pull/235)
  [`d90432b`](https://github.com/lapismd/lapis-notes/commit/d90432b62e7a5c56b1cd959c7885c0129e085c6e)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add host-run plugin
  OAuth: plugins approved for `plugin:oauth` link accounts and make
  authenticated requests through `plugin.oauth` without holding tokens, with an
  in-memory host for tests and Storybook.

## 0.7.0

### Minor Changes

- [#231](https://github.com/lapismd/lapis-notes/pull/231)
  [`4e60b6e`](https://github.com/lapismd/lapis-notes/commit/4e60b6e76e2f78a25c779060125bf274aa694ecc)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Resolve declarative
  settings option sources through `app.configurationOptionSources` when the
  Workspace Settings registry does not hold them, and accept
  `@lapismd/design-core` 0.14 as a peer.

### Patch Changes

- [#231](https://github.com/lapismd/lapis-notes/pull/231)
  [`a2e4ec3`](https://github.com/lapismd/lapis-notes/commit/a2e4ec311f7dec944a23b4b6c5bce471062b3bc3)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Render `Modal` when
  `open()` is called right after construction, and place `SuggestModal` and
  `FuzzySuggestModal` content inside the dialog body so plugin pickers are
  visible.
- Updated dependencies
  [[`be372bf`](https://github.com/lapismd/lapis-notes/commit/be372bf069c89c5f64c4508925044f0560a94166),
  [`4e60b6e`](https://github.com/lapismd/lapis-notes/commit/4e60b6e76e2f78a25c779060125bf274aa694ecc)]:
  - @lapis-notes/ui@0.2.9

## 0.6.23

### Patch Changes

- [#226](https://github.com/lapismd/lapis-notes/pull/226)
  [`1fa9288`](https://github.com/lapismd/lapis-notes/commit/1fa9288469fd5b46d422b6975a512fae5422d279)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve the signed
  release envelope in verified plugin installations so native operations can
  authenticate their package independently.

## 0.6.22

### Patch Changes

- [#220](https://github.com/lapismd/lapis-notes/pull/220)
  [`b7f0398`](https://github.com/lapismd/lapis-notes/commit/b7f039821cebcee468852509b4802aef4a006d3c)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Allow plugins to declare
  optional capabilities so local features remain available without native bank
  services. Optional declarations still require trusted host approval before
  native service or secret access; required capability refusal and
  activation-scoped revocation remain unchanged.

## 0.6.21

### Patch Changes

- [#218](https://github.com/lapismd/lapis-notes/pull/218)
  [`b009ab2`](https://github.com/lapismd/lapis-notes/commit/b009ab298f977fefbf72160e77f31054b820a7ed)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add an explicitly
  admitted, activation-scoped plugin.services API for bounded native service
  calls. Native hosts retain service admission, durable execution and credential
  custody; cancellation never retries accepted operations or falls back to
  renderer IO.

## 0.6.20

### Patch Changes

- [#214](https://github.com/lapismd/lapis-notes/pull/214)
  [`a28867c`](https://github.com/lapismd/lapis-notes/commit/a28867c2722f0925df85b38a4b313a8952d93b8c)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Avoid invalidating native
  metadata consumers for unrelated durable-state commits, while retaining
  metadata publication ordering and database reset observation.

## 0.6.19

### Patch Changes

- [#210](https://github.com/lapismd/lapis-notes/pull/210)
  [`c047fd5`](https://github.com/lapismd/lapis-notes/commit/c047fd523117b392c882ea483681083d5db1df5e)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Wait for native editing
  admissions accepted during leave checks, while preserving failed-claim
  protection and avoiding write replay.

## 0.6.18

### Patch Changes

- [#207](https://github.com/lapismd/lapis-notes/pull/207)
  [`7a5f658`](https://github.com/lapismd/lapis-notes/commit/7a5f6582f834d845a7b94372a83a738a0448e5ba)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Upgrade the browser Turso
  driver to retain progress during lock contention and verify retained
  application data across the upgrade.

## 0.6.17

### Patch Changes

- [#205](https://github.com/lapismd/lapis-notes/pull/205)
  [`45f65fc`](https://github.com/lapismd/lapis-notes/commit/45f65fc321aa21353a93a91b01b384d0910c660b)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add explicit origin,
  private-network and credential-binding controls for native plugin jobs. Keep
  stored credentials opaque and provide write-only replacement and removal with
  native configured status.

## 0.6.16

### Patch Changes

- [#200](https://github.com/lapismd/lapis-notes/pull/200)
  [`70a658d`](https://github.com/lapismd/lapis-notes/commit/70a658d1ad547c58c415ea4ef6be02af2c520121)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Allow a Tauri mobile host
  to open a vault session with its own direct database provider and present the
  shared workspace for an app-managed vault.

- [#204](https://github.com/lapismd/lapis-notes/pull/204)
  [`9d34e7f`](https://github.com/lapismd/lapis-notes/commit/9d34e7f94721ffae62fbcf6f7996c6e9efea69b5)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Allow trusted plugins to
  request a host-backed `plugin:secrets` capability. The workspace profile
  passes the host's credential service into the plugin lifecycle. A plugin uses
  `this.secrets.get`, `set`, and `delete` within its own approved scope.

## 0.6.15

### Patch Changes

- [#201](https://github.com/lapismd/lapis-notes/pull/201)
  [`343ca74`](https://github.com/lapismd/lapis-notes/commit/343ca7461506aa49552e8633879051a8e310d656)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add typed headless plugin
  job declarations, an App-owned native observation port and shared settings for
  opt-in schedules, scoped grants, history and runner handoff.

## 0.6.14

### Patch Changes

- [#198](https://github.com/lapismd/lapis-notes/pull/198)
  [`fc90a05`](https://github.com/lapismd/lapis-notes/commit/fc90a059e04e944c2f3b8f11e4283a0c8f9d3c08)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Support the patched
  i18next 26 peer alongside existing i18next 25 compatibility. Qualify deep
  translation resource merges, locale selection, interpolation and disposal
  against the patched major so hosts can adopt it without a dependency override.

## 0.6.13

### Patch Changes

- [#196](https://github.com/lapismd/lapis-notes/pull/196)
  [`1de080c`](https://github.com/lapismd/lapis-notes/commit/1de080c6e290687059720866210f3c5a096673ea)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Wait for browser database
  ownership to be released before completing vault teardown.

## 0.6.12

### Patch Changes

- [#190](https://github.com/lapismd/lapis-notes/pull/190)
  [`47cdeda`](https://github.com/lapismd/lapis-notes/commit/47cdedab23b16ed0cc5678565b2c8ee9d44c827e)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep shell startup
  responsive by reporting installed-plugin discovery and indexed-extension
  enablement, and yielding for startup status painting before each plugin loads.

## 0.6.11

### Patch Changes

- [#188](https://github.com/lapismd/lapis-notes/pull/188)
  [`4a35e40`](https://github.com/lapismd/lapis-notes/commit/4a35e40106b7b663dc335d4daa89c2ae169a9a03)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`4a35e40`](https://github.com/lapismd/lapis-notes/commit/4a35e40106b7b663dc335d4daa89c2ae169a9a03)]:
  - @lapis-notes/ui@0.2.8

## 0.6.10

### Patch Changes

- [#184](https://github.com/lapismd/lapis-notes/pull/184)
  [`daef091`](https://github.com/lapismd/lapis-notes/commit/daef0915b7c5c88da7b8997097a5dee896f72bdf)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`daef091`](https://github.com/lapismd/lapis-notes/commit/daef0915b7c5c88da7b8997097a5dee896f72bdf)]:
  - @lapis-notes/ui@0.2.6

## 0.6.9

### Patch Changes

- [#161](https://github.com/lapismd/lapis-notes/pull/161)
  [`34ea70e`](https://github.com/lapismd/lapis-notes/commit/34ea70e3cacb67e207f6a6c6d4a235043efefc76)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Reject retired shared AI
  distribution by original artifact origin or verified source provenance,
  including legacy cached catalogs without a registry download endpoint.
  Preserve third-party/native AI and existing installed data.
- Updated dependencies
  [[`498a089`](https://github.com/lapismd/lapis-notes/commit/498a089e230d323852ab9b98346e45179a74461b)]:
  - @lapis-notes/ui@0.2.4

## 0.6.8

### Patch Changes

- [#152](https://github.com/lapismd/lapis-notes/pull/152)
  [`e575ecf`](https://github.com/lapismd/lapis-notes/commit/e575ecf7e15c47e2fca5f36c070f86acb94fddf9)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`e575ecf`](https://github.com/lapismd/lapis-notes/commit/e575ecf7e15c47e2fca5f36c070f86acb94fddf9)]:
  - @lapis-notes/ui@0.2.3

## 0.6.7

### Patch Changes

- [#126](https://github.com/lapismd/lapis-notes/pull/126)
  [`036204b`](https://github.com/lapismd/lapis-notes/commit/036204b0b52d70dd817a97983cefc3835f306cd8)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`036204b`](https://github.com/lapismd/lapis-notes/commit/036204b0b52d70dd817a97983cefc3835f306cd8)]:
  - @lapis-notes/ui@0.2.2

## 0.6.6

### Patch Changes

- [#136](https://github.com/lapismd/lapis-notes/pull/136)
  [`d51d6ac`](https://github.com/lapismd/lapis-notes/commit/d51d6acbabbbef1d6a04c187c696432705340661)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Fence and drain App-owned
  native Sync calls before session writer protection, restore live leases after
  refused leave, and await presentation transport detachment without closing
  native-owned work.

## 0.6.5

### Patch Changes

- [#130](https://github.com/lapismd/lapis-notes/pull/130)
  [`6b2d021`](https://github.com/lapismd/lapis-notes/commit/6b2d021da8213bb73ba41ff795abd65f600a7dcb)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Support explicit retry of
  failed vault discovery and SyncHost initialization while retaining shared
  active/completed work and disposal fences.

  Protect installed skills using complete byte snapshots and conditional binary
  writes, including local invalid UTF-8 edits that decode identically to
  packaged text.

## 0.6.4

### Patch Changes

- [#123](https://github.com/lapismd/lapis-notes/pull/123)
  [`2645d4b`](https://github.com/lapismd/lapis-notes/commit/2645d4ba3689a6a153d8fe2face6773589ccb1c0)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`2645d4b`](https://github.com/lapismd/lapis-notes/commit/2645d4ba3689a6a153d8fe2face6773589ccb1c0)]:
  - @lapis-notes/ui@0.2.1

## 0.6.3

### Patch Changes

- [#120](https://github.com/lapismd/lapis-notes/pull/120)
  [`3c91239`](https://github.com/lapismd/lapis-notes/commit/3c91239e31f9eeba38c204d722045c94ed992b1a)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add the optional App- and
  VaultSession-owned native Sync port, exact Lapis Server provider leases,
  observation lifetime controls, and whole-vault writer admission.

- [#122](https://github.com/lapismd/lapis-notes/pull/122)
  [`385ccc8`](https://github.com/lapismd/lapis-notes/commit/385ccc8e60dc60e737138ec0c69cbdc1ead8fa5a)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep the actively
  advancing plugin first in shared progress notifications, and add bulk install,
  bulk update, installed discovery, filtering, and registry management actions
  to the workspace plugin browser.

## 0.6.2

### Patch Changes

- [#118](https://github.com/lapismd/lapis-notes/pull/118)
  [`2798ef0`](https://github.com/lapismd/lapis-notes/commit/2798ef0c7d41d3b4dfa32b7b8a329cb39a79dac0)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve live plugin
  views when workspace layout JSON omits undefined optional state keys, keeping
  in-progress interactions attached during projection.

## 0.6.1

### Patch Changes

- Updated dependencies
  [[`c7af79f`](https://github.com/lapismd/lapis-notes/commit/c7af79fc40d261e18e92c985bf817f1054471560)]:
  - @lapis-notes/ui@0.2.0

## 0.6.0

### Minor Changes

- [#113](https://github.com/lapismd/lapis-notes/pull/113)
  [`1d49473`](https://github.com/lapismd/lapis-notes/commit/1d494734b1e7cc391df2813d7dbc36c50cb7a0b3)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add plugin-contributed
  skill assets and explicit install/update commands. Preserve locally edited or
  unmanaged skills using versioned installation receipts and conditional writes.

## 0.5.0

### Minor Changes

- [#110](https://github.com/lapismd/lapis-notes/pull/110)
  [`8b764e6`](https://github.com/lapismd/lapis-notes/commit/8b764e6c150aab1fa55fd365d4874b3b1b4383bd)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add versioned native
  plugin operation contributions and an App-owned operations port for shared
  HTTP, MCP and CLI integration.

## 0.4.0

### Minor Changes

- [#100](https://github.com/lapismd/lapis-notes/pull/100)
  [`948e198`](https://github.com/lapismd/lapis-notes/commit/948e198dd31cdce777b20e6c7103e3254dfaf8d7)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep command-backed
  ribbon and Markdown pane-menu actions discoverable while an installed plugin
  remains dormant, with owned activation, target validation and disposable
  replacement.

### Patch Changes

- [#103](https://github.com/lapismd/lapis-notes/pull/103)
  [`1a10547`](https://github.com/lapismd/lapis-notes/commit/1a105471657bfe2943d0a0d8d650ffca46bd3feb)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Refresh first-party Lapis
  dependencies to the published versions recorded in this pull request.

- [#98](https://github.com/lapismd/lapis-notes/pull/98)
  [`43ff308`](https://github.com/lapismd/lapis-notes/commit/43ff308f4ab66de59c2f896aa7df193452ad59db)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`43ff308`](https://github.com/lapismd/lapis-notes/commit/43ff308f4ab66de59c2f896aa7df193452ad59db)]:
  - @lapis-notes/ui@0.1.10

## 0.3.1

### Patch Changes

- [#84](https://github.com/lapismd/lapis-notes/pull/84)
  [`0ce7e30`](https://github.com/lapismd/lapis-notes/commit/0ce7e3078af8b3f9b132e2b06655a0229e72e346)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.

- [#95](https://github.com/lapismd/lapis-notes/pull/95)
  [`8a4d0e0`](https://github.com/lapismd/lapis-notes/commit/8a4d0e02d0642a65ec7441f4fea032739550a6ae)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Admit released Design
  Core 0.13.0 through portable runtime and peer ranges for the mobile workspace
  cohort.
- Updated dependencies
  [[`0ce7e30`](https://github.com/lapismd/lapis-notes/commit/0ce7e3078af8b3f9b132e2b06655a0229e72e346),
  [`8a4d0e0`](https://github.com/lapismd/lapis-notes/commit/8a4d0e02d0642a65ec7441f4fea032739550a6ae)]:
  - @lapis-notes/ui@0.1.9

## 0.3.0

### Minor Changes

- [#94](https://github.com/lapismd/lapis-notes/pull/94)
  [`1d9f1d1`](https://github.com/lapismd/lapis-notes/commit/1d9f1d180b38e8248f49abaf8f523fe0cddc28fd)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add optional
  editing-intent invalidation observation so supporting native hosts can refresh
  existing Problems recovery without idle claim polling.

### Patch Changes

- [#93](https://github.com/lapismd/lapis-notes/pull/93)
  [`0b7ac5a`](https://github.com/lapismd/lapis-notes/commit/0b7ac5a9d6f07dd8a35d7d9fd7de8d9cb076e07b)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Give browser vault media
  resource blobs the correct MIME type so SVG images and other media decode
  through the public resource URL contract.

- [#90](https://github.com/lapismd/lapis-notes/pull/90)
  [`84551f9`](https://github.com/lapismd/lapis-notes/commit/84551f9f10ec73ea02fcb71d53131758a9d2d419)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Coalesce concurrent
  deferred-plugin activation so view and command requests share one runtime
  evaluation and enablement, while failed activation remains retryable.

## 0.2.8

### Patch Changes

- [#88](https://github.com/lapismd/lapis-notes/pull/88)
  [`abe9a50`](https://github.com/lapismd/lapis-notes/commit/abe9a507050ef2bf39efcbdbc83c47162910bb45)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep external
  plugin-configuration reloads observational so another App cannot race the
  originating compatibility-data writer or create dirty native claims during
  settings recovery.

- [#88](https://github.com/lapismd/lapis-notes/pull/88)
  [`f47ca51`](https://github.com/lapismd/lapis-notes/commit/f47ca51d606cb91fc6f942d4ffcbd4429b30c093)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep app-state
  directories out of recursive user-file watching and observe app configuration
  through a dedicated leaf subscription, preserving direct configuration access
  and lifecycle drain.

## 0.2.7

### Patch Changes

- [#85](https://github.com/lapismd/lapis-notes/pull/85)
  [`8325b5e`](https://github.com/lapismd/lapis-notes/commit/8325b5eb7adef358ac577b457278a19637c13571)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Reuse scanned identities
  during unchanged startup, exclude installed plugin assets from content
  polling, avoid eagerly reading lazy ESM chunks, queue plugin operations with
  independent progress and cancellation, and enable bundled AI by default on the
  Rust server.

  Renew the native AI feature session after disable/re-enable so startup
  recovery cannot reuse a fenced session.

- [#82](https://github.com/lapismd/lapis-notes/pull/82)
  [`e7b96fb`](https://github.com/lapismd/lapis-notes/commit/e7b96fb7f901c6ffff7e92815b29a82bea5c5264)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`e7b96fb`](https://github.com/lapismd/lapis-notes/commit/e7b96fb7f901c6ffff7e92815b29a82bea5c5264)]:
  - @lapis-notes/ui@0.1.8

## 0.2.6

### Patch Changes

- [#72](https://github.com/lapismd/lapis-notes/pull/72)
  [`5bd58d8`](https://github.com/lapismd/lapis-notes/commit/5bd58d8033062923f09549fa341d84f22b143452)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.

- [#73](https://github.com/lapismd/lapis-notes/pull/73)
  [`8a7ec3c`](https://github.com/lapismd/lapis-notes/commit/8a7ec3c3d1d1610e8be0e3b29aab4b2f4188a0c5)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.

- [#79](https://github.com/lapismd/lapis-notes/pull/79)
  [`5292b52`](https://github.com/lapismd/lapis-notes/commit/5292b52ebc37318fcfad7971e4e309cf3afaff18)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Retain a successfully
  opened same-leaf file as the active-file fallback when a panel becomes active
  before the open completes.

## 0.2.5

### Patch Changes

- [#66](https://github.com/lapismd/lapis-notes/pull/66)
  [`6086980`](https://github.com/lapismd/lapis-notes/commit/6086980be8a0d9cf6e697a689b0c17f409afdc3f)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Consume published Design
  Core 0.10.1 so browser hosts can reserve leading and trailing native controls
  and title-bar height, with a continuous divider when sidebars collapse. Keep
  portable registry ranges and existing compatibility.
- Updated dependencies
  [[`6086980`](https://github.com/lapismd/lapis-notes/commit/6086980be8a0d9cf6e697a689b0c17f409afdc3f)]:
  - @lapis-notes/ui@0.1.7

## 0.2.4

### Patch Changes

- [#60](https://github.com/lapismd/lapis-notes/pull/60)
  [`fb2eff2`](https://github.com/lapismd/lapis-notes/commit/fb2eff2b11b4a623ea2780f5e3e0f92a0530844b)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose the explicit
  Notebook Design Core/UI host modules and admit Design Core 0.9 compatibility,
  including File Explorer so the host resolves one shared Core installation.
  This changes generated host admission metadata and dependency compatibility,
  not the API runtime interface; retain the 0.2 API peer cohort. Full host
  qualification remains required before release.

  Add a public Vite renderer adapter that binds plugin compiler imports to the
  admitted versioned Svelte namespace and resolves those entries through the
  shared host runtime. Expose the required Markdown and CodeMirror host modules
  while keeping private imports and renderer version mismatches rejected.
- Updated dependencies
  [[`fb2eff2`](https://github.com/lapismd/lapis-notes/commit/fb2eff2b11b4a623ea2780f5e3e0f92a0530844b)]:
  - @lapis-notes/ui@0.1.6

## 0.2.3

### Patch Changes

- [#51](https://github.com/lapismd/lapis-notes/pull/51)
  [`6ea1803`](https://github.com/lapismd/lapis-notes/commit/6ea1803209ebfa336abf8eb0f3903fc62f5b7cb8)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Allow Sync host resource
  cleanup to finish after initialization fails, while preserving readiness
  errors and blocking delegated cleanup failures.

## 0.2.2

### Patch Changes

- [#52](https://github.com/lapismd/lapis-notes/pull/52)
  [`7960c2b`](https://github.com/lapismd/lapis-notes/commit/7960c2b8def265b9af5592693aba4185010fdd21)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep embedded inline
  source editors compact by restricting full-document trailing space to document
  editors. Regenerate the public host-module catalogue during versioning so
  later builds preserve committed version metadata.

  Adopt released Design Core 0.7.2 and Mira 0.1.3 for stable Notebook status
  controls, secure editor matching, nested code syntax highlighting and bounded
  recursive embeds.

- [#52](https://github.com/lapismd/lapis-notes/pull/52)
  [`7960c2b`](https://github.com/lapismd/lapis-notes/commit/7960c2b8def265b9af5592693aba4185010fdd21)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Upgrade Minimatch to the
  patched 11.x range and adapt private glob compilation to its parsed matcher
  API while preserving editor associations and vault discovery exclusions.

## 0.2.1

### Patch Changes

- [#44](https://github.com/lapismd/lapis-notes/pull/44)
  [`f2373ba`](https://github.com/lapismd/lapis-notes/commit/f2373baf79db19267f3422895ce321ef1fa3c78d)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Point package
  documentation to the canonical specification and remove stale package-local
  and pre-consolidation specification links.
- Updated dependencies
  [[`f2373ba`](https://github.com/lapismd/lapis-notes/commit/f2373baf79db19267f3422895ce321ef1fa3c78d)]:
  - @lapis-notes/ui@0.1.5

## 0.2.0

### Minor Changes

- [`bdd4923`](https://github.com/lapismd/lapis-notes/commit/bdd492357135de2cc0175fa42413709b2a38cd63)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose optional native
  watch registration readiness and preserve it through DirectoryWatcher and
  array subscriptions, allowing an initial reconciliation to run after native
  observation is established.

- [`86e85f6`](https://github.com/lapismd/lapis-notes/commit/86e85f6e814430c1755147c913eb91090a439bf4)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose
  `Workspace.flushLayout()` for hosts to await the latest serialized layout
  write before closing or reloading. Retain normal debounced persistence, report
  and retry failures, and drain accepted writes before disposing the host.

- [`fdee7e4`](https://github.com/lapismd/lapis-notes/commit/fdee7e4defde17a1009e16138d78c93c3ead8e2f)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose an optional
  conditional text-write port and an explicit native capability. Supporting
  native hosts receive the caller's exact text snapshot or expected absence.
  Unsupported hosts reject without falling back to an ordinary write.

- [`d8946b9`](https://github.com/lapismd/lapis-notes/commit/d8946b941569484b813eb0c1e8b1c5729fffc1a7)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add owned
  diagnostic-resource navigation and themed recovery-banner actions. Accept
  Design Core 0.5.1 alongside the existing 0.4 range.

- [`ebf033a`](https://github.com/lapismd/lapis-notes/commit/ebf033af0fc0752be5ce5ffa7d55784163d291b4)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Retain document-owned
  conditional save baselines and expose App-owned text conflicts with explicit,
  snapshot-checked recovery for supporting vaults.

- [`978b987`](https://github.com/lapismd/lapis-notes/commit/978b987ba4c95408a63e49fad11bc44bab020758)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose an explicit
  AppDatabase provider runtime and retain the deprecated runtime value for
  existing consumers.

- [`ad4490c`](https://github.com/lapismd/lapis-notes/commit/ad4490ca1cd808002765582a17a5c81fa5335e0d)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose optional rename
  hints and awaitable native watch cleanup. Retire replaced or closed
  DirectoryWatcher generations before awaiting cleanup, retain failures for
  retry, and preserve complete polling state after read failures.

- [`55be8dc`](https://github.com/lapismd/lapis-notes/commit/55be8dce6f7b19b0e8036be86a3cf5305db25317)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Let file-view plugins
  contribute a fileIcon ID for their filename patterns or registered extensions.
  Add App-owned SVG and icon-pack registration with plugin lifecycle cleanup,
  preserve legacy icon registrations, and refresh Explorer artwork on editor,
  plugin and file changes.

  Release the scoped Design Core resolver first and raise the dependent minimum
  ranges to the releases containing these contracts before publishing consumers.

  Upgrade API-owned Zod to the patched package while retaining its public v3
  schema entry for compatibility.

- [`8a27bc3`](https://github.com/lapismd/lapis-notes/commit/8a27bc36a7a7fa81594e517908a6f5ed8ca77313)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose captured, guarded
  merged-text conflict recovery for desktop review.

- [`1e64589`](https://github.com/lapismd/lapis-notes/commit/1e6458922b486c07f36a5bc7d85d020b5805cd49)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Use `.lapis` as the
  shared application-state default and recognize the Tauri desktop runtime.
  Tauri database sessions require an injected native provider. Expose runtime
  classification independently of database and model services. Unreleased state
  is not imported from the old directory.

### Patch Changes

- [`631aeec`](https://github.com/lapismd/lapis-notes/commit/631aeec539e2fb061dc80c5c3a30a248ee15c529)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve newer plugin
  views and activation when an older workspace controller snapshot is still
  queued.

- [`a91d5e2`](https://github.com/lapismd/lapis-notes/commit/a91d5e2eb5ec037029f6a7a2df316a9bd9440af7)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Attach controller-opened
  views after their API workspace projection completes, and cancel deferred
  attachment when the view host closes.

- [`fbba8d4`](https://github.com/lapismd/lapis-notes/commit/fbba8d48498c34939fec475e6bed67a682045820)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Retain plugin-state and
  compatibility-file drafts through close and conflict recovery, drain admitted
  plugin/file operations before teardown, and preserve Properties mutations
  after initial read failures.

- [`023259d`](https://github.com/lapismd/lapis-notes/commit/023259d96d4ff0414fec6427924ed917f89405a3)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add an optional exclusive
  file-creation transport and route Explorer new-note actions through the
  FileManager creation intent. Preserve existing destinations on collisions and
  keep legacy Vault creation semantics explicit.

- Require released Design Core 0.6 for the close-guard, plugin-flush and
  centered panel contracts used by current source. Retain portable registry
  dependency ranges for the shared application runtime.

- [`63a5e7f`](https://github.com/lapismd/lapis-notes/commit/63a5e7fe40eea45762b5842b588c742076c7dd1d)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Rebind clean file views
  after their rename or move releases editing protection, so the open editor
  continues saving to the new path. Preserve ordered App-owned projection and
  dirty external-file recovery.

- [`2bffe48`](https://github.com/lapismd/lapis-notes/commit/2bffe484b38761af197afe7ab9b0d7b3affb50d7)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Serialize configuration
  changes and retain pending or failed settings and hotkey drafts in the owning
  App's conditional persistence lifecycle. Admit shared Workspace Settings
  changes before presentation debounce so immediate close cannot lose them.

- [`86f6316`](https://github.com/lapismd/lapis-notes/commit/86f63166c3d5be648c595ef4e230ea6c4081bc48)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Protect frontmatter and
  metadata type mutations with the App-owned writer lifecycle, authoritative
  conditional baselines and retained text-conflict recovery.

- [`edf1d76`](https://github.com/lapismd/lapis-notes/commit/edf1d76f4f3aa0442c1d9153d812f29b7d14e5c2)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Allow read-only
  configuration baseline reconciliation after a guarded native mutation without
  materializing defaults or adding another persistence operation.

- [`b3be91d`](https://github.com/lapismd/lapis-notes/commit/b3be91daecbd43187bacf8cfdc39f8311d700720)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Reconcile a clean
  interactive producer's drifted authoritative saved bytes under held protection
  before the guarded native-yield saved-baseline comparison (LN-CORE-028). An
  external file change that a lagging watch projection has not acknowledged no
  longer aborts an admitted frontmatter/state mutation with a bare ECONFLICT
  notice; producers that cannot acknowledge, and dirty writers, keep the
  fail-closed handoff fence with its observable explicit retry.

- [`5ef0a63`](https://github.com/lapismd/lapis-notes/commit/5ef0a6331c1b846b70357f990d919977a561112c)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Qualify the shared editor
  against Mira 0.0.5 so native hosts can consume the source-owned accessible
  block-control repair through verified local archives during migration.

  Retain direct Turso connection ownership after a failed close, drain accepted
  mutations, and share concurrent close completion so native teardown can be
  retried safely.

- [`bac3e5e`](https://github.com/lapismd/lapis-notes/commit/bac3e5eda6f467dbc86ec88c9f27a275f2b27953)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose optional
  implemented system trash through the neutral native adapter with explicit
  unsupported fallback and validated acknowledgements. Attribute Explorer
  native/copy feedback to its owning App and reject unavailable clipboard
  support without reporting success.

- [`74f544e`](https://github.com/lapismd/lapis-notes/commit/74f544e2aa8a967524c0c218f3db7e1a495a1a17)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add an explicitly started
  App-owned watch service with bounded reconciliation and awaitable
  stop/restart. Project external changes through existing workspace/editor
  lifecycles, preserving dirty views and retained writers while clean views
  follow file moves and removals.

- [`501c50e`](https://github.com/lapismd/lapis-notes/commit/501c50e049264560e13e29c75a74c089922c7297)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Project owned App notices
  through the existing workspace notification UI and retire their subscription
  on host disposal. Pass the explicit Explorer App when reporting file-action
  failures.

- [`98b333f`](https://github.com/lapismd/lapis-notes/commit/98b333f73ff5ba8d5f28c52e4e3a2ceaa5ade0fb)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Protect and flush
  registered file writers before FileManager trash or deletion, including folder
  descendants. Route Explorer deletion through that guard so failed writes
  retain the file and dirty draft until explicit recovery.

- [`535a6cc`](https://github.com/lapismd/lapis-notes/commit/535a6cc7b39f397cf8761a06db7b831386121928)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose document-owned
  conditional text persistence with asynchronous, operation-owned recovery
  leases for independent file writers.

- [`109e208`](https://github.com/lapismd/lapis-notes/commit/109e208a63253dcc1a7abad3fd5a9b13c39d3def)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Reconcile complete
  bounded disk snapshots while preserving canonical Vault resource identities,
  descendant lifecycle events and filename indexes. Serialize mutations through
  projection and keep existing binary/text writes coherent with cached content
  and tree children.

- [`f828eae`](https://github.com/lapismd/lapis-notes/commit/f828eaeba8411aa342d7ab4954393e84612af2f3)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose core file
  discovery exclusions as an editable list under Workspace settings.
- Updated dependencies
  [[`d8946b9`](https://github.com/lapismd/lapis-notes/commit/d8946b941569484b813eb0c1e8b1c5729fffc1a7)]:
  - @lapis-notes/ui@0.1.4

## 0.1.5

### Patch Changes

- [#36](https://github.com/lapismd/lapis-notes/pull/36)
  [`17060a1`](https://github.com/lapismd/lapis-notes/commit/17060a1df152c9fc2302c93767cd7172868ff030)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Consume published Design
  Core 0.5.0 with prepared browser CSS and bundled font assets through normal
  npm ranges.
- Updated dependencies
  [[`17060a1`](https://github.com/lapismd/lapis-notes/commit/17060a1df152c9fc2302c93767cd7172868ff030)]:
  - @lapis-notes/ui@0.1.4

## 0.1.4

### Patch Changes

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep editor saves and
  failures bound to their original document and App across file switches and
  close. Register retained writers with the App-owned session registry, expose
  protection and awaitable disposal, and support a captured asynchronous
  external persistence writer. Block typing/rebinding during guarded admission
  while allowing controlled clean refresh.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose the headless
  opaque Sync repository contract and add purpose-separated local-state
  encryption for durable encrypted checkpoints and publication queues. Existing
  encrypted object tags and wire formats remain compatible.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose an App-owned file
  editing-session registry for independent file writers. Serialize guarded
  mutation, protect and flush every matching session before admission, retain
  detached dirty writers for retry, and drain cleanup before another mutation or
  shutdown. Production Sync guard selection still requires complete writer
  integration.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Register and protect
  asynchronous editor document loads before reading, drain original drafts and
  publish the target file and contents together. Superseded, unloaded and failed
  loads preserve the previous document and release their provisional session.
  Managed file and folder renames now protect and flush all registered writers
  before moving files or rewriting links.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose protocol-neutral
  guarded file generations, immutable mutation identifiers, durable receipts and
  an opaque local-state crypto boundary for host-owned native Sync vault
  transactions. Existing protocol and encryption formats stay unchanged.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add explicit
  host-delivered pairing without relay addresses while preserving default relay
  invitations and the signed/encrypted Nostr message format. Expose copied
  installed content-key epoch numbers only while unlocked so history policy can
  use the actual keyring instead of assuming an epoch.

  Expose the same implementation through the headless `sync-security-host`
  export for trusted Node/Deno hosts, with no plugin runtime platforms
  advertised.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Allow trusted hosts to
  retain wrapped Sync keys and network grants in a dedicated security store
  independent of disposable application indexes. Keep legacy storage compatible
  and reject invalid or unavailable dedicated stores without fallback.

  Expose the shared metadata-store types through a headless host-only
  entrypoint, retaining the existing AppDatabase metadata exports.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add an optional opaque
  immutable record repository extension for independently encrypted local
  receipts. Native mutation recovery can compact completed work without growing
  its active journal or exposing receipt contents in an index.

- [#28](https://github.com/lapismd/lapis-notes/pull/28)
  [`967a92f`](https://github.com/lapismd/lapis-notes/commit/967a92fb123c9cb66fca976c689fafdd00aa65b6)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Allow trusted hosts to
  delegate scoped Sync security to native custody while preserving legacy plugin
  credentials. Check permissions before and after asynchronous operations,
  reject local enrollment for delegated plugins, and await security revocation
  when a plugin is disabled, including unload failures. Add host disposal that
  invalidates runtimes and drains delegated cleanup.

## 0.1.3

### Patch Changes

- [#19](https://github.com/lapismd/lapis-notes/pull/19)
  [`a85055b`](https://github.com/lapismd/lapis-notes/commit/a85055b6570244d5dde2ea1145be3609260d91ca)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Restore the omitted API
  0.1.2 release notes and keep changelog generation independent of optional code
  formatter plugins. Verify current-version notes before and after preparing a
  release so incomplete changelogs stop publication.

- [#17](https://github.com/lapismd/lapis-notes/pull/17)
  [`0c8cbd0`](https://github.com/lapismd/lapis-notes/commit/0c8cbd0811663a9c63590d4d730445c80df91e6c)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Download selected plugin
  releases through the catalog's signed delivery endpoint so browser hosts can
  install archives from the registry. Retain verified archive integrity and
  signatures, allow origin fallback for transport failures, and stop fallback
  after cancellation or revocation.

## 0.1.2

### Patch Changes

- Use published Bits UI 2.19.5 so destroyed text-selection layers stop document
  pointer listeners before reading component-owned reactive state. Retain the
  existing approved Link Preview selection-probe and listener cleanup when
  refreshing the runtime.
- Require published Design Core 0.3.2 for native window-controls spacing, bold
  settings headings, selected-tab indicators and mobile shell teardown. Consume
  the npm release through portable semver ranges and lockfile integrity.
- Expose the existing optional App argument in the Notice declaration so
  app-owned callers can use the public constructor without falling back to
  compatibility state.

## 0.1.1

### Patch Changes

- Own the transport-neutral registry schema and portable Turso build helper,
  removing the Community dependency from static registry producers and hosts.

- Expose host-owned secure sync capabilities and controlled declarative plugin
  settings.

- Allow indexed consumers to select metadata fingerprint inputs. Preserve native
  filesystem error codes and reconcile files removed during startup as deletions
  while retaining unexpected read failures.

- Support verified static V2 catalogs alongside Nostr sources, retain
  installation source provenance, and render themed registry images and
  structured release notes.
- Updated dependencies []:
  - @lapis-notes/ui@0.1.1

## 0.1.0

### Minor Changes

- First public npm release of the Lapis Notes runtime kernel, including the app
  container, vault contracts, workspace model, plugin lifecycle, commands,
  settings, metadata, editor, telemetry, and agent-tool public subpaths.
