# Plugin Model / Application services

LN-DB-064 scopes native metadata invalidation to metadata commits and reset.
Generated sync-state commits retain their raw database notifications without
refreshing unrelated metadata consumers. [Domain isolation](../../records/2026-11-29-native-metadata-domain-observation.md)
keeps publication and actual-host request qualification separate.

Published background-job declarations, controls and scoped network/custody under
LN-PLUG-141–143 and LN-PLUG-145/146 are [host-qualified](../../records/2026-11-29-background-network-host-closure.md).
LN-DB-064 is separately [registry-qualified](../../records/2026-11-29-native-metadata-domain-closure.md)
through published API0.6.20 and both native consumers.

A Tauri mobile host may inject the shared session native chat factory. Chat remains opt-in on that host under LN-PKG-132.

LN-PKG-199 keeps the active `app-profile/plugin-host-build` export and its types
while removing App Profile's optional Vite peer. Plugin registration, native Chat
and workspace lifecycle retain their existing contracts; hosts own build tooling.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

Manifest, peer and integrity facts SHA256: `466c400adc3662a51666407fddafce0118f31cd203e8bb9b0d3bd5536025a580`.

<!-- dependency-intake:framework-registry:end -->

The prepared App Profile dependency repair requires registry Core `^0.13.4`,
with its existing source-owned patch release intent. It adds no plugin,
permission or native service and preserves explicit App ownership.

Source package versions only; publication and host adoption remain separate.

<!-- notes-release-versions:start -->

```json
{
  "schemaVersion": 1,
  "packages": {
    "@lapis-notes/app-profile": "0.4.0",
    "@lapis-notes/file-explorer": "0.2.12",
    "@lapis-notes/workspace": "0.4.17"
  }
}
```

<!-- notes-release-versions:end -->

The prepared API `0.6.7` release stamps its existing generated public host-module
inventory with that package version. The module names, export declarations and
plugin/native authority contracts are unchanged. UI `0.2.2` and Workspace
`0.4.7` carry the same bounded Core intake; no additional plugin or separately
held App Profile/File Explorer regeneration is admitted by version preparation.

API, retained UI and Workspace now consume the released Design Core `^0.13.4`
through public package exports. This bounded intake changes their dependency
floor, not plugin activation, manifest contributions, App ownership or host
permissions. App Profile and File Explorer keep their separately admitted
ranges; consuming the shared packages does not authorize their regeneration.

The published App Profile owns the shared Notes workspace session. A supplied
native Repository factory registers optional History before plugin loading;
platform ports and secret storage remain host-owned. Standalone Web keeps its
ordinary four-plugin selection when no Repository factory is supplied.

Shared-session interaction begins after layout projection and the owning host's
readiness callback complete. Rendering the shell earlier grants no interactive
readiness: the session keeps that shell inert and its ready marker false. This
barrier preserves plugin and App ownership without introducing a second startup
controller or changing host authority.

## LN-PLUG-129 — Native plugin operations

<a id="ln-plug-129"></a>

**Requirement.** Plugin manifests MAY declare versioned native operation contributions. Notes MUST expose generated schemas and an App-owned admitted operations port through its public API. Declarations MUST NOT grant native authority or register renderer callbacks as hosted handlers. Detaching an App MUST drain its observation without cancelling accepted native operations.

## LN-PLUG-144 — Scoped durable plugin secrets

<a id="ln-plug-144"></a>

**Requirement.** An enabled, trusted plugin approved for `plugin:secrets` MAY read, write and delete names through its async API. The host MUST bind installation or profile, owner, plugin, and active session, and MUST revoke access on disablement, unload or detach. Missing values MUST be distinguishable from locked or unavailable custody. Native system credentials MUST be inaccessible through this capability.

Hosts own persistence and policy. The existing synchronous `App.secretStorage`
continues to provide ephemeral compatibility behavior.

Plugins declare `plugin:secrets` in `requiredCapabilities` and invoke their
`secrets` facade while active. Names use lowercase ASCII letters, digits and
hyphens, start with a letter or digit, and contain at most 128 characters.
Values are stored as UTF-8 strings of at most 32 KiB. The host can refuse access
or revoke the current scope independently of the plugin's declaration.

