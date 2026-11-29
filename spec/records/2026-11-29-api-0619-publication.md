# API 0.6.19 source and publication qualification

API 0.6.19 preserves pending native editing admissions across leave preflight's
read-only recovery-status check. Failed admissions and retained claims still
block leave; no acquire retry or content replay is added. Public types and
native transport protocols are unchanged.

Source PR #210 (`c047fd523117b392c882ea483681083d5db1df5e`) merged normally at
`361dfb0458fa01381dd7072814fb01f9ba908830` after hosted CI46241095917 passed.
Its exact regression changed from1 failed / 1 passed to2 passed. Omarchy source
qualification retains1,870 API / 2,254 package / 247 cold catalog cases and full
specification/check/build validation in the immutable leave-quiescence record.

The first version candidate675f752d failed workflow46242311943 at the native
Sync receipt-retention test (89 passed / 1 failed; unchanged5,000 ms deadline).
Correction to the earlier fixture-worker record: the precise failing step was
“Restore package builds”, `node scripts/run-turbo.mjs build --summarize`, before
`pnpm test:web:e2e` or browser execution. The original log identifies job141283059926.

Private fixture-resource PR #212 (`cad6b9839e42ac834218a4babeb398c5daea4c2a`)
merged normally at `f62d4565a4f6b075e214b61a9d6885555b414ef9`. It bounds
native-host fixture forks to one and preserves all 24 mutations, the 8,192-byte
journal budget, physical receipt/preimage checks and deadlines. Ten complete
cold 90-case suites and root check/test/build/spec passed on Omarchy. Fresh
hosted CI46243766704 passed all selected checks, including all 90 native-host
cases (original case 602 ms) and 13 browser journeys in Web job141287813028.
This mitigates fixture contention; the isolated original pass did not establish
the precise cause of the earlier hosted timing failure.

Version PR #211 refreshed to `37a046ab5517a1b2e09d3259e1113249cf3a7bc5`;
its reviewed version-only diff is byte-identical to the original candidate.
CI46245206983 passed every selected gate, including Web acceptance, before
normal merge at `b57210c75ae5949e0cd75e480c6ad8940d38016d`.

Protected publication workflow46246373242 validates that exact merged main
commit. The duplicate nonpublishing push workflow46246372679 was superseded
and cancelled before candidate validation began; no failed test was hidden.
The publishing workflow retains its complete fresh validation.

The reviewed release manifest selects only `@lapis-notes/api@0.6.19`, with no
bootstrap publication. Its 778,819-byte tarball SHA256 is
`de72c0d51826cb0d3e3488c9e8a89553e40c781635008f656da9a4c8c9c93c2d`;
SHA512 integrity is
`sha512-6a7dFrjKZukyYYYCn3L8C5zrGQZV0+b2Nz6IoUD5cUmOzHt/eB7aoZyhnxqfLkZ+cwVRfLr9JtNUSYnXLe5V5w==`.
The tarball checksum matches the manifest and the packed JavaScript contains
the admitted-transition quiescence repair.

npm accepted the signed publication at 09:30:37 UTC and reported asynchronous
processing. The first registry verifier retained six exact-version metadata
misses and failed with `REGISTRY_READINESS_EXHAUSTED` at 09:33:10 UTC. Its
110-second/six-attempt policy was unchanged; no package was republished.

At 09:34:55 UTC, a fresh no-cache installation-metadata request exposes version
0.6.19 and the stable `latest` tag. Downloaded registry bytes match both the
reviewed SHA256 and SHA512 integrity above. Only after that verified external
state change, the failed verification job141298657154 was rerun with its same
bounds. Clean registry-only consumer verification, GitHub release creation and
consumer notification all pass on workflow46246373242 attempt 2. The accepted
publication and successful exact-main validators were not replayed. The first
failed attempt remains part of this qualification, not a hidden retry.

Consumer adoption remains separately owned by Server and Desktop. Fixture-bank
acceptance does not qualify Beancount provider/project/ledger integration or a
live bank connection.
