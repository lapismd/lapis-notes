<script lang="ts">
  import { Button } from "@lapismd/design-core/shadcn/button";
  import * as ColumnCanvas from "@lapismd/design-core/shadcn/column-canvas";
  import { Input } from "@lapismd/design-core/shadcn/input";
  import { Label } from "@lapismd/design-core/shadcn/label";
  import { Switch } from "@lapismd/design-core/shadcn/switch";
  import ClockIcon from "@lucide/svelte/icons/clock";
  import { untrack } from "svelte";
  import type { BackgroundJobListItem } from "./background-jobs-view";

  let { jobs: initialJobs }: { jobs: BackgroundJobListItem[] } = $props();
  let jobs = $state(untrack(() => initialJobs.map((job) => ({ ...job }))));
  const canvas = ColumnCanvas.createColumnCanvasController({
    columns: {
      jobs: {
        defaultWidth: 420,
        minWidth: 280,
        maxWidth: null,
        resizable: true,
      },
      detail: {
        defaultWidth: 360,
        minWidth: 280,
        maxWidth: null,
        pathLevel: 1,
        closeable: true,
        resizable: true,
      },
    },
    initialPath: untrack(() =>
      initialJobs[0] ? [initialJobs[0].id] : [],
    ),
  });
  let draft = $state<BackgroundJobListItem | null>(
    untrack(() => (initialJobs[0] ? { ...initialJobs[0] } : null)),
  );
  let saved = $state(false);

  function scheduleLabel(job: BackgroundJobListItem) {
    if (!job.enabled) return "Paused";
    if (job.kind === "daily") return `Daily at ${job.time} ${job.timezone}`;
    return `Every ${job.minutes} minutes`;
  }

  function select(id: string) {
    const job = jobs.find((item) => item.id === id);
    canvas.select(0, id);
    draft = job ? { ...job } : null;
    saved = false;
  }

  function toggle(id: string) {
    const job = jobs.find((item) => item.id === id);
    if (!job) return;
    job.enabled = !job.enabled;
    if (draft?.id === id) draft.enabled = job.enabled;
  }

  function save() {
    if (!draft) return;
    const job = jobs.find((item) => item.id === draft.id);
    if (!job) return;
    Object.assign(job, draft);
    saved = true;
  }

  function closeDetail() {
    canvas.clear();
    draft = null;
    saved = false;
  }
</script>

