import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import BackgroundJobsSurface from "./BackgroundJobsSurface.svelte";

const meta = {
  title: "Workspace/Background Jobs",
  component: BackgroundJobsSurface,
  tags: ["test", "visual-pending", "!autodocs"],
  parameters: { layout: "fullscreen", a11y: { test: "error" } },
} satisfies Meta<typeof BackgroundJobsSurface>;
export default meta;
type Story = StoryObj<typeof meta>;

export const RunnerVaultAndTrust: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvas.findByRole("heading", { name: "Background jobs" });
    await expect(
      await canvas.findByRole("button", { name: /Copy full Runner ID/ }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: /Copy full Vault ID/ }),
    ).toBeVisible();
    await expect(canvas.getByText("Trusted")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Revoke" }));
    await waitFor(() => {
      expect(canvas.getByTestId("job-command")).toHaveTextContent(
        '"trusted":false',
      );
      expect(canvas.getByText("Not trusted")).toBeVisible();
    });
    await expect(
      canvas.queryByRole("button", { name: "Run now" }),
    ).not.toBeInTheDocument();
    await expect(
      canvas.queryByRole("combobox", { name: "Schedule" }),
    ).not.toBeInTheDocument();
  },
};

export const TrustApproval: Story = {
  args: { untrusted: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText(/workspace trust/)).toBeVisible();
    await userEvent.click(
      await canvas.findByRole("button", { name: "Approve background execution" }),
    );
    await expect(canvas.getByTestId("job-command")).toHaveTextContent(
      '"kind":"fence"',
    );
    await expect(canvas.getByText("Trusted")).toBeVisible();
  },
};

export const ControlFailure: Story = {
  args: { fail: true, untrusted: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      await canvas.findByRole("button", { name: "Approve background execution" }),
    );
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "native runner is unavailable",
    );
    await expect(canvas.getByRole("button", { name: "Refresh" })).toBeVisible();
  },
};
