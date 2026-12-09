---
"@lapis-notes/api": minor
"@lapis-notes/app-profile": minor
---

Share every public Design Core entry, `@lapismd/mira`, `@lapismd/mira-editor`, `bits-ui`, `@dnd-kit/*` and `yaml` with plugins through the host-module catalogue and the browser import map, so plugins that declare them no longer bundle their own copies. Hosts that build their own import map must depend on these packages.