Under LN-WS-106, the mobile shell invokes Search through its registered `search:open-search` plugin command. It does not import Search internals. Disabling Search makes that action unavailable, and shell disposal removes only commands registered by that shell.

The shared application profile selects released Markdown `^0.3.3`; it keeps
the same plugin IDs, App ownership and host-owned static selection.

The same dependency intake selects Agent UI `^0.2.8`, History `^0.5.1`,
Search `^0.1.13` and Source Editor `^0.1.12`, retaining Design Core `^0.13.3`.
It keeps the same plugin IDs, explicit App ownership and host-owned static
selection. [Intake qualification](../../records/2026-11-17-profile-bot-dependency-intake.md)
does not grant another native transport, service or writer.

The ordinary hosted profile selects native metadata, History and Tasks together
under LN-CORE-069. Plugin observers keep their existing owning App and native
admission; standalone local Web keeps its separate browser implementations.

R7 static asset delivery keeps plugin modules and authenticated installed resources
on their existing admitted routes. Serving the built application from Rust grants
no additional plugin file, credential, App or execution authority.

Semantic-model transport acceptance uses an admitted host client and the
existing database provider. The retained Search plugin journey separately owns
provider declarations, renderer-writer fencing and native selection lifetime;
model qualification introduces no plugin callback or ambient App authority.

The App-owned `fileEditingSessions` registry may bind an admitted native
editing-intent port under [LN-CORE-019–021](../architecture/native-editor-intents.md).
Plugins register their real writer and saved text through that registry; native
readiness, protection and protected yield/rearm remain App-owned. The port
grants no path, secret or persistence authority beyond the admitted host client.

LN-PKG-188 through LN-PKG-190 add one optional App-owned native Sync service.
The Sync plugin selects only its declared Lapis Server lease and receives opaque
snapshots and replies; it never receives the host port or another scheduler.
Plugin unload revokes observation while accepted native work remains Core-owned.

