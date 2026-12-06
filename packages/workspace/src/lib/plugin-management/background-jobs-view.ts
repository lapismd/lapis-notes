import { ItemView, type WorkspaceLeaf } from "@lapis-notes/api";
import { mount, unmount } from "svelte";
import BackgroundJobsList from "./BackgroundJobsList.svelte";

export const BACKGROUND_JOBS_VIEW_TYPE = "background-jobs";

export type BackgroundJobNetworkSetting = {
  origin: string;
  methods: string[];
  allowPrivateNetwork: boolean;
  approved: boolean;
  privateNetwork: boolean;
  credentialId?: string;
  header?: string;
  sendCredential: boolean;
};

export type BackgroundJobCredentialSetting = {
  id: string;
  configured: boolean;
  unavailableReason?: string;
};

export type BackgroundJobDestination = {
  runnerId: string;
  vaultId: string;
  vaultName: string;
};

export type BackgroundJobListItem = {
  id: string;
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
  nextRun?: string;
  lastRun?: string;
  lastError?: string;
  interrupted?: boolean;
  destination: string;
  destinationVault: string;
};

/** Presentational jobs leaf. Registration and the admitted port stay outside this view. */
export class BackgroundJobsView extends ItemView {
  private component: ReturnType<typeof mount> | null = null;

  constructor(
    leaf: WorkspaceLeaf,
    private readonly jobs: BackgroundJobListItem[],
    private readonly destinations: BackgroundJobDestination[] = [],
  ) {
    super(leaf);
    this.icon = "clock";
  }

  getViewType(): string {
    return BACKGROUND_JOBS_VIEW_TYPE;
  }

  getDisplayText(): string {
    return "Background jobs";
  }

  getClosePersistenceScope(): "layout" {
    return "layout";
  }

  protected onOpen(): Promise<void> {
    return Promise.resolve();
  }

  protected onClose(): Promise<void> {
    return Promise.resolve();
  }

  load(): void {
    this.unload();
    this.contentEl.style.height = "100%";
    this.contentEl.style.minHeight = "0";
    this.contentEl.style.overflow = "hidden";
    this.component = mount(BackgroundJobsList, {
      target: this.contentEl,
      props: { jobs: this.jobs, destinations: this.destinations },
    });
  }

  unload(): void {
    if (this.component) void unmount(this.component);
    this.component = null;
  }
}
