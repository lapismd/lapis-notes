<script lang="ts">
  import {
    App,
    installApplicationCompatibility,
    MemoryAppDatabase,
    MemoryVaultAdapter,
    provideApplicationState,
    type BackgroundJobCommand,
    type BackgroundJobSnapshot,
    type BackgroundJobStatus,
  } from "@lapis-notes/api";
  import { getWorkspaceHostBinding } from "@lapis-notes/api/workspace-host";
  import { WorkspaceShell } from "@lapis-notes/workspace";
  import { registerNotesBackgroundJobs } from "../../packages/app-profile/src/background-jobs";
  import { onMount } from "svelte";

  const destinations = [
    {
      vaultName: "Field notes",
      runnerId: "9f2c1a40-7b18-4e2d-9c55-1a0e6d4b8821",
      vaultId: "vault-field",
    },
    {
      vaultName: "Archive",
      runnerId: "c31e88b2-0a44-4f91-b6d0-77a91c2e10ab",
      vaultId: "vault-archive",
    },
  ];
  const fingerprint = "a".repeat(64);
  let lastCommand = $state("");
  let snapshot: BackgroundJobSnapshot = {
    revision: 0,
    runnerId: "89b52d9a-2fe1-43f1-877f-09581c5533c6",
    vaultId: "6c9a720b-21d6-46fd-8326-5640693cd1fd",
    nativeNotificationsAvailable: true,
    trusted: true,
    safeMode: false,
    transfer: null,
    jobs: [],
  };
  function run(
    id: string,
    localDate: string,
    phase: BackgroundJobStatus["phase"],
    error: string | null = null,
    hour = 9,
  ): BackgroundJobStatus["runs"][number] {
    const startedAt = Date.parse(
      `${localDate}T${String(hour).padStart(2, "0")}:00:00Z`,
    );
    return {
      id,
      occurrence: localDate,
      localDate,
      scheduledAt: startedAt,
      startedAt,
      finishedAt: phase === "running" ? null : startedAt + 60_000,
      phase,
      error,
    };
  }
  function job(
    descriptor: BackgroundJobStatus["descriptor"],
    extra: Partial<BackgroundJobStatus> = {},
    enabled = true,
  ): BackgroundJobStatus {
    return {
      pluginId: "example",
      fingerprint,
      phase: enabled ? "ready" : "paused",
      runs: [],
      nextRunAt: null,
      unavailableReason: null,
      descriptor,
      configuration: {
        fingerprint,
        schedule: descriptor.schedule,
        permissions: {
          metadataRead: descriptor.permissions.metadataRead,
          frontmatterRead: descriptor.permissions.frontmatterRead,
          notifications: descriptor.permissions.notifications,
          frontmatterFields: [...descriptor.permissions.frontmatterFields],
        },
        enabled,
        nativeNotifications: false,
      },
      ...extra,
    };
  }
  snapshot.jobs = [
    job({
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
    }, {
      runs: [
        run(
          "11111111-1111-4111-8111-111111111111",
          "2026-12-01",
          "completed",
        ),
        run(
          "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
          "2026-12-03",
          "completed",
          null,
          7,
        ),
        run(
          "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
          "2026-12-03",
          "paused",
          null,
          8,
        ),
        run(
          "22222222-2222-4222-8222-222222222222",
          "2026-12-03",
          "failed",
          "Saved metadata could not be read.",
        ),
      ],
    }),
    job({
      id: "digest",
      title: "Daily digest",
      description: "Summarize notes changed during the day.",
      entry: "jobs/digest.js",
      schedule: { kind: "daily", hour: 8, minute: 0, timezone: "Europe/London" },
      permissions: {
        metadataRead: true,
        frontmatterRead: true,
        notifications: false,
        frontmatterFields: ["tags"],
      },
    }, {
      runs: [
        run(
          "33333333-3333-4333-8333-333333333333",
          "2026-12-04",
          "completed",
        ),
        run("44444444-4444-4444-8444-444444444444", "2026-12-05", "running"),
      ],
    }),
    job(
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
              allowPrivateNetwork: true,
              credentials: [
                { id: "bank-token", header: "authorization", prefix: "Bearer " },
              ],
            },
          ],
        },
      },
      {
        credentials: [
          { id: "bank-token", configured: false, unavailableReason: null },
        ],
        runs: [
          {
            ...run(
              "99999999-9999-4999-8999-999999999999",
              "2026-12-01",
              "ready",
            ),
            occurrence: "",
            scheduledAt: 0,
            startedAt: 0,
            finishedAt: 0,
          },
          run(
            "55555555-5555-4555-8555-555555555555",
            "2026-12-02",
            "completed",
          ),
          run(
            "66666666-6666-4666-8666-666666666666",
            "2026-12-03",
            "failed",
            "The bank returned an unexpected response.",
          ),
          run(
            "88888888-8888-4888-8888-888888888888",
            "2026-12-03",
            "transferred",
          ),
          run("77777777-7777-4777-8777-777777777777", "2026-12-04", "running"),
          run(
            "4f6a1c20-6a1e-4b5d-9c33-0a1b2c3d4e5f",
            "2026-12-05",
            "interrupted",
            "The connection closed before balances were saved.",
          ),
        ],
      },
      false,
    ),
  ];
  const layout = {
    main: {
      id: "main",
      type: "split",
      direction: "vertical",
      children: [
        {
          id: "jobs-tabs",
          type: "tabs",
          children: [
            {
              id: "background-jobs-leaf",
              type: "leaf",
              state: {
                type: "background-jobs",
                state: {},
                title: "Background jobs",
                icon: "alarm-clock-check",
              },
            },
          ],
          currentTab: 0,
        },
      ],
    },
    left: {
      id: "left",
      type: "split",
      direction: "vertical",
      children: [],
      width: "0px",
    },
    right: {
      id: "right",
      type: "split",
      direction: "vertical",
      children: [],
      width: "0px",
    },
    bottom: { id: "bottom-panel", type: "tabs", children: [], height: "0px" },
    floating: [],
    active: "background-jobs-leaf",
  };
  const app = new App({
    version: "0.1.0-story",
    configPath: ".lapis/app.json",
    adapter: new MemoryVaultAdapter({
      ".lapis/app.json": "{}",
      ".lapis/workspace.json": JSON.stringify(layout),
    }),
    appDatabase: new MemoryAppDatabase("background-jobs-view-story"),
    nativeBackgroundJobs: {
      async call(command: BackgroundJobCommand) {
        if (command.kind !== "list") {
          lastCommand = JSON.stringify(command);
          const current =
            "jobId" in command
              ? snapshot.jobs.find(
                  (item) =>
                    item.pluginId === command.pluginId &&
                    item.descriptor.id === command.jobId,
                )
              : undefined;
          if (current && command.kind === "configure") {
            current.configuration = command.configuration;
            current.phase = command.configuration.enabled ? "ready" : "paused";
            current.unavailableReason = null;
          }
          if (current && command.kind === "pause" && current.configuration) {
            current.configuration = {
              ...current.configuration,
              enabled: false,
            };
            current.phase = "paused";
          }
          if (current && command.kind === "runNow") current.phase = "completed";
          if (current && command.kind === "resolve") {
            current.runs = current.runs.map((run) =>
              run.id === command.runId
                ? { ...run, phase: "completed", error: null }
                : run,
            );
          }
          if (current && command.kind === "storeCredential") {
            current.credentials = [
              {
                id: command.credentialId,
                configured: command.value !== null,
                unavailableReason: null,
              },
            ];
          }
          if (current && command.kind === "transfer") {
            if (current.configuration)
              current.configuration = {
                ...current.configuration,
                enabled: false,
              };
            current.phase = "transferred";
          }
          snapshot.revision += 1;
        }
        return JSON.parse(JSON.stringify(snapshot)) as BackgroundJobSnapshot;
      },
    },
  });
  provideApplicationState(app);
  const disposeCompatibility = installApplicationCompatibility(app);
  const releaseBackgroundJobs = registerNotesBackgroundJobs(app, destinations);
  let ready = $state(false);

  function ownApp(node: HTMLDivElement) {
    const owned = node as HTMLDivElement & { __lapisApp?: App };
    owned.__lapisApp = app;
    return () => {
      if (owned.__lapisApp === app) delete owned.__lapisApp;
    };
  }

  onMount(() => {
    let disposed = false;
    void (async () => {
      await app.vault.load();
      await app.configuration.load();
      await app.workspace.loadLayout();
      await getWorkspaceHostBinding(app.workspace).controller.start();
      if (!disposed) ready = true;
    })();
    return () => {
      disposed = true;
      releaseBackgroundJobs();
      void (async () => {
        await app.backgroundJobs?.detach();
        await app.workspace.disposeWorkspaceHost();
        await app.metadataCache.dispose();
        await app.appDatabase.close();
        disposeCompatibility();
      })();
    };
  });
</script>

<div
  {@attach ownApp}
  class="background-jobs-view-story"
  data-testid="background-jobs-view-story"
  data-ready={ready || undefined}
>
  {#if ready}<WorkspaceShell {app} workspaceLabel="Background jobs" />{/if}
  <div class="sr-only" data-testid="job-command">{lastCommand}</div>
</div>

<style>
  .background-jobs-view-story {
    box-sizing: border-box;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    background: var(--ui-background-primary);
  }
</style>
