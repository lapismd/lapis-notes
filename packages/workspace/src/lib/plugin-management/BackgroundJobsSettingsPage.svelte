<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import CircleAlert from "@lucide/svelte/icons/circle-alert";
  import RefreshCw from "@lucide/svelte/icons/refresh-cw";
  import ShieldAlert from "@lucide/svelte/icons/shield-alert";
  import ShieldCheck from "@lucide/svelte/icons/shield-check";
  import ShieldOff from "@lucide/svelte/icons/shield-off";
  import * as Button from "@lapismd/design-core/shadcn/button";
  import {
    WorkspaceSettingField,
    type WorkspaceSettingsPageProps,
  } from "@lapismd/design-core/workspace/settings";
  import { onMount, untrack } from "svelte";
  import {
    backgroundJobsApproval,
    type BackgroundJobsApproval,
  } from "./background-jobs-settings";
  import "./plugin-management.css";

  let { controller, section }: WorkspaceSettingsPageProps = $props();
  const model = untrack(() => backgroundJobsApproval(controller));
  let revision = $state(0);
  let approval = $derived.by<BackgroundJobsApproval>(() => {
    revision;
    return (
      model?.approval() ?? {
        available: false,
        loaded: false,
        blocked: true,
        safeMode: false,
        canApprove: false,
        busy: false,
        failure: "",
      }
    );
  });
  let trusted = $derived(approval.loaded && !approval.blocked);
  let fields = $derived.by(() => {
    revision;
    return section.fields ?? [];
  });

  onMount(() => {
    const stop = model?.source.subscribe(() => (revision += 1));
    return () => stop?.();
  });

  async function approve() {
    try {
      await model?.approve();
    } catch {
      revision += 1;
    }
  }

  async function reload() {
    await model?.reload();
    revision += 1;
  }

  async function revoke() {
    try {
      await model?.revoke();
    } catch {
      revision += 1;
    }
  }
</script>

<section
  class="lapis-plugin-management"
  data-ui-component="lapis-plugin-management"
  data-ui-part="background-jobs"
>
  {#if approval.available}
    <section
      class="lapis-plugin-management__trust background-jobs-approval"
      data-ui-component="workspace-trust-status"
      data-ui-part="status-card"
      data-trust-state={approval.loaded
        ? trusted
          ? "trusted"
          : "untrusted"
        : "pending"}
      aria-labelledby="background-jobs-approval-title"
    >
      <div
        class="lapis-plugin-management__trust-icon"
        data-ui-part="status-icon"
        data-trust-icon={trusted ? "shield-check" : "shield-alert"}
        aria-hidden="true"
      >
        {#if trusted}
          <ShieldCheck />
        {:else}
          <ShieldAlert />
        {/if}
      </div>
      <div class="lapis-plugin-management__trust-content">
        <h1 id="background-jobs-approval-title">
          {trusted
            ? "Background execution approved"
            : "Background execution needs approval"}
        </h1>
        <p>
          {#if !approval.loaded}
            Reading the runner status.
          {:else if trusted}
            Scheduled jobs can run in this vault.
          {:else if approval.safeMode}
            Background work is blocked by Safe Mode.
          {:else}
            Background work is blocked by workspace trust.
          {/if}
        </p>
        {#if approval.canApprove}
          <Button.Root
            class="lapis-plugin-management__trust-action"
            disabled={approval.busy}
            onclick={() => void approve()}
          >
            <ShieldCheck
              class="lapis-plugin-management__icon"
              aria-hidden="true"
            />
            Approve background execution
          </Button.Root>
        {/if}
      </div>
      {#if approval.loaded || trusted}
        <div class="background-jobs-approval__aside">
          {#if approval.loaded}
            <span
              class="lapis-plugin-management__trust-badge background-jobs-approval__badge"
              data-ui-part="status-badge"
            >
              {#if trusted}
                <Check aria-hidden="true" />
                Trusted
              {:else}
                <span aria-hidden="true"></span>
                Not trusted
              {/if}
            </span>
          {/if}
          {#if trusted}
            <Button.Root
              class="lapis-plugin-management__trust-action lapis-plugin-management__trust-action--revoke"
              variant="outline"
              disabled={approval.busy}
              onclick={() => void revoke()}
            >
              <ShieldOff
                class="lapis-plugin-management__icon"
                aria-hidden="true"
              />
              Revoke
            </Button.Root>
          {/if}
        </div>
      {/if}
      {#if approval.failure}
        <footer class="background-jobs-approval__footer">
          <CircleAlert aria-hidden="true" />
          <p role="alert">{approval.failure}</p>
          <Button.Root
            size="icon-sm"
            variant="outline"
            aria-label="Refresh"
            disabled={approval.busy}
            onclick={() => void reload()}
          >
            <RefreshCw aria-hidden="true" />
          </Button.Root>
        </footer>
      {/if}
    </section>
  {/if}

  <header class="lapis-plugin-management__header">
    <div>
      <h1>Background jobs</h1>
      <p>{section.description}</p>
    </div>
  </header>

  <div class="ui-workspace-settings__schema-body">
    {#each fields as field (field.id)}
      <WorkspaceSettingField {controller} {field} />
    {/each}
  </div>
</section>

<style>
  .background-jobs-approval {
    align-items: start;
  }

  .background-jobs-approval__aside {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    align-self: center;
    justify-self: end;
    gap: 0.5rem;
  }

  .background-jobs-approval__aside :global(.lapis-plugin-management__trust-action) {
    margin-top: 0;
  }

  .background-jobs-approval__footer {
    display: flex;
    grid-column: 1 / -1;
    align-items: center;
    gap: 0.45rem;
    margin: 0.25rem -1rem -0.875rem;
    border-top: 1px solid
      color-mix(in srgb, var(--destructive, #dc2626) 32%, transparent);
    padding: 0.28rem 0.75rem;
    background: color-mix(
      in srgb,
      var(--destructive, #dc2626) 12%,
      transparent
    );
    color: var(--destructive, #dc2626);
  }

  .background-jobs-approval__footer :global(svg) {
    width: 0.9rem;
    height: 0.9rem;
    flex: none;
  }

  .background-jobs-approval__footer p {
    flex: 1;
    min-width: 0;
    margin: 0;
    color: var(--foreground);
  }

  .background-jobs-approval__footer :global(button) {
    flex: none;
    margin-inline-start: auto;
  }

  @media (max-width: 48rem) {
    .background-jobs-approval:global(.lapis-plugin-management__trust) {
      grid-template-columns: 2.5rem minmax(0, 1fr) auto;
    }
  }
</style>
