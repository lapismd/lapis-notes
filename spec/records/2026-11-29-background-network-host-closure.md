# Published background-job network and custody closure

LN-PLUG-141–143 v1 publication and native-host acceptance remain closed by the
[v1 receipt](2026-11-26-background-network-controls.md). Its stale root-backlog
entry is removed; the original source and failed attempts remain unchanged.

LN-PLUG-145/146 source controls and public package gates are now closed through
released API0.6.19 and Workspace0.4.12. API0.6.20 carries the same controls plus
the separately tracked LN-DB-064 metadata-domain repair. This receipt does not
close that repair's remaining Desktop registry-adoption gate.

## Actual host qualification

- [Server feature PR163](https://github.com/lapismd/lapis-server/pull/163) and
  [released-cohort hosted acceptance](https://github.com/lapismd/lapis-server/blob/52fb9fcca542f0c3abd8e881bf9f5617bdfd6c3d/spec/records/2026-11-29-background-network-hosted.md)
  qualify authenticated native requests, opaque custody, detach/cold recovery and
  uncertain POST interruption with owner acknowledgment. Approved synthetic bank
  requests exercise the real native broker, not a renderer fetch fallback.
- [Desktop feature PR71](https://github.com/lapismd/lapis-desktop/pull/71) and
  [E-JOB-014](https://github.com/lapismd/lapis-desktop/blob/db595e037fdbd1b07acd56fd383952169c115f1f/spec/src/history/E-JOB-014.md)
  retain all12 actual Linux native cases and registry-only API/Workspace intake.
  [E-JOB-017](https://github.com/lapismd/lapis-desktop/blob/db595e037fdbd1b07acd56fd383952169c115f1f/spec/src/history/E-JOB-017.md)
  independently qualifies actual macOS Keychain parent authentication,
  replacement/removal and noninteractive refusal. Platform custody availability
  remains explicit; Linux journeys do not substitute for macOS OS acceptance.
- [Server API0.6.20 intake PR168](https://github.com/lapismd/lapis-server/pull/168)
  and the [final public-image receipt](https://github.com/lapismd/lapis-server/blob/86df0e098b513f53f814ad400ad2904f50d83157/spec/records/2026-11-29-background-network-final-image.md)
  retain exact-source green CI, both published architecture manifests and actual
  AMD64 runtime acceptance. This does not claim ARM64 execution.

The native Core source remains `f438962a20f81a85c610367049489eec103b5876`.
Public API and Workspace packages resolve from the registry; Desktop's private
AI prerequisite is separate from SDK qualification. Source controls continue to
clear submitted credential text and reject stored values in snapshots/handoffs.
The original thirteen API and six cold settings cases remain in the source
receipt; original failures are not rewritten and no visual baseline changes.

## Remaining boundaries

Beancount provider/project admission and reviewed revision-checked ledger imports
remain in its native owning service. Generic broker acceptance is not live
Monzo, Starling or Lunch Flow readiness. Native system alerts retain Desktop's
separate permission/delivery evidence. Standalone browser Web gains neither a
background scheduler nor an HTTP fallback.

Desktop catalog follow-ups and LN-DB-064's API0.6.20 adoption remain separately
tracked. They do not reopen the already-merged v1/network contracts above.
