---
"@lapis-notes/api": patch
---

Allow plugins to declare optional capabilities so local features remain available
without native bank services. Optional declarations still require trusted host
approval before native service or secret access; required capability refusal
and activation-scoped revocation remain unchanged.
