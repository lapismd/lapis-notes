# Plugin Model / App ownership

LN-WEB-095 drains the page-owned vault close before resuming a real document
load; it does not create another App or change plugin ownership. The browser
regression verifies document replacement independently of graceful disposal.

LN-PKG-194 adds a bounded operation marker to the existing owned Profile
session; App custody, plugin startup order and readiness remain unchanged.

App-owned native Sync leave preparation under LN-PKG-193 keeps plugin leases
and observations live while fencing commands. Refused session leave restores
the original capability; transport detachment occurs only during disposal.

The optional hosted Repository binding is scoped to the explicitly owned App
before plugin loading. Plugin teardown drains its read handles before the binding
and native attachment are released. It neither assigns a compatibility App nor
changes legacy HistoryPlugin capture or any ordinary hosted default.

LN-PKG-185 registers core file-listing settings on the owned App before plugins.
Enabling or disabling a plugin cannot own or remove that shared policy or its
Workspace settings list.

Session popups inherit the owning shell context under LN-WS-055 and LN-WS-098.
Their plugin views retain the same App and compatibility lease lifetime;
detaching a view never boots another plugin manager or vault session.

The Design Core dependency refresh consumes released `0.4.0` CSS, fonts and
components through public exports. Existing application ownership, host
behavior and plugin activation remain unchanged.

The shared desktop chooser and startup presentation (LN-PKG-171) accept host
callbacks and phase data. They do not construct an App, load plugins or acquire
the compatibility lease; the owning desktop session retains those lifetimes.

## LN-PLUG-020 — F-Mode: register on the API-owned Design Core controller

<a id="ln-plug-020"></a>

**Requirement.** F-Mode MUST register on the API-owned Design Core controller, default disabled, and remain user-enableable. It MUST NOT enter `registerCorePlugins` or `.lapis/core-plugins.json`. AppShell enablement persistence MUST resolve the App vault when load and save run.

## LN-PLUG-033 — Plugin that exposes multiple views over one: own single-flight construction above the view lifetime

<a id="ln-plug-033"></a>

**Requirement.** A plugin that exposes multiple views over one generated global projection MUST own single-flight construction above the view lifetime. View closure MUST release subscriptions without discarding a valid plugin-owned snapshot, while plugin unload MUST cancel in-flight work and flush pending plugin data.

## LN-PLUG-034 — Canvas plugin views: retain package-owned simulation, camera, culling, pointer-intent timers

<a id="ln-plug-034"></a>

**Requirement.** Canvas plugin views MAY retain package-owned simulation, camera, culling, pointer-intent timers, and emphasis state when presentation-only. Configured activation and release delays MUST separate immediate labels from emphasis, while paint remains elapsed-time normalized and respects reduced motion. Such state MUST preserve keyboard and pointer navigation and MUST NOT become domain-data or workspace authority.

## LN-PLUG-074 — Web hosts that load verified ESM plugins: publish the declared public @lapis-notes/api shared dependency

<a id="ln-plug-074"></a>

**Requirement.** Web hosts that load verified ESM plugins MUST publish the declared public `@lapis-notes/api` shared dependency through an initial browser import map backed by a build-owned module entry. That entry MUST reuse the host module graph and MUST NOT expose App instances through compatibility globals.

## LN-PLUG-103 — Restored Plugins leaf: restore its validated route and directory state

<a id="ln-plug-103"></a>

**Requirement.** A restored Plugins leaf MUST restore its validated route, optional selected release version and directory state. Closing a view or disposing its owning registration MUST unload owned view components, release subscriptions and ignore late detail responses; background refresh MUST preserve visible content and navigation.

## LN-PLUG-106 — App links: navigate to a plugin through the owning App

<a id="ln-plug-106"></a>

**Requirement.** The default application profile MUST register a disposable `plugins` App URL action accepting a validated plugin ID and optional release version. It MUST reveal the owning Plugins view and preserve the requested coordinates. The action MUST NOT install a plugin, accept an archive URL or change registry trust. Disposal MUST cancel queued navigation and unregister the handler.

## LN-PLUG-109 — App links: reveal Plugins above Settings

<a id="ln-plug-109"></a>

**Requirement.** Successful `plugins` App URL navigation MUST dismiss the owning App's Settings dialog so the selected plugin page is reachable. Rejected or disposed navigation MUST NOT close Settings after its owning registration is removed.

## Admitted native Tasks observation

[CORE013–015](../architecture/rust-task-host-port.md#ln-core-015) defines the optional App-owned native Task observer. Plugin startup awaits final declaration before publishing `plugins-loaded` and reconciles absent, disabled or failed Tasks. Passive metadata reads do not select native Task policy. Passive teardown detaches before plugin unload; explicit plugin disable fences future native admissions. Existing plugin views and standalone browser behavior remain unchanged.

[Staged hosted Tasks](../web-host/startup-and-plugins.md#ln-web-070) binds its
required native metadata owner before App construction, preserving one
authoritative generated-state writer. Final teardown detaches and drains
observation before unloading every configured plugin. Recoverable startup Retry
reuses its live App controller/cache observers and re-enables declarations; it
does not call terminal App disposal during partial cleanup. Existing installed
plugin integrity remains independent of app signing.

The retained hosted Properties cases end in an ordinary guarded logout:
registered writers flush under the leave guard before plugin unload and
disposal, and installed-plugin integrity remains independent of the shared
conflict presentation.

## Admitted native History observation

An optional host-authored `nativeHistoryIndex` App property takes precedence
over the matching session port. Construction performs no selection or IO.
Persisted plugin/layout state grants no History authority; the Repository plugin
still requires its separately bound reader and owned lifecycle. Other plugin
registration and enablement contracts are unchanged.

LN-PKG-189 retains Sync calls from retired plugin leases through App disposal.
App teardown awaits the supplied presentation-transport detach after those
calls settle and surfaces every cleanup failure without closing native durable
work. Concurrent native service drains remain observed while another owner is
pending, before plugin and session teardown can proceed.

Standalone Web page exit under LN-WEB-095 may begin the browser database close
before remaining plugin teardown completes. Guarded updates under LN-WEB-096
first ask the outer owner to drain plugin work and retire the session. The later
page close joins that same idempotent operation instead of constructing or
releasing a second plugin lifecycle.

Under LN-PKG-132, the History `^0.5.0` Profile intake retains the same explicit App binding, plugin loading order and teardown authority. Its native synchronization observer schedules no transfers and holds no credentials. See [History 0.5 intake](../../records/2026-11-15-profile-history-050-intake.md).
