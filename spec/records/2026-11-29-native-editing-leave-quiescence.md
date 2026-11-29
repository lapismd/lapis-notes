# Native editing leave quiescence

LN-CORE-020 retains native admitted-writer protection and explicit failed-claim
recovery. Desktop's actual Search recovery journey found Close refusing with
“Unresolved editing admission requires review in Problems”; its full native
family reports 11 passed and one failed on source65f315d3. The exact selected
journey also reproduces refusal. Diagnostic instrumentation remains separate
from acceptance and will be removed before consumer qualification.

The API source preflight awaited native transitions before its read-only
recovery check. That check can overlap a newly accepted producer's admission;
the subsequent issue check then misclassified its pending transition as a
failed admission. It must re-establish quiescence after the read completes.

Before: source `7150b42a4a9a677596c98e9fdc47a4c45baef38d`, based on
main `67b5df14e267c028b2aebe9575c4eeddbf6dc09e`, reports one failed and
one passed across the new focused pair. The pending-admission case observes
premature rejection. The separate failed-admission case already retains its
failure and exactly one acquire.

Exact command (Omarchy, frozen registry install):
`pnpm --filter @lapis-notes/api exec vitest run src/lib/__tests__/native-editing-preflight.test.ts`.

The repair rechecks admitted transitions and tracked operations after the
read-only recovery check. It awaits existing pending promises and does not
retry admission, discard a claim or replay a content write. Public API types,
native protocols and ordinary persistence ownership remain unchanged.

Focused repair on `d938312d2eeb03f739737441959d88c5289e01c4` passes both
cases (2 passed, zero failed). The first full-source attempt stopped on an
operator harness variable error; the next exposed the required package-chapter
mapping, now updated. Neither attempt qualifies the wider suite. Full source qualification on
`f2e811e53f610b1a39398aa7bef83f5a66f7ae0c`, worker
`lapis-notes-validation-8529b373-f3f1-4e64-83e4-2b455192b0d8`, passes:

- Exact regression: 2 passed, zero failed.
- `pnpm spec:check`: canonical validation, mdBook, spec-first and source audits.
- `pnpm check`, `pnpm test`, `pnpm build`: all pass; 2,254 package tests,
  including 1,870 API tests. API build includes publint and emitted-type checks.
- Cold complete `pnpm test:storybook`: 247 passed, zero failed across all
  four shards (99/53/42/53), with accessibility failures enabled.
- Changed-file Prettier, Spec Validator doctor and QMD requirement discovery
  pass; doctor retains the expected wrapper-script alias warning.

No functional assertion or deadline was relaxed. The earlier failed native
Desktop journeys remain unqualified; subsequent diagnostic-only passes are not
repair acceptance. Registry publication, hosted exact-head checks and actual
Desktop consumer acceptance remain separate pending gates.
