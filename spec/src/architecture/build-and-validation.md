# Architecture / Build and validation

Native host SQLite/filesystem test files run with one fork worker inside the
outer build budget. The full receipt workload, physical persistence checks and
existing test deadlines remain unchanged; this is test resource isolation, not
a production durability or browser-acceptance exemption.

LN-WEB-083 production smoke and artifact acceptance share the root-owned PWA
browser installation task. The smoke client selects its pinned full Chromium;
independent Storybook and Visual Delta browser installations remain available.

LN-WEB-093 moves only the Web raster build input into the Web package. Its cold generator test runs before the Web unit suite and compares all seven public icons byte-for-byte without the frozen Deno host.

CI regression and post-publication verification use the same immutable Lapis CI
readiness89f3ede9 source. The test fixture verifies the complete four-module
SHA256 closure, including safe terminal diagnostics; unchanged owner budgets,
retry classification and actual package-consumer acceptance remain required.

The ordinary check runs the offline `check:dependency-intake` lane before
specification validation. LN-PKG-200 binds all seven Core dependency areas to
their actual manifest and lock facts, including trusted dependency-bot PRs.
The canonical aggregate retains the same functional lane independently of
specification exemptions; frozen host runtime setup remains unchanged.

LN-CAT-123 removes shared-AI catalog dependencies and manual controller
attachment, including its optimizer and cache inputs. The retired catalog audit
runs alongside the launcher audit in normal and canonical checks. LN-CAT-126
removes the retired terminal-host URL, token and packaged-Deno inputs from
Storybook configuration and cache admission without moving terminal code.
Retained stories require complete cold qualification.

LN-CAT-122 replaces the retired shared-AI smoke lane with a fail-closed launcher
audit and focused regression lane. Normal and canonical checks run that audit;
CI runs the regression through the existing bounded validation/Turbo routing.
No provider process, test workspace or reset helper is retained by this lane.

The prepared Core-intake patch release selects UI `0.2.2`, API `0.6.7` and
Workspace `0.4.7`, in dependency order. Their Core floor remains `^0.13.4`.
Changesets consumes the already accepted intake intent and regenerates API's
public host-module version metadata; it changes no host-module declarations.
The canonical release preparation accompanies the version candidate so main
specification-first remains mandatory after the PR-only exemption. Published
registry bytes and consumer adoption remain separate qualification.

The admitted dependency intake raises only API, retained UI and Workspace direct
Design Core ranges to `^0.13.4`. Root tooling and App Profile retain `^0.13.3`,
and File Explorer retains its compatible multi-version range; those separately
held paths are not part of this intake. The existing Changeset records release
intent. LN-GOV-056 restores exact-range main governance after the narrow PR
exemption; successful product jobs alone do not establish canonical coverage.

Published registry consumers request online metadata before relying on cached
packuments; immutable tarball checks, short bounded retries and publication
authority remain unchanged under LN-PKG-141.

LN-GOV-055 adds a metadata-only completion wake-up through the pinned coordinator.
Its reusable runner owns its reviewed Node runtime; local Notes validation
runners retain explicit native selection. The PWA deployment workflow now
declares that existing native runtime explicitly instead of failing the
workflow-wide audit. Every product lane remains required.

Cold session stories pre-optimize the public History and Agent UI entry points
before interactions, preventing dependency discovery from reloading axe imports.
App Profile joins clean consumer packing after its framework dependencies. Its
shared session checks, startup/retry stories and full catalog qualify the built
public export; host credential custody and cold transport remain host gates.

Shared deferred-activation qualification covers overlapping demand, shared
failure followed by explicit retry, and independent plugin IDs before the
complete API and cold App catalog gates. The normal registry dependency graph
is retained in the source receipt; package publication and actual host intake
remain separate evidence.

Retained Search acceptance consumes released Search 0.1.6 through registry
ranges. An unchanged-main reproduction identifies the older locked package's
accessible-name mismatch before refreshing the dependency; current geometry,
navigation, match-count and accessibility assertions remain unchanged.

Production PWA publication runs the reusable exact-revision CI workflow even
when package versioning is pending. Its Cloudflare lane prepares and tests the
ordinary browser build, uploads one SHA-labelled artifact and keeps deployment
credentials in the main-only `web-production` environment. Deployment identity,
asset delivery, update, appearance and caching requirements are LN-WEB-083–089.
Published Core 0.10.1 supplies the continuous native-control divider.
LN-WEB-090 qualifies the desktop-aligned browser chooser in Storybook before publication.
The prepared-artifact browser lane qualifies saved startup appearance and system
transitions before its plugin/offline checks. Under LN-WEB-092 it retains the
prepared artifact before acceptance and uploads the acceptance log after failure;
full validation and exact-revision deployment admission remain mandatory.

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Enabled functional checks remain required; LN-CAT-121 explicitly quarantines Vitest browser interactions and axe with visible disabled coverage. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

