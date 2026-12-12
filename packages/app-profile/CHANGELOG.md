# @lapis-notes/app-profile

## 0.5.4

### Patch Changes

- [#261](https://github.com/lapismd/lapis-notes/pull/261)
  [`870ee40`](https://github.com/lapismd/lapis-notes/commit/870ee4051559547bec77e61bd26b0392cfb854fb)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Register enabled plugins'
  workflow actions with the native workflows engine (`register_plugin_actions`),
  export `pluginActionDeclarations`, and stop the workflow declaration
  registrars when the workspace session closes.
- Updated dependencies
  [[`870ee40`](https://github.com/lapismd/lapis-notes/commit/870ee4051559547bec77e61bd26b0392cfb854fb)]:
  - @lapis-notes/api@0.15.0
  - @lapis-notes/file-explorer@0.2.17
  - @lapis-notes/workspace@0.4.22

## 0.5.3

### Patch Changes

- Updated dependencies
  [[`c593e0a`](https://github.com/lapismd/lapis-notes/commit/c593e0a66e0a54774e37f487ca82f2a3cff54607)]:
  - @lapis-notes/api@0.14.0
  - @lapis-notes/file-explorer@0.2.16
  - @lapis-notes/workspace@0.4.21

## 0.5.2

### Patch Changes

- [#233](https://github.com/lapismd/lapis-notes/pull/233)
  [`110105a`](https://github.com/lapismd/lapis-notes/commit/110105a26eb0ffe7b16a3e700e9dea071ae2c8eb)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Require History 0.5.2 in the packaged Lapis Notes application profile.
- Updated dependencies
  [[`1ead1ea`](https://github.com/lapismd/lapis-notes/commit/1ead1ea5b4b00493b09f50f3af03d3e269e0b2dd)]:
  - @lapis-notes/api@0.13.0
  - @lapis-notes/file-explorer@0.2.15
  - @lapis-notes/workspace@0.4.20

## 0.5.1

### Patch Changes

- Updated dependencies
  [[`cdcf02f`](https://github.com/lapismd/lapis-notes/commit/cdcf02f8cf9061effbdc6f6b2ed75e8e2f6701a8)]:
  - @lapis-notes/api@0.12.0
  - @lapis-notes/file-explorer@0.2.14
  - @lapis-notes/workspace@0.4.19

## 0.5.0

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
  [[`a764687`](https://github.com/lapismd/lapis-notes/commit/a7646878dd51c61fb782c50c92ae1b2adaf90be9),
  [`0715681`](https://github.com/lapismd/lapis-notes/commit/071568126cc37c35c5fc65e6db2d81b01f3833d0)]:
  - @lapis-notes/api@0.11.0
  - @lapis-notes/workspace@0.4.18
  - @lapis-notes/file-explorer@0.2.13

## 0.4.0

### Minor Changes

- [#239](https://github.com/lapismd/lapis-notes/pull/239)
  [`b982f82`](https://github.com/lapismd/lapis-notes/commit/b982f822b616f9d1c3edd351cb0fca1ad4c32d4c)
  Thanks [@stevejuma](https://github.com/stevejuma)! - The notes workspace
  session accepts an optional `nativeWorkflows` factory and admits it for the
  App. Hosts without a workflows runner omit it.

### Patch Changes

- Updated dependencies
  [[`b982f82`](https://github.com/lapismd/lapis-notes/commit/b982f822b616f9d1c3edd351cb0fca1ad4c32d4c)]:
  - @lapis-notes/api@0.10.0
  - @lapis-notes/file-explorer@0.2.12
  - @lapis-notes/workspace@0.4.17

## 0.3.7

### Patch Changes

- [#234](https://github.com/lapismd/lapis-notes/pull/234)
  [`9e6990c`](https://github.com/lapismd/lapis-notes/commit/9e6990cb0074fac3467eb2d0a035566391f582ce)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add the Background jobs
  workspace view and register its leaf, ribbon, and command from the shared app
  session.
- Updated dependencies
  [[`9e6990c`](https://github.com/lapismd/lapis-notes/commit/9e6990cb0074fac3467eb2d0a035566391f582ce),
  [`a2a1ce3`](https://github.com/lapismd/lapis-notes/commit/a2a1ce3b5d7354cb080c2ca72c4a77d6ae9e718a)]:
  - @lapis-notes/workspace@0.4.16
  - @lapis-notes/api@0.9.0
  - @lapis-notes/file-explorer@0.2.11

## 0.3.6

### Patch Changes

- [#235](https://github.com/lapismd/lapis-notes/pull/235)
  [`d90432b`](https://github.com/lapismd/lapis-notes/commit/d90432b62e7a5c56b1cd959c7885c0129e085c6e)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add host-run plugin
  OAuth: plugins approved for `plugin:oauth` link accounts and make
  authenticated requests through `plugin.oauth` without holding tokens, with an
  in-memory host for tests and Storybook.
- Updated dependencies
  [[`d90432b`](https://github.com/lapismd/lapis-notes/commit/d90432b62e7a5c56b1cd959c7885c0129e085c6e)]:
  - @lapis-notes/api@0.8.0
  - @lapis-notes/file-explorer@0.2.10
  - @lapis-notes/workspace@0.4.15

## 0.3.5

### Patch Changes

- Updated dependencies
  [[`a2e4ec3`](https://github.com/lapismd/lapis-notes/commit/a2e4ec311f7dec944a23b4b6c5bce471062b3bc3),
  [`4e60b6e`](https://github.com/lapismd/lapis-notes/commit/4e60b6e76e2f78a25c779060125bf274aa694ecc)]:
  - @lapis-notes/api@0.7.0
  - @lapis-notes/file-explorer@0.2.9
  - @lapis-notes/workspace@0.4.14

## 0.3.4

### Patch Changes

- [#223](https://github.com/lapismd/lapis-notes/pull/223)
  [`f5e513e`](https://github.com/lapismd/lapis-notes/commit/f5e513ebd3eecfd5f7306a6ad633454346d6c0d3)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Let native AI draft tabs
  and conversation History persist when no agents are configured. Passive
  snapshot refreshes no longer restart layout saving, and scope changes remain
  observable independently of agent selection.

## 0.3.3

### Patch Changes

- [#218](https://github.com/lapismd/lapis-notes/pull/218)
  [`b009ab2`](https://github.com/lapismd/lapis-notes/commit/b009ab298f977fefbf72160e77f31054b820a7ed)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add an explicitly
  admitted, activation-scoped plugin.services API for bounded native service
  calls. Native hosts retain service admission, durable execution and credential
  custody; cancellation never retries accepted operations or falls back to
  renderer IO.
- Updated dependencies
  [[`b009ab2`](https://github.com/lapismd/lapis-notes/commit/b009ab298f977fefbf72160e77f31054b820a7ed)]:
  - @lapis-notes/api@0.6.21

## 0.3.2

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
- Updated dependencies
  [[`70a658d`](https://github.com/lapismd/lapis-notes/commit/70a658d1ad547c58c415ea4ef6be02af2c520121),
  [`9d34e7f`](https://github.com/lapismd/lapis-notes/commit/9d34e7f94721ffae62fbcf6f7996c6e9efea69b5)]:
  - @lapis-notes/api@0.6.16

## 0.3.1

### Patch Changes

- [#201](https://github.com/lapismd/lapis-notes/pull/201)
  [`343ca74`](https://github.com/lapismd/lapis-notes/commit/343ca7461506aa49552e8633879051a8e310d656)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Add typed headless plugin
  job declarations, an App-owned native observation port and shared settings for
  opt-in schedules, scoped grants, history and runner handoff.
- Updated dependencies
  [[`343ca74`](https://github.com/lapismd/lapis-notes/commit/343ca7461506aa49552e8633879051a8e310d656)]:
  - @lapis-notes/api@0.6.15
  - @lapis-notes/workspace@0.4.11

## 0.3.0

### Minor Changes

- [#193](https://github.com/lapismd/lapis-notes/pull/193)
  [`a97e934`](https://github.com/lapismd/lapis-notes/commit/a97e93408ab4ee076c8aeb45c225f6adb1a85c50)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose shared Lapis
  browser appearance and installed window controls for standalone and hosted
  clients.

## 0.2.8

### Patch Changes

- [#188](https://github.com/lapismd/lapis-notes/pull/188)
  [`4a35e40`](https://github.com/lapismd/lapis-notes/commit/4a35e40106b7b663dc335d4daa89c2ae169a9a03)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`4a35e40`](https://github.com/lapismd/lapis-notes/commit/4a35e40106b7b663dc335d4daa89c2ae169a9a03)]:
  - @lapis-notes/api@0.6.11
  - @lapis-notes/workspace@0.4.10

## 0.2.7

### Patch Changes

- [#184](https://github.com/lapismd/lapis-notes/pull/184)
  [`daef091`](https://github.com/lapismd/lapis-notes/commit/daef0915b7c5c88da7b8997097a5dee896f72bdf)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.
- Updated dependencies
  [[`daef091`](https://github.com/lapismd/lapis-notes/commit/daef0915b7c5c88da7b8997097a5dee896f72bdf)]:
  - @lapis-notes/api@0.6.10
  - @lapis-notes/workspace@0.4.9

## 0.2.6

### Patch Changes

- [#164](https://github.com/lapismd/lapis-notes/pull/164)
  [`b3a93b2`](https://github.com/lapismd/lapis-notes/commit/b3a93b2f5e49d514a6c447a0d6e2664d3179bb3e)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Remove the optional Vite
  peer so installing the application profile does not promote build tooling into
  the production dependency graph. Hosts using `plugin-host-build` continue to
  provide Vite directly; its exports and types are unchanged.
- Updated dependencies
  [[`34ea70e`](https://github.com/lapismd/lapis-notes/commit/34ea70e3cacb67e207f6a6c6d4a235043efefc76)]:
  - @lapis-notes/api@0.6.9

## 0.2.5

### Patch Changes

- [#150](https://github.com/lapismd/lapis-notes/pull/150)
  [`82a8d48`](https://github.com/lapismd/lapis-notes/commit/82a8d4802a0567dcbb11a186200ebcdb7f1569cb)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.

## 0.2.4

### Patch Changes

- [#146](https://github.com/lapismd/lapis-notes/pull/146)
  [`0f40b08`](https://github.com/lapismd/lapis-notes/commit/0f40b081424a2bd74c562a781a2a0c913c1d1e95)
  Thanks
  [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! -
  Refresh first-party Lapis dependencies to the published versions recorded in
  this pull request.

## 0.2.3

### Patch Changes

- [#136](https://github.com/lapismd/lapis-notes/pull/136)
  [`d51d6ac`](https://github.com/lapismd/lapis-notes/commit/d51d6acbabbbef1d6a04c187c696432705340661)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Fence and drain App-owned
  native Sync calls before session writer protection, restore live leases after
  refused leave, and await presentation transport detachment without closing
  native-owned work.

- [#139](https://github.com/lapismd/lapis-notes/pull/139)
  [`4e3407c`](https://github.com/lapismd/lapis-notes/commit/4e3407cac6daacecaea62618309e464a0517c2ab)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Expose a bounded
  startup-operation marker so pending vault discovery, Sync readiness and
  state-directory creation can be distinguished in browser acceptance
  diagnostics.
- Updated dependencies
  [[`d51d6ac`](https://github.com/lapismd/lapis-notes/commit/d51d6acbabbbef1d6a04c187c696432705340661)]:
  - @lapis-notes/api@0.6.6

## 0.2.2

### Patch Changes

- [#133](https://github.com/lapismd/lapis-notes/pull/133)
  [`ea9e45b`](https://github.com/lapismd/lapis-notes/commit/ea9e45b69f7d2dbf01404afa09894684881d16c0)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Consume History 0.5's
  passive native synchronization observer alongside shared repository remotes
  and credentials. Hosts retain transport, custody and native operation
  ownership.

## 0.2.1

### Patch Changes

- [#130](https://github.com/lapismd/lapis-notes/pull/130)
  [`6b2d021`](https://github.com/lapismd/lapis-notes/commit/6b2d021da8213bb73ba41ff795abd65f600a7dcb)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Qualify the shared
  application profile against the current published plugin cohort and byte-safe
  skill-management API.
- Updated dependencies
  [[`6b2d021`](https://github.com/lapismd/lapis-notes/commit/6b2d021da8213bb73ba41ff795abd65f600a7dcb)]:
  - @lapis-notes/api@0.6.5

## 0.2.0

### Minor Changes

- [#127](https://github.com/lapismd/lapis-notes/pull/127)
  [`40fd72e`](https://github.com/lapismd/lapis-notes/commit/40fd72ee9581ab804acbe1736a985d33e451c009)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Restore the complete
  shared workspace session and optional native Repository registration to built
  public exports. Consume the released API and History remotes cohort through
  normal registry ranges while retaining current browser appearance, native Chat
  startup/retry and guarded session lifetime.

### Patch Changes

- [#128](https://github.com/lapismd/lapis-notes/pull/128)
  [`acdb5bc`](https://github.com/lapismd/lapis-notes/commit/acdb5bc6a3636fd536b21eb3c1409ee3418f1e15)
  Thanks [@stevejuma](https://github.com/stevejuma)! - Keep the mounted
  workspace inert and its session-ready marker false until initial layout
  projection and the host readiness callback finish.
- Updated dependencies
  [[`2645d4b`](https://github.com/lapismd/lapis-notes/commit/2645d4ba3689a6a153d8fe2face6773589ccb1c0)]:
  - @lapis-notes/api@0.6.4
  - @lapis-notes/workspace@0.4.6

## 0.1.0

- Prepare the shared Notes application profile and workspace session for public
  package consumption. Publication remains a separate release gate.
