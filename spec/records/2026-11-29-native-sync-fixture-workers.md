# Native Sync fixture worker budget

API version PR211 head `675f752df9bdff198a575bfdb720c3841dd5f2a5`
failed hosted workflow46242311943 / web-acceptance job141283059926 during
its `pnpm test:web:e2e` build prerequisite. The private native-host suite reports
89 passed and one failed: `src/sync-vault.test.ts:623`,
“keeps completed receipts outside the bounded active journal”, exceeded its
unchanged 5000ms deadline. Browser acceptance never started. The failure log
is retained; this failed attempt grants no release or retry authority.

Exact target after building its public package prerequisites (Omarchy):
`pnpm --filter @lapis-notes/deno-host-services exec vitest run src/sync-vault.test.ts -t "keeps completed receipts outside the bounded active journal"`.
Source `818ecafaf4ac5e1bf442cd98cdb9225fede551e3` passes the selected case
in376ms (41 unselected). A one-CPU cold diagnostic also passes the original
complete90-case suite; it does not reproduce the hosted timeout and does not
qualify the failed gate. The first operator attempt omitted the API dist
prerequisite and failed module resolution, before running any case.

The package previously left fork concurrency to each nested Vitest invocation.
Its real SQLite/fsync fixtures now use one worker inside the outer build CPU/IO
budget. All24 chained mutations, all archived receipt comparisons, the8192-byte
journal bound, cold reopen, content and preimage assertions remain untouched.
No deadline, assertion, production persistence policy or default coverage changes.
Worker isolation mitigates nested fixture contention; the exact cause of the
hosted timing failure is not proven by the isolated pass.

Repaired source `5ae002b3287a4f37ad1d828bb2bb3c87c6c617c8`, worker
`lapis-notes-validation-d0e4260e-e474-4aff-bdeb-5c2a1dd1c94e`, passes on
Omarchy with two CPUs:

- The exact receipt target: 1 passed, 41 unselected.
- Ten cold complete native-host suites: all90 cases pass in every run, zero
  failures, no retries or early discarded attempts.
- Root `pnpm spec:check`, `pnpm check`, `pnpm test` and `pnpm build` pass.
  The full package lane retains2,254 tests, including all90 native-host cases.
- Changed-file Prettier passes. Native-host build/check still runs the complete
  suite; no failing case was moved out of the Web prerequisite.

Fresh hosted web acceptance remains required. The version PR stays unmerged
until that original boundary passes with this source change.
