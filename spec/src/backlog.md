# Backlog

- Publish and adopt the LN-PLUG-138–140 API patch in Server/Desktop/Web.
  [Source qualification](../records/2026-11-20-plugin-startup-progress.md) passes
  full checks, tests, builds, cold interactions and public archive verification;
  installed-host and native acceptance remain separate gates.

- Complete hosted LN-PKG-200 all-first-party registry intake qualification and separate coordinator activation/replay; preserve the retired-host anti-resurrection guard and all current source gates.

This is the entry point for outstanding Notes work. Current behavior belongs to
its feature chapter; verification tables own requirement status and evidence.
Backlog entries describe missing implementation or qualification and retain the
original acceptance boundary. Historical receipts do not schedule current work.

## Outstanding topics

- Deliver declarative vault workflows under LN-PLUG-151–164: lapis-server
  `lapis-workflow-*` engine and protocol first, then the Notes admitted port and
  host wiring, the `lapis-plugin-workflows` UI, query/task edge triggers (needs
  a Tasks overdue view) and the Desktop adoption. Remote executors, webhook and
  workflow-chaining triggers remain later specification work. Expression
  language, run-store retention, query poll versus index subscription and the
  evidence-cursor wire shape are open decisions. The Notes registrar of
  LN-PLUG-185 is implemented; the lapis-server list consumer, the comments
  declarations (LN-PLUG-184) and definition syntax (LN-PLUG-182) remain.
  Plugin actions (LN-PLUG-187 to LN-PLUG-189) register through the port; the
  server runs them over its native operations (v1) and renderer-only operations
  are deferred.

- Qualify and adopt the LN-PLUG-144 credential capability in Server and
  Desktop through the released API and App Profile exports.

- Complete hosted qualification of the source89f3ede9 readiness diagnostic
  intake under LN-PKG-196; preserve exact installation classification and
  unchanged publication/recovery authority. Local source evidence lives in
  `spec/records/2026-11-18-readiness-diagnostics.md`.

- Complete Desktop intake of LN-PKG-199's verified merged-source archives.
  Owner hosted qualification is complete and the installed production audit is
  clean; apply the approved exact development exception and finish consumer
  catalog/canonical/hosted gates. Publication and distribution remain separate.

- Complete the prepared App Profile Core `^0.13.4` minimum repair in PR150: source and cold candidate qualification pass, while final-head/main acceptance, genuine patch publication and coordinator retirement remain open. Canonical version preparation LN-PKG-197–198 is qualified through merged PR148/149 and actual Profile0.2.4 publication; the old draft147 is closed.

- Complete manual-main specification-first acceptance under LN-GOV-056 and qualify the canonical-prepared Core-intake version candidate on its exact current head. PR143 and the actual main Pages gate passed; pending lanes remain holds. This bounded recovery grants no wider canonical-preparation opt-in or publication authority.

- Qualify a genuine current-head completion wake-up under LN-GOV-055 after source adoption; retain every failing or pending product lane as a hold.

- Diagnose the repeated production-artifact offline startup stall before admitting the dependency pilot; preserve exact failing artifacts and acceptance diagnostics under LN-WEB-092.

- Complete hosted signed dependency-cache publication, warm/no-op reuse and consumer qualification under LN-ARCH-095 and LN-GOV-046/050/052/053; retain all frozen installs and functional gates.

- [Runtime and package integration](backlog/runtime-integration.md)
- [Legacy plugin ports](backlog/legacy-plugin-ports.md)

Shared native-core and hosted work belongs to the
[Server backlog](https://github.com/lapismd/lapis-server/blob/main/spec/src/backlog.md).
Tauri, native/provider and distribution follow-ups belong to the
[Desktop backlog](https://github.com/lapismd/lapis-desktop/blob/main/spec/src/backlog.md).
Those owners maintain their own status; Notes does not mirror their ledgers.
