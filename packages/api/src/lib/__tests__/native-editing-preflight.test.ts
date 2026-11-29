import { expect, it } from "vitest";
import { FileEditingSessionRegistry } from "../file-editing-sessions";
import type {
  EditingIntentCommand,
  EditingIntentValue,
  NativeEditingIntents,
} from "../native-editing-intents";

function fixture(fail = false) {
  let admit!: () => void;
  const gate = new Promise<void>((resolve) => {
    admit = resolve;
  });
  let listed!: () => void;
  const listing = new Promise<void>((resolve) => {
    listed = resolve;
  });
  const calls: EditingIntentCommand[] = [];
  let registry: FileEditingSessionRegistry;
  let started = false;
  const port: NativeEditingIntents = {
    async read(path) {
      return { path, text: "saved", version: "saved-version" };
    },
    async call(command): Promise<EditingIntentValue> {
      calls.push(command);
      if (command.kind === "list") {
        if (!started) {
          started = true;
          registry.register("Late.md", {
            native: { hold: () => () => {}, savedText: () => "saved" },
            dirty: false,
            async flush() {},
            async protect() {
              return () => {};
            },
          });
          listed();
        }
        return { kind: "states", states: [] };
      }
      if (command.kind === "acquire") {
        await gate;
        if (fail) throw new Error("Admission refused");
        return {
          kind: "state",
          state: {
            editor_id: command.editor_id,
            path: command.path,
            generation: 1,
            revision: 0,
            active: true,
            dirty: false,
            detached: false,
          },
        };
      }
      if (command.kind === "inspect") return { kind: "missing" };
      throw new Error(`Unexpected preflight operation: ${command.kind}`);
    },
  };
  registry = new FileEditingSessionRegistry(port);
  return { registry, listing, admit, calls };
}

it("joins an admission accepted during the read-only native leave check", async () => {
  const f = fixture();
  let state = "pending";
  const leave = f.registry.preflightNativeRecovery().then(
    () => {
      state = "resolved";
    },
    () => {
      state = "rejected";
    },
  );
  await f.listing;
  await new Promise((resolve) => setTimeout(resolve, 0));
  const beforeAdmission = state;
  f.admit();
  await leave;
  expect(beforeAdmission).toBe("pending");
  expect(state).toBe("resolved");
  expect(f.registry.nativeIssues.entries).toEqual([]);
  expect(f.calls.filter((command) => command.kind === "acquire")).toHaveLength(
    1,
  );
});

it("retains a failed late admission and does not retry its acquire", async () => {
  const f = fixture(true);
  const leave = f.registry.preflightNativeRecovery();
  const refusal = expect(leave).rejects.toThrow("Unresolved editing admission");
  await f.listing;
  f.admit();
  await refusal;
  expect(f.calls.filter((command) => command.kind === "acquire")).toHaveLength(
    1,
  );
  expect(f.registry.nativeIssues.entries).toEqual([
    expect.objectContaining({ phase: "admission", status: "failed" }),
  ]);
});
