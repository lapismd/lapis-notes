# Optional native plugin capabilities

Requirement: LN-PLUG-149. Beancount must retain local ledger features on hosts
without native bank support; declaring a bank capability as mandatory prevents
that plugin from loading there.

`PluginManifest.optionalCapabilities` records requests without weakening required
capability admission. Native services and secrets still require declaration,
trusted activation and an explicit host grant. Unavailable facades refuse; there
is no renderer transport or credential fallback. Diagnostics include optional
requests, unknown optional names refuse before evaluation, and retained native
facades keep the existing lifetime fences.

## Omarchy evidence

The exact target is the plugin-manager optional and required native capability
family, using an immutable source snapshot in the Notes validation image.
The first fixture attempt had three failures because `loadPlugin` alone does
not activate a plugin; it now explicitly enables the loaded plugin before
checking its command. The corrected pre-change target had one failure and
three passes: an approved optional native service was not admitted. After the
implementation all four passed. The added unknown-optional refusal and combined
optional secret declaration are included in final qualification.

Final focused qualification: five passed, zero failed, including combined
optional secret/service declarations and unknown-optional refusal. Full source,
package, Storybook and consumer archive checks remain pending.
Publication and host consumption remain separate gates.
