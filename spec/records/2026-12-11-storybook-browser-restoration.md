# Storybook browser lane restoration

On 2026-12-11 the user asked to remove the LN-CAT-121 quarantine so Storybook
interactions and axe always run. A story regression from #228 had reached main
because the quarantined lane was skipped on every pull request. Notes
validation tooling owns this record. It retires the
[November 1 lane quarantine](2026-11-01-storybook-browser-quarantine.md) and the
[two-case LinkPreview quarantine](2026-11-15-link-preview-browser-quarantine.md).
The [Docs history quarantine](2026-11-15-docs-history-quarantine.md) is a
deterministic upstream Storybook router defect and stays in place.

## Change

- `storybook-interaction` runs on every pull request and reusable call, joins
  `validate.needs` and its result array, and has no dispatch opt-in.
- Local `ci:release` runs `pnpm test:storybook` before development
  specification acceptance.
- Vitest no longer excludes `LinkPreviewAcceptance.stories.ts`.
- LN-CAT-033: direct Lucide entries imported by first-party package, story and
  Storybook source are derived into the optimizer includes.

## Evidence

Dispatched run [48736306771](https://github.com/lapismd/lapis-notes/actions/runs/48736306771)
(job 149818957076, head `845af51e`) is the first hosted interaction run since
November. Its first shard passes 77 cases in 14 files, then Vite optimizes 16
late `@lucide/svelte/icons/*` entries imported by the Background Jobs settings
pages, reloads, and `LapisEditorDemo.stories.ts` fails to import. This is a
reproducible optimizer gap, not the historical browser RPC disconnect.

Policy regressions: the new aggregate, dispatch-input and release-lane cases
pass with the complete release-tooling and Storybook cache suites, 81/81. The
Background Jobs icon regression fails against main and passes after; the
derivation regression proves new imports are found and `node_modules` ignored.

A cold local catalog after clearing the Vite caches passes 246 of 247 cases
(97 + 53 + 42 + 54) with no optimizer reload or browser disconnect, including
both restored LinkPreview cases. The one failure is
`Workspace/Plugin Management/Browse Details And Readme`, the pre-existing #228
regression fixed separately by #247.

Hosted cold Linux runs on the final candidate are recorded in its pull request.
The historical transport disconnect remains unexplained; any recurrence now
fails the blocking lane and is diagnosed under the backlog entry.
