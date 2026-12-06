import "$lib/enhance";

export * from "./editor.svelte";
export * from "./file-editing-sessions";
export { bindNativeEditingProblems } from "./native-editing-problems";
export type { NativeEditingIntents } from "./native-editing-intents";
export * from "./native-sync";
export * from "./background-jobs";
export * from "./events";
export * from "./components/editor/extensions/autocomplete";
export * from "./components/editor/extensions/lint";
export * from "./components/editor/language-service";
export * from "./menu.svelte";
export * from "./cache.svelte";
export type {
  NativeBackgroundIndexing,
  NativeBackgroundIndexingObserver,
  NativeIndexingProgressPresentation,
} from "./native-background-indexing";
export * from "./plugin";
export * from "./plugin-capability-facade";
export type {
  PluginServices,
  PluginServicesHost,
  PluginServicesLease,
  PluginServiceCall,
  PluginServiceValue,
  PluginServiceOptions,
} from "./plugin-services";
export {
  createNativePluginServicesHost,
  type PluginServiceCommand,
  type PluginServiceReply,
} from "./native-plugin-services";
export {
  bindPluginOAuth,
  type PluginOAuth,
  type PluginOAuthConnection,
  type PluginOAuthHost,
  type PluginOAuthLease,
  type PluginOAuthRequest,
  type PluginOAuthRequestInit,
  type PluginOAuthResponse,
} from "./plugin-oauth";
export {
  createInMemoryPluginOAuthHost,
  type InMemoryOAuthProvider,
} from "./plugin-oauth-memory";
export {
  completeOAuthPopup,
  createPluginOAuthHost,
  createPopupAuthorizer,
  type OAuthAuthorizer,
  type OAuthProviderConfig,
  type OAuthSecretStore,
} from "./plugin-oauth-host";
export {
  createNativePluginSecretsHost,
  type PluginCredentialCommand,
  type PluginCredentialReply,
  type PluginSecrets,
  type PluginSecretsHost,
  type PluginSecretsLease,
} from "./plugin-secrets";
export * from "./sync-host";
export * from "./sync-host-security";
export * from "./browser-sync-security";
export * from "./plugin-asset-server";
export * from "./plugin-dependency-resolver";
export * from "./plugin-dependency-scanner";
export * from "./plugin-distribution";
export * from "./plugin-install-progress";
export * from "./lapis-extension";
export * from "./plugin-runtime-entry";
export * from "./plugin-manager";
export * from "./settings.svelte";
export * from "./view.svelte";
export * from "./source-text-file-view";
export * from "./workspace.svelte";
export * from "$lib/hooks";
export * from "./context.svelte";
export * from "./application-compatibility";
export * from "./application-state.svelte";
export * from "./workspace-trust";
export * from "./context-keys.svelte";
export * from "$lib/icons/index";
export * from "./storage/fs";
export * from "./storage/memory-vault-adapter";
export * from "./storage/blob-store";
export * from "./storage/app-database";
export * from "./storage/task-projection";
export * from "./storage/index-projection";
export * from "./storage/turso-app-database";
export * from "./storage/search-embedding-provider";
export * from "./storage/keyval";
export * from "./storage/path";
export { Vault, ENOTDIR, type VaultGlobOptions } from "./storage/vault.svelte";
export * from "./storage/vault-state";
export * from "./storage/native-vault-bootstrap-kv";
export * from "./storage/vault-session";
export * from "./storage/desktop-native";
export * from "./storage/browser";
export * from "./storage/browser-coordinated-app-database";
export * from "./command.svelte";
export * from "./configuration.svelte";
export * from "./configuration-option-source-registry";
export * from "./configuration-option-source-providers";
export * from "./plugin-settings";
export * from "./editor-view-registry";
export {
  normalizeGlobPath,
  normalizeEditorAssociationGlob,
  validateEditorAssociationGlob,
  matchesEditorAssociationGlob,
  hasEditorAssociationGlobMagic,
  compareEditorAssociationPatternSpecificity,
  type EditorAssociationGlobOptions,
  type EditorAssociationGlobValidation,
} from "./glob";
export * from "./platform";
export * from "./suggest";
export * from "./markdown";
export * from "./markdown-extension-registry";
export * from "./markdown-file-surface-registry";
export * from "./logging";
export * from "./telemetry";
export * from "./notifications";
export * from "./nostr-signer";
export * from "./status-bar.svelte";
export * from "./app-url";
export * from "./agent-tools";
export * from "./agent-skills";
export * from "./agent-result-views";
export * from "./language-service";
export * from "./diagnostics";
export * from "./metadata.svelte";
export * from "./metadata-value";
export * from "./embed-registry";
export * from "./file-manager";
export * from "./links";
export * from "./localization-manager.svelte";
export * from "./utils";
export { debounce, type Debouncer } from "./utils";
export * from "./promise-worker";
export * from "./search";
export * from "./search-query";
export * from "./search-document-provider";
export * from "./search-result-provider";
export * from "./daily-document-provider";
export * from "./loaders";
export * from "./bases";
export * from "./open-file";
export * from "./popover";
export * from "./prompt-confirm";
export * from "./compat";
export * from "./tasks";

export { manageSkills } from "./skill-management";
export type {
  AgentSkillContribution,
  PackagedSkill,
  SkillAction,
  SkillManagementHost,
  SkillManagementResult,
} from "./skill-management";
