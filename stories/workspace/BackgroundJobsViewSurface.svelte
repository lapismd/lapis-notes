<script lang="ts">
  import {
    App,
    installApplicationCompatibility,
    MemoryAppDatabase,
    MemoryVaultAdapter,
    provideApplicationState,
  } from "@lapis-notes/api";
  import { getWorkspaceHostBinding } from "@lapis-notes/api/workspace-host";
  import {
    BackgroundJobsView,
    WorkspaceShell,
    type BackgroundJobListItem,
  } from "@lapis-notes/workspace";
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
  const jobs: BackgroundJobListItem[] = [
    {
      id: "refresh",
      title: "Refresh saved data",
      description: "Check saved vault metadata on a schedule.",
      enabled: true,
      phase: "idle",
      kind: "interval",
      seconds: 300,
      time: "08:00",
      timezone: "Europe/London",
      metadataRead: true,
      notifications: true,
      nativeNotifications: false,
      systemAlertsAvailable: true,
      fields: [],
      network: [],
      credentials: [],
      credentialDrafts: {},
      nextRun: "In 4 minutes",
      lastRun: "Today at 09:00 · succeeded",
      destination: "",
      destinationVault: "",
    },
    {
      id: "digest",
      title: "Daily digest",
      description: "Summarize notes changed during the day.",
      enabled: true,
      phase: "idle",
      kind: "daily",
      seconds: 86400,
      time: "08:00",
      timezone: "Europe/London",
      frontmatterRead: true,
      fields: [{ name: "tags", enabled: true }],
      network: [],
      credentials: [],
      credentialDrafts: {},
      destination: "",
      destinationVault: "",
    },
    {
      id: "bank-sync",
      title: "Sync bank balances",
      description: "Read balances from the bank on a fixed interval.",
      enabled: false,
      phase: "paused",
      kind: "interval",
      seconds: 900,
      time: "08:00",
      timezone: "Europe/London",
      fields: [],
      network: [
        {
          origin: "https://bank.example",
          methods: ["GET"],
          allowPrivateNetwork: true,
          approved: false,
          privateNetwork: false,
          credentialId: "bank-token",
          header: "Authorization",
          sendCredential: false,
        },
      ],
      credentials: [{ id: "bank-token", configured: false }],
      credentialDrafts: {},
      lastRun: "Yesterday · interrupted",
      lastError: "The connection closed before balances were saved.",
      interrupted: true,
      destination: "",
      destinationVault: "",
    },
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
                icon: "clock",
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
  });
  provideApplicationState(app);
  const disposeCompatibility = installApplicationCompatibility(app);
  app.workspace.registerView(
    "background-jobs",
    (leaf) => new BackgroundJobsView(leaf, jobs, destinations),
  );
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
      void (async () => {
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