The public `NativeTurnService` is an already-admitted host port. Its generated
DTOs carry portable commands and observations; plugins cannot nominate native
launch paths or credentials. Accepted work and transcript writes stay in Core
under LN-CORE-003/004. The native chat profile refreshes trusted target metadata
and submits its declared default mode under
[LN-CORE-009/010](../architecture/rust-turn-admission.md#ln-core-009). Plugin
labels and opaque target IDs cannot infer provider modes; explicit native API
requests retain their authored mode. The hosted actual-provider screen verifies
that App teardown releases its admitted client while accepted work continues;
cold History reads preserve the exact result without another Submit. Desktop's
separate screen acceptance remains R2.3.

The optional admitted `NativeQueueService` and shared chat queue observer follow
[LN-CORE-036/037](../architecture/rust-queue-admission.md#ln-core-036). Plugins and
views supply no queue scheduler or transcript writer. A host declares complete
recipient/capture metadata separately from an opaque runtime target; missing
discovery leaves UI queue capture unavailable while preserving idle R2 sends.
Retained native state supplies queue controls and status receipts. View detach
stops observation; explicit feature disable retains native pause/fence/drain.
Installed-provider queue acceptance preserves that observer boundary through
passive logout, native FIFO progress and explicit retained-screen Stop/resume;
it introduces no plugin scheduler, provider credentials or extra writer.

Hosted screen resources are prepared before the owning VaultSession and released
after its App/database teardown. This host connection preserves existing plugin
registration and explicit App ownership. Rust installed content uses the shared native verifier behind authenticated
admissions, while the existing client installer retains signature/trust and
plugin lifecycle. R1.3.9.3 qualifies delivery separately from R6 transactions.
Generated capabilities admit vault transfers without selecting Node.

Web hosts own the existing vault-change lifecycle before ready and through
teardown. File views retain rename/move projection through that owned App;
plugins need no host-specific observer or replacement file-management callback.

LN-SRCH-051 gives plugins disposable result-source registrations. The Plugin helper namespaces their IDs and removes their invalidation subscriptions on unload; it grants no additional source access.

The Sync flush port uses the owning App's complete workspace under LN-ARCH-128.
Local mutation admission also owns source cancellation before provider calls
and key teardown under LN-ARCH-122; a rejected guard cannot leave an input live.
Independent file writers can register with `App.fileEditingSessions` under
LN-ARCH-129 through LN-ARCH-131. This service has no plugin protocol or secret
authority, and production Sync apply still requires every writer's integration.

## LN-PLUG-011 — Package or repository rename: preserve runtime IDs, commands, view types, filenames

<a id="ln-plug-011"></a>

**Requirement.** A package or repository rename MUST preserve runtime IDs, commands, view types, filenames, and plugin-data paths unless a separate migration requirement explicitly changes them.

## LN-PLUG-014 — Plugin ribbon and status contributions: appear only while their owner is enabled

<a id="ln-plug-014"></a>

**Requirement.** Plugin ribbon and status contributions MUST appear only while their owner is enabled, and their commands MUST reuse existing compatible leaves. Status descriptors MAY choose left, center or right placement and attach a click menu through the same projected item.

## LN-PLUG-016 — Explicit view-access classifications

<a id="ln-plug-016"></a>

**Requirement.** Every first-party `Plugin.registerView` and `Plugin.registerSidebarView` registration MUST declare `ViewAccess` metadata as exactly one of `command`, `file`, `internal`, or `alias`; omitted metadata remains supported only for third-party compatibility.

## LN-PLUG-017 — ViewAccess.command registration: contribute one concise Open … command

<a id="ln-plug-017"></a>

**Requirement.** A `ViewAccess.command` registration MUST contribute one concise `Open …` command through its owning plugin, while `file`, `internal`, and `alias` registrations MUST NOT add a duplicate palette opener.

## LN-PLUG-023 — Plugin.registerAgentSlashCommand: register a composer slash command under

<a id="ln-plug-023"></a>

**Requirement.** `Plugin.registerAgentSlashCommand` MUST register a composer slash command under the owning plugin and dispose it on unload. It MUST NOT add a workspace palette command. Dispatch kinds MAY be host, tool, skill, or prompt.

## LN-PLUG-024 — Plugin.registerAgentResultView: register a transcript result view under

<a id="ln-plug-024"></a>

**Requirement.** `Plugin.registerAgentResultView` MUST register a transcript result view under the owning plugin and dispose it on unload. The view MUST name exactly one of `tool` or `command`. It MUST NOT add a workspace palette command. Duplicate active keys MUST be rejected.

## LN-PLUG-031 — First-party plugin and cache instrumentation: depend only on the App telemetry contract

<a id="ln-plug-031"></a>

**Requirement.** First-party plugin and cache instrumentation MUST depend only on the App telemetry contract and remain safe under `NoopTelemetryService`. Search provider failures MAY increment a bounded failure count, but plugin IDs, provider payloads, settings, document paths, content, and error messages MUST NOT become telemetry attributes or structured logs.

## LN-PLUG-062 — Plugin detail Back navigation: use a compact left-aligned icon button

<a id="ln-plug-062"></a>

**Requirement.** Plugin detail Back navigation MUST use a compact left-aligned icon button with a circular hover treatment, a tooltip and visible keyboard focus. It MUST return to the originating Plugins homepage or filtered directory without clearing its filters or scroll state.

Under LN-CORE-005/006, selected native indexing receives bounded processor and
projection identities, never JavaScript callbacks. Known compiled Tasks/Docs
contributions retain query handles; client-dependent contributions report
unavailability. Explicit plugin disable drains and fences its native projection;
App/view detach releases observation only. See the
[native ownership contract](../architecture/rust-indexing-lifetime.md).

The shared App indexing observer admits Search provider identities and chunk
settings without callbacks. Explicit Search plugin disable drains the native
owner, including after an uncertain selection response; App detach is passive.

Native metadata compatibility events follow
[LN-DB-064](../app-database/metadata-and-indexing.md#ln-db-064). Plugins receive
the matching committed metadata after either database-first or Vault-first
delivery, rather than gaining a second metadata writer to repair ordering.

Native editing Problems under LN-CORE-027 are App-owned service diagnostics.
They do not give a plugin claim ownership or a second persistence path; local
retry and native captured-state actions remain within App operation admission.

Native participant hosts follow [LN-CORE-048](../architecture/rust-participants.md#ln-core-048): adapt declared logical profiles and retained receipts into the existing complete Agent screen. Native publication remains the only writer; passive view lifetime never owns accepted work.

Native chat follows [LN-PKG-202](../packages/core-contract.md#ln-pkg-202): passive snapshots leave pending layout saves untouched, while conversation and scope changes remain observable. Native chat layout capture preserves saved conversation/scope before mount;
only an observed new draft clears the saved conversation. This retains existing
view state through native metadata/History/Tasks boot without creating a writer
or resubmitting accepted work. The pre-mount regression reproduces0/1 and passes
after the view-owned repair; final combined hosted acceptance remains R7.

Host-owned CLI settings register against the owning App's settings controller.
Their disposable host ports retain operating-system and credential authority;
installation status, bearer credentials and host methods never become plugin
configuration or vault-persisted values.

## LN-PLUG-130 — Plugin skill contributions

**Requirement.** Plugins MAY contribute named package-relative directories through `agentSkills`. Explicit app installation MUST write vault-root `.agents/skills` from enabled packaged contributions without depending on AI being enabled.

## LN-PLUG-131 — Protected skill installation

**Requirement.** Updates MUST preserve an entire skill directory when its files differ from the recorded installation, and unmanaged directories MUST remain untouched. Durable receipts MUST distinguish interrupted writes. Native hosts MUST own native writes; browser stores MUST serialize portable writes and compare raw file bytes, including binary additions and invalid UTF-8 edits.

CLI presentation is exported by UI, independent of App API version. Each host
registers it against its explicitly owned workspace settings controller.

## LN-PLUG-141 — Headless job declarations

**Requirement.** Plugins MAY declare bounded `backgroundJobs` descriptors with package-relative self-contained JavaScript entries, schedules and requested permissions. Notes MUST validate declarations and signed bundle entry presence without evaluating the handler. Renderer registration MUST NOT execute headless handlers or grant native authority.

## LN-PLUG-142 — App-owned job observation

**Requirement.** An App MAY receive an admitted native background-jobs port. Observation MUST validate snapshots, retain the highest native revision and drain accepted calls on detach without stopping native work. Startup MUST preserve native trust revocation and Safe Mode. Explicit plugin disable or replacement MUST pause and drain that plugin's work before unloading code.

## LN-PLUG-143 — Explicit job controls

**Requirement.** Hosts with an admitted port MUST expose shared Background jobs settings for the runner ID, vault ID and trust approval. The `background-jobs` workspace view MUST list admitted jobs and call that port for schedule, capability, pause, manual run, interrupted-run acknowledgment, credentials and destination-bound handoff. Local system alerts MUST be optional and shown only when supported. Control errors MUST remain visible without automatic mutation replay.

Credential entry and the handoff receipt use the theme background. An unchecked checkbox on a selected job uses that background and a darker border. Selected job badges keep a solid background and a darker border. The open schedule picker stays on the same line as the other chips. A header control opens a column listing each retained run and its status. That column uses the job-list chrome and can collapse. It groups retained runs by date and shows each one, including the latest run, as a row with its status, time, and duration. A row expands to the stored timestamps, occurrence, run ID, and error. The pause control shows a pause icon while the job is enabled and a play icon while it is paused. Expanded run fields use an icon and sit two across when the row is wide, with values in a column starting on the same line. Job rows and the detail actions highlight on hover, and those actions have a tooltip. A date group shows each status as an icon and a count. A run shows its duration and status as chips at the end of the row; they collapse into a menu when space is tight, and the expand control stays after them. The job list and previous-runs headers use the detail surface, and the detail column can shrink as the runs column grows. Previous runs scrolls in the styled scroll area. Its header filter includes or excludes statuses. The menu search sits at the top, and its divider runs edge to edge. The runs header expands or collapses every date. A job row shows its schedule as an icon and a short value, and the interval control uses a recurring icon. A date header toggles from any part of its bar. Clearing an exclusion leaves that status unselected. Daily time and time zone use the theme background. The view, ribbon, and command use the alarm-clock-check icon. Background jobs approval is a trust banner at the top of its settings page. Its status badge sits at the far right, approved execution can be revoked, and a runner failure is an error footer with a refresh action. A job row selects from any part of the row, and its checkbox lines up with the title. The run ID control has a light fill and truncates.

## LN-PLUG-145 — Explicit job network approval

**Requirement.** Job declarations MAY request bounded exact-origin and method grants. Notes MUST validate those declarations and native snapshots without granting renderer network authority. Shared controls MUST make origin, private-network and credential-binding approval explicit. New network grants MUST start unapproved; guests MUST use the native broker, and standalone Web MUST NOT add a background network fallback.

## LN-PLUG-146 — Write-only job credentials

**Requirement.** Shared job controls MUST accept write-only credential replacement/removal and display native configured or unavailable status. Stored values MUST NOT enter snapshots, handoffs or plugin configuration. Controls MUST clear submitted values and retain visible errors without retry. Native hosts MUST retain installation, vault, plugin and job custody across client detach.

## LN-PLUG-147 — Scoped native service calls

**Requirement.** An active, trusted plugin explicitly admitted for `plugin:services` MAY call versioned native services through `Plugin.services`. The host MUST bind the lease to the installation, vault and registered plugin identity, and admit each service operation independently. Requests and replies MUST be bounded JSON data without renderer filesystem, network, credential or module authority.

## LN-PLUG-148 — Native service observer lifetime

**Requirement.** Disablement, unload, failed activation and host detach MUST fence retained service facades and late replies. Cancellation MUST terminate renderer waiting without claiming accepted native work was undone. Calls MUST NOT retry, replay or fall back to renderer IO. Missing native support MUST remain explicit.

## LN-PLUG-149 — Optional plugin capabilities

**Requirement.** A manifest MAY declare `optionalCapabilities` independently of required capabilities. Missing optional grants MUST NOT prevent plugin activation or grant authority. Native services and secrets MUST still require declaration, trusted activation and explicit host approval; unavailable optional facades MUST fail explicitly. Required capability refusal MUST remain unchanged.

## LN-PLUG-150 — Host-run plugin OAuth

<a id="ln-plug-150"></a>

**Requirement.** An enabled, trusted plugin approved for `plugin:oauth` MAY link an account through its async `oauth` API without ever holding a token. The host MUST run consent, store and refresh tokens, attach them to requests and restrict each request to the provider's admitted origins and scopes, and MUST revoke the session on disablement, unload or detach.

Plugins declare `plugin:oauth` in `requiredCapabilities` or `optionalCapabilities`
and call `connect`, `list`, `fetch` and `disconnect` while active. A provider id
uses lowercase ASCII letters, digits and hyphens. Requests use `https` without
embedded credentials, an allowed method and a body of at most 1 MiB, and cannot
set `Authorization`, `Cookie`, `Proxy-Authorization` or `Host`. A connection
handle carries the account, granted scopes and expiry but no token. Hosts own
provider registration, consent and storage; `createInMemoryPluginOAuthHost`
provides a tokenless provider for tests and Storybook.

`createPluginOAuthHost` is the portable authorization-code host. It runs PKCE
(S256) with a random state through an injected authorizer, keeps tokens in a
host secret store, refreshes them on expiry or a `401`, identifies the account
through the provider's user-info endpoint, adding the provider's identity
scopes (`openid email` for Google) to consent without granting them to the
plugin, and revokes the token on disconnect.
`createPopupAuthorizer` and `completeOAuthPopup` run consent in a same-origin
popup. The web host offers Google to the `contacts` plugin only when
`VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID` is configured, keeps tokens in page memory
and takes an optional token-exchange URL because a browser cannot hold a Google
client secret.
