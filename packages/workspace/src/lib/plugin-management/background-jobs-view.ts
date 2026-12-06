import { ItemView, type WorkspaceLeaf } from "@lapis-notes/api";
import { mount, unmount } from "svelte";
import BackgroundJobsList from "./BackgroundJobsList.svelte";

export const BACKGROUND_JOBS_VIEW_TYPE = "background-jobs";

export type BackgroundJobListItem = {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  kind: "interval" | "daily";
  minutes: number;
  time: string;
  timezone: string;
};

/** Presentational jobs leaf. Registration and the admitted port stay outside this view. */
export class BackgroundJobsView extends ItemView {
  private component: ReturnType<typeof mount> | null = null;

  constructor(
    leaf: WorkspaceLeaf,
    private readonly jobs: BackgroundJobListItem[],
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
      props: { jobs: this.jobs },
    });
  }

  unload(): void {
    if (this.component) void unmount(this.component);
    this.component = null;
  }
}
