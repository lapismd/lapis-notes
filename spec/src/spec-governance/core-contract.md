# Specification Governance / Repository policy

Existing dependency version updates and lockfile refreshes MAY omit canonical
edits for every author on PRs and main. Complete before/after content determines
the exemption; implementation, scripts, identities and dependency scope changes
retain mapped requirements. Functional, audit, packaging and release gates remain
required. Manifests and lockfiles own current versions.

## LN-GOV-006 — Governance tooling: fail closed when it cannot determine

<a id="ln-gov-006"></a>

**Requirement.** Governance tooling MUST fail closed when it cannot determine a trustworthy change set.

## LN-GOV-043 — AGENTS.md: require sibling lapis-plugin-\* Storybooks to follow

<a id="ln-gov-043"></a>

**Requirement.** `AGENTS.md` MUST require sibling `lapis-plugin-*` Storybooks to follow the same WorkspaceShell and six-placement panel contract as bundled plugins. It MUST forbid isolated pane stories and shell fallbacks, name Tasks Column Canvas as a Tasks-only exception, and point agents at the shared panel helpers plus History panel stories.

The shared state-directory change under LN-ARCH-140 updates mapped host and
Storybook fixtures with the source. Canonical mirrors are regenerated from
these chapters; local pnpm archives qualify unpublished source changes during
the Tauri migration while tracked registry metadata remains portable.
