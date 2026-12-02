# Generic native plugin service SDK

The confirmed public contract is `Plugin.services.call({ service, version,
operation, input }, { signal })`. Plugin Manager grants `plugin:services` only
when declared, the workspace is trusted and the supplied native host approves
the registered plugin identity. App Profile forwards the optional host port;
standalone hosts gain no renderer execution fallback.

The disposable facade snapshots and bounds JSON, refuses accessors and foreign
objects, fences retained handles and late replies, cancels observer waits and
never retries accepted operations. The transport adapter lends an opaque native
lease. Native hosts must independently check service/version/operation admission
and retain durable work, filesystem and credential authority.

The exact before target in unprivileged Omarchy Docker is API Vitest
`src/lib/__tests__/plugin-services.test.ts`: one suite fails because the module
is absent. Eight facade/transport cases and 93 Plugin Manager cases then pass.
The complete API suite passes 1,882 cases across 189 files, with zero failures.
API check reports zero errors and warnings; API package build, publint and
packed type contracts pass. Canonical specification checks pass after preserving
the managed chapter's physical-line bound and all mapped source chapters.

Logs remain in `.local/plugin-services-before.log`,
`.local/plugin-services-qualified.log` and
`.local/plugin-services-spec-qualified.log`. Earlier failed specification
attempts are retained. The host module inventory is regenerated from package
exports, not edited by hand. The wider Omarchy run passes root build, check, test, spec, all 247 collected
Storybook tests, static Storybook build and six consumer qualification packs.
Hosted registry-fixture audit initially failed on the pinned Plugins dependency
graph. Plugins PR #180 repairs that graph, and the workflow advances its exact
fixture pin while preserving the audit gate. No bank service is registered
or automatically enabled by this SDK change.
