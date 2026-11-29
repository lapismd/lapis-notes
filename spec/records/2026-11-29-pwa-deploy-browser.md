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

The first follow-up PR head `4add1afadc0ccd9b3f3f13d7a49ba449d9476467`
failed the hosted spec-first gate in workflow `46210707966`: three mapped
architecture, package and governance chapters were missing. Ordinary spec
validation passed. The follow-up adds those substantive browser-installation
contracts without changing mappings or exempting the workflow. Exact spec-first
reproduction and repair verification remain required.

Repair verification on Omarchy source
`cbd63287ff20d54b11f9fe384472162778c5bf59`, against versioned main
`eade9e8b622439ebf784b4e6958cd0734fdc9b42`, passed the exact `pnpm
spec:first --base <main> --head <source>` command: one protected file and five
canonical chapters. Spec validation also passed all 11 validators, 174 chapters
and 1,295 requirements. The final delta after that source is this evidence only.
