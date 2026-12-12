# Workspace Shell / Plugin management

LN-PLUG-149 optional declarations permit local plugin features without granting native authority. LN-PLUG-147/148 still fence native facades on trust loss and retirement.

Disabling or unloading a plugin retires its active LN-PLUG-144 credential
facade, including references retained by earlier plugin code.

Background jobs settings under LN-PLUG-143 share the owning workspace Settings controller and show the runner ID, vault ID, and trust approval. The background-jobs workspace view lists admitted jobs and calls the App-owned port for schedule, capability, pause, manual run, acknowledgment, credentials, and destination-bound handoff. Control errors stay visible and are not replayed. Credential entry and the handoff receipt use the theme background. An unchecked checkbox on a selected job uses that background and a darker border. Selected job badges keep a solid background and a darker border. The open schedule picker stays on the same line as the other chips. A header control opens a column listing each retained run and its status. That column uses the job-list chrome and can collapse. It groups retained runs by date and shows each one, including the latest run, as a row with its status, time, and duration. A row expands to the stored timestamps, occurrence, run ID, and error. The pause control shows a pause icon while the job is enabled and a play icon while it is paused. Expanded run fields use an icon and sit two across when the row is wide, with values in a column starting on the same line. Job rows and the detail actions highlight on hover, and those actions have a tooltip. A date group shows each status as an icon and a count. A run shows its duration and status as chips at the end of the row; they collapse into a menu when space is tight, and the expand control stays after them. The job list and previous-runs headers use the detail surface, and the detail column can shrink as the runs column grows. Previous runs scrolls in the styled scroll area. Its header filter includes or excludes statuses. The menu search sits at the top, and its divider runs edge to edge. The runs header expands or collapses every date. A job row shows its schedule as an icon and a short value, and the interval control uses a recurring icon. A date header toggles from any part of its bar. Clearing an exclusion leaves that status unselected. Daily time and time zone use the theme background. The view, ribbon, and command use the alarm-clock-check icon. Background jobs approval is a trust banner at the top of its settings page. Its status badge sits at the far right, approved execution can be revoked, and a runner failure is an error footer with a refresh action. A job row selects from any part of the row, and its checkbox lines up with the title. The run ID control has a light fill and truncates.

LN-PLUG-145/146 keep network origin, private-network and credential-binding
approval explicit. New grants start unapproved; write-only key replacement and
removal display native configured/locked status and clear submitted text. These
controls retain the same App observer and never own network requests or custody.

