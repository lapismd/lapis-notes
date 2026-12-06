import { ItemView, type WorkspaceLeaf } from "@lapis-notes/api";
import { mount, unmount } from "svelte";
import BackgroundJobsLeaf from "./BackgroundJobsLeaf.svelte";
import type { BackgroundJobDestination } from "./background-jobs-model";

export const BACKGROUND_JOBS_VIEW_TYPE = "background-jobs";
export const BACKGROUND_JOBS_ICON = "alarm-clock-check";

export type {
  BackgroundJobCredentialSetting,
  BackgroundJobDestination,
  BackgroundJobListItem,
  BackgroundJobNetworkSetting,
} from "./background-jobs-model";

/** Jobs leaf. It calls the admitted background-jobs port for per-job controls. */
export class BackgroundJobsView extends ItemView {
  private component: ReturnType<typeof mount> | null = null;

  constructor(
    leaf: WorkspaceLeaf,
    private readonly destinations: BackgroundJobDestination[] = [],
  ) {
    super(leaf);
    this.icon = BACKGROUND_JOBS_ICON;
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
    this.component = mount(BackgroundJobsLeaf, {
      target: this.contentEl,
      props: { app: this.app, destinations: this.destinations },
    });
  }

  unload(): void {
    if (this.component) void unmount(this.component);
    this.component = null;
  }
}
