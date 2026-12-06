import type {
  BackgroundJobConfiguration,
  BackgroundJobSnapshot,
  BackgroundJobStatus,
} from "@lapis-notes/api";

export type BackgroundJobNetworkSetting = {
  origin: string;
  methods: string[];
  allowPrivateNetwork: boolean;
  approved: boolean;
  privateNetwork: boolean;
  credentialId?: string;
  header?: string;
  credentialPrefix?: string;
  sendCredential: boolean;
};

export type BackgroundJobCredentialSetting = {
  id: string;
  configured: boolean;
  unavailableReason?: string;
};

export type BackgroundJobRunRecord = {
  id: string;
  phase: string;
  occurrence: string;
  localDate: string;
  scheduledAt: number;
  startedAt: number;
  finishedAt: number | null;
  error?: string;
};

export type BackgroundJobDestination = {
  runnerId: string;
  vaultId: string;
  vaultName: string;
};

export type BackgroundJobListItem = {
  id: string;
  pluginId: string;
  jobId: string;
  fingerprint: string;
  title: string;
  description: string;
  enabled: boolean;
  phase: string;
  unavailableReason?: string;
  kind: "interval" | "daily";
  seconds: number;
  time: string;
  timezone: string;
  metadataRead?: boolean;
  frontmatterRead?: boolean;
  notifications?: boolean;
  nativeNotifications?: boolean;
  systemAlertsAvailable?: boolean;
  fields: { name: string; enabled: boolean }[];
  network: BackgroundJobNetworkSetting[];
  credentials: BackgroundJobCredentialSetting[];
  credentialDrafts: Record<string, string>;
  runs: BackgroundJobRunRecord[];
  nextRun?: string;
  lastRun?: string;
  lastError?: string;
  interrupted?: boolean;
  interruptedRunId?: string;
  destination: string;
  destinationVault: string;
};

export type BackgroundJobActions = {
  save(job: BackgroundJobListItem): Promise<void>;
  setEnabled(job: BackgroundJobListItem, enabled: boolean): Promise<void>;
  runNow(job: BackgroundJobListItem): Promise<void>;
  acknowledge(job: BackgroundJobListItem): Promise<void>;
  replaceKey(
    job: BackgroundJobListItem,
    credentialId: string,
    value: string,
  ): Promise<void>;
  removeKey(job: BackgroundJobListItem, credentialId: string): Promise<void>;
  release(job: BackgroundJobListItem): Promise<void>;
  importReceipt(receipt: string): Promise<void>;
};

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function approved(job: BackgroundJobStatus) {
  return job.configuration?.fingerprint === job.fingerprint
    ? job.configuration
    : undefined;
}

