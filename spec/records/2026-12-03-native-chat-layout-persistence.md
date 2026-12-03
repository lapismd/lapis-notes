# Native chat layout persistence qualification

LN-PKG-202 is the source contract for issue
[#221](https://github.com/lapismd/lapis-notes/issues/221). Empty agent catalogues
are supported; passive snapshots must not restart the shared layout debounce.
Native Chat now notifies initial or changed conversation/scope identity, while
agent selection synchronizes independently.

## Source and release

- Source [PR #223](https://github.com/lapismd/lapis-notes/pull/223) merged as
  `f5e513ebd3eecfd5f7306a6ad633454346d6c0d3`.
- Exact mounted-component regression:
  `pnpm --filter @lapis-notes/app-profile exec vitest run src/native-chat/selection-persistence.test.ts`: **2 failed before, 2 passed after**.
- Complete App Profile suite: **118 passed / 23 files**; build, check and
  publint passed. Root build **9 tasks**, check **16 tasks**, units **16 tasks**
  passed under Node24; canonical specification and spec-first checks passed.
- Complete cold Storybook interaction/accessibility lane under Node24:
  **247 passed / 59 files**. The initial Node26 run had four API failures and
  one catalog failure; the exact API files passed under Node24 (**13 tests**)
  and the exact catalog story passed with both baseline and fixed source.
  Assertions, timeouts and visual baselines were unchanged.
- Source CI `47067964989` and version CI `47070621523` passed every selected
  required gate; the existing hosted interaction quarantine remained skipped,
  separately from the passing complete local lane.
- Version [PR #224](https://github.com/lapismd/lapis-notes/pull/224) merged as
  `321e6c643629dd52a20fd932c3eb2bb7934f4f19`; only App Profile0.3.4 was selected.
- Release [47073055149](https://github.com/lapismd/lapis-notes/actions/runs/47073055149)
  passed exact-main validation, publication, registry verification and release
  notes. The redundant nonpublishing push run was cancelled after this same-head
  publication dispatch was queued; the publish workflow retained full gates.
- npm `latest` is **0.3.4**. Registry SHA512 integrity:
  `GhWAm2Dlu4pekrw4zodztTDu/hYr6zXawnIcpF7CgLvYRKI8kPAt0e+RguQOCZuUtVL0qNS35FkFkDjn2jTK/w==`.
  npm publish and SLSA provenance attestations name this digest, the release
  workflow, invocation47073055149 and exact main commit above.

## Server consumer

- Server2.12.1 baseline `4bb72dcf` with registry App Profile0.3.3: **1 failed**
  in `rust-server-chat-layout.spec.ts`; saved layout stayed at zero chats and
  no History. The regression waits for workspace readiness so startup's one-off
  layout flush cannot mask the bug.
- The private built source archive passed that exact regression and the full
  Rust-browser lane (**21 passed, 2 existing opt-ins skipped**). This remained
  temporary acceptance; registry manifests and lock were restored afterward.
- Published0.3.4: frozen registry install and fresh production build passed;
  the same cold actual-Rust two-draft/History reload regression **passed**.
  Renderer check/specification lanes, **262 unit and 183 tooling tests** pass.
- Full registry consumer qualification also passed **21 browser cases** with
  **2 existing opt-ins skipped**, **110 interaction/accessibility tests**,
  the static build and **10 static-browser tests**.
- Server [PR #187](https://github.com/lapismd/lapis-server/pull/187) adopted
  normal `^0.3.4` registry semver, the minimal frozen lock and canonical facts.
  Required CI [47076823286](https://github.com/lapismd/lapis-server/actions/runs/47076823286)
  passed on exact head `0ced943e47f4facb3cf68cc97085a89a2a278ffa`, including
  the full production catalog and hosted acceptance. It merged as
  `43100a61d27fb3b9af4abef33235ff588bb44367`.
- Separate Server [PR #188](https://github.com/lapismd/lapis-server/pull/188)
  adds the permanent readiness-aware reload regression and consumer receipt,
  preserving source-owned dependency-only intake. Image publication and
  deployed-server rollout are not established by these source/registry gates.

Desktop's staged shared-chat opt-in and deployed Server rollout remain separate
from this source and hosted-consumer qualification.
