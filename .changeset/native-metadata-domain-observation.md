---
"@lapis-notes/api": patch
---

Avoid invalidating native metadata consumers for unrelated durable-state commits,
while retaining metadata publication ordering and database reset observation.
