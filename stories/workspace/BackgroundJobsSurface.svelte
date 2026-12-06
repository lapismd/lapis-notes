<script lang="ts">
  import {
    App,
    MemoryAppDatabase,
    MemoryVaultAdapter,
  type BackgroundJobSnapshot,
  type BackgroundJobStatus,
  type BackgroundJobCommand,
} from "@lapis-notes/api";
  import { getWorkspaceHostBinding } from "@lapis-notes/api/workspace-host";
  import { registerPluginManagementSettings } from "@lapis-notes/workspace";
  import { WorkspaceSettingsSurface } from "@lapismd/design-core/workspace/settings";
  import { onMount, untrack } from "svelte";
  let {
    fail = false,
    network = false,
    locked = false,
    changed = false,
    several = false,
    untrusted = false,
  }: {
    fail?: boolean;
    network?: boolean;
    locked?: boolean;
    changed?: boolean;
    several?: boolean;
    untrusted?: boolean;
  } = $props();
  let lastCommand = $state("");
  function enabledJob(
    descriptor: BackgroundJobStatus["descriptor"],
    extra: Partial<BackgroundJobStatus> = {},
  ): BackgroundJobStatus {
    const job: BackgroundJobStatus = {
      pluginId: "example",
      fingerprint: "a".repeat(64),
      configuration: null,
      phase: "ready",
      runs: [],
      nextRunAt: null,
      unavailableReason: null,
      descriptor,
      ...extra,
    };
    job.configuration = {
      fingerprint: job.fingerprint,
      schedule: descriptor.schedule,
      permissions: descriptor.permissions,
      enabled: true,
      nativeNotifications: false,
    };
    return job;
  }
  function enabledJobs(): BackgroundJobStatus[] {
    return [
      enabledJob({
        id: "refresh",
        title: "Refresh saved data",
        description: "Check saved vault metadata on a schedule.",
        entry: "jobs/refresh.js",
        schedule: { kind: "interval", seconds: 300 },
        permissions: {
          metadataRead: true,
          frontmatterRead: false,
          notifications: true,
          frontmatterFields: [],
        },
      }),
      enabledJob({
        id: "digest",
        title: "Daily digest",
        description: "Summarize notes changed during the day.",
        entry: "jobs/digest.js",
        schedule: {
          kind: "daily",
          hour: 8,
          minute: 0,
          timezone: "Europe/London",
        },
        permissions: {
          metadataRead: true,
          frontmatterRead: true,
          notifications: true,
          frontmatterFields: [],
        },
      }),
      enabledJob(
        {
          id: "bank-sync",
          title: "Sync bank balances",
          description: "Read balances from the bank on a fixed interval.",
          entry: "jobs/bank-sync.js",
          schedule: { kind: "interval", seconds: 900 },
          permissions: {
            metadataRead: false,
            frontmatterRead: false,
            notifications: false,
            frontmatterFields: [],
            network: [
              {
                origin: "https://bank.example",
                methods: ["GET"],
                allowPrivateNetwork: false,
                credentials: [
                  { id: "bank", header: "authorization", prefix: "Bearer " },
                ],
              },
            ],
          },
        },
        {
          credentials: [{ id: "bank", configured: true, unavailableReason: null }],
        },
      ),
    ];
  }
  let snapshot: BackgroundJobSnapshot = {
    revision: 0,
    runnerId: "89b52d9a-2fe1-43f1-877f-09581c5533c6",
    vaultId: "6c9a720b-21d6-46fd-8326-5640693cd1fd",
    nativeNotificationsAvailable: true,
    trusted: true,
    safeMode: false,
    transfer: null,
    jobs: [
      {
        pluginId: "example",
        fingerprint: "a".repeat(64),
        configuration: null,
        phase: "paused",
        runs: [],
        nextRunAt: null,
        unavailableReason: null,
        descriptor: {
          id: "refresh",
          title: "Refresh saved data",
          description: "Check saved vault metadata on a schedule.",
          entry: "jobs/refresh.js",
          schedule: { kind: "interval", seconds: 300 },
          permissions: {
            metadataRead: true,
            frontmatterRead: false,
            notifications: true,
            frontmatterFields: [],
          },
        },
      },
    ],
  };
  untrack(() => {
    if (network) {
      snapshot.jobs[0].descriptor.permissions.network = [
        {
          origin: "https://bank.example",
          methods: ["GET", "POST"],
          allowPrivateNetwork: false,
          credentials: [
            { id: "bank", header: "authorization", prefix: "Bearer " },
          ],
        },
        {
          origin: "http://127.0.0.1:8787",
          methods: ["GET"],
          allowPrivateNetwork: true,
          credentials: [{ id: "bank", header: "x-api-key", prefix: "" }],
        },
      ];
      snapshot.jobs[0].credentials = [
        {
          id: "bank",
          configured: false,
          unavailableReason: locked
            ? "Native credential store is locked"
            : null,
        },
      ];
    }
    if (changed) {
      const job = snapshot.jobs[0];
      job.configuration = {
        fingerprint: "b".repeat(64),
        schedule: job.descriptor.schedule,
        permissions: {
          ...job.descriptor.permissions,
          network: job.descriptor.permissions.network?.slice(0, 1),
        },
        enabled: false,
        nativeNotifications: false,
      };
      job.unavailableReason =
        "Plugin changed; review its background permissions again";
      if (job.credentials) job.credentials[0].configured = true;
    }
    if (several) snapshot.jobs = enabledJobs();
    if (untrusted) snapshot.trusted = false;
  });
  const app = new App({
    version: "0.1.0-story",
    configPath: ".lapis/app.json",
    adapter: new MemoryVaultAdapter(),
    appDatabase: new MemoryAppDatabase("background-jobs-story"),
    nativeBackgroundJobs: {
      async call(command: BackgroundJobCommand) {
        if (command.kind !== "list") {
          lastCommand = JSON.stringify(
            command.kind === "storeCredential"
              ? {
                  ...command,
                  value: command.value === null ? null : "[redacted]",
                }
              : command,
          );
          if (fail)
            throw new Error(
              "The native runner is unavailable. Refresh status before retrying.",
            );
          const job =
            "jobId" in command
              ? (snapshot.jobs.find(
                  (item) =>
                    item.pluginId === command.pluginId &&
                    item.descriptor.id === command.jobId,
                ) ?? snapshot.jobs[0])
              : snapshot.jobs[0];
          if (command.kind === "storeCredential") {
            if (locked) throw new Error("Native credential store is locked");
            job.credentials = [
              {
                id: command.credentialId,
                configured: command.value !== null,
                unavailableReason: null,
              },
            ];
          }
          if (command.kind === "configure") {
            job.configuration = command.configuration;
            job.phase = command.configuration.enabled ? "ready" : "paused";
            job.unavailableReason = null;
          }
          if (command.kind === "pause" && job.configuration) {
            job.configuration.enabled = false;
            job.phase = "paused";
          }
          if (command.kind === "runNow") job.phase = "completed";
          if (command.kind === "fence") {
            snapshot.trusted = command.trusted;
            snapshot.safeMode = command.safeMode;
          }
          snapshot.revision++;
        }
        return JSON.parse(JSON.stringify(snapshot)) as BackgroundJobSnapshot;
      },
    },
  });
  const dispose = registerPluginManagementSettings(app);
  const controller = getWorkspaceHostBinding(app.workspace).controller.settings;
  controller.selectSection("background-jobs");
  controller.open();
  let ready = $state(false);
  onMount(() => {
    let disposed = false;
    void app
      .backgroundJobs!.initialize({ trusted: true, safeMode: false })
      .then(() => {
        if (!disposed) ready = true;
      });
    return () => {
      disposed = true;
      dispose();
      void (async () => {
        await app.backgroundJobs?.detach();
        await app.workspace.disposeWorkspaceHost();
        await app.metadataCache.dispose();
        await app.appDatabase.close();
      })();
    };
  });
</script>

<div class="background-jobs-story" data-ready={ready || undefined}>
  {#if ready}<WorkspaceSettingsSurface {controller} />{/if}
  <output class="sr-only" data-testid="job-command">{lastCommand}</output>
</div>

<style>
  .background-jobs-story {
    display: flex;
    height: 100%;
    min-height: 0;
    flex-direction: column;
  }

  .background-jobs-story :global([data-app-settings-root]) {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
  }
</style>