Framework check, test, build, specification and release aggregates select the UI
image after native services moved to lapis-server. They do not require a root
Cargo lock or native sibling inputs. Explicit native lanes retain their pinned
toolchain. The server container uses an exact tracked context and private
archive projection, with no local vault/profile material in its build.
GNU tar context transfer preserves long pinned-sibling paths. An explicit local
`LAPIS_NOTES_VALIDATION_SSH_IDENTITY` may select a file identity for remote Docker
without an ambient interactive agent; the default SSH configuration is retained
when that option is absent.

## LN-ARCH-146 — Docker-first local validation

<a id="ln-arch-146"></a>

**Requirement.** Root checks, builds and portable tests MUST default to isolated Docker runs with exact tracked source, frozen registry dependencies, reusable fingerprinted images and dependency-keyed caches; missing images MUST build automatically. Native execution MUST require an explicit override; Docker failure MUST NOT fall back to the host. Runs MUST preserve arguments, bounded resources, source/tool identities and reports, including separate Jujutsu workspaces and remote daemons. Platform-native delivery and live-provider acceptance remain separate lanes.

Temporary source-archive qualification installs its declared, checksum-verified
prerequisites before validation. It does not require unpublished identities to
resolve from the registry first; tracked manifests and lockfiles remain portable.
Registry-only release qualification stays a separate gate.
Release versioning regenerates the API host-module catalogue after metadata
bumps, so a later package build leaves tracked source unchanged. Local clean
release preparation retains its empty-working-copy guard.
The generated version PR uses the existing repository-scoped dependency App
under [LN-GOV-054](../spec-governance/validation-and-ci.md#ln-gov-054). Its
main-only job retains the same version recipe, read-only workflow token and
non-persistent checkout; package publication remains a separate protected gate.
An archive projection preserves pnpm's effective dependency override policy
before adding selected archives. A package-level projection must not shadow
workspace security overrides; invalid policy stops before installation. Tracked
manifests and lockfiles are restored before checks, including failed installs.
Workers drop Linux capabilities so permission regressions cannot pass through
root's discretionary-access overrides. The actual Docker smoke verifies denied
file reads, denied directory writes and zero effective capabilities before the
browser checks. The existing init process reaps owned subprocesses.
Runtime selection is per invocation: hosted CI keeps its provisioned native
environment while the actual-image acceptance step explicitly re-selects the
Docker runtime, because the image harness fails closed without Docker.
Aggregate Storybook lanes enter the public dependency-aware build/test commands
inside the worker. A clean snapshot cannot assume that API or profile `dist`
already exists from an earlier host run.
JavaScript and native cache identities are independent. JavaScript archives and
pnpm locks MUST NOT invalidate Cargo targets; native source pins and Cargo locks
MUST NOT invalidate JavaScript caches. Exact image/tool identities fence both.
Image fingerprints use only the actual Docker build inputs, architecture and
target; application manifests and dependency locks cannot rebuild a tool image.
Cache inputs come from the transferred immutable source snapshot, and receipts
record both identities. Cargo still validates changed Rust source fingerprints.
Workspace leases remain held for created, active, paused or unreachable workers.
Cleanup collects only completed owned runs and removes their immutable container
IDs; an SSH failure cannot authorize an overlapping run or cache cleanup.

Native daily-reference, Task adapter/installed-host and editing/leave test
entry points use the same bounded Turbo boundary as other public local tests.
Their internal `:run` scripts preserve the original commands and arguments;
registered uncached root tasks retain live native/browser execution and explicit
runtime selection. Package-build preflights use declared root-task dependencies;
raw scripts cannot invoke Turbo recursively or redispatch their public entry.
Public-router cache fixtures copy the real controller, lanes and imported
dependency-bot policy into their temporary root, explicitly select native
execution and retain production output ignores; cache-hit and invalidation
assertions remain independent of Docker.
Disposable snapshot fixtures explicitly select and verify their own real parent
as the exported check base, then restore the outer qualification environment.

Current feature contracts, requirement verification and canonical backlog topics
own status. Supporting receipts retain source and consumer qualification
separately; LN-GOV-039/051 govern authority and evidence freshness.

The hosted server workspace, its jj-store path dependencies, and server
acceptance live in the lapis-server repository. Notes check, test, and build
do not compile that workspace. The lapis-ai tag `v0.2.0`
(`9a98293c26524c9320acdd9767e34e8ffdd7170c`) stays unchanged. Qualified parser
revisions do not select a host writer or admit a UI dependency cohort. Native
Markdown version-2 parser intake retains its own locked source and cold-cache
proof. Docs is
exported from its committed source revision; unrelated dirty npm manifests are
excluded, as recorded in the [Docs intake](../../records/2026-10-25-native-docs-projection-intake.md).

Shared native-service commands and qualification belong to the lapis-server
specification. Its owning source and historical receipts retain the original
native companion's extraction evidence.

The frozen registry lock consumes Design Core `0.7.1` through the portable
`^0.7.0` range. This aligns the current API's close guard,
plugin flush and centered panel calls with their owning shared implementation;
no local shim, source alias or package patch substitutes for those capabilities.

LN-SRCH-051 saved-version content identities and checkpoint references are additive presentation types. They preserve provider-owned navigation and introduce no database, Vault or repository authority.

LN-SRCH-051 adds an App-owned result-provider registry. Provider targets remain opaque to Search; database projections, source authority and package ownership do not change.

Candidate server images reconstruct the public pnpm hook before their frozen
registry install. Ignored local archive overlays do not enter that build.
[Fresh server qualification](../../records/2026-10-16-m7-server-qualification.md)
keeps image construction, source tests and full browser evidence distinct.

## LN-ARCH-023 — Root specification discovery: resolve qmd from PATH through @lapismd/spec-validator

<a id="ln-arch-023"></a>

**Requirement.** Root specification discovery MUST resolve `qmd` from `PATH` through `@lapismd/spec-validator`, and the pinned root `@tobilu/qmd` MUST be that binary when pnpm runs `spec:search`. Discovery MUST NOT run during normal checks.

## LN-ARCH-045 — Generated search-document metadata: remain search-scoped while participating in API-owned property

<a id="ln-arch-045"></a>

**Requirement.** Generated search-document metadata MUST remain search-scoped while participating in API-owned property query evaluation.

## LN-ARCH-071 — Plugin settings materialization: idempotent at the persistence boundary. A normalized

<a id="ln-arch-071"></a>

**Requirement.** Plugin settings materialization MUST be idempotent at the persistence boundary. A normalized no-op update MUST NOT mutate portable vault files whose timestamps participate in generated-state reconciliation checkpoints.

## LN-ARCH-092 — API: own explicit sync enrollment, multi-epoch key custody

<a id="ln-arch-092"></a>

**Requirement.** API MUST own explicit sync enrollment, multi-epoch key custody, owner membership authority, bounded pairing state including validation of the user-confirmed SAS, and opaque recovery bundles. Protocol plugins MUST remain responsible for transporting returned artifacts, choosing endpoints, validating revision ancestry, and presenting pairing or recovery policy.

The CI acceptance graph uses exact frozen source candidates for temporary signed
registry fixtures before V2 production cutover. Public package ranges stay
portable; full Web acceptance remains blocking under LN-PKG-142. Notes CI does
not build, package, or publish the desktop app.
Fixture builds verify the checked-out Plugins commit before setting source
provenance inside the executing shell, independently of the host workflow SHA.
The fixture candidate selects Plugins
`6bcb284f1188026f33f435293d9ad2ba53ba74b2`, retaining shared-AI retirement and
patched cross-spawn/ws audit ranges. LN-CAT-124 checks source before installation.
The provisioned CI container explicitly selects Plugins' native validation
runtime; it does not attempt a nested Docker runner or use a host fallback.
Ephemeral fixture signatures establish acceptance evidence; production signing
and publication retain their separate approval gate.
Web acceptance retains static Storybook, separate development specification
acceptance and the public Web end-to-end lane. LN-CAT-121 disables automatic
Vitest browser interactions/axe until the documented transport cause is fixed
and cold Linux restoration evidence is complete; skipped coverage is not a pass.
Notes CI does not select `@lapis-notes/desktop-deno` or `@lapis-notes/server-deno`,
and it does not build a server image or seed bootstrap credentials.
Web diagnostic artifacts upload after successful recovery as well as failures,
so a passing retry retains its observed transport errors.
The retry diagnostic is file-backed JSON attached by path, and both Web
Playwright configurations preserve output from passing tests. This keeps
recovery evidence available to the artifact uploader with the line reporter.

Linux native qualification retains atomic cache durability by reopening the
capability-relative parent directory for reading before synchronizing it. A
search-only directory capability cannot serve as an fsync handle. The exact
model-cache regression passes ten cases after four initial failures.

The release-artifact worker receives the read-only GitHub job token for package
release lookups as well as release-plan generation. Registry package bytes and
lookup failures retain their existing validation rules; this read credential
does not broaden publication authority.

## Public profile registry security qualification

The shared profile uses the published plugin cohort and frozen registry lock.
[Security qualification](../../records/2026-11-15-profile-registry-security.md)
retains the initial failures, bounded patched resolutions and actual Workbox
manifest/cancellation regressions. Full functional and browser lanes qualify
changed build dependencies; any unpatched advisory exception requires its
separately recorded acceptance before publication.
