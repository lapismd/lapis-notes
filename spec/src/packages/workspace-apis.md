# Packages / Workspace APIs

The workspace plugin browser uses the API’s optional download summary for both the author byline and the labeled 30-day and lifetime counts under [LN-WS-089](../workspace-shell/plugin-management.md#ln-ws-089).

The background-jobs workspace view under LN-PLUG-143 lists admitted jobs and calls the App-owned port for schedule, capability, pause, manual run, acknowledgment, credentials, and destination-bound handoff. Settings keep the runner ID, vault ID, and trust approval. Credential entry and the handoff receipt use the theme background. An unchecked checkbox on a selected job uses that background and a darker border. Selected job badges keep a solid background and a darker border. The open schedule picker stays on the same line as the other chips. A header control opens a column listing each retained run and its status. That column uses the job-list chrome and can collapse. It groups retained runs by date and shows each one, including the latest run, as a row with its status, time, and duration. A row expands to the stored timestamps, occurrence, run ID, and error. The pause control shows a pause icon while the job is enabled and a play icon while it is paused. Expanded run fields use an icon and sit two across when the row is wide, with values in a column starting on the same line. Job rows and the detail actions highlight on hover, and those actions have a tooltip. A date group shows each status as an icon and a count. A run shows its duration and status as chips at the end of the row; they collapse into a menu when space is tight, and the expand control stays after them. The job list and previous-runs headers use the detail surface, and the detail column can shrink as the runs column grows. Previous runs scrolls in the styled scroll area. Its header filter includes or excludes statuses. The menu search sits at the top, and its divider runs edge to edge. The runs header expands or collapses every date. A job row shows its schedule as an icon and a short value, and the interval control uses a recurring icon. A date header toggles from any part of its bar. Clearing an exclusion leaves that status unselected. Daily time and time zone use the theme background. The view, ribbon, and command use the alarm-clock-check icon. Background jobs approval is a trust banner at the top of its settings page. Its status badge sits at the far right, approved execution can be revoked, and a runner failure is an error footer with a refresh action. A job row selects from any part of the row, and its checkbox lines up with the title. The run ID control has a light fill and truncates. The package exports the view type and leaf without a new public contract.

Live view-state comparison under LN-WS-098 treats omitted undefined optional
keys as equivalent to their JSON projection. This retains the claimed view
and its interaction state without changing public exports, explicit
same-type navigation or plugin-owned routing.

LN-PLUG-127/128 add optional `ribbonItems` and `markdownViewMenuItems` to
`LapisExtensionContributions`. Their public contribution records reference an
owned manifest command; the shared PluginManager installs disposable discovery
controls before loading code. Existing imperative plugin registrations remain
the runtime authority. Hosts keep routing and vault policy; these declarations
neither activate background services nor grant permissions.

WorkspaceShell honors LN-WS-105/106 through the public Design Core mobile action and navigation contracts. Its App-owned command registrations are disposable and preserve existing registrations; layout serialization remains unchanged.

LN-WS-101 adds `View.getClosePersistenceScope()`, defaulting to `application`.
Only views with no file writers and externally retained staged state may return
`layout`; old plugins, mixed targets and application shutdown retain full
protection. The host rechecks identity and policy after asynchronous admission.

LN-WS-005/063 foreground file routing awaits the existing reveal contract.
Public package exports, signatures and generic workspace ownership are unchanged.
The API package's existing `file-open` event commits the opened file as
`Workspace.getActiveFile()` fallback before subscribers run, so a concurrently
activated panel follows the completed open without changing leaf selection.

The optional WorkspaceShell popup host in LN-WS-008 uses the public Design Core
host contract. API host binding remains on the host-only subpath; LN-WS-098
projects existing handles rather than constructing another App or host. The
binding is also stored on the workspace, so a second copy of the host module
can still read the binding created by `Workspace`.

The LN-WS-006/064 attachment correction changes no public export or root API
type. Controller-opened views attach their retained API container after the
existing projection completes, with disposal fencing the pending attachment.

## LN-PKG-171 — Shared desktop vault presentation

<a id="ln-pkg-171"></a>

**Requirement.** `@lapis-notes/workspace` MUST export the existing desktop vault chooser and branded startup components for native desktop consumers. The chooser MUST retain its established layout, labels, recent-project search, appearance controls and drag exclusions through native CSS and public Design Core primitives. Hosts MUST inject profile storage and actions; unavailable profile operations MUST remain absent. Vault selection and session ownership MUST remain host-owned.

## LN-PKG-175 — Shared desktop recovery presentation

<a id="ln-pkg-175"></a>

**Requirement.** Workspace MUST export the existing desktop Safe Mode banner using public Design Core controls and native CSS. The banner MUST describe active restrictions and expose metadata rebuild, Search rebuild and normal restart through host-owned callbacks. It MUST keep startup policy, App ownership and persistence in the host, remain outside the top tab strips, and omit unavailable recovery capabilities.

The recovery banner uses an opaque themed background and relevant icons for
metadata rebuild, Search rebuild and restart. Decorative icons retain each
button's existing accessible name and callback.

## LN-PKG-009 — @lapis-notes/api: expose the design-core V3 bottom panel

<a id="ln-pkg-009"></a>

**Requirement.** `@lapis-notes/api` MUST expose the design-core V3 bottom panel through Lapis-native workspace wrappers and controls without leaking design-core types through the root api export. API layout commits MUST keep a host-registered Problems leaf as that view type rather than a missing-view placeholder. Claimed leaves MUST keep their id and live `getState()`; default file navigation MUST NOT replace a non-file main view.

## LN-PKG-049 — @lapis-notes/lapis-plugin-cv-roles: live in the sibling lapis-plugin-cv-roles repository, version

<a id="ln-pkg-049"></a>

**Requirement.** `@lapis-notes/lapis-plugin-cv-roles` MUST live in the sibling `lapis-plugin-cv-roles` repository, version independently, and expose `build`, `check`, and `test`. It owns Roles workflows, retained CV behavior, and the ported legacy Applications presentation while delegating reusable leaf controls to public Design Core APIs.

## LN-PKG-090 — API StatusBarManager.upsertItem: notify subscribers only when a visible status

<a id="ln-pkg-090"></a>

**Requirement.** API `StatusBarManager.upsertItem` MUST notify subscribers only when a visible status field changes. Identical id, text, segments, icon, spin, tooltip, command, when, alignment, priority, sourcePlugin, and custom mount identity MUST NOT notify. A `buildMenu` replacement alone MUST NOT count as a visible change.

## LN-PKG-020 — Editable FileEmbed: expose an imperative exit() that delegates

<a id="ln-pkg-020"></a>

**Requirement.** Editable `FileEmbed` MUST expose an imperative `exit()` that delegates to Mira's persistence-safe editable-preview exit contract and accept an additive `returnToPreviewOnBlur` input. Link-panel consumers MUST disable blur exit and use the imperative operation for outside-click dismissal; default and read-only consumers MUST remain source-compatible.

## LN-PKG-026 — Shared movable-panel chrome: consume design-core's resolved workspace-view foreground and background

<a id="ln-pkg-026"></a>

**Requirement.** Shared movable-panel chrome MUST consume design-core's resolved workspace-view foreground and background tokens without duplicating workspace placement detection or surface selectors.

## LN-PKG-029 — Link-panel previews: compose Design Core Hover Card, use

<a id="ln-pkg-029"></a>

**Requirement.** Link-panel previews MUST compose Design Core Hover Card, use a viewport-capped 26rem width, follow the trigger document, and remain open during pointer or focus handoff from the full mention row into interactive content.

## LN-PKG-137 — @lapis-notes/workspace: keep installed-versus-bundled registry actions, enablement action labels

<a id="ln-pkg-137"></a>

**Requirement.** `@lapis-notes/workspace` MUST keep installed-versus-bundled registry actions, enablement action labels, and uninstall-or-disable confirmation policy private to plugin management while composing public Design Core Button, Field, Switch, Tooltip, and Alert Dialog primitives.

LN-PLUG-132–136 extend that package-owned presentation with public Design Core
Command View bulk selection, verified registry artwork, installed/update
discovery and compact icon actions. The existing App-owned per-plugin methods
remain the only mutation boundary.

## LN-PKG-138 — @lapis-notes/api: expose typed download-summary parsing and an optional

<a id="ln-pkg-138"></a>

**Requirement.** `@lapis-notes/api` MUST expose typed download-summary parsing and an optional distribution-manager accessor. Default registry sources MAY declare a statistics URL; Workspace MUST consume counts through that public boundary rather than fetching registry-owned files directly.

## LN-PKG-078 — @lapis-notes/api: own the generic ViewAccess registration contract, plugin-name

<a id="ln-pkg-078"></a>

**Requirement.** `@lapis-notes/api` MUST own the generic `ViewAccess` registration contract, plugin-name command prefixing, and live command-palette projection. First-party plugins MUST own their view classifications and activation callbacks, while the repository-local validator MUST own first-party-only enforcement.

## LN-PKG-100 — App-owned agent result-view registry

<a id="ln-pkg-100"></a>

**Requirement.** `@lapis-notes/api` MUST own the agent result-view registry, and Search MUST own the `notes_search` view. Result consumers MUST use the public registry rather than importing Search internals, and Search MUST NOT import a concrete AI implementation.

## LN-PKG-092 — @lapis-notes/lapis-plugin-terminal: live in the sibling lapis-plugin-terminal repository, version

<a id="ln-pkg-092"></a>

**Requirement.** `@lapis-notes/lapis-plugin-terminal` MUST live in the sibling `lapis-plugin-terminal` repository, version independently, and expose `build`, `check`, and `test`. It owns the `terminal` view and commands. Consumer plugins MUST NOT depend on `@lapismd/terminal-host` at runtime.

## LN-PKG-101 — @lapis-notes/lapis-plugin-tasks: live in the sibling lapis-plugin-tasks repository, version

<a id="ln-pkg-101"></a>

**Requirement.** `@lapis-notes/lapis-plugin-tasks` MUST live in the sibling `lapis-plugin-tasks` repository, version independently, and expose `build`, `check`, and `test`. Desktop and web hosts MUST NOT register it statically; when installed it MUST register its own Tasks workspace views through the configured plugin lifecycle.

## LN-PKG-105 — @lapis-notes/api: own the bridge from Design Core pane-menu

<a id="ln-pkg-105"></a>

**Requirement.** `@lapis-notes/api` MUST own the bridge from Design Core pane-menu split actions to Lapis `WorkspaceLeaf` duplication. Lapis-hosted imperative views MUST keep live leaf ids, containers, copied view state, translated split directions, and projected host layout before the new pane renders.

LN-WS-096 projects notices from the explicit App into the existing shared
notification UI and removes that subscription on host disposal. Explorer passes
its owned App to Notice; native error handling keeps the existing presentation.

API view-state transitions and leaf activation retain their existing public
signatures. Internal layout replay does not count as a newer user mutation;
queued older snapshots cannot discard a later live view or its selected leaf,
including query/scope changes made while an earlier projection is in flight.

The projection repair carries API patch intent and a verified public archive
for Tauri intake. Publication remains at the migration release gate.

The existing `Workspace.revealLeaf` promise joins in-flight host projection and
publishes the requested selection under LN-WS-005. Package signatures and
instance ownership remain unchanged; a superseding navigation fences the reveal.

LN-CORE-027 exposes the App-owned native editing recovery/issue facade and
`bindNativeEditingProblems(app)` through public API exports. WorkspaceShell
reference-counts that disposable collection binding per App; the source model
is passive until mounted or explicitly refreshed. Hosts call the registry
preflight before destructive teardown, preserving failed-leave recovery.

LN-CORE-054 adds optional `NativeEditingIntents.observe(invalidate, error)` to
the same public port. It returns a disposer and lets the existing App recovery
controller refresh authoritative claims without idle polling on supporting
hosts. Registration, reconnect and missed notifications invalidate metadata;
the port carries no claim or file bytes. Older hosts retain compatible polling.
Observation does not alter the existing captured Problems recovery actions.
Their successful native replies do not clear a disconnected observer's warning.
Destructive preflight rejects an in-flight list already superseded by a known
invalidation or local action until authoritative reconciliation completes.

LN-WS-102 through LN-WS-104 expose `bindFileConflictReviews(app)` from
`@lapis-notes/workspace`: one App-owned retained text-conflict presentation
shared by WorkspaceShell mounts and early host leases. The binding is
reference-counted per App; its final idempotent release removes only its own
diagnostics, navigation and view registration and never resolves or drops the
writer-captured conflicts.

The shared review's explicit disk action retains the writer's `use-external`
decision, including accepting deletion without recreating an empty file.

LN-PLUG-122–124 expose optional editor-view `fileIcon`, extension-registration
options, `Workspace.getFileIconForPath`/`onFileIconsChanged` and the App-owned
icon registry. Plugin helpers register lifecycle-owned SVGs and icon packs;
Explorer consumes the public Design Core resolver under LN-EXP-014.
