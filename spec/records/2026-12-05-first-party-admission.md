# First-party registry intake coverage

Source base: `955c3675842c4b20c3e0cdb46525cb5a0748b62a`.

The reviewed policy expands from Design Core to all 20 external first-party
registry packages in seven active importers. Source-owned packages and internal
workspace links remain unchanged; retired Deno code remains excluded. A normal
source check rejects a newly uncovered registry package/importer. No package
manifest, dependency version, lockfile, runtime or publisher authority changes.

Full coordinates live in `packages/registry-dependency-facts.md`; the seven
existing canonical areas bind that same complete graph digest. This avoids
copying a growing table into pages near their canonical size limit. The
coordinator companion supports exact source-reviewed compact slots and distinct
importer registry identities, retaining patch, integrity, ownership, registry,
source, provenance, CI and frozen-install gates.

The focused `node --test scripts/dependency-automation/canonical-intake.test.mjs`
lane passes 27 cases, including archived Core regressions, actual source facts,
unknown package coverage and symlink rejection. Initial broad-policy checks
failed on stale slots and the old single-identity assertion; the reviewed facts
and per-importer contract resolve them. The complete existing Markdown files
remain below 400 physical lines and 32768 bytes after compact-slot migration.

`pnpm spec:check` first refused the default eight CPU allocation against a
five CPU Docker daemon. The documented ignored validation resource settings
selected four CPUs and 12GiB; that attempt then failed when the Docker filesystem
became read-only and could not collect its result. The Mac reports less than
200MiB free. No host fallback, test weakening or source validation policy change
was applied. Disposable dependencies created for this workspace were removed.
Hosted frozen-install, full source and canonical lanes remain required before
merge. No publication or installed-host adoption is claimed.

Hosted governance initially reported two missing metadata mirror/order entries
for the new coordinate chapter. The MDX mirror, sidebar order and Packages topic
index now include it in SUMMARY order. The first hosted quality and unit lanes
passed; all required final-head lanes remain required before merge.
