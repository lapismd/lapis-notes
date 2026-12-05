# Packages / App and services

Native metadata observation emits invalidation only for metadata commits or
reset; unrelated durable-state commits remain available to their own observers.
[Source qualification](../../records/2026-11-29-native-metadata-domain-observation.md)
retains the unchanged hosted request budget and separate registry adoption.

Optional job network grants and write-only credential controls follow
[LN-PLUG-145/146](../plugin-model/application-services.md#ln-plug-145). Generated
native contracts preserve v1 declarations when the extension is absent; the
App remains an observer and native custody survives its detach.

The application profile exposes browser appearance, browser-frame metadata and installed window controls through `@lapis-notes/app-profile/browser-presentation`. The entry works independently of workspace session startup.

The public API's LN-PLUG-138–140 progress reports retain activation compatibility
and add a discovery phase with folder identities. Position and total describe
the current batch. Shared App Profile sessions keep their existing callback
and startup/retry ownership.

LN-CAT-124 advances the CI-only signed registry fixture to Plugins' verified
post-shared-AI source with patched minimatch and DOMPurify resolutions. Its package build and packing inputs omit retired AI;
ephemeral fixture keys remain separate from production signing authority.
This changes no public package range, application profile or installed data.

LN-WEB-093 gives the private Web package its raster icon input while retaining the API-owned SVG logo. This build-input relocation changes no published package export, version or dependency range.

LN-CAT-123 removes Notes root shared-AI/controller development dependencies and
the archive requirement after their catalog/launcher callers are gone. The
root controller-only Git security fixture is retired with its caller, while
PWA security tests and the API file-tools kernel remain active. The later
frozen-desktop slice removed its controller declarations with that retired host.

Retirement under LN-CAT-122 removes Notes-owned shared-AI launch/probe commands,
and LN-CAT-123 removes the catalog and dependency edges. The frozen desktop is
retired separately; current package exports, native AI and API file-tools remain
under their owning contracts.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (devDependencies) | `@lapismd/design-core` | `^0.13.7` | `0.13.7` |
| `packages/api/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.7` | `0.13.7` |
| `packages/api/package.json` (peerDependencies) | `@lapismd/design-core` | `^0.8.0 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0` | Peer support |
| `packages/app-profile/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.7` | `0.13.7` |
| `packages/file-explorer/package.json` (dependencies) | `@lapismd/design-core` | `^0.7.0 \|\| ^0.8.0 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0` | `0.13.7` |
| `packages/ui/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.7` | `0.13.7` |
| `packages/ui/package.json` (peerDependencies) | `@lapismd/design-core` | `^0.7.0 \|\| ^0.8.0 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0` | Peer support |
| `packages/web/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.7` | `0.13.7` |
| `packages/workspace/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.7` | `0.13.7` |

Manifest, peer and integrity facts SHA256: `5dee5973d840b6737b39d0845655ae63ecbc0321f794f1003dae9377314b39d2`.

<!-- dependency-intake:framework-registry:end -->

The prepared next App Profile patch raises its Design Core minimum to
`^0.13.4`. Existing session, plugin, native service and explicit App contracts
remain unchanged; [qualification](../../records/2026-11-17-profile-core-minimum.md)
does not claim publication or host adoption.

The next App Profile patch intake selects released Markdown `^0.3.3`, Search
`^0.1.13`, Source Editor `^0.1.12`, Agent UI `^0.2.8` and History `^0.5.1`
through registry dependencies. LN-PKG-132's plugin identities, explicit App,
session readiness and optional native service contracts stay unchanged.
[Source and release acceptance](../../records/2026-11-17-profile-bot-dependency-intake.md)
remain distinct from the earlier Profile publications below and host adoption.

## LN-PKG-194 — Bounded vault startup operation diagnostics

<a id="ln-pkg-194"></a>

**Requirement.** The shared Profile session MUST expose its current vault startup operation as one of vault discovery, Sync readiness, state-directory creation or completion. A pending or failed operation MUST remain identifiable without advancing readiness. Diagnostics MUST NOT expose vault names, paths, content, credentials or add retries or timeouts.

## LN-PKG-191 — Explicit startup discovery retry

<a id="ln-pkg-191"></a>

**Requirement.** Vault discovery and SyncHost readiness MUST retain failed startup outcomes until an explicit retry. Retry MUST share active and completed work, retry only failed initialization and preserve disposal fences. Eager startup MUST retain observable rejection without an unhandled promise rejection.

The shared Profile session exposes interaction readiness only after its initial
layout flush and host readiness callback settle. A mounted shell remains inert
and busy during that interval. Failure and disposal retire readiness together;
the existing App and host service ownership remains unchanged. The controlled
Host Readiness story covers this barrier through the public session export.

Workspace and File Explorer keep their portable Design Core union ranges and
retain one registry Design Core identity with API, UI, Web and the application
profile. Duplicate controller identities remain rejected.

The hosted renderer now selects the Rust backend through its private host
composition. Ordinary server build/start no longer requires the Node host
package; retained API compatibility runtime labels are separate public contracts.

The opt-in installed-provider queue journey consumes the existing App-owned native
chat observation port. It keeps model/thinking unrequested, uses declared
read-only mode, and qualifies passive detach plus exact-head cold resume without
adding a renderer scheduler or a second portable conversation writer.

The R7 built-Web acceptance uses the same public App/API/workspace packages
behind the selected native HTTP origin. Static delivery changes no App ownership,
conversation writer or renderer callback authority under
[CORE054–057](../architecture/rust-hosted-delivery.md).

The public App Profile 0.2.2 consumes API `^0.6.5`, History `^0.5.0`,
Markdown `^0.3.1`, Search `^0.1.12`, Source Editor `^0.1.11`, Agent UI `^0.2.6`
and Design Core `^0.13.3` through normal registry ranges. Its native Repository
types declare History SDK `^0.1.0`. [Publication and final source qualification](../../records/2026-11-16-profile-022-publication.md)
are complete; consumer acceptance remains host-owned.

The History range includes its passive native synchronization observer. Hosts
inject admitted remotes and synchronization ports; Profile does not schedule
transfers, retain credentials or replay native writes. Dependency qualification
and publication remain required before consumer adoption.

The application profile owns the native-turn observer and optional AI
plugin under LN-CORE-004/006/007/008. It uses the existing public Agent screens
and built public exports. Temporary verified local archives admit unpublished
Agent UI during migration; tracked dependency declarations keep normal ranges
and publication remains separate. Its built native-chat entry is shared by
Desktop and Rust-hosted Web, without another transcript writer or engine.
The profile also owns retained workspace routing: History stays visible while
its rows open exact main-area conversations. Native metadata is a read-only
projection; draft creation and view selection never submit prompts.

Native backup settings use the same saved configuration and admitted owner under LN-CORE-022/LN-WEB-073; LN-PKG-186 permits read-only post-mutation baseline reconciliation without a second writer.

The selected Rust Repository profile adapts the existing public RestoreService
through its admitted client under LN-CORE-023/LN-WEB-072. Core owns the
existing backup engine and guarded writer; the retained controller owns pending
intent and explicit recovery. No public npm export or replacement screen is added.

The private Rust-hosted chooser adapter consumes generated native protocol types
and the existing public App/Vault interfaces. Managed-vault mutation authority
and catalogue persistence stay in the Rust host; no public npm export, browser
path selector or alternate file writer is introduced.

The Rust server reaches shared application services directly, replacing the
private Node supervisor and Unix companion. Server acceptance lives in the
lapis-server specification. The host
supplies admitted caller scopes; history remains independent of AI and indexes.
Public package ranges and the existing vault/AppDatabase APIs are unchanged.

The retained public SearchManager is the API envelope oracle for the staged
[native Markdown Search source](../architecture/rust-indexing-lifetime.md).
Qualification MUST import the public Search package and transform its CSS
without source aliases. Native metadata and projection cache identities retain
their explicitly documented parser boundary; no AppDatabase interface changes.

LN-SRCH-051 saved-version content identities and checkpoint references are additive presentation types. They preserve provider-owned navigation and introduce no database, Vault or repository authority.

The API exports the result-provider types and registry under LN-SRCH-051. Each App owns its registry; this additive service does not change LN-PKG-001 or existing AppDatabase and Vault interfaces.

The API-owned SyncHostService queues observed file changes behind initial
identity reconciliation (LN-DB-047), retaining durable sequence checks while
preventing its own startup and event writers from competing.

The Design Core dependency refresh consumes released `0.4.0` CSS, fonts and
components through public exports. Existing application ownership, host
behavior and plugin activation remain unchanged.

Sync security may use a host-owned store independent of the application index
(LN-ARCH-114). The native repository retains wrapped envelopes in a dedicated
versioned database with atomic conditional metadata writes (LN-ARCH-115).
`SyncHostServiceOptions.securityProvider` selects endpoint custody per plugin;
`SyncHostSecurityProvider` creates runtime-scoped capabilities and revokes them.
The public host controller's `dispose()` drains this custody after invalidation
(LN-ARCH-117/LN-ARCH-118).
Native consumers compose this provider for `sync` with profile admission,
security RPC and dedicated wrapped-key storage.

The optional native Sync port remains App/session-owned. A plugin activation
selects the exact Lapis Server provider through a revocable lease; the API
forwards opaque protocol values without importing plugin algorithms or native
application policy. Native consumer adoption remains separately outstanding.

## LN-PKG-188 — Explicit App-owned native Sync selection

<a id="ln-pkg-188"></a>

**Requirement.** `App` and `VaultSession` MAY accept one host-owned native Sync port. `App.nativeSync` MUST require exact `lapis-server` selection before exposing a lease. Absence, provider mismatch, initial observation failure and command failure MUST remain explicit without selecting renderer execution, disposable storage or another provider.

## LN-PKG-189 — Revocable native Sync observation lifetime

<a id="ln-pkg-189"></a>

**Requirement.** A native Sync lease MUST validate and clone provider-bound snapshots, commands and replies. Detach and App disposal MUST synchronously stop observation and new calls, reject late results, ignore late observations and drain accepted calls. Provider observation failures MUST remain observable without replaying a command or stopping native-owned durable work. App disposal MUST then await any supplied transport detachment and propagate cleanup failures.

## LN-PKG-190 — Whole-vault native Sync apply admission

<a id="ln-pkg-190"></a>

**Requirement.** Native Sync working-vault apply MUST execute inside `FileEditingSessionRegistry.guard(undefined)` for the complete asynchronous call. The lease MUST recheck revocation after guard admission and after the native result. Guard failure or revocation before invocation MUST prevent native mutation without a fallback writer.

## LN-PKG-193 — Recoverable native Sync leave preparation

<a id="ln-pkg-193"></a>

**Requirement.** Native Sync leave preparation MUST synchronously fence new calls and selections, reject overlapping preparation and drain accepted calls before session teardown enters the writer guard. Preparation MUST retain the same leases and live observations. Refused leave MUST release the fence idempotently without replaying calls; releasing it after disposal MUST NOT revive the service. The shared App Profile lifecycle MUST acquire preparation before other preflights and release it after refusal or completed teardown.

## LN-PKG-001 — @lapis-notes/api: remain the shared runtime kernel: app container

<a id="ln-pkg-001"></a>

**Requirement.** `@lapis-notes/api` MUST remain the shared runtime kernel: app container, vault/storage contracts, workspace model, plugins, commands, settings, metadata, and editor abstractions.

## LN-PKG-007 — @lapis-notes/workspace: expose the design-core shell around an application-supplied

<a id="ln-pkg-007"></a>

**Requirement.** `@lapis-notes/workspace` MUST expose the design-core shell around an application-supplied `App` without providing a production in-memory backend or invoking the Lapis plugin loader. It MAY map flat app configuration into generic Design Core shell presentation inputs.

## LN-PKG-008 — @lapis-notes/api: configure the owned design-core controller with overridable

<a id="ln-pkg-008"></a>

**Requirement.** `@lapis-notes/api` MUST configure the owned design-core controller with overridable plain Lapis application metadata and the notifications presentation as the minimal required static shell plugin. F-Mode MAY be an additional optional static plugin. This MUST remain separate from api plugin loading and distribution. AppShell configuration, including scrollbar visibility, MUST use the API configuration bridge, while plugin enablement persistence MUST resolve the App vault when load and save run.

## LN-PKG-017 — @lapis-notes/markdown: publicly export app-only Svelte components for All

<a id="ln-pkg-017"></a>

**Requirement.** `@lapis-notes/markdown` MUST publicly export app-only Svelte components for All Properties, File Properties, Outline, Backlinks, Outgoing Links, and Tags as documented by their owning panel pages. The public Outline and Tags surfaces MUST preserve their governed tree geometry without requiring consumer styling, and `@lapis-notes/workspace` MUST remain shell-only.

## LN-PKG-045 — @lapis-notes/api: export provider-neutral app-database descriptors, capabilities, factories,

<a id="ln-pkg-045"></a>

**Requirement.** `@lapis-notes/api` MUST export provider-neutral app-database descriptors, capabilities, factories, and session integration while retaining explicit database injection for tests and Storybook.

## LN-PKG-047 — Production app-database persistence: use pinned Turso native or WASM packages

<a id="ln-pkg-047"></a>

**Requirement.** Production app-database persistence MUST use pinned Turso native or WASM packages. The WASM importer MUST use a host-bundler-compatible package entry. SQLite, sqlite-vec, and IndexedDB app-database implementations MUST NOT remain as importers or fallbacks.

## LN-PKG-057 — @lapis-notes/api: expose reactive status-item changes and project visible

<a id="ln-pkg-057"></a>

**Requirement.** `@lapis-notes/api` MUST expose reactive status-item changes and project visible left, center and right items plus compatibility ribbon actions into the active public workspace shell, preserving custom mount lifecycle.

## LN-PKG-061 — @lapis-notes/api WorkspaceLeaf.openFile: snapshot history before target-view construction so eager

<a id="ln-pkg-061"></a>

**Requirement.** `@lapis-notes/api` `WorkspaceLeaf.openFile` MUST snapshot history before target-view construction so eager compatibility views cannot replace the initiating state recorded for Back. Restoring a plain `View` MUST remove the shared file-view content root before mounting it.

## LN-PKG-070 — @lapis-notes/api: expose an App context, ownership resolver,

<a id="ln-pkg-070"></a>

**Requirement.** `@lapis-notes/api` MUST expose an App context, ownership resolver, and disposable compatibility lease. Explicit or workspace-owned App references MUST win over the compatibility alias, and releasing an older lease MUST NOT clear a newer host's alias.

## LN-PKG-072 — Configuration writes after initial loading

<a id="ln-pkg-072"></a>

**Requirement.** Configuration schema defaults MUST NOT write `.lapis/app.json` before the initial persisted configuration load completes. Initial loading MUST preserve persisted and unknown keys while adding registered defaults, and later schema registration MUST persist newly introduced defaults through the normal serialized writer.

## LN-PKG-025 — @lapis-notes/markdown: export the real AllProperties Svelte component

<a id="ln-pkg-025"></a>

**Requirement.** `@lapis-notes/markdown` MUST export the real `AllProperties` Svelte component with only `app: App` as its input so Storybook documents the package interface rather than its placement harness.

## LN-PKG-028 — Lapis embed wrappers: bind Mira's portable rendering contract

<a id="ln-pkg-028"></a>

**Requirement.** Lapis embed wrappers MUST bind Mira's portable rendering contract to an explicit `app: App` without copying Mira's renderer or requiring consumer-owned source aliases.

## LN-PKG-030 — Ordinary document-link previews: remain owned by Mira's built package

<a id="ln-pkg-030"></a>

**Requirement.** Ordinary document-link previews MUST remain owned by Mira's built package and receive only Lapis's `MiraFileAdapter`. One App MUST reuse one adapter instance. The Markdown package MUST NOT add a consumer portal or clipping workaround.

## LN-PKG-032 — @lapis-notes/api: own the ordered adapter from compatibility ItemView.actions

<a id="ln-pkg-032"></a>

**Requirement.** `@lapis-notes/api` MUST own the ordered adapter from compatibility `ItemView.actions` and `View.onPaneMenu` contributions to design-core workspace chrome. `@lapis-notes/workspace` remains a rendering host and MUST NOT add plugin-specific actions.

## LN-PKG-097 — Rebuild Vault Cache command

<a id="ln-pkg-097"></a>

**Requirement.** `App` MUST register palette command `app:rebuild-vault-cache`. That command MUST call `metadataCache.rebuild()`.

## LN-PKG-098 — Rebuild Generated State command

<a id="ln-pkg-098"></a>

**Requirement.** `App` MUST register palette command `app:rebuild-generated-state`. That command MUST await `metadataCache.rebuild()`, then execute `search:rebuild-search-index` when that command is registered, otherwise `appDatabase.rebuildSearchIndex()`.

A Tauri mobile host supplies its app-managed vault session to the shared workspace. The host retains admission and opens its database under LN-DB-055.

## LN-PKG-132 — Shared application profile and workspace session

<a id="ln-pkg-132"></a>

**Requirement.** Public `@lapis-notes/app-profile` MUST own the shared application plugin profile, plugin-management registration and workspace-session lifecycle. Hosts MUST consume its built public exports, inject platform services, and retain transport, credential custody, routing and permission policy. A supplied Repository factory MUST register History before configured plugin loading without eagerly opening native services.

## LN-PKG-199 — App Profile build-tool dependency ownership

<a id="ln-pkg-199"></a>

**Requirement.** App Profile MUST retain Vite as development tooling without declaring it as a runtime dependency or peer. Hosts using `@lapis-notes/app-profile/plugin-host-build` MUST provide their own Vite build dependency. The built helper's public exports and types MUST remain available.

## LN-PKG-148 — @lapis-notes/api: advertise a transport-neutral nostr-signer native capability but

<a id="ln-pkg-148"></a>

**Requirement.** `@lapis-notes/api` MAY advertise a transport-neutral `nostr-signer` native capability but MUST NOT implement OS credential storage, Nostr cryptography, native signer transport, or renderer-to-host credential brokering. Concrete hosts MUST own those facilities and their runtime dependencies.

This native-signer boundary concerns the `nostr-signer` capability. Separately,
the purpose-scoped Sync security contract follows LN-ARCH-092/LN-ARCH-093 and
LN-ARCH-111 through LN-ARCH-113. Trusted hosts use the headless
`@lapis-notes/api/sync-security-host` entrypoint and retain protected storage and
lifecycle ownership. Protocol plugins receive scoped capabilities; explicit
pairing delivery does not open a relay, and installed epoch metadata contains no
key bytes.

## LN-PKG-080 — @lapis-notes/api: own transport-neutral app-tool contracts, lifecycle, and Vault-backed

<a id="ln-pkg-080"></a>

**Requirement.** `@lapis-notes/api` MUST own transport-neutral app-tool contracts, lifecycle, and Vault-backed file-tool wrappers. Search MUST own `notes_search` and Markdown MUST own `notes_list`. Concrete AI hosts MUST own live transport without becoming durable tool or note-content authorities.

Under LN-CORE-003/004/006, an explicitly owned `VaultSession.backgroundIndexing`
port selects the existing native metadata owner. The retained MetadataCache
remains the query/cache/event facade; absence preserves standalone browser
processing. Declaration and passive status controls follow the
[native indexing contract](../architecture/rust-indexing-lifetime.md).

`App.backgroundIndexing` exposes that existing session as a shared declaration
and observation facade. MetadataCache remains its sole passive teardown
boundary; consumers MUST NOT construct a second indexing controller.

The explicit Rust hosted metadata profile supplies that port on its existing
admitted client before App startup (LN-WEB-066). Metadata compatibility reads
retain copied Vault facade values and database/Vault event ordering under
LN-DB-064, without adding renderer parsing or publication.

Native Search App replacement reconciles the current App-owned plugin registry
before metadata startup completes. An omitted or disabled Search declaration
explicitly drains the retained native selection; passive detach keeps it alive.
Enabled Search may declare after metadata-loaded without losing its owner.

LN-WEB-068 verifies this boundary through the retained hosted Search UI. The
admitted native client supplies metadata and Search while the plugin owns its
query and recovered settings. Source qualification, the selected hosted profile
and default cutover remain distinct recorded gates.

## Admitted native Task port

`@lapis-notes/api/native-tasks` exports generated commands, typed retained outcomes and an App-owned observer under [CORE013–015](../architecture/rust-task-host-port.md#ln-core-013). `VaultSession.nativeTasks` takes precedence over the explicit App option. The public host-module registry includes that entry for installed Tasks plugins; final plugin startup awaits declaration reconciliation.

The staged Rust-hosted session supplies the same admitted native Tasks port
before constructing its App. Passive host teardown drains the App observer
before unloading configured plugins or releasing the attachment. The host never
registers a replacement Tasks view or a static Tasks plugin; [hosted intake](../../records/2026-10-26-hosted-native-tasks.md)
retains separate actual UI, timezone and installed-integrity gates.

The retained hosted Properties journey drives the public File Properties
surface over the admitted native metadata owner. Stale-draft capture and
explicit recovery stay in the App-owned `fileEditingSessions` registry;
[hosted Properties acceptance](../../records/2026-10-27-hosted-properties-review.md)
keeps that final-cohort proof separate from the original Tasks journeys.

The public `@lapis-notes/web` build and typecheck do not compile the hosted Rust client or the lapis-server protocol binding ([LN-CORE-070](../architecture/rust-hosted-delivery.md#ln-core-070)).

Native Chat sessions belong to one plugin activation. Successful disable fences
that feature session; re-enable creates a fresh session while accepted native
work remains owned by the host.

LN-PKG-132 retains the same four optional plugins while App Profile becomes a
governed public package. Its optional native Repository entry and complete
workspace session are built exports; host ports retain custody and authority.
The shared session owns retry and leave policy, with existing Web behavior
retained in the owning host hooks and source-owned session helpers.

## Retired external AI distribution

LN-PLUG-137 governs the API installer's retired-provenance boundary. Its private
guards classify original shared-AI artifact origins and verified release source
coordinates, including no-endpoint legacy caches and mirrored bundles. This
changes no public method signatures or error-code union. Bundled/native AI,
unrelated AI packages and saved plugin/conversation/memory data remain outside
that refusal. Publication and ordinary-registry consumer adoption remain
separate from source qualification.

LN-PLUG-147/148 define the optional, explicitly admitted native service port. Hosts own execution and custody; App Profile forwards the port without a renderer scheduler.
