import type { App, BackgroundJobSnapshot } from "@lapis-notes/api";
import { BACKGROUND_JOBS_ICON } from "./background-jobs-view";
import type {
  WorkspaceSettingsController,
  WorkspaceSettingsSection,
  WorkspaceSettingsSource,
} from "@lapismd/design-core/workspace/settings";

type SettingsField = NonNullable<WorkspaceSettingsSection["fields"]>[number];

type Binding = {
  read(): unknown;
  write?(value: unknown): void;
};

const SECTION_ID = "background-jobs";

function message(cause: unknown, fallback: string): string {
  return cause instanceof Error ? cause.message : fallback;
}

/** Runner, vault, and trust. Per-job controls live on the workspace view. */
class BackgroundJobsSettingsModel {
  readonly section: WorkspaceSettingsSection = {
    id: SECTION_ID,
    title: "Background jobs",
    description: "Runner, vault, and trust for background work.",
    icon: BACKGROUND_JOBS_ICON,
    order: 102,
    fields: [],
  };
  readonly source: WorkspaceSettingsSource = {
    get: (id) => this.bindings.get(id)?.read(),
    set: (id, value) => {
      this.bindings.get(id)?.write?.(value);
    },
    subscribe: (listener) => {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    },
  };

  private snapshot: BackgroundJobSnapshot | undefined;
  private failure = "";
  private busy = false;
  private disposed = false;
  private shape = "";
  private settings: WorkspaceSettingsController | undefined;
  private readonly bindings = new Map<string, Binding>();
  private readonly listeners = new Set<(fieldId?: string) => void>();
  private stop: (() => void) | undefined;

  constructor(private readonly app: App) {
    this.publish();
  }

  attach(settings: WorkspaceSettingsController): void {
    this.settings = settings;
    const session = this.app.backgroundJobs;
    if (!session) return;
    const ref = session.on("changed", (snapshot) => {
      this.snapshot = snapshot;
      this.failure = "";
      this.publish();
    });
    this.stop = () => session.offref(ref);
    void this.refresh();
  }

  dispose(): void {
    this.disposed = true;
    this.stop?.();
    this.listeners.clear();
  }

  private blocked(): boolean {
    return !this.snapshot?.trusted || Boolean(this.snapshot?.safeMode);
  }

  private async refresh(): Promise<void> {
    const jobs = this.app.backgroundJobs;
    if (!jobs || this.disposed) return;
    try {
      this.snapshot = await jobs.call({ kind: "list" });
      this.failure = "";
    } catch (cause) {
      if (!this.disposed)
        this.failure = message(cause, "Unable to read background jobs.");
    } finally {
      if (!this.disposed) this.publish();
    }
  }

  private async approveExecution(): Promise<void> {
    try {
      await this.app.workspaceTrust.grant();
      const jobs = this.app.backgroundJobs;
      if (!jobs) return;
      this.busy = true;
      this.publish();
      this.snapshot = await jobs.call({
        kind: "fence",
        trusted: true,
        safeMode: false,
      });
      this.failure = "";
    } catch (cause) {
      this.failure = message(cause, "Unable to approve background execution.");
      this.publish();
      throw cause instanceof Error ? cause : new Error(this.failure);
    } finally {
      this.busy = false;
      if (!this.disposed) this.publish();
    }
  }

  private publish(): void {
    const next = JSON.stringify({
      runner: this.snapshot?.runnerId ?? null,
      vault: this.snapshot?.vaultId ?? null,
      trusted: this.snapshot?.trusted ?? null,
      safeMode: this.snapshot?.safeMode ?? null,
      appSafe: this.app.safeMode.active,
      failure: this.failure,
      busy: this.busy,
    });
    if (next !== this.shape) {
      this.shape = next;
      const fields = this.buildFields();
      this.section.fields = fields;
      const live = this.settings?.sections.find(
        (section) => section.id === SECTION_ID,
      );
      if (live && live !== this.section) live.fields = fields;
    }
    for (const listener of this.listeners) listener();
  }

  private buildFields(): SettingsField[] {
    this.bindings.clear();
    const fields: SettingsField[] = [];
    if (!this.app.backgroundJobs) {
      fields.push(
        this.text(
          "jobs.unavailable",
          "Status",
          () => "Background jobs are not available.",
        ),
      );
      return fields;
    }
    if (!this.snapshot) {
      fields.push(
        this.text("jobs.loading", "Status", () => "Loading background jobs…"),
      );
    } else {
      fields.push(
        this.copyable("jobs.runner", "Runner ID", () => this.snapshot?.runnerId),
        this.copyable("jobs.vault", "Vault ID", () => this.snapshot?.vaultId),
        this.text("jobs.trust", "Trust", () =>
          this.blocked()
            ? `Background work is blocked by ${this.snapshot?.safeMode ? "Safe Mode" : "workspace trust"}.`
            : "Trusted",
        ),
      );
    }
    if (this.snapshot && this.blocked() && !this.app.safeMode.active) {
      fields.push(
        this.action(
          "jobs.approve-execution",
          "Approve background execution",
          () => this.approveExecution(),
          () => this.busy,
        ),
      );
    }
    if (this.failure) {
      fields.push(this.text("jobs.failure", "Status", () => this.failure));
    }
    return fields;
  }

  private copyable(
    id: string,
    title: string,
    read: () => string | undefined,
  ): SettingsField {
    this.bindings.set(id, { read: () => read() ?? "" });
    return {
      id,
      type: "output",
      title,
      presentation: "copyable",
      copyLabel: title,
      leadingCharacters: 128,
      trailingCharacters: 0,
    };
  }

  private text(id: string, title: string, read: () => string): SettingsField {
    this.bindings.set(id, { read });
    return { id, type: "output", title, presentation: "status" };
  }

  private action(
    id: string,
    label: string,
    run: () => Promise<unknown> | undefined,
    isDisabled: () => boolean,
  ): SettingsField {
    return {
      id,
      type: "action",
      title: label,
      label,
      variant: "outline",
      isDisabled,
      run: async () => {
        await run();
      },
    };
  }
}

export function registerBackgroundJobsSettings(
  app: App,
  settings: WorkspaceSettingsController,
): () => void {
  const model = new BackgroundJobsSettingsModel(app);
  const dispose = settings.registerDefinition({
    section: model.section,
    source: model.source,
  });
  model.attach(settings);
  return () => {
    model.dispose();
    dispose();
  };
}
