---
"@lapis-notes/api": patch
"@lapis-notes/app-profile": patch
---

Add an explicitly admitted, activation-scoped plugin.services API for bounded native service calls. Native hosts retain service admission, durable execution and credential custody; cancellation never retries accepted operations or falls back to renderer IO.
