<script lang="ts">
  import { untrack } from "svelte";
  import type { BackgroundJobListItem } from "./background-jobs-view";

  let { jobs: initialJobs }: { jobs: BackgroundJobListItem[] } = $props();
  let jobs = $state(
    untrack(() => initialJobs.map((job) => ({ ...job }))),
  );

  function toggle(id: string) {
    const job = jobs.find((item) => item.id === id);
    if (job) job.enabled = !job.enabled;
  }
</script>

<section class="background-jobs">
  <header>
    <h1>Background jobs</h1>
    <p>Enable the work this vault should keep running.</p>
  </header>
  <ul>
    {#each jobs as job (job.id)}
      <li class={{ "background-job--paused": !job.enabled }}>
        <label>
          <input
            type="checkbox"
            checked={job.enabled}
            aria-label={`Enable ${job.title}`}
            onchange={() => toggle(job.id)}
          />
          <span class="background-job__copy">
            <span class="background-job__title">{job.title}</span>
            <span class="background-job__description">{job.description}</span>
          </span>
          <span class="background-job__meta">
            {job.enabled ? job.schedule : "Paused"}
          </span>
        </label>
      </li>
    {/each}
  </ul>
</section>

<style>
  .background-jobs {
    --kanban-card: var(--card);
    --kanban-foreground: var(--foreground);
    --kanban-muted: var(--muted-foreground);
    --kanban-border: var(--border);

    box-sizing: border-box;
    min-height: 100%;
    padding: 1.25rem 1.5rem 2rem;
    background: var(--background);
    color: var(--kanban-foreground);
  }

  header {
    margin-bottom: 1rem;
  }

  h1 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 650;
    line-height: 1.3;
  }

  header p {
    margin: 0.25rem 0 0;
    color: var(--kanban-muted);
    font-size: 0.85rem;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    border-radius: 0.45rem;
    background: var(--kanban-card);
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

  label {
    display: grid;
    grid-template-columns: 1rem minmax(0, 1fr) auto;
    align-items: start;
    gap: 0.5rem;
    margin: 0;
    padding: 0.45rem 0.5rem 0.55rem;
    cursor: pointer;
  }

  input {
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

  input::after {
    content: "";
    width: 0.22rem;
    height: 0.4rem;
    border: solid transparent;
    border-width: 0 1.5px 1.5px 0;
    transform: rotate(40deg) translate(-0.04rem, -0.04rem);
  }

  input:checked {
    border-color: var(--primary);
    background: var(--primary);
  }

  input:checked::after {
    border-color: var(--primary-foreground);
  }

  input:focus-visible {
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

  .background-job__description {
    overflow: hidden;
    color: var(--kanban-muted);
    font-size: 0.8rem;
    line-height: 1.3;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .background-job__meta {
    color: var(--kanban-muted);
    font-size: 0.75rem;
    line-height: 1rem;
    white-space: nowrap;
  }

  .background-job--paused .background-job__title {
    color: var(--kanban-muted);
    text-decoration: line-through;
  }
</style>
