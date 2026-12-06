<script lang="ts">
  import { InlineOptionPicker } from "@lapismd/design-core/forms";
  import {
    QuantityInput,
    secondsUnits,
  } from "@lapismd/design-core/forms/quantity-input";
  import { Button } from "@lapismd/design-core/shadcn/button";
  import * as Collapsible from "@lapismd/design-core/shadcn/collapsible";
  import * as ColumnCanvas from "@lapismd/design-core/shadcn/column-canvas";
  import * as CommandView from "@lapismd/design-core/shadcn/command-view";
  import * as Field from "@lapismd/design-core/shadcn/field";
  import { Input } from "@lapismd/design-core/shadcn/input";
  import * as Popover from "@lapismd/design-core/shadcn/popover";
  import * as ScrollArea from "@lapismd/design-core/shadcn/scroll-area";
  import { Switch } from "@lapismd/design-core/shadcn/switch";
  import {
    TagList,
    type TagListItem,
  } from "@lapismd/design-core/shadcn/tag-list";
  import { Textarea } from "@lapismd/design-core/shadcn/textarea";
  import * as Tooltip from "@lapismd/design-core/shadcn/tooltip";
  import ArrowRightLeftIcon from "@lucide/svelte/icons/arrow-right-left";
  import BanIcon from "@lucide/svelte/icons/ban";
  import CalendarIcon from "@lucide/svelte/icons/calendar";
  import CheckIcon from "@lucide/svelte/icons/check";
  import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
  import ChevronsDownUpIcon from "@lucide/svelte/icons/chevrons-down-up";
  import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
  import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
  import CircleIcon from "@lucide/svelte/icons/circle";
  import CircleXIcon from "@lucide/svelte/icons/circle-x";
  import AlarmClockCheckIcon from "@lucide/svelte/icons/alarm-clock-check";
  import ClockIcon from "@lucide/svelte/icons/clock";
  import FlagIcon from "@lucide/svelte/icons/flag";
  import HashIcon from "@lucide/svelte/icons/hash";
  import HistoryIcon from "@lucide/svelte/icons/history";
  import ListFilterIcon from "@lucide/svelte/icons/list-filter";
  import PauseIcon from "@lucide/svelte/icons/pause";
  import PlayIcon from "@lucide/svelte/icons/play";
  import RefreshCwIcon from "@lucide/svelte/icons/refresh-cw";
  import RepeatIcon from "@lucide/svelte/icons/repeat";
  import SquareCheckIcon from "@lucide/svelte/icons/square-check";
  import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert";
  import ServerIcon from "@lucide/svelte/icons/server";
  import TimerIcon from "@lucide/svelte/icons/timer";
  import { CopyButton } from "@lapis-notes/api/copy-button";
  import { tick, untrack } from "svelte";
  import type {
    BackgroundJobActions,
    BackgroundJobDestination,
    BackgroundJobListItem,
    BackgroundJobRunRecord,
  } from "./background-jobs-model";

  const scheduleOptions = [
    { value: "interval", label: "Fixed interval", icon: TimerIcon },
    { value: "daily", label: "Daily", icon: CalendarIcon },
  ];

  let {
    jobs: initialJobs,
    destinations = [],
    actions,
  }: {
    jobs: BackgroundJobListItem[];
    destinations?: BackgroundJobDestination[];
    actions: BackgroundJobActions;
  } = $props();
  const jobs = $derived(initialJobs.map((job) => clone(job)));
  const canvas = ColumnCanvas.createColumnCanvasController({
    columns: {
      jobs: {
        defaultWidth: 280,
        minWidth: 240,
        maxWidth: 320,
        resizable: true,
      },
      detail: {
        defaultWidth: 520,
        minWidth: 360,
        maxWidth: null,
        pathLevel: 1,
        closeable: true,
        resizable: true,
      },
      runs: {
        defaultWidth: 320,
        minWidth: 240,
        maxWidth: null,
        pathLevel: 2,
        collapsible: true,
        closeable: true,
        closed: true,
        resizable: true,
      },
    },
    initialPath: untrack(() => (initialJobs[0] ? [initialJobs[0].id] : [])),
  });
  let draft = $state<BackgroundJobListItem | null>(
    untrack(() => (initialJobs[0] ? clone(initialJobs[0]) : null)),
  );
  let notice = $state("");
  let receipt = $state("");
  let expandedDates = $state<Record<string, boolean>>(
    untrack(() => {
      const dates: Record<string, boolean> = {};
      for (const job of initialJobs) {
        for (const run of job.runs) {
          dates[run.localDate.trim() || "unknown"] = true;
        }
      }
      return dates;
    }),
  );
  let expandedRuns = $state<Record<string, boolean>>({});
  let includedStatuses = $state<string[]>([]);
  let excludedStatuses = $state<string[]>([]);
  let intervalValue = $state(
    untrack(() => String(initialJobs[0]?.seconds ?? "")),
  );

  function clone(job: BackgroundJobListItem): BackgroundJobListItem {
    return {
      ...job,
      fields: job.fields.map((field) => ({ ...field })),
      network: job.network.map((grant) => ({
        ...grant,
        methods: [...grant.methods],
      })),
      credentials: job.credentials.map((credential) => ({ ...credential })),
      credentialDrafts: { ...job.credentialDrafts },
      runs: job.runs.map((run) => ({ ...run })),
    };
  }

  function intervalPhrase(totalSeconds: number) {
    const seconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remaining = seconds % 60;
    const parts: string[] = [];
    if (hours) parts.push(hours === 1 ? "1 hour" : `${hours} hours`);
    if (minutes) parts.push(minutes === 1 ? "1 minute" : `${minutes} minutes`);
    if (remaining || parts.length === 0) {
      parts.push(remaining === 1 ? "1 second" : `${remaining} seconds`);
    }
    return `Every ${parts.join(" ")}`;
  }

  function scheduleLabel(job: BackgroundJobListItem) {
    if (!job.enabled) return "Paused";
    if (job.kind === "daily") return `Daily at ${job.time}`;
    return intervalPhrase(job.seconds);
  }

  function compactDuration(totalSeconds: number) {
    const seconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remaining = seconds % 60;
    const parts: string[] = [];
    if (hours) parts.push(`${hours}h`);
    if (minutes) parts.push(`${minutes}m`);
    if (remaining || parts.length === 0) parts.push(`${remaining}s`);
    return parts.join(" ");
  }

  function scheduleValue(job: BackgroundJobListItem) {
    if (!job.enabled) return "Paused";
    if (job.kind === "daily") return job.time;
    return compactDuration(job.seconds);
  }

  function phaseTone(
    phase: string,
  ): "neutral" | "accent" | "success" | "warning" | "danger" {
    if (phase === "ready" || phase === "completed") return "success";
    if (phase === "paused" || phase === "interrupted") return "warning";
    if (phase === "failed") return "danger";
    if (phase === "running" || phase === "transferred") return "accent";
    return "neutral";
  }

  function jobTags(job: BackgroundJobListItem): TagListItem[] {
    return [
      {
        id: `${job.id}-schedule`,
        label: job.kind === "daily" ? "Daily" : "Interval",
        icon: job.kind === "daily" ? CalendarIcon : TimerIcon,
        tone: job.kind === "daily" ? "accent" : "neutral",
      },
      {
        id: `${job.id}-phase`,
        label: job.phase,
        icon:
          job.phase === "paused"
            ? PauseIcon
            : job.phase === "transferred"
              ? ArrowRightLeftIcon
              : CircleIcon,
        tone: phaseTone(job.phase),
      },
    ];
  }

  function currentJob() {
    return jobs.find((job) => job.id === draft?.id);
  }

  function select(id: string) {
    const job = jobs.find((item) => item.id === id);
    canvas.select(0, id);
    draft = job ? clone(job) : null;
    if (job) seedOpenDates(job.runs);
    intervalValue = job ? String(job.seconds) : "";
    notice = "";
  }

  function setSchedule(kind: string) {
    if (!draft || (kind !== "interval" && kind !== "daily")) return;
    draft.kind = kind;
    if (kind === "interval") intervalValue = String(draft.seconds);
  }

  function setInterval(canonical: string) {
    intervalValue = canonical;
    const next = Number(canonical);
    if (draft && Number.isSafeInteger(next)) draft.seconds = next;
  }

  function failure(cause: unknown): string {
    return cause instanceof Error
      ? cause.message
      : "Background job control failed.";
  }

  async function adoptServerStatus() {
    await tick();
    const current = draft;
    if (!current) return;
    const updated = jobs.find((job) => job.id === current.id);
    if (!updated) return;
    current.enabled = updated.enabled;
    current.phase = updated.phase;
    current.lastRun = updated.lastRun;
    current.lastError = updated.lastError;
    current.nextRun = updated.nextRun;
    current.interrupted = updated.interrupted;
    current.interruptedRunId = updated.interruptedRunId;
    current.runs = updated.runs.map((run) => ({ ...run }));
    seedOpenDates(current.runs);
    current.unavailableReason = updated.unavailableReason;
    current.credentials = updated.credentials.map((credential) => ({
      ...credential,
    }));
  }

  async function toggle(id: string) {
    const job = jobs.find((item) => item.id === id);
    if (!job) return;
    try {
      await actions.setEnabled(job, !job.enabled);
      await adoptServerStatus();
    } catch (cause) {
      notice = failure(cause);
    }
  }

  async function save() {
    if (!draft) return;
    try {
      await actions.save(clone(draft));
      notice = "Saved";
      await adoptServerStatus();
    } catch (cause) {
      notice = failure(cause);
    }
  }

  async function runNow() {
    const job = currentJob();
    if (!draft || !job || !draft.enabled) return;
    try {
      await actions.runNow(job);
      notice = "Run requested";
      await adoptServerStatus();
    } catch (cause) {
      notice = failure(cause);
    }
  }

  async function acknowledge() {
    const job = currentJob();
    if (!draft || !job) return;
    try {
      await actions.acknowledge(job);
      notice = "Interrupted run acknowledged";
      await adoptServerStatus();
    } catch (cause) {
      notice = failure(cause);
    }
  }

  async function replaceKey(id: string) {
    if (!draft) return;
    const value = draft.credentialDrafts[id] ?? "";
    if (!value) return;
    draft.credentialDrafts[id] = "";
    try {
      await actions.replaceKey(draft, id, value);
      notice = "Key replaced";
      await adoptServerStatus();
    } catch (cause) {
      notice = failure(cause);
    }
  }

  async function removeKey(id: string) {
    if (!draft) return;
    try {
      await actions.removeKey(draft, id);
      notice = "Key removed";
      await adoptServerStatus();
    } catch (cause) {
      notice = failure(cause);
    }
  }

  function chooseDestination(destination: BackgroundJobDestination) {
    if (!draft) return;
    draft.destination = destination.runnerId;
    draft.destinationVault = destination.vaultId;
  }

  async function release() {
    if (!draft) return;
    if (!draft.destination.trim() || !draft.destinationVault.trim()) return;
    try {
      await actions.release(clone(draft));
      notice = "Released to the destination. This job stays paused here.";
      await adoptServerStatus();
    } catch (cause) {
      notice = failure(cause);
    }
  }

  async function importReceipt() {
    if (!receipt.trim()) return;
    const submitted = receipt;
    receipt = "";
    try {
      await actions.importReceipt(submitted);
      notice = "Imported as a paused job";
      await adoptServerStatus();
    } catch (cause) {
      receipt = submitted;
      notice = failure(cause);
    }
  }

  function closeDetail() {
    canvas.clear();
    draft = null;
    notice = "";
  }

  function showRuns() {
    if (canvas.pathAt(1) !== "runs") canvas.select(1, "runs");
    if (canvas.isClosed("runs")) canvas.open("runs");
  }

  function toggleStatusFilter(phase: string) {
    if (
      includedStatuses.includes(phase) ||
      excludedStatuses.includes(phase)
    ) {
      includedStatuses = includedStatuses.filter((item) => item !== phase);
      excludedStatuses = excludedStatuses.filter((item) => item !== phase);
      return;
    }
    includedStatuses = [...includedStatuses, phase];
  }

  function invertStatusFilter(phase: string) {
    if (excludedStatuses.includes(phase)) {
      excludedStatuses = excludedStatuses.filter((item) => item !== phase);
      return;
    }
    includedStatuses = includedStatuses.filter((item) => item !== phase);
    excludedStatuses = [...excludedStatuses, phase];
  }

  function keepRun(run: BackgroundJobRunRecord) {
    const phase = run.phase.trim() || "unknown";
    if (excludedStatuses.includes(phase)) return false;
    if (includedStatuses.length === 0) return true;
    return includedStatuses.includes(phase);
  }

  function visibleRuns(runs: BackgroundJobRunRecord[]) {
    if (includedStatuses.length === 0 && excludedStatuses.length === 0) {
      return runs;
    }
    return runs.filter(keepRun);
  }

  const phaseOrder = [
    "failed",
    "interrupted",
    "running",
    "paused",
    "ready",
    "transferred",
    "completed",
  ];

  function knownTime(value: number | null | undefined): number | null {
    return typeof value === "number" && value >= 1_000_000_000_000 ? value : null;
  }

  function phaseLabel(phase: string) {
    const label = phase.trim();
    if (!label) return "Unknown";
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  function presentText(value: string | undefined) {
    const text = value?.trim();
    return text ? text : "Unavailable";
  }

  function dateHeading(localDate: string) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(localDate);
    if (!match) return localDate.trim() || "Unknown date";
    return new Date(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3]),
    ).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function runTime(value: number | null) {
    if (value == null) return "Unknown time";
    return new Date(value).toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function runStamp(value: number | null) {
    if (value == null) return "Unavailable";
    return new Date(value).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function runInstant(value: number | null) {
    return value == null ? undefined : new Date(value).toISOString();
  }

  function formatDuration(milliseconds: number) {
    const seconds = Math.max(0, Math.round(milliseconds / 1000));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remaining = seconds % 60;
    if (hours) return minutes ? `${hours}h ${minutes}m` : `${hours}h`;
    if (minutes) return remaining ? `${minutes}m ${remaining}s` : `${minutes}m`;
    return `${remaining}s`;
  }

  function runDuration(run: BackgroundJobRunRecord) {
    const started = knownTime(run.startedAt);
    if (started == null) return null;
    const finished = knownTime(run.finishedAt);
    const end = finished ?? (run.finishedAt == null ? Date.now() : null);
    if (end == null || end < started) return null;
    return formatDuration(end - started);
  }

  function phaseIcon(phase: string) {
    if (phase === "completed") return CheckIcon;
    if (phase === "failed") return CircleXIcon;
    if (phase === "running") return RefreshCwIcon;
    if (phase === "paused") return PauseIcon;
    if (phase === "interrupted") return CircleAlertIcon;
    if (phase === "transferred") return ArrowRightLeftIcon;
    if (phase === "ready") return CircleIcon;
    return CircleAlertIcon;
  }

  function runTags(run: BackgroundJobRunRecord): TagListItem[] {
    const phase = run.phase.trim() || "unknown";
    const tags: TagListItem[] = [
      {
        id: `${run.id}-phase`,
        label: phaseLabel(phase),
        icon: phaseIcon(phase),
        tone: phaseTone(phase),
        tooltip: phaseLabel(phase),
      },
    ];
    const duration = runDuration(run);
    if (duration) {
      tags.push({
        id: `${run.id}-duration`,
        label: duration,
        icon: TimerIcon,
        tone: "neutral",
        tooltip: `Duration ${duration}`,
      });
    }
    return tags;
  }

  function dateCountTags(
    date: string,
    runs: BackgroundJobRunRecord[],
  ): TagListItem[] {
    return phaseCounts(runs).map((item) => ({
      id: `${date}-${item.phase}`,
      label: String(item.count),
      icon: phaseIcon(item.phase),
      tone: phaseTone(item.phase),
      tooltip: `${item.count} ${phaseLabel(item.phase).toLowerCase()}`,
    }));
  }

  function runMoment(run: BackgroundJobRunRecord) {
    const finished = knownTime(run.finishedAt);
    if (finished != null) return { label: "Finished", value: finished };
    const started = knownTime(run.startedAt);
    if (started != null) return { label: "Started", value: started };
    return { label: "Scheduled", value: knownTime(run.scheduledAt) };
  }

  function shortRunId(id: string) {
    const compact = id.replace(/-/g, "");
    return compact.length >= 6 ? compact.slice(0, 6) : id || "Unavailable";
  }

  function groupedRuns(runs: BackgroundJobRunRecord[]) {
    const groups: {
      date: string;
      runs: BackgroundJobRunRecord[];
    }[] = [];
    for (const run of [...runs].reverse()) {
      const date = run.localDate.trim() || "unknown";
      const current = groups.at(-1);
      if (current?.date === date) current.runs.push(run);
      else groups.push({ date, runs: [run] });
    }
    return groups;
  }

  function phaseCounts(runs: BackgroundJobRunRecord[]) {
    const counts: { phase: string; count: number }[] = [];
    for (const run of runs) {
      const phase = run.phase.trim() || "unknown";
      const current = counts.find((item) => item.phase === phase);
      if (current) current.count += 1;
      else counts.push({ phase, count: 1 });
    }
    return counts.sort((left, right) => {
      const leftIndex = phaseOrder.indexOf(left.phase);
      const rightIndex = phaseOrder.indexOf(right.phase);
      return (leftIndex < 0 ? phaseOrder.length : leftIndex) -
        (rightIndex < 0 ? phaseOrder.length : rightIndex);
    });
  }

  function seedOpenDates(runs: { localDate: string }[]) {
    for (const run of runs) {
      const date = run.localDate.trim() || "unknown";
      if (expandedDates[date] === undefined) expandedDates[date] = true;
    }
  }

  function dateOpen(date: string) {
    return expandedDates[date] ?? true;
  }

  function visibleDateGroups() {
    if (!draft) return [];
    return groupedRuns(visibleRuns(draft.runs));
  }

  function allRunsOpen() {
    const groups = visibleDateGroups();
    return groups.length > 0 && groups.every((group) => dateOpen(group.date));
  }

  function toggleAllRuns() {
    const groups = visibleDateGroups();
    if (groups.length === 0) return;
    const nextOpen = !allRunsOpen();
    for (const group of groups) expandedDates[group.date] = nextOpen;
  }

  function runOpen(run: BackgroundJobRunRecord) {
    return expandedRuns[run.id] ?? Boolean(run.error?.trim());
  }

</script>

{#snippet phaseChip(phase: string)}
  <span class="background-job__chip" data-phase={phase}>
    {#if phase === "paused"}
      <PauseIcon aria-hidden="true" />
    {:else if phase === "transferred"}
      <ArrowRightLeftIcon aria-hidden="true" />
    {:else}
      <CircleIcon aria-hidden="true" />
    {/if}
    {phase}
  </span>
{/snippet}

{#snippet phaseMark(phase: string)}
  {#if phase === "completed"}
    <CheckIcon aria-hidden="true" />
  {:else if phase === "failed"}
    <CircleXIcon aria-hidden="true" />
  {:else if phase === "running"}
    <RefreshCwIcon aria-hidden="true" />
  {:else if phase === "paused"}
    <PauseIcon aria-hidden="true" />
  {:else if phase === "interrupted"}
    <CircleAlertIcon aria-hidden="true" />
  {:else if phase === "transferred"}
    <ArrowRightLeftIcon aria-hidden="true" />
  {:else if phase === "ready"}
    <CircleIcon aria-hidden="true" />
  {:else}
    <CircleAlertIcon aria-hidden="true" />
  {/if}
{/snippet}

{#snippet runCard(run: BackgroundJobRunRecord)}
  {@const moment = runMoment(run)}
  {@const open = runOpen(run)}
  <article class="job-run-card" data-phase={run.phase || "unknown"}>
    <div class="job-run-card__summary">
      <button
        type="button"
        class="job-run-card__toggle"
        aria-expanded={open}
        onclick={() => {
          expandedRuns[run.id] = !open;
        }}
      >
        <span class="job-run-card__when">
          <time datetime={runInstant(moment.value)}>{runTime(moment.value)}</time>
          <span>{moment.label}</span>
          <span class="job-run-card__id">#{shortRunId(run.id)}</span>
        </span>
      </button>
      <div class="job-run-card__tags">
        <TagList tags={runTags(run)} label="Run status" size="sm" />
      </div>
      <button
        type="button"
        class="job-run-card__expand"
        aria-expanded={open}
        aria-label={open ? "Collapse run" : "Expand run"}
        onclick={() => {
          expandedRuns[run.id] = !open;
        }}
      >
        <span class="job-run-card__chevron" data-open={open || undefined}>
          <ChevronDownIcon aria-hidden="true" />
        </span>
      </button>
    </div>
    {#if open}
      {#if run.error?.trim()}
        <p class="job-run-card__error">
          <TriangleAlertIcon aria-hidden="true" />
          <span>{run.error}</span>
        </p>
      {/if}
      <dl class="job-run-card__facts">
        <div class="job-run-card__fact">
          <dt>
            <HashIcon aria-hidden="true" />
            <span>Run ID</span>
          </dt>
          <dd>
            {#if run.id.trim()}
              <CopyButton
                type="button"
                class="job-run-id"
                content={run.id}
                variant="ghost"
                size="xs"
                aria-label="Copy run ID"
                tooltip="Copy run ID"
              >
                <span>#{shortRunId(run.id)}</span>
              </CopyButton>
            {:else}
              Unavailable
            {/if}
          </dd>
        </div>
        <div class="job-run-card__fact">
          <dt>
            <CalendarIcon aria-hidden="true" />
            <span>Occurrence</span>
          </dt>
          <dd>{presentText(run.occurrence)}</dd>
        </div>
        <div class="job-run-card__fact">
          <dt>
            <ClockIcon aria-hidden="true" />
            <span>Scheduled at</span>
          </dt>
          <dd>
            <time datetime={runInstant(knownTime(run.scheduledAt))}>
              {runStamp(knownTime(run.scheduledAt))}
            </time>
          </dd>
        </div>
        <div class="job-run-card__fact">
          <dt>
            <PlayIcon aria-hidden="true" />
            <span>Started at</span>
          </dt>
          <dd>
            <time datetime={runInstant(knownTime(run.startedAt))}>
              {runStamp(knownTime(run.startedAt))}
            </time>
          </dd>
        </div>
        <div class="job-run-card__fact">
          <dt>
            <FlagIcon aria-hidden="true" />
            <span>Finished at</span>
          </dt>
          <dd>
            {#if run.finishedAt == null}
              Still running
            {:else}
              <time datetime={runInstant(knownTime(run.finishedAt))}>
                {runStamp(knownTime(run.finishedAt))}
              </time>
            {/if}
          </dd>
        </div>
      </dl>
    {/if}
  </article>
{/snippet}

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
                <AlarmClockCheckIcon aria-hidden="true" />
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
                <button
                  type="button"
                  class="background-job__hit"
                  aria-label={job.title}
                  onclick={() => select(job.id)}
                ></button>
                <span class="job-checkbox">
                  <input
                    type="checkbox"
                    checked={job.enabled}
                    aria-label={`Enable ${job.title}`}
                    onchange={() => {
                      select(job.id);
                      toggle(job.id);
                    }}
                  />
                </span>
                <span class="background-job__title">{job.title}</span>
                <span class="background-job__flag">
                  {#if job.enabled && job.kind === "daily"}
                    <CalendarIcon aria-hidden="true" />
                  {:else if job.enabled}
                    <RepeatIcon aria-hidden="true" />
                  {/if}
                  <span class="background-job__flag-value">{scheduleValue(job)}</span>
                  {#if job.enabled}
                    <span class="background-job__flag-full">{scheduleLabel(job)}</span>
                  {/if}
                </span>
                <div class="background-job__chips">
                  <TagList tags={jobTags(job)} label={`${job.title} status`} />
                </div>
                {#if canvas.isSelected(0, job.id)}
                  <span class="background-job__open" aria-hidden="true"></span>
                {/if}
              </li>
            {/each}
          </ul>
        </div>
      </ColumnCanvas.Column>

      <ColumnCanvas.Column id="detail" class="background-jobs-canvas__detail">
        {#if draft}
          {@const job = draft}
          <article class="job-detail" aria-label={draft.title}>
            <header>
              <Tooltip.Provider>
                <div class="job-detail__top">
                  <Tooltip.Root>
                    <Tooltip.Trigger>
                      {#snippet child({ props })}
                        <ColumnCanvas.Close
                          {...props}
                          class="job-detail__icon"
                          title=""
                          onclick={closeDetail}
                        />
                      {/snippet}
                    </Tooltip.Trigger>
                    <Tooltip.Content side="bottom">Close</Tooltip.Content>
                  </Tooltip.Root>
                  <div class="job-detail__top-actions">
                    <Tooltip.Root>
                      <Tooltip.Trigger>
                        {#snippet child({ props })}
                          <Button
                            {...props}
                            type="button"
                            variant="ghost"
                            size="icon"
                            class="job-detail__icon"
                            aria-label="View runs"
                            aria-pressed={canvas.isColumnVisible("runs")}
                            onclick={showRuns}
                          >
                            <HistoryIcon aria-hidden="true" />
                          </Button>
                        {/snippet}
                      </Tooltip.Trigger>
                      <Tooltip.Content side="bottom">View runs</Tooltip.Content>
                    </Tooltip.Root>
                    <Tooltip.Root>
                      <Tooltip.Trigger>
                        {#snippet child({ props })}
                          <span class="job-detail__tip" {...props}>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              class="job-detail__icon"
                              aria-label="Run now"
                              disabled={!job.enabled}
                              onclick={runNow}
                            >
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M8 5v14l11-7z" fill="currentColor" />
                              </svg>
                            </Button>
                          </span>
                        {/snippet}
                      </Tooltip.Trigger>
                      <Tooltip.Content side="bottom">Run now</Tooltip.Content>
                    </Tooltip.Root>
                  </div>
                </div>
              </Tooltip.Provider>
              <div class="job-detail__title-row">
                <span class="job-checkbox" data-size="md">
                  <input
                    type="checkbox"
                    checked={draft.enabled}
                    aria-label={`Mark ${draft.title} enabled`}
                    onchange={() => toggle(job.id)}
                  />
                </span>
                <div class="job-detail__heading">
                  <h2 class={{ "job-detail__title--paused": !draft.enabled }}>
                    {draft.title}
                  </h2>
                  <p>{draft.description}</p>
                </div>
              </div>
              <div class="job-detail__chips">
                {@render phaseChip(draft.phase)}
                <span class="job-detail__kind" data-kind={draft.kind}>
                  <InlineOptionPicker
                    value={draft.kind}
                    options={scheduleOptions}
                    ariaLabel="Schedule"
                    onChange={setSchedule}
                  />
                </span>
                {#if draft.kind === "interval"}
                  <Popover.Root>
                    <Popover.Trigger
                      type="button"
                      class="job-interval-chip"
                      aria-label={`Interval: ${intervalPhrase(draft.seconds)}`}
                    >
                      <RepeatIcon aria-hidden="true" />
                      <span>{intervalPhrase(draft.seconds)}</span>
                    </Popover.Trigger>
                    <Popover.Content
                      align="start"
                      sideOffset={6}
                      class="job-interval-popover"
                      aria-label="Interval in seconds"
                      onpointerdown={(event) => event.stopPropagation()}
                    >
                      <QuantityInput
                        id="{draft.id}-seconds"
                        label="Interval in seconds"
                        value={intervalValue}
                        units={secondsUnits}
                        preferredUnit="sec"
                        min={1}
                        max={86400}
                        sliderMax={3600}
                        slider
                        density="compact"
                        layout="control"
                        onValueChange={setInterval}
                      />
                    </Popover.Content>
                  </Popover.Root>
                {/if}
              </div>
            </header>
            <div class="job-detail__body">
              <div class="job-detail__scroll">
              <ScrollArea.Root
                scrollStrategy="styled"
                orientation="vertical"
                aria-label="Job settings"
              >
              <form
                class="job-detail__scroll-content"
                onsubmit={(event) => {
                  event.preventDefault();
                  save();
                }}
              >
                {#if draft.kind === "daily"}
                  <section>
                    <h3>Schedule</h3>
                    <div class="job-detail__section-body">
                    <Field.Field>
                      <Field.Label for="{draft.id}-time">Daily time</Field.Label>
                      <Input
                        id="{draft.id}-time"
                        class="job-schedule-field"
                        type="time"
                        bind:value={draft.time}
                      />
                    </Field.Field>
                    <Field.Field>
                      <Field.Label for="{draft.id}-timezone">Time zone</Field.Label>
                      <Input
                        id="{draft.id}-timezone"
                        class="job-schedule-field"
                        bind:value={draft.timezone}
                      />
                    </Field.Field>
                    </div>
                  </section>
                {/if}

                {#if draft.metadataRead !== undefined || draft.frontmatterRead !== undefined || draft.notifications !== undefined || draft.fields.length}
                  <section>
                    <h3>Access</h3>
                    <div class="job-detail__section-body">
                    {#if draft.metadataRead !== undefined}
                      <Field.Field orientation="horizontal">
                        <Field.Content>
                          <Field.Label for="{draft.id}-metadata">Read saved metadata</Field.Label>
                        </Field.Content>
                        <Switch
                          id="{draft.id}-metadata"
                          checked={draft.metadataRead}
                          onCheckedChange={(checked) =>
                            (job.metadataRead = checked)}
                        />
                      </Field.Field>
                    {/if}
                    {#if draft.frontmatterRead !== undefined}
                      <Field.Field orientation="horizontal">
                        <Field.Content>
                          <Field.Label for="{draft.id}-frontmatter">Read note properties</Field.Label>
                        </Field.Content>
                        <Switch
                          id="{draft.id}-frontmatter"
                          checked={draft.frontmatterRead}
                          onCheckedChange={(checked) =>
                            (job.frontmatterRead = checked)}
                        />
                      </Field.Field>
                    {/if}
                    {#each draft.fields as field (field.name)}
                      <Field.Field orientation="horizontal">
                        <Field.Content>
                          <Field.Label for="{draft.id}-field-{field.name}">
                            Update {field.name} properties
                          </Field.Label>
                        </Field.Content>
                        <Switch
                          id="{draft.id}-field-{field.name}"
                          checked={field.enabled}
                          onCheckedChange={(checked) => (field.enabled = checked)}
                        />
                      </Field.Field>
                    {/each}
                    {#if draft.notifications !== undefined}
                      <Field.Field orientation="horizontal">
                        <Field.Content>
                          <Field.Label for="{draft.id}-notifications">Add Lapis notifications</Field.Label>
                        </Field.Content>
                        <Switch
                          id="{draft.id}-notifications"
                          checked={draft.notifications}
                          onCheckedChange={(checked) =>
                            (job.notifications = checked)}
                        />
                      </Field.Field>
                    {/if}
                    {#if draft.systemAlertsAvailable && draft.nativeNotifications !== undefined}
                      <Field.Field orientation="horizontal">
                        <Field.Content>
                          <Field.Label for="{draft.id}-alerts">Also show local system alerts</Field.Label>
                        </Field.Content>
                        <Switch
                          id="{draft.id}-alerts"
                          checked={draft.nativeNotifications}
                          onCheckedChange={(checked) =>
                            (job.nativeNotifications = checked)}
                        />
                      </Field.Field>
                    {/if}
                    </div>
                  </section>
                {/if}

                {#if draft.network.length}
                  <section>
                    <h3>Network access</h3>
                    <div class="job-detail__section-body">
                    {#each draft.network as grant (grant.origin)}
                      <Field.Field orientation="horizontal">
                        <Field.Content>
                          <Field.Label for="{draft.id}-origin-{grant.origin}">
                            Connect to {grant.origin} ({grant.methods.join(", ")})
                          </Field.Label>
                        </Field.Content>
                        <Switch
                          id="{draft.id}-origin-{grant.origin}"
                          checked={grant.approved}
                          onCheckedChange={(checked) => (grant.approved = checked)}
                        />
                      </Field.Field>
                      {#if grant.allowPrivateNetwork}
                        <Field.Field orientation="horizontal">
                          <Field.Content>
                            <Field.Label for="{draft.id}-private-{grant.origin}">
                              Allow local/private addresses for {grant.origin}
                            </Field.Label>
                          </Field.Content>
                          <Switch
                            id="{draft.id}-private-{grant.origin}"
                            checked={grant.privateNetwork}
                            disabled={!grant.approved}
                            onCheckedChange={(checked) =>
                              (grant.privateNetwork = checked)}
                          />
                        </Field.Field>
                      {/if}
                      {#if grant.credentialId && grant.header}
                        <Field.Field orientation="horizontal">
                          <Field.Content>
                            <Field.Label for="{draft.id}-binding-{grant.origin}">
                              Send stored {grant.credentialId} key to {grant.origin} in {grant.header}
                            </Field.Label>
                          </Field.Content>
                          <Switch
                            id="{draft.id}-binding-{grant.origin}"
                            checked={grant.sendCredential}
                            disabled={!grant.approved}
                            onCheckedChange={(checked) =>
                              (grant.sendCredential = checked)}
                          />
                        </Field.Field>
                      {/if}
                    {/each}
                    </div>
                  </section>
                {/if}

                {#if draft.credentials.length}
                  <section>
                    <h3>Credentials</h3>
                    <div class="job-detail__section-body">
                    {#each draft.credentials as credential (credential.id)}
                      <p>
                        {credential.id}: {credential.configured
                          ? "Configured"
                          : "Not configured"}
                      </p>
                      {#if credential.unavailableReason}
                        <p>{credential.unavailableReason}</p>
                      {/if}
                      <p>
                        Stored on this runner for this vault and job. Moving the
                        job does not copy keys.
                      </p>
                      <Field.Field>
                        <Field.Label for="{draft.id}-key-{credential.id}">
                          New key for {credential.id}
                        </Field.Label>
                        <Input
                          id="{draft.id}-key-{credential.id}"
                          class="job-credential-key"
                          type="password"
                          value={draft.credentialDrafts[credential.id] ?? ""}
                          oninput={(event) => {
                            job.credentialDrafts[credential.id] =
                              event.currentTarget.value;
                          }}
                        />
                      </Field.Field>
                      <div class="job-detail__actions">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={!(draft.credentialDrafts[credential.id] ?? "")}
                          onclick={() => replaceKey(credential.id)}
                        >
                          Replace key
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          disabled={!credential.configured}
                          onclick={() => removeKey(credential.id)}
                        >
                          Remove key
                        </Button>
                      </div>
                    {/each}
                    </div>
                  </section>
                {/if}

                <section>
                  <h3>Runs</h3>
                  <div class="job-detail__section-body">
                  {#if draft.unavailableReason}<p>{draft.unavailableReason}</p>{/if}
                  {#if draft.nextRun}<p>Next run: {draft.nextRun}</p>{/if}
                  {#each draft.runs.slice(-1) as run (run.id)}
                    <div class="job-run-latest">
                      {@render runCard(run)}
                    </div>
                  {/each}
                  {#if draft.interrupted}
                    <p>
                      Inspect affected notes, external operations and saved state
                      before acknowledging this run. Acknowledgment keeps the job
                      paused.
                    </p>
                    <Button type="button" variant="outline" onclick={acknowledge}>
                      Acknowledge interrupted run
                    </Button>
                  {/if}
                  <div class="job-detail__actions">
                    {#if draft.enabled}
                      <Button
                        type="button"
                        variant="outline"
                        onclick={() => toggle(job.id)}
                      >
                        <PauseIcon aria-hidden="true" />
                        Pause
                      </Button>
                    {:else}
                      <Button type="button" onclick={() => toggle(job.id)}>
                        <PlayIcon aria-hidden="true" />
                        Approve and enable
                      </Button>
                    {/if}
                    <Button type="submit">Save changes</Button>
                  </div>
                  </div>
                </section>

                <section>
                  <h3>Move to another runner</h3>
                  <div class="job-detail__section-body">
                  <p>
                    Pause this job and finish any interrupted run first. Choose
                    the destination vault.
                  </p>
                  <div class="job-destination-picker">
                    <CommandView.Root label="Move to another runner">
                      <CommandView.Input
                        placeholder="Search vaults…"
                        aria-label="Search destination vaults"
                        autocomplete="off"
                        spellcheck={false}
                      />
                      <CommandView.List aria-label="Destination vaults">
                        <CommandView.Empty>No matching vaults.</CommandView.Empty>
                        <CommandView.Group>
                          {#each destinations as destination (`${destination.runnerId}:${destination.vaultId}`)}
                            {@const chosen =
                              draft.destination === destination.runnerId &&
                              draft.destinationVault === destination.vaultId}
                            <CommandView.Item
                              value={`${destination.vaultName} ${destination.runnerId}`}
                              aria-label={`${destination.vaultName}, runner ${destination.runnerId}`}
                              onSelect={() => chooseDestination(destination)}
                            >
                              <CommandView.ItemIcon>
                                <ServerIcon aria-hidden="true" />
                              </CommandView.ItemIcon>
                              <CommandView.ItemLabel>
                                {destination.vaultName}
                              </CommandView.ItemLabel>
                              <CommandView.ItemDescription>
                                {destination.runnerId}
                              </CommandView.ItemDescription>
                              {#if chosen}
                                <CommandView.Shortcut>
                                  <SquareCheckIcon aria-hidden="true" />
                                </CommandView.Shortcut>
                              {/if}
                            </CommandView.Item>
                          {/each}
                        </CommandView.Group>
                      </CommandView.List>
                    </CommandView.Root>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={!draft.destination.trim() ||
                      !draft.destinationVault.trim()}
                    onclick={release}
                  >
                    Release to destination
                  </Button>
                  </div>
                </section>

                <section>
                  <h3>Import a job handoff</h3>
                  <div class="job-detail__section-body">
                  <Field.Field>
                    <Field.Label for="job-handoff-receipt">Handoff receipt</Field.Label>
                    <Textarea
                      id="job-handoff-receipt"
                      class="job-handoff-receipt"
                      bind:value={receipt}
                    />
                  </Field.Field>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={!receipt.trim()}
                    onclick={importReceipt}
                  >
                    Import paused job
                  </Button>
                  </div>
                </section>

                {#if notice}<p role="status">{notice}</p>{/if}
              </form>
              </ScrollArea.Root>
              </div>
            </div>
          </article>
        {/if}
      </ColumnCanvas.Column>

      <ColumnCanvas.Column
        id="runs"
        columnTitle="Previous runs"
        aria-label="Previous runs"
      >
        <ColumnCanvas.Header>
          <div
            data-ui-component="column-canvas"
            data-ui-part="column-header-main"
          >
            <ColumnCanvas.Title role="heading" aria-level={2}>
              <span class="background-jobs-canvas__title">
                <HistoryIcon aria-hidden="true" />
                <span>Previous runs</span>
              </span>
            </ColumnCanvas.Title>
          </div>
          <ColumnCanvas.HeaderActions>
            <button
              type="button"
              class="job-runs-expand"
              aria-label={allRunsOpen() ? "Collapse all runs" : "Expand all runs"}
              disabled={visibleDateGroups().length === 0}
              onclick={toggleAllRuns}
            >
              {#if allRunsOpen()}
                <ChevronsDownUpIcon aria-hidden="true" />
              {:else}
                <ChevronsUpDownIcon aria-hidden="true" />
              {/if}
            </button>
            <Popover.Root>
              <Popover.Trigger
                type="button"
                class="job-runs-filter"
                aria-label="Filter runs by status"
                aria-pressed={includedStatuses.length + excludedStatuses.length > 0}
              >
                <ListFilterIcon aria-hidden="true" />
              </Popover.Trigger>
              <Popover.Content
                align="end"
                side="bottom"
                sideOffset={6}
                class="job-runs-filter-menu"
                aria-label="Run status filter"
                onpointerdown={(event) => event.stopPropagation()}
              >
                <CommandView.Root label="Filter by status">
                  <CommandView.Input
                    placeholder="Search statuses…"
                    aria-label="Search statuses"
                    autocomplete="off"
                    spellcheck={false}
                  />
                  <CommandView.List aria-label="Run statuses">
                    <CommandView.Empty>No matching statuses.</CommandView.Empty>
                    <CommandView.Group>
                      {#each phaseOrder as phase (phase)}
                        {@const included = includedStatuses.includes(phase)}
                        {@const excluded = excludedStatuses.includes(phase)}
                        <CommandView.Item
                          value={phaseLabel(phase)}
                          onSelect={() => toggleStatusFilter(phase)}
                        >
                          <CommandView.ItemIcon>
                            {@render phaseMark(phase)}
                          </CommandView.ItemIcon>
                          <CommandView.ItemLabel>
                            {phaseLabel(phase)}{#if excluded}<span
                                class="job-runs-filter-excluded"> (excluded)</span
                              >{/if}
                          </CommandView.ItemLabel>
                          <span class="job-runs-filter-actions">
                            {#if included}
                              <SquareCheckIcon
                                class="job-runs-filter-check"
                                aria-hidden="true"
                              />
                            {/if}
                            <button
                              type="button"
                              class="job-runs-filter-negate"
                              aria-pressed={excluded}
                              aria-label={excluded
                                ? `Clear exclusion of ${phaseLabel(phase)}`
                                : `Exclude ${phaseLabel(phase)}`}
                              onpointerdown={(event) => event.stopPropagation()}
                              onclick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                invertStatusFilter(phase);
                              }}
                            >
                              <BanIcon aria-hidden="true" />
                            </button>
                          </span>
                        </CommandView.Item>
                      {/each}
                    </CommandView.Group>
                  </CommandView.List>
                </CommandView.Root>
              </Popover.Content>
            </Popover.Root>
            <ColumnCanvas.Toggle />
            <ColumnCanvas.Close />
          </ColumnCanvas.HeaderActions>
        </ColumnCanvas.Header>
        <div class="background-jobs-canvas__pane background-jobs-canvas__runs">
          <ScrollArea.Root
            scrollStrategy="styled"
            orientation="vertical"
            aria-label="Previous runs"
          >
          <div class="background-jobs-canvas__runs-content">
          {#if draft && visibleRuns(draft.runs).length}
            <div class="job-run-history">
              {#each groupedRuns(visibleRuns(draft.runs)) as group (group.date)}
                <div class="job-run-day">
                <Collapsible.Root bind:open={expandedDates[group.date]}>
                  <div class="job-run-day__bar">
                    <Collapsible.Trigger class="job-run-day__trigger">
                      <span class="job-run-day__chevron">
                        <ChevronDownIcon aria-hidden="true" />
                      </span>
                      <CalendarIcon aria-hidden="true" />
                      <span class="job-run-day__date">{dateHeading(group.date)}</span>
                      <span class="job-run-day__count-label">
                        {group.runs.length}
                        {group.runs.length === 1 ? "run" : "runs"}
                      </span>
                    </Collapsible.Trigger>
                    <div class="job-run-day__counts">
                      <TagList
                        tags={dateCountTags(group.date, group.runs)}
                        label="{dateHeading(group.date)} status"
                        size="sm"
                      />
                    </div>
                  </div>
                  <Collapsible.Content>
                    <ol class="job-run-day__list">
                      {#each group.runs as run (run.id)}
                        <li data-phase={run.phase || "unknown"}>
                          <span class="job-run-rail" aria-hidden="true">
                            {@render phaseMark(run.phase)}
                          </span>
                          {@render runCard(run)}
                        </li>
                      {/each}
                    </ol>
                  </Collapsible.Content>
                </Collapsible.Root>
                </div>
              {/each}
            </div>
          {:else}
            <p class="job-runs__empty">
              {draft && draft.runs.length
                ? "No runs match this filter."
                : "No previous runs."}
            </p>
          {/if}
          </div>
          </ScrollArea.Root>
        </div>
      </ColumnCanvas.Column>
    </ColumnCanvas.Root>
  </div>
</div>

<style>
  .background-jobs-canvas {
    --kanban-card: var(--card);
    --kanban-foreground: var(--foreground);
    --kanban-muted: var(--muted-foreground);
    --kanban-border: var(--border);
    --ui-tasks-accent: var(--primary);
    --ui-tasks-accent-text: var(--primary);
    --card-color: var(--primary);

    box-sizing: border-box;
    display: flex;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    color: var(--kanban-foreground);
  }

  .background-jobs-canvas__canvas {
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
    :global([data-column-id="jobs"][data-ui-part="column"]) {
    background: var(--background);
  }

  .background-jobs-canvas__canvas
    :global([data-column-id="detail"][data-ui-part="column"]) {
    margin-inline-start: var(--jobs-column-gap);
    border: 0;
    border-radius: 0;
    background: transparent;
  }

  .background-jobs-canvas__canvas
    :global([data-column-id="runs"][data-ui-part="column"]),
  .background-jobs-canvas__canvas
    :global([data-column-id="runs"][data-ui-part="collapsed-column"]) {
    margin-inline-start: var(--jobs-column-gap);
    background: var(--background);
  }

  .background-jobs-canvas__canvas
    :global([data-column-id="jobs"] [data-ui-part="column-header"]),
  .background-jobs-canvas__canvas
    :global([data-column-id="runs"] [data-ui-part="column-header"]) {
    background: var(--muted);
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
    background: var(--background);
    padding: 0.45rem 0.7rem 1rem;
  }

  .background-jobs-canvas__runs {
    overflow: hidden;
    flex-direction: column;
    padding: 0;
  }

  .background-jobs-canvas__runs :global([data-ui-part="scroll-area"]) {
    min-height: 0;
    flex: 1 1 auto;
  }

  .background-jobs-canvas__runs-content {
    box-sizing: border-box;
    min-width: 0;
    padding: 0.45rem 0.7rem 1rem;
  }

  .background-jobs-canvas :global(.job-runs-filter),
  .background-jobs-canvas :global(.job-runs-expand) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: 0;
    border-radius: 0.4rem;
    background: transparent;
    color: var(--foreground);
    padding: 0;
    cursor: pointer;
  }

  .background-jobs-canvas :global(.job-runs-expand:disabled) {
    opacity: 0.4;
    cursor: default;
  }

  .background-jobs-canvas :global(.job-runs-filter[aria-pressed="true"]) {
    background: color-mix(in srgb, var(--primary) 16%, transparent);
    color: var(--primary);
  }

  .background-jobs-canvas :global(.job-runs-filter svg),
  .background-jobs-canvas :global(.job-runs-expand svg) {
    width: 0.875rem;
    height: 0.875rem;
  }

  :global(.job-runs-filter-menu[data-ui-part="popover-content"]) {
    width: 16rem;
    gap: 0;
    padding: 0;
  }

  :global(.job-runs-filter-menu [data-ui-part="input-wrapper"]) {
    padding-top: 0;
  }

  :global(.job-runs-filter-actions) {
    grid-area: shortcut;
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    margin-inline-start: auto;
  }

  :global(.job-runs-filter-check),
  :global(.job-runs-filter-negate svg) {
    width: 0.95rem;
    height: 0.95rem;
    flex: none;
  }

  :global(.job-runs-filter-check) {
    color: var(--foreground);
  }

  :global(.job-runs-filter-negate) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.25rem;
    height: 1.25rem;
    border: 0;
    border-radius: 0.35rem;
    padding: 0;
    background: transparent;
    color: var(--muted-foreground);
    cursor: pointer;
  }

  :global(.job-runs-filter-negate:hover),
  :global(.job-runs-filter-negate[aria-pressed="true"]) {
    color: var(--foreground);
    background: color-mix(in srgb, var(--foreground) 8%, transparent);
  }

  :global(.job-runs-filter-excluded) {
    color: var(--muted-foreground);
    font-weight: 400;
  }

  ul {
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    gap: 0.45rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    grid-template-areas:
      "check copy flag open"
      "chips chips chips chips";
    align-items: start;
    column-gap: 0.55rem;
    row-gap: 0.4rem;
    border-radius: 0.75rem;
    background: var(--kanban-card);
    padding: 0.55rem 0.65rem 0.65rem;
    transition: background-color 120ms ease;
  }

  ul > li {
    position: relative;
    cursor: pointer;
  }

  ul > li:hover {
    background: color-mix(in srgb, var(--foreground) 6%, var(--kanban-card));
  }

  li > .job-checkbox {
    grid-area: check;
    position: relative;
    z-index: 2;
    align-self: start;
    height: calc(0.95rem * 1.25);
    margin-top: 0;
  }

  .background-job__title {
    grid-area: copy;
  }

  .background-job__hit {
    position: absolute;
    inset: 0;
    z-index: 1;
    margin: 0;
    border: 0;
    border-radius: inherit;
    background: transparent;
    padding: 0;
    cursor: pointer;
  }

  .background-job__flag {
    grid-area: flag;
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    max-width: 4.75rem;
    min-width: 0;
    color: color-mix(in srgb, #b86a12 40%, var(--foreground));
    font-size: 0.75rem;
    font-weight: 700;
    line-height: 1.2rem;
  }

  .background-job__flag :global(svg) {
    width: 0.8rem;
    height: 0.8rem;
    flex: none;
  }

  .background-job__flag-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .background-job__flag-full {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
    padding: 0;
  }

  .background-job--paused .background-job__flag {
    color: var(--kanban-muted);
  }

  .background-job__open {
    grid-area: open;
  }

  .background-job--selected {
    background: color-mix(in srgb, var(--primary) 16%, var(--kanban-card));
  }

  ul > li.background-job--selected:hover {
    background: color-mix(in srgb, var(--primary) 26%, var(--kanban-card));
  }

  .background-job--selected .job-checkbox input:not(:checked) {
    background: var(--background);
    border-color: color-mix(
      in srgb,
      var(--foreground) 62%,
      var(--kanban-border)
    );
  }

  .background-job--selected .background-job__chips :global(.ui-tag-list__tag) {
    background-color: var(--background);
    border-color: color-mix(in srgb, var(--foreground) 62%, var(--border));
  }

  .background-job--selected
    .background-job__chips
    :global(.ui-tag-list__tag[data-tone="accent"]) {
    border-color: color-mix(in srgb, var(--primary) 48%, var(--foreground));
  }

  .background-job--selected
    .background-job__chips
    :global(.ui-tag-list__tag[data-tone="success"]) {
    border-color: color-mix(
      in srgb,
      var(--success, #15803d) 42%,
      var(--foreground)
    );
  }

  .background-job--selected
    .background-job__chips
    :global(.ui-tag-list__tag[data-tone="warning"]) {
    border-color: color-mix(in srgb, #b45309 55%, var(--foreground));
  }

  .background-job--selected
    .background-job__chips
    :global(.ui-tag-list__tag[data-tone="danger"]) {
    border-color: color-mix(
      in srgb,
      var(--destructive, #dc2626) 50%,
      var(--foreground)
    );
  }

  .background-job__hit:focus-visible,
  .job-checkbox input:focus-visible {
    outline: 2px solid
      color-mix(in srgb, var(--ui-tasks-accent) 38%, transparent);
    outline-offset: 2px;
  }

  .background-job__title,
  h2 {
    min-width: 0;
    margin: 0;
    color: var(--kanban-foreground);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.25;
  }

  .background-job--paused .background-job__title,
  .job-detail__title--paused {
    color: var(--kanban-muted);
    text-decoration: line-through;
  }

  .background-job__chips {
    grid-area: chips;
    min-width: 0;
  }

  .job-detail__chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem;
  }

  .job-detail__chips .background-job__chip {
    height: auto;
    min-height: 1.75rem;
    gap: 0.4rem;
    padding: 0 0.6rem;
    font-size: 0.78rem;
    font-weight: 650;
  }

  .job-detail__chips .background-job__chip :global(svg) {
    width: 0.86rem;
    height: 0.86rem;
  }

  .job-detail__chips .background-job__chip[data-phase="ready"],
  .job-detail__chips .background-job__chip[data-phase="completed"] {
    color: color-mix(in srgb, var(--success, #16a34a) 60%, var(--foreground));
    border-color: color-mix(
      in srgb,
      var(--success, #16a34a) 44%,
      var(--border)
    );
    background: color-mix(
      in srgb,
      var(--success, #16a34a) 14%,
      var(--background)
    );
  }

  .job-detail__chips .background-job__chip[data-phase="paused"],
  .job-detail__chips .background-job__chip[data-phase="interrupted"] {
    border-color: color-mix(in srgb, #b45309 42%, var(--border));
    background: color-mix(in srgb, #b45309 13%, var(--background));
  }

  .job-detail__chips .background-job__chip[data-phase="failed"] {
    border-color: color-mix(
      in srgb,
      var(--destructive, #dc2626) 42%,
      var(--border)
    );
    background: color-mix(
      in srgb,
      var(--destructive, #dc2626) 10%,
      var(--background)
    );
  }

  .job-detail__chips .background-job__chip[data-phase="running"],
  .job-detail__kind[data-kind="daily"]
    :global(.cv-form-inline-option-trigger) {
    border-color: color-mix(in srgb, var(--primary) 38%, var(--border));
    background: color-mix(in srgb, var(--primary) 12%, var(--background));
  }

  .job-detail__kind {
    display: inline-flex;
    max-width: 100%;
  }

  .job-detail__kind :global(.cv-form-inline-option-picker[data-open="true"]) {
    padding-bottom: 0;
  }

  .background-job__chip {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    height: 1.35rem;
    border: 1px solid var(--kanban-border);
    border-radius: 999px;
    background: color-mix(in srgb, var(--background) 72%, var(--muted));
    padding: 0 0.5rem;
    color: var(--kanban-foreground);
    font-size: 0.68rem;
    font-weight: 600;
  }

  .background-job__chip :global(svg) {
    width: 0.75rem;
    height: 0.75rem;
    flex: none;
  }

  .background-job__open {
    width: 1.35rem;
    height: 1.35rem;
    border-radius: 999px;
    background: var(--foreground);
  }

  .background-job__open::before {
    content: "";
    display: block;
    width: 0.38rem;
    height: 0.38rem;
    margin: 0.46rem 0 0 0.42rem;
    border-top: 1.5px solid var(--background);
    border-right: 1.5px solid var(--background);
    transform: rotate(45deg);
  }

  .job-checkbox {
    --task-checkbox-size: 1rem;
    --task-checkbox-radius: 0.32rem;
    --task-checkbox-inset-size: 0.68rem;
    --task-checkbox-inset-radius: 0.19rem;
    --task-checkbox-tick-width: 0.22rem;
    --task-checkbox-tick-height: 0.4rem;
    --task-checkbox-tick-border: 1.5px;
    --task-checkbox-tick-nudge: -0.04rem;

    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    margin-top: 0.05rem;
  }

  .job-checkbox[data-size="md"] {
    --task-checkbox-size: 1.35rem;
    --task-checkbox-radius: 0.4rem;
    --task-checkbox-inset-size: 0.92rem;
    --task-checkbox-inset-radius: 0.24rem;
    --task-checkbox-tick-width: 0.3rem;
    --task-checkbox-tick-height: 0.54rem;
    --task-checkbox-tick-border: 2px;
    --task-checkbox-tick-nudge: -0.05rem;
  }

  .job-checkbox input {
    width: var(--task-checkbox-size);
    height: var(--task-checkbox-size);
    margin: 0;
    appearance: none;
    display: grid;
    place-content: center;
    border: 1.5px solid var(--kanban-border);
    border-radius: var(--task-checkbox-radius);
    background: transparent;
    cursor: pointer;
  }

  .job-checkbox input::before,
  .job-checkbox input::after {
    content: "";
    grid-area: 1 / 1;
    place-self: center;
    pointer-events: none;
  }

  .job-checkbox input::before {
    width: var(--task-checkbox-inset-size);
    height: var(--task-checkbox-inset-size);
    border-radius: var(--task-checkbox-inset-radius);
    background: transparent;
  }

  .job-checkbox input::after {
    width: var(--task-checkbox-tick-width);
    height: var(--task-checkbox-tick-height);
    border: var(--task-checkbox-tick-border) solid transparent;
    border-top-width: 0;
    border-left-width: 0;
    opacity: 0;
    transform: translateY(var(--task-checkbox-tick-nudge)) rotate(45deg);
  }

  .job-checkbox input:hover:not(:checked)::before,
  .job-checkbox input:focus-visible:not(:checked)::before {
    background: color-mix(in srgb, var(--ui-tasks-accent) 16%, transparent);
  }

  .job-checkbox input:hover:not(:checked),
  .job-checkbox input:focus-visible:not(:checked) {
    border-color: color-mix(
      in srgb,
      var(--ui-tasks-accent) 52%,
      var(--kanban-border)
    );
  }

  .job-checkbox input:hover:not(:checked)::after,
  .job-checkbox input:focus-visible:not(:checked)::after {
    border-color: var(--ui-tasks-accent);
    opacity: 1;
  }

  .job-checkbox input:checked {
    border-color: var(--ui-tasks-accent);
  }

  .job-checkbox input:checked::before {
    background: var(--ui-tasks-accent);
  }

  .job-checkbox input:checked::after {
    border-color: var(--kanban-card);
    opacity: 1;
  }

  .job-detail {
    box-sizing: border-box;
    display: flex;
    min-width: 0;
    min-height: 100%;
    flex: 1 1 auto;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--foreground) 14%, var(--border));
    border-radius: calc(var(--radius, 0.625rem) + 0.2rem);
    background: var(--muted);
    color: var(--foreground);
    box-shadow:
      0 1px 3px color-mix(in srgb, var(--foreground) 12%, transparent),
      0 8px 24px color-mix(in srgb, var(--foreground) 10%, transparent);
  }

  header {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 0.75rem;
    background: var(--muted);
    padding: 0.85rem 0.95rem 1rem;
  }

  :global(.job-interval-chip) {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 1.75rem;
    border: 1px solid var(--ui-form-border, var(--border));
    border-radius: 999px;
    background: color-mix(
      in srgb,
      var(--ui-form-popover, var(--card)) 82%,
      transparent
    );
    color: var(--foreground);
    font-size: 0.78rem;
    font-weight: 650;
    padding: 0 0.6rem;
    cursor: pointer;
  }

  :global(.job-interval-chip:hover),
  :global(.job-interval-chip:focus-visible),
  :global(.job-interval-chip[data-state="open"]) {
    border-color: color-mix(
      in srgb,
      var(--primary) 28%,
      var(--ui-form-border, var(--border))
    );
    background: color-mix(
      in srgb,
      var(--primary) 8%,
      var(--ui-form-popover, var(--card))
    );
    outline: 0;
  }

  :global(.job-interval-chip svg) {
    width: 0.86rem;
    height: 0.86rem;
    flex: none;
  }

  :global(.job-interval-popover) {
    --ui-popover-width: 22rem;
  }

  .job-detail__top,
  .job-detail__top-actions {
    display: flex;
    align-items: center;
  }

  .job-detail__top {
    justify-content: space-between;
  }

  .job-detail__top-actions {
    gap: 0.4rem;
  }

  .job-run-history {
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0.55rem;
  }

  .job-run-day {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    background: color-mix(in srgb, var(--muted) 42%, var(--background));
  }

  .job-run-day__bar {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(3.5rem, 0.9fr);
    align-items: center;
    gap: 0.35rem;
    min-width: 0;
    padding-inline-end: 0.55rem;
    cursor: pointer;
  }

  .job-run-day :global(.job-run-day__trigger) {
    display: flex;
    grid-column: 1 / -1;
    grid-row: 1;
    width: 100%;
    min-width: 0;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0.35rem 0.45rem;
    border: 0;
    background: transparent;
    color: inherit;
    padding: 0.6rem 0.35rem 0.6rem 0.7rem;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .job-run-day :global(.job-run-day__trigger svg) {
    width: 0.9rem;
    height: 0.9rem;
    flex: none;
  }

  .job-run-day__date {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.82rem;
    font-weight: 700;
  }

  .job-run-day__count-label,
  .job-runs__empty {
    color: var(--kanban-muted);
    font-size: 0.72rem;
    font-weight: 650;
  }

  .job-run-day__count-label {
    flex: none;
  }

  .job-run-day__counts,
  .job-run-day__counts :global(*) {
    pointer-events: none;
  }

  .job-run-day__counts {
    position: relative;
    z-index: 1;
    grid-column: 2;
    grid-row: 1;
    min-width: 0;
  }

  .job-run-day__counts :global(button),
  .job-run-day__counts :global(button *) {
    pointer-events: auto;
  }

  .job-run-day__counts :global([data-ui-part="row"]) {
    justify-content: flex-end;
  }

  .job-run-day__chevron,
  .job-run-card__chevron {
    display: inline-flex;
    flex: none;
    color: var(--kanban-muted);
    transition: transform 160ms ease;
  }

  .job-run-day
    :global(.job-run-day__trigger[data-state="closed"] .job-run-day__chevron),
  .job-run-card__chevron:not([data-open]) {
    transform: rotate(-90deg);
  }

  .job-run-day :global([data-ui-part="collapsible-content"][data-state="closed"]) {
    display: none;
  }

  .job-run-day__list {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    margin: 0;
    padding: 0 0.65rem 0.7rem;
    list-style: none;
  }

  .job-run-day__list li {
    position: relative;
    display: block;
    grid-template-columns: none;
    grid-template-areas: none;
    align-items: stretch;
    background: transparent;
    border-radius: 0;
    padding: 0 0 0 1.35rem;
  }

  .job-run-day__list li::before {
    content: "";
    position: absolute;
    inset-inline-start: 0.42rem;
    top: 1.2rem;
    bottom: -0.55rem;
    width: 1px;
    background: var(--border);
  }

  .job-run-day__list li:last-child::before {
    display: none;
  }

  .job-run-rail {
    position: absolute;
    inset-inline-start: 0;
    top: 0.55rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 0.9rem;
    height: 0.9rem;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--background);
    color: var(--kanban-muted);
  }

  .job-run-rail :global(svg),
  .job-run-card__error :global(svg),
  .job-run-card__chevron :global(svg) {
    width: 0.72rem;
    height: 0.72rem;
    flex: none;
  }

  .job-run-card {
    container-type: inline-size;
    border: 1px solid var(--border);
    border-radius: 0.7rem;
    background: var(--background);
  }

  .job-run-latest {
    margin: 0.35rem 0 0.7rem;
  }

  .job-run-card__summary {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(8rem, 1fr) auto;
    align-items: center;
    column-gap: 0.4rem;
    min-width: 0;
    padding: 0.45rem 0.4rem 0.45rem 0.65rem;
  }

  .job-run-card__toggle,
  .job-run-card__expand {
    border: 0;
    background: transparent;
    color: inherit;
    padding: 0;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .job-run-card__toggle {
    display: block;
    min-width: 0;
  }

  .job-run-card__when {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.78rem;
    font-weight: 700;
  }

  .job-run-card__id {
    color: var(--kanban-muted);
    font-size: 0.72rem;
    font-weight: 650;
  }

  .job-run-card__tags {
    min-width: 0;
  }

  .job-run-card__tags :global([data-ui-part="row"]) {
    justify-content: flex-end;
  }

  .job-run-card__expand {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .job-run-card__tags :global(.ui-tag-list__tag[data-tone="success"]),
  .job-run-day__counts :global(.ui-tag-list__tag[data-tone="success"]),
  li[data-phase="ready"] .job-run-rail,
  li[data-phase="completed"] .job-run-rail {
    color: color-mix(in srgb, var(--success, #16a34a) 40%, var(--foreground));
    border-color: color-mix(
      in srgb,
      var(--success, #16a34a) 44%,
      var(--border)
    );
    background: color-mix(
      in srgb,
      var(--success, #16a34a) 10%,
      var(--background)
    );
  }

  .job-run-card__tags :global(.ui-tag-list__tag[data-tone="warning"]),
  .job-run-day__counts :global(.ui-tag-list__tag[data-tone="warning"]),
  li[data-phase="paused"] .job-run-rail,
  li[data-phase="interrupted"] .job-run-rail {
    color: color-mix(in srgb, #b45309 40%, var(--foreground));
    border-color: color-mix(in srgb, #b45309 42%, var(--border));
    background: color-mix(in srgb, #b45309 10%, var(--background));
  }

  .job-run-card__tags :global(.ui-tag-list__tag[data-tone="danger"]),
  .job-run-day__counts :global(.ui-tag-list__tag[data-tone="danger"]),
  li[data-phase="failed"] .job-run-rail {
    color: color-mix(
      in srgb,
      var(--destructive, #dc2626) 40%,
      var(--foreground)
    );
    border-color: color-mix(
      in srgb,
      var(--destructive, #dc2626) 42%,
      var(--border)
    );
    background: color-mix(
      in srgb,
      var(--destructive, #dc2626) 12%,
      var(--background)
    );
  }

  .job-run-card__tags :global(.ui-tag-list__tag[data-tone="accent"]),
  .job-run-day__counts :global(.ui-tag-list__tag[data-tone="accent"]),
  li[data-phase="running"] .job-run-rail,
  li[data-phase="transferred"] .job-run-rail {
    color: color-mix(in srgb, var(--primary) 40%, var(--foreground));
    border-color: color-mix(in srgb, var(--primary) 42%, var(--border));
    background: color-mix(in srgb, var(--primary) 10%, var(--background));
  }

  .job-run-card__error {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    margin: 0 0.65rem 0.35rem;
    border-radius: 0.5rem;
    background: color-mix(
      in srgb,
      var(--destructive, #dc2626) 12%,
      var(--background)
    );
    color: color-mix(
      in srgb,
      var(--destructive, #dc2626) 72%,
      var(--foreground)
    );
    padding: 0.45rem 0.55rem;
    font-size: 0.75rem;
    font-weight: 650;
    line-height: 1;
  }

  .job-run-card__facts {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    align-items: center;
    column-gap: 0.7rem;
    row-gap: 0.4rem;
    margin: 0;
    padding: 0.15rem 0.7rem 0.7rem;
  }

  .job-run-card__fact {
    display: grid;
    grid-column: span 2;
    grid-template-columns: subgrid;
    align-items: center;
    min-width: 0;
  }

  .job-run-card__fact dt {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 0.35rem;
    color: var(--kanban-muted);
    font-size: 0.68rem;
    font-weight: 650;
  }

  .job-run-card__fact dt :global(svg) {
    width: 0.85rem;
    height: 0.85rem;
    flex: none;
  }

  .job-run-card__fact dd {
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem;
    margin: 0;
    overflow: hidden;
    overflow-wrap: anywhere;
    font-size: 0.75rem;
    font-weight: 650;
  }

  .job-run-card__fact dd :global(.job-run-id) {
    display: inline-flex;
    max-width: 100%;
    min-width: 0;
    flex: 0 1 auto;
    overflow: hidden;
    background: color-mix(in srgb, var(--foreground) 6%, var(--background));
  }

  .job-run-card__fact dd :global(.job-run-id:hover),
  .job-run-card__fact dd :global(.job-run-id:focus-visible) {
    background: color-mix(in srgb, var(--foreground) 14%, var(--background));
  }

  .job-run-card__fact dd :global(.job-run-id span) {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .job-run-card__fact dd :global(.job-run-id svg) {
    flex: none;
  }

  @container (min-width: 24rem) {
    .job-run-card__facts {
      grid-template-columns:
        max-content minmax(0, 1fr) max-content minmax(0, 1fr);
    }
  }

  .job-detail__tip {
    display: inline-flex;
  }

  .job-detail :global([data-ui-part="column-close"]),
  .job-detail :global(.job-detail__icon) {
    width: 2rem;
    height: 2rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--background);
    color: var(--foreground);
    box-shadow: 0 1px 2px rgb(0 0 0 / 5%);
    transition:
      background-color 120ms ease,
      border-color 120ms ease;
  }

  .job-detail :global([data-ui-part="column-close"]:hover),
  .job-detail :global(.job-detail__icon:hover:not(:disabled)),
  .job-detail__tip:hover :global(.job-detail__icon:not(:disabled)),
  .job-detail :global([data-ui-part="column-close"]:focus-visible),
  .job-detail :global(.job-detail__icon:focus-visible) {
    background: color-mix(in srgb, var(--foreground) 8%, var(--background));
    border-color: color-mix(in srgb, var(--foreground) 32%, var(--border));
  }

  .job-detail :global(.job-detail__icon svg) {
    width: 0.85rem;
    height: 0.85rem;
  }

  .job-detail__title-row {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
    column-gap: 0.55rem;
  }

  .job-detail__title-row .job-checkbox {
    margin-top: 0.05rem;
  }

  .job-detail__heading {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.2rem;
  }

  .job-detail__heading p,
  section p {
    margin: 0;
    color: var(--muted-foreground);
    font-size: 0.85rem;
  }

  .job-detail__body {
    display: flex;
    min-height: 0;
    flex: 1 1 auto;
    flex-direction: column;
    overflow: hidden;
    border-block-start: 1px solid
      color-mix(in srgb, var(--border) 80%, transparent);
    background: var(--background);
  }

  .job-detail__scroll {
    display: flex;
    min-width: 0;
    min-height: 0;
    flex: 1 1 auto;
    flex-direction: column;
  }

  .job-detail__scroll :global([data-ui-part="scroll-area"]) {
    min-height: 0;
    flex: 1 1 auto;
  }

  .job-detail__scroll-content {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.85rem;
    padding: 1rem 0.95rem 1.25rem;
  }

  .job-destination-picker {
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius, 0.625rem) * 0.8);
    background: var(--background);
    --ui-command-view-list-max-height: 11rem;
  }

  .job-destination-picker
    :global([data-ui-component="command-view"][data-ui-part="item"]) {
    grid-template-areas:
      "icon label shortcut"
      "icon description shortcut";
  }

  .job-destination-picker
    :global([data-ui-component="command-view"][data-ui-part="item-icon"]) {
    align-self: center;
  }

  .job-destination-picker :global([data-ui-part="item-description"]) {
    overflow: visible;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .job-destination-picker
    :global([data-ui-component="command-view"][data-ui-part="shortcut"]) {
    border: 0;
    background: transparent;
    padding: 0;
  }

  .job-destination-picker :global([data-ui-part="shortcut"] svg) {
    width: 1.125rem;
    height: 1.125rem;
  }

  form,
  section {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .job-detail__section-body {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.75rem;
    overflow: hidden;
    border-radius: 0.5rem;
    background: var(--ui-workspace-panel);
    padding: 0.85rem 1rem;
  }

  .job-detail :global(.job-handoff-receipt),
  .job-detail :global(.job-credential-key),
  .job-detail :global(.job-schedule-field) {
    background-color: var(--background);
  }

  .job-detail :global([data-orientation="horizontal"] [data-ui-part="field-content"]) {
    min-width: 0;
  }

  .job-detail :global([data-orientation="horizontal"] [data-ui-part="field-label"]) {
    width: auto;
    max-width: 100%;
  }

  .job-detail :global([data-orientation="horizontal"] [data-slot="switch"]) {
    flex: none;
    margin-inline-start: auto;
  }

  h3 {
    margin: 0.35rem 0 0;
    font-size: 0.78rem;
    font-weight: 750;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .job-detail__actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
</style>
