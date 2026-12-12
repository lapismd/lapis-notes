import type {
  WorkflowCommand,
  WorkflowValue,
} from "./native-workflows-protocol";
export type * from "./native-workflows-protocol";

/** The largest evidence page a native host returns. */
export const WORKFLOW_EVIDENCE_PAGE_LIMIT = 500;

/**
 * A transport already admitted to one native vault owner. Server and Desktop
 * may admit it; standalone Web never does and has no renderer fallback.
 */
export interface NativeWorkflows {
  call(command: WorkflowCommand): Promise<WorkflowValue>;
}

const VALUE_KINDS = new Set([
  "workflows",
  "runs",
  "started",
  "evidence",
  "criteria_preview",
  "plugin_triggers",
  "plugin_actions",
  "done",
]);

function isTriggerDeclaration(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const trigger = value as Record<string, unknown>;
  const rule = trigger.rule as Record<string, unknown> | null;
  const source = trigger.source as Record<string, unknown> | null;
  return (
    typeof trigger.plugin_id === "string" &&
    typeof trigger.id === "string" &&
    typeof trigger.title === "string" &&
    !!source &&
    typeof source.glob === "string" &&
    !!rule &&
    typeof rule.kind === "string" &&
    typeof rule.path === "string" &&
    typeof rule.key === "string" &&
    !!trigger.payload &&
    typeof trigger.payload === "object"
  );
}

function isActionDeclaration(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const action = value as Record<string, unknown>;
  return (
    typeof action.plugin_id === "string" &&
    typeof action.id === "string" &&
    typeof action.operation === "string" &&
    typeof action.title === "string" &&
    !!action.input &&
    typeof action.input === "object"
  );
}

function valid(command: WorkflowCommand, value: WorkflowValue): boolean {
  if (!value || typeof value !== "object" || !VALUE_KINDS.has(value.kind))
    return false;
  switch (command.kind) {
    case "list":
      return value.kind === "workflows" && Array.isArray(value.workflows);
    case "runs":
      return value.kind === "runs" && Array.isArray(value.runs);
    case "run":
      return value.kind === "started" && typeof value.run_id === "string";
    case "evidence":
      return (
        value.kind === "evidence" &&
        Array.isArray(value.page?.evidence) &&
        typeof value.page.next_cursor === "number"
      );
    case "criteria_preview":
      return (
        value.kind === "criteria_preview" &&
        Array.isArray(value.preview?.paths) &&
        Array.isArray(value.preview.sample) &&
        typeof value.preview.total === "number" &&
        typeof value.preview.truncated === "boolean"
      );
    case "plugin_triggers":
      return (
        value.kind === "plugin_triggers" &&
        Array.isArray(value.triggers) &&
        value.triggers.every(isTriggerDeclaration)
      );
    case "plugin_actions":
      return (
        value.kind === "plugin_actions" &&
        Array.isArray(value.actions) &&
        value.actions.every(isActionDeclaration)
      );
    default:
      return value.kind === "done";
  }
}

/**
 * Observation lifetime is independent of accepted native work: detaching fences
 * late replies but never cancels a run. Mutations are never retried.
 */
export class NativeWorkflowsSession implements NativeWorkflows {
  private readonly pending = new Set<Promise<unknown>>();
  private stopped = false;
  private detachPromise?: Promise<void>;
  constructor(private readonly transport: NativeWorkflows) {}

  get detached(): boolean {
    return this.stopped;
  }

  call(command: WorkflowCommand): Promise<WorkflowValue> {
    if (this.stopped)
      return Promise.reject(new Error("Native workflows observer detached"));
    const operation = Promise.resolve()
      .then(() => this.transport.call(command))
      .then((value) => {
        if (this.stopped) throw new Error("Native workflows observer detached");
        if (!valid(command, value))
          throw new Error("Invalid native workflows reply");
        return value;
      });
    this.pending.add(operation);
    void operation
      .finally(() => this.pending.delete(operation))
      .catch(() => undefined);
    return operation;
  }

  detach(): Promise<void> {
    this.stopped = true;
    this.detachPromise ??= Promise.allSettled([...this.pending]).then(
      () => undefined,
    );
    return this.detachPromise;
  }
}

const sessions = new WeakMap<object, NativeWorkflowsSession>();
const admissionListeners = new WeakMap<
  object,
  Set<(session: NativeWorkflowsSession) => void>
>();

/**
 * Observe each session admitted for one App, including a replacement. Returns
 * the unsubscribe function; a session admitted earlier is not replayed.
 */
export function onNativeWorkflowsAdmitted(
  app: object,
  listener: (session: NativeWorkflowsSession) => void,
): () => void {
  const listeners = admissionListeners.get(app) ?? new Set();
  admissionListeners.set(app, listeners);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Admit the host's workflows transport for one App. Server and Desktop call
 * this after constructing the App; standalone Web never does, so the port is
 * absent there and no renderer fallback exists. Admitting twice replaces the
 * previous session after detaching it.
 */
export function admitNativeWorkflows(
  app: object,
  transport: NativeWorkflows,
): NativeWorkflowsSession {
  void sessions.get(app)?.detach();
  const session = new NativeWorkflowsSession(transport);
  sessions.set(app, session);
  for (const listener of [...(admissionListeners.get(app) ?? [])]) {
    try {
      listener(session);
    } catch {
      // An observer failure never blocks admission.
    }
  }
  return session;
}

/** The App's admitted workflows session, or `undefined` when the host has none. */
export function nativeWorkflowsOf(
  app: object,
): NativeWorkflowsSession | undefined {
  return sessions.get(app);
}
