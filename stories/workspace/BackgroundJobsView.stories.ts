import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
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

function visibleText(root: HTMLElement, text: string) {
  return within(root)
    .getAllByText(text)
    .filter((node) => !node.closest("[aria-hidden='true']"));
}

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
    expect(
      canvasElement.querySelector(
        '[data-hint-target-id="ribbon:app:background-jobs"]',
      ),
    ).toHaveAccessibleName("Background jobs");
    await canvas.findByRole("button", { name: /Refresh saved data/ });
    await canvas.findByRole("button", { name: /Daily digest/ });
    await canvas.findByRole("button", { name: /Sync bank balances/ });
    await canvas.findByRole("heading", { name: "Refresh saved data" });
    await expect(
      canvas.getByRole("checkbox", { name: "Enable Refresh saved data" }),
    ).toBeChecked();
    await expect(
      canvas.getByRole("checkbox", { name: "Enable Daily digest" }),
    ).toBeChecked();
    await expect(
      canvas.getByRole("checkbox", { name: "Enable Sync bank balances" }),
    ).not.toBeChecked();
    await expect(
      canvas.getByRole("list", { name: "Sync bank balances status" }),
    ).toBeVisible();
    await expect(canvas.getByText("Paused")).toBeVisible();
    await canvas.findByRole("heading", { name: "Refresh saved data" });
    await expect(canvas.getByLabelText("Read saved metadata")).toBeChecked();
    await canvas.findByRole("button", { name: "Run now" });
    await userEvent.click(canvas.getByRole("button", { name: "View runs" }));
    await canvas.findByRole("heading", { name: "Previous runs" });
    await expect(canvas.getByText("3 runs")).toBeVisible();
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter runs by status" }),
    );
    await userEvent.click(await page.findByRole("option", { name: "Failed" }));
    await userEvent.click(page.getByRole("option", { name: "Paused" }));
    await expect(canvas.getByText("2 runs")).toBeVisible();
    await userEvent.click(page.getByRole("option", { name: "Failed" }));
    await userEvent.click(page.getByRole("option", { name: "Paused" }));
    await expect(canvas.getByText("3 runs")).toBeVisible();
    await userEvent.click(
      page.getByRole("button", { name: "Exclude Completed" }),
    );
    await expect(canvas.getByText("2 runs")).toBeVisible();
    await userEvent.click(
      page.getByRole("button", { name: "Clear exclusion of Completed" }),
    );
    await expect(canvas.getByText("3 runs")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const dayTriggers = () =>
      canvasElement.querySelectorAll<HTMLElement>(".job-run-day__trigger");
    await userEvent.click(
      canvas.getByRole("button", { name: "Collapse all runs" }),
    );
    await waitFor(() => {
      expect(dayTriggers().length).toBeGreaterThan(0);
      for (const trigger of dayTriggers()) {
        expect(trigger).toHaveAttribute("aria-expanded", "false");
      }
    });
    await userEvent.click(
      canvas.getByRole("button", { name: "Expand all runs" }),
    );
    await waitFor(() => {
      for (const trigger of dayTriggers()) {
        expect(trigger).toHaveAttribute("aria-expanded", "true");
      }
    });
    const day = canvasElement.querySelector(".job-run-day") as HTMLElement;
    const dayCounts = day.querySelector(".job-run-day__counts") as HTMLElement;
    const dayTrigger = day.querySelector(".job-run-day__trigger") as HTMLElement;
    expect(dayTrigger.getBoundingClientRect().right).toBeGreaterThan(
      dayCounts.getBoundingClientRect().left + 8,
    );
    await userEvent.click(dayTrigger);
    await waitFor(() =>
      expect(dayTrigger).toHaveAttribute("aria-expanded", "false"),
    );
    await userEvent.click(dayTrigger);
    await waitFor(() =>
      expect(dayTrigger).toHaveAttribute("aria-expanded", "true"),
    );
    await expect(
      canvas.getAllByText("Saved metadata could not be read.").length,
    ).toBeGreaterThan(1);
    await userEvent.click(
      canvas.getByRole("button", { name: "Close Previous runs column" }),
    );
    await userEvent.click(
      canvas.getByRole("button", { name: "Interval: Every 5 minutes" }),
    );
    const seconds = within(canvasElement.ownerDocument.body).getByRole(
      "spinbutton",
      { name: "Interval in seconds" },
    );
    await userEvent.clear(seconds);
    await userEvent.type(seconds, "600");
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await expect(
      canvas.getByRole("button", { name: "Interval: Every 10 minutes" }),
    ).toBeVisible();
    await waitFor(() => {
      expect(visibleText(canvasElement, "10m").length).toBeGreaterThan(0);
      expect(canvas.getAllByText("Every 10 minutes")).toHaveLength(2);
    });
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await expect(canvas.getByTestId("job-command")).toHaveTextContent(
      '"seconds":600',
    );
    await userEvent.click(
      canvas.getByRole("button", { name: /Sync bank balances/ }),
    );
    await canvas.findByRole("heading", { name: "Sync bank balances" });
    await expect(
      canvas.getByText("The connection closed before balances were saved."),
    ).toBeVisible();
    await expect(visibleText(canvasElement, "Interrupted")).toHaveLength(1);
    await userEvent.click(canvas.getByRole("button", { name: "View runs" }));
    await canvas.findByRole("heading", { name: "Previous runs" });
    for (const status of [
      "Completed",
      "Failed",
      "Running",
      "Ready",
      "Transferred",
    ]) {
      await expect(visibleText(canvasElement, status).length).toBeGreaterThan(
        0,
      );
    }
    await expect(visibleText(canvasElement, "Interrupted").length).toBeGreaterThan(
      1,
    );
    await expect(canvas.getByText("Unknown time")).toBeVisible();
    await expect(canvas.getByText("2 runs")).toBeVisible();
    await expect(
      canvas.getByText("The bank returned an unexpected response."),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Close Previous runs column" }),
    );
    await canvas.findByLabelText(
      "Connect to https://bank.example (GET)",
    );
    await canvas.findByLabelText("New key for bank-token");
    await canvas.findByRole("option", {
      name: "Field notes, runner 9f2c1a40-7b18-4e2d-9c55-1a0e6d4b8821",
    });
    await userEvent.click(
      canvas.getByRole("option", {
        name: "Archive, runner c31e88b2-0a44-4f91-b6d0-77a91c2e10ab",
      }),
    );
    await expect(
      canvas.getByRole("button", { name: "Release to destination" }),
    ).toBeEnabled();
    await userEvent.click(
      canvas.getByRole("button", { name: "Release to destination" }),
    );
    await expect(canvas.getByTestId("job-command")).toHaveTextContent(
      '"toVaultId":"vault-archive"',
    );
    await userEvent.click(
      canvas.getByRole("button", { name: "Acknowledge interrupted run" }),
    );
    await expect(canvas.getByTestId("job-command")).toHaveTextContent(
      '"kind":"resolve"',
    );
  },
};
