---
"@lapis-notes/api": minor
---

Add the admitted native workflows port. `@lapis-notes/api/native-workflows` exports the workflow DTOs, the `NativeWorkflows` interface and `NativeWorkflowsSession`, plus `admitNativeWorkflows(app, transport)` and `nativeWorkflowsOf(app)`. The session validates each reply, never retries a mutation and fences late replies when the App is disposed, without cancelling native work.
