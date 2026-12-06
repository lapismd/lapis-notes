import { describe, expect, it, vi } from "vitest";
import type { App } from "@lapis-notes/api";

vi.mock("@lapis-notes/workspace", () => ({
  BACKGROUND_JOBS_ICON: "alarm-clock-check",
  BACKGROUND_JOBS_VIEW_TYPE: "background-jobs",
  BackgroundJobsView: class {
    unload = vi.fn();
  },
}));

import { BackgroundJobsView } from "@lapis-notes/workspace";
import { registerNotesBackgroundJobs } from "./background-jobs";

function fixture(existing = false) {
  const View = BackgroundJobsView as unknown as new () => BackgroundJobsView;
  const leaf = {
    view: existing ? new View() : { getViewType: () => "empty" },
    setViewState: vi.fn(async () => {
      leaf.view = new View();
    }),
  };
  Object.assign(leaf.view, {
    getViewType: () => (existing ? "background-jobs" : "empty"),
  });
  let ribbon!: { callback: () => void };
  let command!: { callback: () => void };
  const removeRibbon = vi.fn();
  const app = {
    workspace: {
      registerView: vi.fn(),
      unregisterView: vi.fn(),
      getLeavesOfType: vi.fn(() => (existing ? [leaf] : [])),
      getLeaf: vi.fn(() => leaf),
      revealLeaf: vi.fn(async () => {}),
      activateLeaf: vi.fn(),
      leftRibbon: {
        addItem: vi.fn((item) => {
          ribbon = item;
          return removeRibbon;
        }),
      },
    },
    commands: {
      registerCommand: vi.fn((item) => {
        command = item;
      }),
      unregisterCommand: vi.fn(),
    },
  } as unknown as App;
  return { app, leaf, removeRibbon, ribbon: () => ribbon, command: () => command };
}

describe("background jobs registration", () => {
  it("opens a new leaf from the ribbon and command", async () => {
    const f = fixture();
    registerNotesBackgroundJobs(f.app);
    expect(f.app.workspace.registerView).toHaveBeenCalledWith(
      "background-jobs",
      expect.any(Function),
    );
    expect(f.ribbon()).toMatchObject({
      id: "app:background-jobs",
      icon: "alarm-clock-check",
    });
    expect(f.command()).toMatchObject({
      id: "app:open-background-jobs",
      name: "Open Background jobs",
    });
    await f.ribbon().callback();
    await Promise.resolve();
    await Promise.resolve();
    expect(f.leaf.setViewState).toHaveBeenCalledWith({
      type: "background-jobs",
      state: {},
    });
    expect(f.app.workspace.revealLeaf).toHaveBeenCalledWith(f.leaf);
    expect(f.app.workspace.activateLeaf).toHaveBeenCalledWith(f.leaf);
  });

  it("reuses an open leaf and releases the registration", async () => {
    const f = fixture(true);
    const release = registerNotesBackgroundJobs(f.app);
    await f.command().callback();
    expect(f.leaf.setViewState).not.toHaveBeenCalled();
    expect(f.app.workspace.revealLeaf).toHaveBeenCalledWith(f.leaf);
    release();
    expect(f.leaf.view.unload).toHaveBeenCalled();
    expect(f.removeRibbon).toHaveBeenCalled();
    expect(f.app.commands.unregisterCommand).toHaveBeenCalledWith(
      "app:open-background-jobs",
    );
    expect(f.app.workspace.unregisterView).toHaveBeenCalledWith(
      "background-jobs",
    );
  });
});