export function listItems(
  snapshot: BackgroundJobSnapshot,
): BackgroundJobListItem[] {
  return snapshot.jobs.map((job) => {
    const saved = approved(job);
    const schedule = saved?.schedule ?? job.descriptor.schedule;
    const permissions = saved?.permissions ?? job.descriptor.permissions;
    const requested = job.descriptor.permissions;
    const enabledFields = new Set(permissions.frontmatterFields);
    const savedNetwork = new Map(
      (saved?.permissions.network ?? []).map((grant) => [grant.origin, grant]),
    );
    const interrupted = [...job.runs]
      .reverse()
      .find((run) => run.phase === "interrupted");
    const last = job.runs.at(-1);
    return {
      id: `${job.pluginId}/${job.descriptor.id}`,
      pluginId: job.pluginId,
      jobId: job.descriptor.id,
      fingerprint: job.fingerprint,
      title: job.descriptor.title,
      description: job.descriptor.description,
      enabled: Boolean(saved?.enabled),
      phase: job.phase,
      unavailableReason: job.unavailableReason ?? undefined,
      kind: schedule.kind,
      seconds: schedule.kind === "interval" ? schedule.seconds : 3600,
      time:
        schedule.kind === "daily"
          ? `${pad(schedule.hour)}:${pad(schedule.minute)}`
          : "09:00",
      timezone: schedule.kind === "daily" ? schedule.timezone : "UTC",
      metadataRead: permissions.metadataRead,
      frontmatterRead: permissions.frontmatterRead,
      notifications: permissions.notifications,
      nativeNotifications: saved?.nativeNotifications ?? false,
      systemAlertsAvailable: snapshot.nativeNotificationsAvailable,
      fields: requested.frontmatterFields.map((name) => ({
        name,
        enabled: enabledFields.has(name),
      })),
      network: (requested.network ?? []).map((grant) => {
        const chosen = savedNetwork.get(grant.origin);
        const binding = grant.credentials[0];
        return {
          origin: grant.origin,
          methods: [...grant.methods],
          allowPrivateNetwork: grant.allowPrivateNetwork,
          approved: Boolean(chosen),
          privateNetwork: chosen?.allowPrivateNetwork ?? false,
          credentialId: binding?.id,
          header: binding?.header,
          credentialPrefix: binding?.prefix,
          sendCredential: Boolean(
            binding &&
              chosen?.credentials.some((item) => item.id === binding.id),
          ),
        };
      }),
      credentials: (job.credentials ?? []).map((status) => ({
        id: status.id,
        configured: status.configured,
        unavailableReason: status.unavailableReason ?? undefined,
      })),
      credentialDrafts: {},
      runs: job.runs.map((run) => ({
        id: run.id,
        phase: run.phase,
        occurrence: run.occurrence,
        localDate: run.localDate,
        scheduledAt: run.scheduledAt,
        startedAt: run.startedAt,
        finishedAt: run.finishedAt,
        error: run.error ?? undefined,
      })),
      nextRun: job.nextRunAt
        ? new Date(job.nextRunAt).toLocaleString()
        : undefined,
      lastRun: last?.phase,
      lastError: last?.error ?? interrupted?.error ?? undefined,
      interrupted: Boolean(interrupted),
      interruptedRunId: interrupted?.id,
      destination: "",
      destinationVault: "",
    };
  });
}

export function validateJob(job: BackgroundJobListItem): string | null {
  if (job.kind === "interval") {
    if (
      !Number.isInteger(job.seconds) ||
      job.seconds < 60 ||
      job.seconds > 2_678_400
    ) {
      return "Choose an interval between 60 seconds and 31 days.";
    }
    return null;
  }
  try {
    new Intl.DateTimeFormat(undefined, { timeZone: job.timezone });
  } catch {
    return "Enter an IANA time zone such as Europe/London.";
  }
  const [hour, minute] = job.time.split(":").map(Number);
  if (!/^\d{2}:\d{2}$/.test(job.time) || hour > 23 || minute > 59) {
    return "Choose a valid daily time.";
  }
  return null;
}

export function configurationFromItem(
  job: BackgroundJobListItem,
): BackgroundJobConfiguration {
  const [hour, minute] = job.time.split(":").map(Number);
  const network = job.network
    .filter((grant) => grant.approved)
    .map((grant) => ({
      origin: grant.origin,
      methods: [...grant.methods],
      allowPrivateNetwork: grant.allowPrivateNetwork && grant.privateNetwork,
      credentials:
        grant.sendCredential && grant.credentialId && grant.header
          ? [
              {
                id: grant.credentialId,
                header: grant.header as "authorization" | "x-api-key",
                prefix: (grant.credentialPrefix ?? "") as "" | "Bearer " | "Basic ",
              },
            ]
          : [],
    }));
  return {
    fingerprint: job.fingerprint,
    enabled: job.enabled,
    nativeNotifications: Boolean(
      job.systemAlertsAvailable && job.nativeNotifications,
    ),
    schedule:
      job.kind === "interval"
        ? { kind: "interval", seconds: job.seconds }
        : { kind: "daily", hour, minute, timezone: job.timezone },
    permissions: {
      metadataRead: Boolean(job.metadataRead),
      frontmatterRead: Boolean(job.frontmatterRead),
      notifications: Boolean(job.notifications),
      frontmatterFields: job.fields
        .filter((field) => field.enabled)
        .map((field) => field.name),
      ...(network.length ? { network } : {}),
    },
  };
}
