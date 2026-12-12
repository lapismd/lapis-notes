import type {
  PluginActionDeclaration,
  PluginTriggerDeclaration,
  PluginTriggerPayloadField,
  PluginTriggerRule,
} from "./native-workflows-protocol";

/** A declarative workflow trigger a plugin contributes; never plugin code. */
export interface WorkflowTriggerContribution {
  id: string;
  title: string;
  description?: string;
  source: { glob: string };
  rule: PluginTriggerRule;
  payload: Record<string, PluginTriggerPayloadField>;
}

export interface WorkflowActionInputField {
  type: "string" | "number" | "boolean";
  required?: boolean;
  description?: string;
}

/** A workflow action that runs one of the plugin's own native operations. */
export interface WorkflowActionContribution {
  id: string;
  operation: string;
  title: string;
  description?: string;
  input?: Record<string, WorkflowActionInputField>;
}

export const MAX_WORKFLOW_CONTRIBUTIONS = 16;

const segment = "[A-Za-z_][A-Za-z0-9_-]{0,63}";
const contributionId = /^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/;
const arrayPath = new RegExp(`^${segment}(\\.${segment}){0,7}\\[\\]$`);
const dottedPath = new RegExp(`^${segment}(\\.${segment}){0,7}$`);
const payloadSource = new RegExp(
  `^(\\$(item|doc)(\\.${segment}){1,8}|\\$file\\.(path|name))$`,
);
const payloadName = /^[a-z][A-Za-z0-9_]{0,63}$/;
const globSegment = /^[A-Za-z0-9_@ *?-][A-Za-z0-9_.@ *?-]*$/;
const valueTypes = ["string", "number", "boolean"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function boundedText(value: unknown, max: number): value is string {
  return (
    typeof value === "string" && value.trim().length > 0 && value.length <= max
  );
}

function optionalText(value: unknown, max: number): boolean {
  return (
    value === undefined || (typeof value === "string" && value.length <= max)
  );
}

function isScalar(value: unknown): boolean {
  return (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean" ||
    (typeof value === "number" && Number.isFinite(value))
  );
}

/** Plugin-owned namespaces: the plugin id and the id without a `lapis-` prefix. */
export function workflowNamespaces(pluginId: string): string[] {
  const bare = pluginId.replace(/^lapis-/, "");
  return bare && bare !== pluginId ? [pluginId, bare] : [pluginId];
}

function isOwnedId(pluginId: string, id: string): boolean {
  return workflowNamespaces(pluginId).some((ns) => id.startsWith(`${ns}.`));
}

/**
 * True when the glob is vault-relative, ends in `.json` and stays in owned
 * hidden paths.
 */
export function isWorkflowSourceGlob(
  glob: unknown,
  pluginId?: string,
): glob is string {
  if (typeof glob !== "string" || glob.length === 0 || glob.length > 256)
    return false;
  if (!glob.endsWith(".json") || glob.includes("\\") || glob.includes(":"))
    return false;
  const parts = glob.split("/");
  if (parts.some((part) => part === ".." || part === "." || part === ""))
    return false;
  const hiddenAt = parts.findIndex((part) => part.startsWith("."));
  if (hiddenAt === -1) return parts.every((p) => globSegment.test(p));
  const owner = parts[1];
  if (hiddenAt !== 0 || parts[0] !== ".lapis" || parts.length < 3) return false;
  if (!/^[a-z0-9][a-z0-9-]*$/.test(owner)) return false;
  if (pluginId !== undefined && !workflowNamespaces(pluginId).includes(owner))
    return false;
  return parts.slice(2).every((p) => !p.startsWith(".") && globSegment.test(p));
}

function isRule(value: unknown): value is PluginTriggerRule {
  if (
    !isRecord(value) ||
    typeof value.path !== "string" ||
    !arrayPath.test(value.path)
  )
    return false;
  if (typeof value.key !== "string" || !dottedPath.test(value.key))
    return false;
  const keys = Object.keys(value);
  if (value.kind === "array-item-added" || value.kind === "array-item-removed")
    return keys.length === 3;
  if (value.kind !== "field-changed") return false;
  return (
    typeof value.field === "string" &&
    dottedPath.test(value.field) &&
    (value.from === undefined || isScalar(value.from)) &&
    (value.to === undefined || isScalar(value.to)) &&
    keys.every((k) =>
      ["kind", "path", "key", "field", "from", "to"].includes(k),
    )
  );
}

function isPayload(
  value: unknown,
): value is Record<string, PluginTriggerPayloadField> {
  if (!isRecord(value)) return false;
  const names = Object.keys(value);
  return (
    names.length <= MAX_WORKFLOW_CONTRIBUTIONS &&
    names.every((name) => {
      const field = value[name];
      return (
        payloadName.test(name) &&
        isRecord(field) &&
        Object.keys(field).length === 2 &&
        typeof field.from === "string" &&
        payloadSource.test(field.from) &&
        valueTypes.includes(field.type as string)
      );
    })
  );
}

/**
 * Shape check only; ownership against a plugin id is
 * `workflowTriggerOwnershipProblem`.
 */
export function isWorkflowTriggerContribution(
  value: unknown,
): value is WorkflowTriggerContribution {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    value.id.length <= 128 &&
    contributionId.test(value.id) &&
    boundedText(value.title, 128) &&
    optionalText(value.description, 1024) &&
    isRecord(value.source) &&
    Object.keys(value.source).length === 1 &&
    isWorkflowSourceGlob(value.source.glob) &&
    isRule(value.rule) &&
    isPayload(value.payload) &&
    Object.keys(value).every((k) =>
      ["id", "title", "description", "source", "rule", "payload"].includes(k),
    )
  );
}

