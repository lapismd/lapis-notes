<script lang="ts">
  import type { App, BackgroundJobTransfer } from "@lapis-notes/api";
  import { onMount } from "svelte";
  import BackgroundJobsList from "./BackgroundJobsList.svelte";
  import {
    configurationFromItem,
    listItems,
    validateJob,
    type BackgroundJobActions,
    type BackgroundJobDestination,
    type BackgroundJobListItem,
  } from "./background-jobs-model";

  let {
    app,
    destinations = [],
  }: {
    app: App;
    destinations?: BackgroundJobDestination[];
  } = $props();
  let jobs = $state<BackgroundJobListItem[]>([]);
  let error = $state("");
  let ready = $state(false);

  function session() {
    const jobsSession = app.backgroundJobs;
    if (!jobsSession) throw new Error("Background jobs are not available.");
    return jobsSession;
  }

  const actions: BackgroundJobActions = {
    async save(job) {
      const invalid = validateJob(job);
      if (invalid) throw new Error(invalid);
      await session().call({
        kind: "configure",
        pluginId: job.pluginId,
        jobId: job.jobId,
        configuration: configurationFromItem(job),
      });
    },
    async setEnabled(job, enabled) {
      if (!enabled) {
        await session().call({
          kind: "pause",
          pluginId: job.pluginId,
          jobId: job.jobId,
        });
        return;
      }
      const invalid = validateJob(job);
      if (invalid) throw new Error(invalid);
      await session().call({
        kind: "configure",
        pluginId: job.pluginId,
        jobId: job.jobId,
        configuration: configurationFromItem({ ...job, enabled: true }),
      });
    },
    async runNow(job) {
      await session().call({
        kind: "runNow",
        pluginId: job.pluginId,
        jobId: job.jobId,
      });
    },
    async acknowledge(job) {
      if (!job.interruptedRunId) throw new Error("No interrupted run to acknowledge.");
      await session().call({
        kind: "resolve",
        pluginId: job.pluginId,
        jobId: job.jobId,
        runId: job.interruptedRunId,
      });
    },
    async replaceKey(job, credentialId, value) {
      await session().call({
        kind: "storeCredential",
        pluginId: job.pluginId,
        jobId: job.jobId,
        credentialId,
        value,
      });
    },
    async removeKey(job, credentialId) {
      await session().call({
        kind: "storeCredential",
        pluginId: job.pluginId,
        jobId: job.jobId,
        credentialId,
        value: null,
      });
    },
    async release(job) {
      if (!job.destination.trim() || !job.destinationVault.trim()) return;
      await session().call({
        kind: "transfer",
        pluginId: job.pluginId,
        jobId: job.jobId,
        toRunner: job.destination,
        toVaultId: job.destinationVault,
      });
    },
    async importReceipt(receipt) {
      let parsed: BackgroundJobTransfer;
      try {
        parsed = JSON.parse(receipt) as BackgroundJobTransfer;
      } catch {
        throw new Error("Enter a valid handoff receipt.");
      }
      await session().call({ kind: "importTransfer", receipt: parsed });
    },
  };

  onMount(() => {
    const jobsSession = app.backgroundJobs;
    if (!jobsSession) {
      error = "Background jobs are not available.";
      ready = true;
      return;
    }
    const ref = jobsSession.on("changed", (snapshot) => {
      jobs = listItems(snapshot);
      ready = true;
    });
    void jobsSession.call({ kind: "list" }).catch((cause: unknown) => {
      error =
        cause instanceof Error ? cause.message : "Unable to read background jobs.";
      ready = true;
    });
    return () => jobsSession.offref(ref);
  });
</script>

{#if error}
  <p class="background-jobs-leaf__status" role="alert">{error}</p>
{:else if ready}
  <BackgroundJobsList {jobs} {destinations} {actions} />
{:else}
  <p class="background-jobs-leaf__status">Loading background jobs…</p>
{/if}

<style>
  .background-jobs-leaf__status {
    margin: 1rem;
    color: var(--muted-foreground);
  }
</style>
