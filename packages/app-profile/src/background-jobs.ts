import type { App } from "@lapis-notes/api";
import {
  BACKGROUND_JOBS_VIEW_TYPE,
  BackgroundJobsView,
} from "@lapis-notes/workspace";

/** Register the background jobs leaf before restoring persisted workspace leaves. */
export function registerNotesBackgroundJobs(app: App): () => void {
  app.workspace.registerView(
    BACKGROUND_JOBS_VIEW_TYPE,
    (leaf) => new BackgroundJobsView(leaf),
  );
  let disposed = false;
  const open = async () => {
    if (disposed) return;
    const leaf =
      app.workspace.getLeavesOfType(BACKGROUND_JOBS_VIEW_TYPE)[0] ??
      app.workspace.getLeaf(true);
    if (leaf.view.getViewType() !== BACKGROUND_JOBS_VIEW_TYPE)
      await leaf.setViewState({ type: BACKGROUND_JOBS_VIEW_TYPE, state: {} });
    if (disposed) return;
    await app.workspace.revealLeaf(leaf);
    if (!disposed) app.workspace.activateLeaf(leaf);
  };
  const removeRibbon = app.workspace.leftRibbon.addItem({
    id: "app:background-jobs",
    title: "Background jobs",
    icon: "clock",
    hidden: false,
    callback: () => void open(),
  });
  app.commands.registerCommand({
    id: "app:open-background-jobs",
    name: "Open Background jobs",
    icon: "clock",
    callback: () => void open(),
  });
  return () => {
    if (disposed) return;
    disposed = true;
    for (const leaf of app.workspace.getLeavesOfType(BACKGROUND_JOBS_VIEW_TYPE)) {
      if (leaf.view instanceof BackgroundJobsView) leaf.view.unload();
    }
    removeRibbon();
    app.commands.unregisterCommand("app:open-background-jobs");
    app.workspace.unregisterView(BACKGROUND_JOBS_VIEW_TYPE);
  };
}