export function isWorkflowActionContribution(
  value: unknown,
): value is WorkflowActionContribution {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    value.id.length > 128 ||
    !contributionId.test(value.id) ||
    typeof value.operation !== "string" ||
    !/^[a-z0-9][a-z0-9-]{0,63}$/.test(value.operation) ||
    !boundedText(value.title, 128) ||
    !optionalText(value.description, 1024) ||
    !Object.keys(value).every((k) =>
      ["id", "operation", "title", "description", "input"].includes(k),
    )
  )
    return false;
  if (value.input === undefined) return true;
  if (!isRecord(value.input)) return false;
  const names = Object.keys(value.input);
  return (
    names.length <= MAX_WORKFLOW_CONTRIBUTIONS &&
    names.every((name) => {
      const field =
        value.input && (value.input as Record<string, unknown>)[name];
      return (
        payloadName.test(name) &&
        isRecord(field) &&
        valueTypes.includes(field.type as string) &&
        (field.required === undefined || typeof field.required === "boolean") &&
        optionalText(field.description, 512) &&
        Object.keys(field).every((k) =>
          ["type", "required", "description"].includes(k),
        )
      );
    })
  );
}

/** A reason the trigger is not owned by the plugin, or `undefined` when it is. */
export function workflowTriggerOwnershipProblem(
  pluginId: string,
  trigger: WorkflowTriggerContribution,
): string | undefined {
  if (!isOwnedId(pluginId, trigger.id))
    return `trigger id must start with one of ${workflowNamespaces(pluginId)
      .map((n) => `${n}.`)
      .join(", ")}`;
  if (!isWorkflowSourceGlob(trigger.source.glob, pluginId))
    return "source glob may only reach hidden paths under .lapis/<plugin namespace>/";
  return undefined;
}

export function workflowActionOwnershipProblem(
  pluginId: string,
  action: WorkflowActionContribution,
  operationIds: ReadonlySet<string>,
): string | undefined {
  if (!isOwnedId(pluginId, action.id))
    return `action id must start with one of ${workflowNamespaces(pluginId)
      .map((n) => `${n}.`)
      .join(", ")}`;
  if (!operationIds.has(action.operation))
    return `action must reference an operation declared by the plugin: ${action.operation}`;
  return undefined;
}

/** Diagnostics for a manifest's `workflowTriggers` and `workflowActions`. */
export function validateWorkflowContributions(
  pluginId: string,
  contributes: Record<string, unknown>,
): string[] {
  const diagnostics: string[] = [];
  const operations = new Set<string>(
    Array.isArray(contributes.operations)
      ? contributes.operations.flatMap((op) =>
          isRecord(op) && typeof op.id === "string" ? [op.id] : [],
        )
      : [],
  );
  const check = <T extends { id: string }>(
    label: string,
    value: unknown,
    shape: (item: unknown) => item is T,
    owned: (item: T) => string | undefined,
  ) => {
    if (value === undefined) return;
    if (
      !Array.isArray(value) ||
      value.length > MAX_WORKFLOW_CONTRIBUTIONS ||
      value.some((item) => !shape(item))
    ) {
      diagnostics.push(
        `Plugin ${pluginId} has invalid bounded workflow ${label} declarations`,
      );
      return;
    }
    const items = value as T[];
    if (new Set(items.map((item) => item.id)).size !== items.length)
      diagnostics.push(
        `Plugin ${pluginId} has duplicate workflow ${label} IDs`,
      );
    for (const item of items) {
      const problem = owned(item);
      if (problem)
        diagnostics.push(
          `Plugin ${pluginId} workflow ${label} ${item.id}: ${problem}`,
        );
    }
  };
  check(
    "trigger",
    contributes.workflowTriggers,
    isWorkflowTriggerContribution,
    (t) => workflowTriggerOwnershipProblem(pluginId, t),
  );
  check(
    "action",
    contributes.workflowActions,
    isWorkflowActionContribution,
    (a) => workflowActionOwnershipProblem(pluginId, a, operations),
  );
  return diagnostics;
}

/** The port declarations for the valid, owned triggers of one plugin. */
export function pluginTriggerDeclarations(
  pluginId: string,
  triggers: readonly WorkflowTriggerContribution[],
): PluginTriggerDeclaration[] {
  return triggers
    .filter((t) => workflowTriggerOwnershipProblem(pluginId, t) === undefined)
    .map((t) => ({
      plugin_id: pluginId,
      id: t.id,
      title: t.title,
      ...(t.description === undefined ? {} : { description: t.description }),
      source: { glob: t.source.glob },
      rule: t.rule,
      payload: t.payload,
    }));
}

/**
 * The port declarations for the valid, owned actions of one plugin. The engine
 * resolves `operation` against its own native operations; the host sends only
 * what the manifest declares.
 */
export function pluginActionDeclarations(
  pluginId: string,
  actions: readonly WorkflowActionContribution[],
): PluginActionDeclaration[] {
  // The index already checked each operation against the manifest, so only
  // the id's owner is verified here, as for triggers.
  return actions
    .filter(
      (a) =>
        workflowActionOwnershipProblem(pluginId, a, new Set([a.operation])) ===
        undefined,
    )
    .map((a) => ({
      plugin_id: pluginId,
      id: a.id,
      operation: a.operation,
      title: a.title,
      ...(a.description === undefined ? {} : { description: a.description }),
      input: Object.fromEntries(
        Object.entries(a.input ?? {}).map(([name, field]) => [
          name,
          {
            type: field.type,
            ...(field.required === undefined
              ? {}
              : { required: field.required }),
            ...(field.description === undefined
              ? {}
              : { description: field.description }),
          },
        ]),
      ),
    }));
}
