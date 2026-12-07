---
"@lapis-notes/api": patch
---

Add `identityScopes` to OAuth provider configuration so consent also requests the scopes the user-info endpoint needs, such as `openid email` for Google, without granting them to the plugin.
