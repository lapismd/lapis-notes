import { afterEach, describe, expect, it } from "vitest";
import { tick } from "svelte";
import { Modal } from "../settings.svelte";
import { FuzzySuggestModal as Fuzzy } from "../suggest";

const app = { workspace: { getCommandHostDocument: () => document } } as never;
const settle = async () => {
  await tick();
  await new Promise((resolve) => setTimeout(resolve, 50));
};
const dialogs = () => document.querySelectorAll("[data-slot=dialog-content]");

afterEach(() => {
  document.body.replaceChildren();
});

describe("Modal rendering", () => {
  it("renders its dialog in the host document once opened", async () => {
    const modal = new Modal(app);
    modal.setTitle("Hello");
    modal.setContent("Body text");
    modal.open();
    await settle();
    expect(dialogs()).toHaveLength(1);
    expect(document.body.textContent).toContain("Body text");
    modal.close();
    await settle();
    expect(dialogs()).toHaveLength(0);
  });

  it("shows a suggest modal's input and results inside the dialog", async () => {
    class Fruit extends Fuzzy<string> {
      getItems = () => ["apple", "pear"];
      getItemText = (item: string) => item;
      onChooseItem() {}
    }
    const modal = new Fruit(app);
    modal.setPlaceholder("Pick fruit");
    modal.open();
    await settle();
    const dialog = document.querySelector("[data-slot=dialog-content]");
    expect(dialog?.querySelector("input.prompt-input")).not.toBeNull();
    expect(dialog?.textContent ?? "").toContain("apple");
  });
});
