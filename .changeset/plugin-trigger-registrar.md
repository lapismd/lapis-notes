---
"@lapis-notes/api": minor
---

Register enabled plugins' declarative workflow triggers with the admitted native workflows port. The plugin manager now sends one replacing `register_plugin_triggers` on plugin load, enable, disable and unload and when a port is admitted. The new `@lapis-notes/api/workflow-contributions` export provides `pluginTriggerDeclarations`, `validateWorkflowContributions` and the contribution types.
