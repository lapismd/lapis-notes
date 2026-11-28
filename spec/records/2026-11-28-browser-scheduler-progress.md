# Browser scheduler progress qualification

The exact OPFS regression uses two real browser connections through the public
production connection factory. One holds a write transaction while the other
uses a 200 ms busy timeout. Without unrelated I/O, the statement must reject
with a locked/busy error rather than remain parked.

## Source regression

- Command: `node scripts/test-turso-wasm.mjs`.
- Before: driver 0.7.2, source `00a2428bcf98fab4c84171278d967c4ade752d7d`;
  one pass, one failure. Retained-data reopening passed; busy retry remained
  pending beyond the unchanged two-second observation.
- After: released WASM driver 0.8.4, source
  `ace44cc0cbbd52a55358e4c6286c30375c54d655`; two passes, zero failures.
- Omarchy containers: `lapis-notes-validation-4317cb51-f4eb-45b2-9fba-d9415fd6095f`
  and `lapis-notes-validation-0feae315-bebb-46a2-b3af-c47546180b79`.

Upstream issues [8171](https://github.com/tursodatabase/turso/issues/8171)
and [8341](https://github.com/tursodatabase/turso/issues/8341) describe the
cooperative yield being treated as I/O with no completion notification.
[8417](https://github.com/tursodatabase/turso/pull/8417) fixes the owning driver.
The host consumes the released fix without a polling wrapper or fallback.

## Retained application fixture

`packages/api/fixtures/turso-0.7.2/application.json.gz` is compressed synthetic
application data created by the actual 0.7.2 production browser provider.
The fixture retains metadata, a notification and the committed revision;
per-file SHA-256 values are verified before importing into isolated OPFS.
No user profile or account data is used.

- Fixture SHA-256: `90d0b77ef16ebb237544b1d27f307b32b40c04bc455c9ba63c3863f14df72edf`.
- Seed command: `node scripts/test-turso-wasm.mjs --seed-legacy`.
- Seed source: `b6a6159a64a086c16508a5967674b1ba6758d50e`.
- Seed container: `lapis-notes-validation-1162c6dd-ff0d-4999-94f1-2dda0190d918`.
- Regeneration requires driver 0.7.2 and refuses to overwrite an existing fixture.

## Retained qualification failures

The first wider spec run found two unmapped verification rows because a blank
line split the table. The rows were joined to the existing table; no validator
rule or assertion changed. The focused browser cases still passed twice.
The next run required the existing CI governance chapter mapping for the new
browser gate; that chapter now describes the gate alongside its owning contracts.

## Complete source lanes

Source `2bb6fcc828a61d2c4936eca8b9c9055021327383` passed `spec:check`,
`check`, `test` and `build` in Omarchy container
`lapis-notes-validation-7a78921e-f762-411e-a593-43507414fb81`.
Package unit counts were API 1,868, UI 24, Workspace 44, File Explorer 39,
language service 18, portable host services 9, native host services 90,
App Profile 116 and web 37. There were zero functional failures.
The two real-browser storage cases passed again before the full lanes.

The first fresh-PWA harness attempt omitted the required `LAPIS_BUILD_COMMIT`
and stopped before browser acceptance. The corrected harness supplies the exact
snapshot revision; no product assertion or production source was changed.

## Separate renderer startup regression

The unchanged production PWA from source `2bb6fcc8` passed its first cold control
and failed its second at `qualifyPwaAppearance`'s existing 90-second shell
readiness deadline. Driver qualification does not close this independent gate.

Diagnostic-only builds narrowed another occurrence to the `WebVaultHost` import:
bootstrap appearance's IndexedDB open completed, no vault database/lock opened,
and all stylesheet objects were present. A direct native module import rejected
with a fetch error, with aborted descendant module requests retained separately.
The diagnostic scripts/driver wrappers are ignored and are not qualification.

A candidate disabled speculative JavaScript preloads through Vite's public
configuration. Its first unchanged cold acceptance passed; its second failed
during offline reopen with a module fetch error before workspace construction.
That hypothesis was reverted. No retry, cache reset, fallback or longer timeout
was introduced.

The minimal diagnostic performs no extra browser work before the original
failure. It reproduced the timeout on its first exact-artifact replay, with a
renderer module fetch error before any database lock. After the deadline, both
`WebVaultHost-BFgH67F4.js` (5,732,810 bytes) and
`context.svelte-DOoeevBb.js` (705,040 bytes) were present in CacheStorage and
fresh same-origin fetches returned complete JavaScript bodies with status 200.
The separate tracer runs passed 3/3 and 5/5; these are diagnostic observations,
not evidence that the production gate is repaired.

A second candidate statically admitted the core Web host before PWA
registration. Its first unchanged cold acceptance passed; its second failed
during offline reopen before the entry script initialized, with aborted static
module requests and an intact precache. This hypothesis was also reverted.
Browser/preview cancellation remains unresolved.

## Gates at the initial scheduler checkpoint

Fresh production PWA acceptance, package/full source checks, hosted CI and
registry publication remain pending. The focused regression does not establish
that all previously intermittent PWA startup failures have been eliminated.

## Full-document navigation regression

A separate real-browser reproduction found that the existing page-owner helper
used `NavigateEvent.intercept()`, which converts cross-document navigation into
same-document navigation. Waiting for database close inside its handler did not
cause a replacement document to load.

`node scripts/test-page-navigation.mjs` serves the actual owning helper with an
explicit server-controlled close barrier. On the original helper, two cases
passed and three failed: script reload, link navigation and replacement all
retained the original document. Canceling the interceptable navigation, awaiting
the existing close flight and resuming through `Location` passes all five cases.
The CDP reload case separately proves the noncancelable pagehide fallback; it
cannot promise an awaited exit. Twelve owning unit cases cover lifecycle,
full-document intent and browser-owned forms, downloads and traversal.

The unchanged production artifact acceptance now runs this document regression
before its full PWA journey. Fresh production PWA qualification remains a
separate gate; this deterministic repair does not establish that the earlier
module-fetch failures have been eliminated.

## Offline update-client exclusion

A focused production-artifact probe registered the real generated worker, went
fully offline and imported the actual built Workbox client module. It failed
once with `Failed to fetch dynamically imported module` for
`assets/workbox-window.prod.es5-BAA1jQbh.js`. The broad `**/workbox-*.js`
exclusion unintentionally matched that application chunk. Generated root
workers remain excluded with root-scoped patterns; application client chunks
must enter the normal precache.

Minimal Node and Wrangler worker probes both installed comment-only updates.
The full Node PWA diagnostic independently reproduced the missing offline
client module with a waiting worker and no prompt. The fixture's comment-only
update and Wrangler hot reload therefore do not explain that client failure.
The pinned browser's separate reload cancellation remains unqualified.

## Composed source qualification

Source `efc70bce0d71a8172721e4c72c2b21e5ba35d5b3` passed `spec:check`,
`check`, `test`, `build`, all four `test:storybook` shards and
`ci:storybook-static` in Omarchy container
`lapis-notes-validation-90907849-6b21-4281-b0f3-33d0b35974f2`.
The Storybook shards passed 99, 53, 42 and 53 cases: 247 total, zero failures.
Web unit coverage passed 44 cases. This snapshot precedes the root-scoped
precache correction; that Web-only correction has its separate browser gate.

Packaging then refused the harness's non-empty working-copy commit. The source
is an imported immutable commit; the harness must create its ordinary empty
child before invoking the unchanged release planner. Packaging qualification
remains pending that corrected invocation.

The offline update-client probe changes from one failure to one pass after the
root-scoped exclusion. Two complete prepared-artifact controls passed with the
original Playwright 1.61.1 browser; the third failed at appearance reload.
Isolated Playwright 1.65.1 passed startup/offline phases but failed the update
prompt, including after publishing the fixture before reconnect. No browser
version change or fixture-order change has been adopted. Neither workaround
has qualified the complete gate.

A diagnostic owner build initially omitted built workspace dependencies, then
completed through the canonical `build:web` lane. Its first preview attempt
also omitted Wrangler's prepared worker bundle; canonical
`web:cloudflare:prepare` completed before the recorded full artifact controls.
Those setup failures did not change product code or assertions.

## Conditional deployment fixture

The browser network log retained worker update requests receiving 304 with the
original ETag while an unconditional request returned changed bytes and a new
ETag. A minimal HTTP reproduction primes the original conditional response,
changes the worker and proves the old ETag must then receive 200/new bytes.
In-place Wrangler 4.156.0 and isolated released 4.169.0 each failed that case.
The same assertion passes after a fresh preview binds the original port.
No Wrangler upgrade or conditional-header stripping has been adopted.

The update fixture now models a second deployment with a fresh asset binding
at the same origin. It asserts the old conditional worker response is replaced
before reconnecting the browser. All original update/refusal/persistence and
90-second readiness assertions remain. A full original-browser control passed;
the next control exposed an unload probe transport problem before PWA startup.
That probe now uses keepalive and per-document close barriers, retaining the
close-once, awaited navigation and real-document assertions.

The composed source `bdf2a6a54112e8dfb40d4564e9235a6ab68f4f7c` passed the
storage browser regression, `spec:check`, `check`, `test`, `build` and
`packages:pack` in container
`lapis-notes-validation-1e49871b-6553-42a1-b4fb-dd70ea35b244`.
This includes the cache correction but precedes the second-deployment fixture.
The source packer uses the normal empty working-copy child over the immutable
source snapshot; the release planner and package assertions remain unchanged.

## Composed PWA browser controls

With the cache repair and cold second-deployment fixture, the original pinned
browser still failed appearance reload on its first control. The isolated
released Playwright 1.65.1 full Chromium 159.0.8154.6 passed all three complete
controls against the same artifact bytes. Each control includes the original
startup, persisted appearance, Search, verified plugin, offline reopen, update
refusal, edited-file persistence and final replacement-page assertions.

The source now pins `playwright-core` 1.65.1 only for the PWA smoke process.
Its explicit browser prerequisite installs full Chromium without removing
existing revisions; Storybook/Visual Delta keep Playwright 1.61.1. Final frozen
source qualification and hosted adoption remain pending this dependency change.

The fixture's five static/HTTP tests and all 219 release-tooling tests passed.
The corrected real-document probe still fails three cases on the original
helper and passes five on the repair; keepalive changes only the unload-time
test transport and per-document barriers prevent cross-case interference.

## Disk-exhaustion interruption

The frozen source `eb770b88ae2d398bf1ead08868878d3a46a52508` passed all
three complete fresh production PWA controls, the storage browser regression,
`spec:check`, `check`, the 2,252 reported Vitest package cases and the root build.
Omarchy then exhausted its filesystem during the Storybook prerequisite
Workspace build. The separately invoked five packaging tests had two passes
and three `ENOSPC` write failures; release-tooling tests were not reached in
that invocation. These are retained infrastructure failures, not passing gates.

The complete source pack, artifact, reports and logs are preserved with
SHA-256 receipts before stopped task containers are removed. The harness now
requires at least 8 GiB available before starting and runs the packaging and
release-tooling checks sequentially with the remaining qualification lanes.
No assertions, product source, user workspace, existing image or volume is
changed by this recovery.

## Final combined source qualification

Source `e185d22403550bf044800290317b647ba2c4e5c7` passed all gates in
Omarchy container `lapis-notes-validation-57f8a6fe-9660-446f-9d9c-dbd0cac6164e`:

- Both real storage-browser regressions, all five Cloudflare static/HTTP cases
  and all 219 release-tooling cases passed.
- Three fresh production PWA controls passed, each including the real-document
  and offline update-client regressions, original startup/appearance/Search,
  verified plugin offline reuse, update refusal, saved edits and cold replacement.
- `spec:check`, `check`, `test` and `build` passed.
- All four Storybook interaction/accessibility shards passed 99, 53, 42 and
  53 cases: 247 total, zero failures.
- `ci:storybook-static` and `packages:pack` passed.

The preflight recorded 10,833,899,520 available bytes, above its 8 GiB minimum.
The source receipt contains ten passing canonical invocations; the fresh PWA,
storage and tooling gates ran before those invocations and are retained in the
complete worker log. No automatic retry, assertion relaxation or image/volume deletion
was used to qualify the successful source.

The public Changesets plan selects API `0.6.18`; unpublished Workspace `0.4.12`
remains in the package artifact cohort. Hosted exact-head CI, normal protected
merges, npm publication and actual Server/Desktop adoption remain separate gates.