Versioned native operation declarations follow
[LN-PLUG-129](../plugin-model/application-services.md#ln-plug-129).
The host supplies operation availability and authority; registering manifest
metadata does not create a renderer command handler or enable a provider.

Settings observed from another App remain read-side configuration updates under
LN-PLUG-112. They do not create competing compatibility-file writers or dirty
native claims; existing Problems review and guarded leave retain their owners.

External uninstall emits an App-owned `plugin-unloaded` event after runtime and
registration cleanup (LN-PLUG-119). Managed Settings and shared registry surfaces
observe that event so retired official plugins disappear from Core inventory.
Each surface releases that subscription with its other lifecycle listeners.
`Plugin.registerMarkdownEmbedder` uses that same unload cleanup, so disabling a
plugin removes only the Markdown embedder it registered.

The public Core page retains all registered managed-plugin sources, including
App Shell F-Mode and notifications. Source-qualified keys preserve owning
lifecycle and guarded persistence while Lapis entries retain their version,
Options, restart and runtime diagnostic details (LN-PLUG-008).

Tauri runtime diagnostics identify the explicit portable execution host. Unsupported Node, Electron-only and CommonJS entries fail before evaluation while their saved installation state remains available for existing recovery and management controls (LN-PLUG-114).

Registry discovery consumes App-owned LN-PLUG-113 compatibility reasons. A
desktop-only entry displays the existing disabled installation state with clear
desktop guidance, including already installed older copies. Registry signatures,
shared module identity and unrelated install/disable flows retain their owners.

App links and persisted Plugins routes retain a selected release version
([LN-PLUG-103](../plugin-model/app-ownership.md#ln-plug-103)). The view resolves
that version from verified detail metadata's indexed own entries, shows an unavailable state for a
missing version, and passes the selected release through the existing install
flow ([LN-PLUG-107](../plugin-model/editor-contributions.md#ln-plug-107),
[LN-PLUG-108](../plugin-model/editor-contributions.md#ln-plug-108)).
Successful app-link navigation dismisses owning Settings under
[LN-PLUG-109](../plugin-model/app-ownership.md#ln-plug-109).

Bulk update and install selection plus installed homepage/directory management
follow LN-PLUG-132/134. The shared workspace presentation uses Design Core
Command View and card controls, while the existing App controller retains
eligibility, progress, confirmation and mutation ownership.

## LN-WS-007 — Shell: render design-core's default desktop and mobile chrome

<a id="ln-ws-007"></a>

**Requirement.** The shell MUST render design-core's default desktop and mobile chrome. It MUST NOT call the Lapis plugin loader, register an application `PluginProfile`, or install Lapis/community plugins. The design-core notifications presentation is the only required static shell plugin. F-Mode MAY be present as an optional static plugin.

## LN-WS-018 — Editor-view registry projection

<a id="ln-ws-018"></a>

**Requirement.** API editor-view registrations MUST project into the design-core controller registry so shell Editor Associations options match API path resolution and plugin teardown.

## LN-WS-086 — Workspace: expose the reusable plugin-management settings pages

<a id="ln-ws-086"></a>

**Requirement.** Workspace MUST expose the reusable plugin-management settings pages and App registration helper without selecting an application profile or importing Markdown. The host application MUST register the pages, and README rendering MUST use the App injection contract.

## LN-WS-087 — Plugin-management custom settings pages: preserve the Design Core settings shell at

<a id="ln-ws-087"></a>

**Requirement.** Plugin-management custom settings pages MUST preserve the Design Core settings shell at wide and narrow widths. Their registry toolbar MUST use the shared expandable search and command-option controls. Selecting Browse or Updates details MUST navigate to the App-owned Plugins view without changing registry action ownership.

## LN-WS-088 — Plugin registry rows and details: expose App-owned next-action enablement labels and removable

<a id="ln-ws-088"></a>

**Requirement.** Plugin registry rows and details MUST expose App-owned next-action enablement labels and removable installed-plugin actions while keeping bundled profile plugins non-removable. The shared confirmation MUST support disabling without removing the installed vault artifact.

## LN-WS-089 — Plugin registry presentation: consume optional API-owned download statistics across populated

<a id="ln-ws-089"></a>

**Requirement.** Plugin registry presentation MUST consume optional API-owned download statistics across populated tabs and details, and Browse MUST sort by the 30-day value through its existing expandable Design Core toolbar. When statistics are available, the detail header MUST show the compact lifetime count beside the author. The Downloads section MUST use the same cloud icon and number format for the 30-day and lifetime rows. Statistics availability MUST NOT change registry actions or error state.

## LN-WS-092 — Plugin registry Sources: render every App-configured source, identify Nostr transport

<a id="ln-ws-092"></a>

**Requirement.** Plugin registry Sources MUST render every App-configured source, identify Nostr transport and relay count, distinguish browse-only from install-quorum-ready state, retain retry for enabled degraded sources, and expose a source enablement switch that calls the App-owned distribution manager. The page MUST NOT own relay verification, curator trust, source persistence, or installation policy.

## LN-WS-093 — Manual plugin installation: accept a portable Nostr .lapis-plugin

<a id="ln-ws-093"></a>

**Requirement.** Manual plugin installation MUST accept a portable Nostr `.lapis-plugin` through the existing file action, retain its verified source provenance, and surface a persistent revocation-refresh warning until an online relay-quorum verification succeeds. Workspace presentation MUST NOT independently verify or reinterpret its Nostr proof.

## Native Task startup observation

[CORE015](../architecture/rust-task-host-port.md#ln-core-015) binds Task declaration reconciliation to completed plugin loading. The App waits for that observer before reporting `plugins-loaded`. Existing plugin views and settings stay registered by their owning plugin; window teardown detaches the App observer before explicit plugin cleanup can change native policy.

The shared registry controller retains every requested plugin action under
LN-PLUG-075. Queued installs remain busy in their own rows and detail views;
opening another plugin or closing the requesting surface does not cancel them.

App-owned Install plugin skills and Update plugin skills commands remain available without AI. They select enabled packaged contributions and report skipped local changes through notifications.

A plugin that requests `plugin:oauth` under [LN-PLUG-150](../plugin-model/application-services.md#ln-plug-150) is gated by workspace trust and host admission exactly like `plugin:secrets`. The registry adds no OAuth settings or consent surface; hosts own provider registration and consent.

Manifest `workflowTriggers` and `workflowActions` under [LN-PLUG-176](../plugin-model/workflows.md#ln-plug-176) and [LN-PLUG-181](../plugin-model/workflows.md#ln-plug-181) are data the host reads without activating plugin code. Disabling a plugin withdraws its triggers at the next registration. The plugin manager sends that registration under [LN-PLUG-185](../plugin-model/workflows.md#ln-plug-185) after plugins load, enable, disable or unload and when a workflows port is admitted. It sends the matching action registration under [LN-PLUG-188](../plugin-model/workflows.md#ln-plug-188) at the same points.
