# Packages / Native service exports

`@lapis-notes/api/operations` exports generated operation descriptors, CLI/help
metadata and the App-owned admitted port under
[LN-PLUG-129](../plugin-model/application-services.md#ln-plug-129).

`@lapis-notes/api/native-turns` and
`@lapis-notes/api/native-history-index` export generated DTOs and admitted ports.
Their package export maps follow [LN-PKG-005](./releases-and-exports.md#ln-pkg-005);
registry and publication policy remains in [Releases and exports](./releases-and-exports.md).

Turns retain explicit continuation cursors, feature enable/disable and native
fence/drain policy. Indexed History retains bounded immutable start, status,
query and context operations.

The source-only queue port adds bounded accept/read/Stop/cancel and explicit
cold resume under [LN-CORE-032](../architecture/rust-queue-admission.md#ln-core-032),
preserving captures and receipts while excluding private operator snapshots.
Queue resume revalidates the exact current native predecessor.

The participant port adds exact authored/delivery records and acceptance-scoped
Stop/native-request cancel under
[LN-CORE-042](../architecture/rust-participants.md#ln-core-042). Optional complete
selected-profile snapshots, bounded read-only profile projection and exact-request
receipt discovery follow
[LN-CORE-046](../architecture/rust-participants.md#ln-core-046) through
[LN-CORE-048](../architecture/rust-participants.md#ln-core-048). Existing raw
requests and metadata-absent hosts retain their current behavior.

These ports grant no executable, physical-path, replay or renderer scheduling
authority. Source and actual host qualification remain separately recorded;
exports do not imply final publication, default cutover or installed-provider
acceptance.

The API exports `SkillManagementHost` and packaged skill types for native adapters, plus a portable installer for standalone browser stores. Native consumers inject the owning service through the vault session.

The API package exports `bindPluginOAuth`, the `PluginOAuth*` types and `createInMemoryPluginOAuthHost` for [LN-PLUG-150](../plugin-model/application-services.md#ln-plug-150). They carry no tokens, native credentials or checkout-specific paths. It also exports `createPluginOAuthHost`, `createPopupAuthorizer` and `completeOAuthPopup`, the portable PKCE authorization-code host and its web consent popup. Provider configuration may name `identityScopes` that consent adds for account lookup only.

`@lapis-notes/api/native-workflows` exports the generated workflow DTOs, the
`NativeWorkflows` admitted port and `NativeWorkflowsSession` under
[LN-PLUG-161](../plugin-model/workflows.md#ln-plug-161). The session validates
each reply against its command, never retries a mutation and fences late
replies on detach, and types the `criteria_preview` command and reply
under [LN-PLUG-175](../plugin-model/workflows.md#ln-plug-175), and the `register_plugin_triggers` and `plugin_triggers` commands under [LN-PLUG-183](../plugin-model/workflows.md#ln-plug-183), and the `register_plugin_actions` and `plugin_actions` commands under [LN-PLUG-187](../plugin-model/workflows.md#ln-plug-187); it is a subpath export so the root entry point is unchanged.
`@lapis-notes/api/workflow-contributions` exports `pluginTriggerDeclarations`,
`pluginActionDeclarations`, `validateWorkflowContributions` and the contribution types under
[LN-PLUG-186](../plugin-model/workflows.md#ln-plug-186); the plugin manager
registers enabled plugins' triggers on the admitted port under
[LN-PLUG-185](../plugin-model/workflows.md#ln-plug-185) and their actions under
[LN-PLUG-188](../plugin-model/workflows.md#ln-plug-188).
The `@lapis-notes/app-profile` workspace session forwards an optional
`nativeWorkflows` factory to `admitNativeWorkflows`.