<div class="background-jobs-canvas">
  <div class="background-jobs-canvas__canvas">
    <ColumnCanvas.Root
      controller={canvas}
      aria-label="Background jobs"
      compactBreakpoint={560}
    >
      <ColumnCanvas.Column id="jobs" aria-label="Job list" sticky>
        <ColumnCanvas.Header>
          <div
            data-ui-component="column-canvas"
            data-ui-part="column-header-main"
          >
            <ColumnCanvas.Title role="heading" aria-level={1}>
              <span class="background-jobs-canvas__title">
                <ClockIcon aria-hidden="true" />
                <span>Background jobs</span>
              </span>
            </ColumnCanvas.Title>
          </div>
        </ColumnCanvas.Header>
        <div class="background-jobs-canvas__pane">
          <ul>
            {#each jobs as job (job.id)}
              <li
                class={{
                  "background-job--paused": !job.enabled,
                  "background-job--selected": canvas.isSelected(0, job.id),
                }}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={job.enabled}
                    aria-label={`Enable ${job.title}`}
                    onchange={() => toggle(job.id)}
                    onclick={(event) => event.stopPropagation()}
                  />
                </label>
                <button type="button" onclick={() => select(job.id)}>
                  <span class="background-job__copy">
                    <span class="background-job__title">{job.title}</span>
                    <span class="background-job__description">
                      {job.description}
                    </span>
                  </span>
                  <span class="background-job__meta">{scheduleLabel(job)}</span>
                </button>
              </li>
            {/each}
          </ul>
        </div>
      </ColumnCanvas.Column>

      <ColumnCanvas.Column id="detail" class="background-jobs-canvas__detail">
        {#if draft}
          <article class="background-job-detail" aria-label={draft.title}>
            <header>
              <ColumnCanvas.Close onclick={closeDetail} />
              <h2>{draft.title}</h2>
              <p>{draft.description}</p>
            </header>
            <form
              onsubmit={(event) => {
                event.preventDefault();
                save();
              }}
            >
              <div class="background-job-detail__switch">
                <Label for="{draft.id}-enabled">Enabled</Label>
                <Switch id="{draft.id}-enabled" bind:checked={draft.enabled} />
              </div>
              <div class="background-job-detail__field">
                <Label for="{draft.id}-kind">Schedule</Label>
                <select id="{draft.id}-kind" bind:value={draft.kind}>
                  <option value="interval">Interval</option>
                  <option value="daily">Daily</option>
                </select>
              </div>
              {#if draft.kind === "interval"}
                <div class="background-job-detail__field">
                  <Label for="{draft.id}-minutes">Minutes</Label>
                  <Input
                    id="{draft.id}-minutes"
                    type="number"
                    min="1"
                    bind:value={draft.minutes}
                  />
                </div>
              {:else}
                <div class="background-job-detail__field">
                  <Label for="{draft.id}-time">Time</Label>
                  <Input id="{draft.id}-time" type="time" bind:value={draft.time} />
                </div>
                <div class="background-job-detail__field">
                  <Label for="{draft.id}-timezone">Time zone</Label>
                  <Input
                    id="{draft.id}-timezone"
                    bind:value={draft.timezone}
                  />
                </div>
              {/if}
              <div class="background-job-detail__actions">
                <Button type="submit">Save</Button>
                {#if saved}<p role="status">Saved</p>{/if}
              </div>
            </form>
          </article>
        {/if}
      </ColumnCanvas.Column>
    </ColumnCanvas.Root>
  </div>
</div>

<style>
  .background-jobs-canvas {
    box-sizing: border-box;
    display: flex;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  .background-jobs-canvas__canvas {
    --kanban-card: var(--card);
    --kanban-foreground: var(--foreground);
    --kanban-muted: var(--muted-foreground);
    --kanban-border: var(--border);
    --ui-column-canvas-background: var(--sidebar);
    --ui-column-canvas-padding: 0.5rem;
    --ui-column-canvas-scrollbar-gap: 0px;
    --ui-column-canvas-gap: 0px;
    --jobs-column-gap: 0.75rem;

    box-sizing: border-box;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    height: 100%;
    min-height: 0;
    overflow: hidden;
    background: var(--sidebar);
  }

  .background-jobs-canvas__canvas
    :global([data-column-id="detail"][data-ui-part="column"]) {
    margin-inline-start: var(--jobs-column-gap);
    border: 0;
    border-radius: 0;
    background: transparent;
  }

  .background-jobs-canvas__title {
    display: inline-flex;
    min-width: 0;
    align-items: center;
    gap: 0.45rem;
  }

  .background-jobs-canvas__title :global(svg) {
    width: 0.95rem;
    height: 0.95rem;
    flex: none;
    color: var(--kanban-muted);
  }

  .background-jobs-canvas__pane {
    box-sizing: border-box;
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    overflow: auto;
    padding: 0.35rem 0.7rem 1rem;
  }

  ul {
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: 1rem minmax(0, 1fr);
    align-items: start;
    gap: 0.5rem;
    border-radius: 0.45rem;
    background: var(--kanban-card);
    padding: 0.45rem 0.5rem 0.55rem;
    transition:
      background-color 140ms ease,
      box-shadow 140ms ease;
  }

  li:hover,
  li:focus-within {
    background: color-mix(in srgb, var(--primary) 8%, var(--kanban-card));
    box-shadow: inset 0 0 0 1px
      color-mix(in srgb, var(--primary) 12%, transparent);
  }

  .background-job--selected {
    background: color-mix(in srgb, var(--primary) 13%, var(--kanban-card));
    box-shadow:
      inset 1px 0 color-mix(in srgb, var(--primary) 30%, transparent),
      inset -1px 0 color-mix(in srgb, var(--primary) 30%, transparent);
  }

  input[type="checkbox"] {
    width: 1rem;
    height: 1rem;
    margin: 0.1rem 0 0;
    appearance: none;
    display: grid;
    place-content: center;
    border: 1.5px solid var(--kanban-border);
    border-radius: 0.32rem;
    background: transparent;
    cursor: pointer;
  }

  input[type="checkbox"]::after {
    content: "";
    width: 0.22rem;
    height: 0.4rem;
    border: solid transparent;
    border-width: 0 1.5px 1.5px 0;
    transform: rotate(40deg) translate(-0.04rem, -0.04rem);
  }

  input[type="checkbox"]:checked {
    border-color: var(--primary);
    background: var(--primary);
  }

  input[type="checkbox"]:checked::after {
    border-color: var(--primary-foreground);
  }

  input[type="checkbox"]:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }

  li > button {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 0.5rem;
    width: 100%;
    margin: 0;
    border: 0;
    background: transparent;
    padding: 0;
    color: inherit;
    text-align: start;
    cursor: pointer;
  }

  li > button:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }

  .background-job__copy {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.1rem;
  }

  .background-job__title {
    overflow: hidden;
    color: var(--kanban-foreground);
    font-size: 0.92rem;
    font-weight: 650;
    line-height: 1rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .background-job__description,
  .background-job__meta {
    overflow: hidden;
    color: var(--kanban-muted);
    font-size: 0.8rem;
    line-height: 1.3;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .background-job__meta {
    font-size: 0.75rem;
    line-height: 1rem;
  }

  .background-job--paused .background-job__title {
    color: var(--kanban-muted);
    text-decoration: line-through;
  }

  .background-job-detail {
    box-sizing: border-box;
    display: flex;
    min-width: 0;
    min-height: 100%;
    flex: 1 1 auto;
    flex-direction: column;
    overflow: auto;
    border: 1px solid color-mix(in srgb, var(--foreground) 14%, var(--border));
    border-radius: calc(var(--radius, 0.625rem) + 0.2rem);
    background: var(--muted);
    color: var(--foreground);
    box-shadow:
      0 1px 3px color-mix(in srgb, var(--foreground) 12%, transparent),
      0 8px 24px color-mix(in srgb, var(--foreground) 10%, transparent);
  }

  .background-job-detail header,
  form {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    padding: 0.85rem 0.95rem 1rem;
  }

  form {
    padding-top: 0;
  }

  h2 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 750;
    line-height: 1.3;
  }

  header p,
  .background-job-detail__actions p {
    margin: 0;
    color: var(--muted-foreground);
    font-size: 0.85rem;
  }

  .background-job-detail__switch,
  .background-job-detail__field,
  .background-job-detail__actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .background-job-detail__field {
    align-items: stretch;
    flex-direction: column;
    gap: 0.35rem;
  }

  select {
    box-sizing: border-box;
    width: 100%;
    height: 2.25rem;
    border: 1px solid var(--border);
    border-radius: var(--radius, 0.5rem);
    background: var(--background);
    color: var(--foreground);
    padding: 0 0.7rem;
  }

  select:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }
</style>
