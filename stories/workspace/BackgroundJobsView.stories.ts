import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, waitFor, within } from "storybook/test";
import type { App } from "@lapis-notes/api";
import BackgroundJobsViewSurface from "./BackgroundJobsViewSurface.svelte";

const meta = {
  title: "Workspace/Background Jobs View",
  component: BackgroundJobsViewSurface,
  tags: ["test", "visual-pending", "!autodocs"],
  parameters: { layout: "fullscreen", a11y: { test: "error" } },
} satisfies Meta<typeof BackgroundJobsViewSurface>;
export default meta;
type Story = StoryObj<typeof meta>;

export const JobList: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(canvasElement.querySelector("[data-ready]")).not.toBeNull(),
    );
    const app = (
      canvasElement.querySelector(
        '[data-testid="background-jobs-view-story"]',
      ) as HTMLElement & { __lapisApp?: App }
    ).__lapisApp;
    expect(app?.workspace.activeLeaf?.view.getViewType()).toBe(
      "background-jobs",
    );
    await canvas.findByRole("heading", { name: "Background jobs" });
    await canvas.findByText("Refresh saved data");
    await canvas.findByText("Daily digest");
    await canvas.findByText("Sync bank balances");
    await expect(
      canvas.getByRole("checkbox", { name: "Enable Refresh saved data" }),
    ).toBeChecked();
    await expect(
      canvas.getByRole("checkbox", { name: "Enable Daily digest" }),
    ).toBeChecked();
    await expect(
      canvas.getByRole("checkbox", { name: "Enable Sync bank balances" }),
    ).not.toBeChecked();
    await expect(canvas.getByText("Paused")).toBeVisible();
  },
};
