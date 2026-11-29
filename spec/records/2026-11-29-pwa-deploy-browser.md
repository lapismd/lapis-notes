# Production PWA browser installation

Workflow `46208954948`, source
`7a5f6582f834d845a7b94372a83a738a0448e5ba`, deployed the qualified artifact
but its production smoke failed before browser launch: it installed Playwright
1.61.1 Chromium1228 while the smoke client requires Playwright Core1.65.1
Chromium1255. One production verification step failed; no application assertions
executed.

The deployment step now invokes the existing `web:cloudflare:browser` script
with `--with-deps`, sharing the pinned client/browser selection with artifact
acceptance. It preserves the existing production smoke, exact source check,
artifact, credentials and rollback receipts. LN-WEB-083 remains the contract.

On Omarchy, a disposable smoke harness installed registry Playwright Core1.65.1
and ran the exact shared `web:cloudflare:browser` command successfully. The
unchanged source smoke then passed against `https://app.lapis.md` at the exact
production source above: isolation, browser vault, Search, verified plugin
offline, offline reopen, appearance and one oversized WASM all passed. The
harness used only a fresh browser context and the existing compressed-asset
manifest; it did not modify production data. This proves browser selection and
live smoke behavior, not a fresh full frozen-repository install. Hosted
production verification remains separate until the repaired workflow passes.

Owner checks on the isolated Omarchy source snapshot passed: the exact existing
workflow/artifact governance case (1/1), all five Cloudflare tooling cases
(5/5), formatter (4 files) and specification validation (11 validators,
174 chapters, 1,295 requirements). Host doctor passed with the existing
intentional router-alias warning. No product implementation changed.
