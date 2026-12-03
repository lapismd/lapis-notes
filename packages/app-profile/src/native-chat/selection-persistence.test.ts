// @vitest-environment jsdom
import { afterAll, afterEach, beforeEach, expect, it, vi } from "vitest";
import { flushSync, mount, tick, unmount } from "svelte";
import type { AgentSnapshot } from "@lapismd/agent-ui/core";
import type { NativeChatSession } from "./session";

vi.hoisted(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});
const source = vi.hoisted(() => ({
  selected: "draft:first",
  snapshot: undefined as AgentSnapshot | undefined,
  listeners: new Set<(snapshot: AgentSnapshot) => void>(),
}));
vi.mock("./observer", () => ({
  NativeChatObserver: class {
    get selected() {
      return source.selected;
    }
    async read() {
      return source.snapshot!;
    }
    subscribe(listener: (snapshot: AgentSnapshot) => void) {
      source.listeners.add(listener);
      return () => source.listeners.delete(listener);
    }
    close() {
      source.listeners.clear();
    }
  },
}));
vi.mock("@lapismd/agent-ui/chat", () => ({ AgentChatScreen: () => {} }));
vi.mock("@lapismd/agent-ui/screens", () => ({ AgentHistoryScreen: () => {} }));
vi.mock("./history.svelte", () => ({
  NativeChatHistory: class {
    syncScope() {}
  },
}));
import NativeChat from "./NativeChat.svelte";

function snapshot(agent = ""): AgentSnapshot {
  return {
    sessions: [
      {
        id: source.selected,
        title: "New conversation",
        agent,
        updatedAt: "",
        status: "active",
        scope: "Projects/First",
        items: [],
      },
    ],
    agents: agent
      ? [
          {
            id: agent,
            name: "Codex",
            enabled: true,
            description: "",
            provider: "Native ACP",
            model: "",
          },
        ]
      : [],
    catalog: [],
    imports: [],
    requests: [],
    capabilities: ["new_session"],
    chat: {
      scope: "Projects/First",
      scopes: ["Projects/First"],
      files: [],
      controls: { attachments: false, approvalPolicy: false, runtime: false },
    },
  };
}
function publish() {
  for (const listener of source.listeners)
    listener(structuredClone(source.snapshot!));
  flushSync();
}
async function surface(onSelection: (id: string, scope: string) => void) {
  const target = document.createElement("div");
  document.body.append(target);
  const component = mount(NativeChat, {
    target,
    props: {
      session: {} as NativeChatSession,
      onSelection,
    },
  });
  flushSync();
  await tick();
  flushSync();
  return async () => {
    await unmount(component);
    target.remove();
  };
}
afterAll(() => vi.unstubAllGlobals());
beforeEach(() => {
  vi.useFakeTimers();
  source.selected = "draft:first";
  source.snapshot = snapshot();
  source.listeners.clear();
});
afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

it("lets the layout save finish while an empty agent catalogue keeps refreshing", async () => {
  const saved = vi.fn();
  let pending: ReturnType<typeof setTimeout> | undefined;
  const onSelection = vi.fn(() => {
    clearTimeout(pending);
    pending = setTimeout(saved, 1000);
  });
  const close = await surface(onSelection);
  try {
    expect(onSelection).toHaveBeenCalledOnce();
    for (let i = 0; i < 10; i++) {
      publish();
      await vi.advanceTimersByTimeAsync(400);
    }
    expect(saved).toHaveBeenCalledOnce();
    expect(onSelection).toHaveBeenCalledOnce();
  } finally {
    await close();
  }
});

it("notifies real scope and conversation changes independently of the selected agent", async () => {
  source.snapshot = snapshot("codex");
  const onSelection = vi.fn();
  const close = await surface(onSelection);
  try {
    expect(onSelection).toHaveBeenLastCalledWith(
      "draft:first",
      "Projects/First",
    );
    source.snapshot.sessions[0].scope = "Projects/Second";
    publish();
    expect(onSelection).toHaveBeenLastCalledWith(
      "draft:first",
      "Projects/Second",
    );
    source.selected = "draft:second";
    source.snapshot.sessions[0].id = source.selected;
    publish();
    expect(onSelection).toHaveBeenLastCalledWith(
      "draft:second",
      "Projects/Second",
    );
    publish();
    expect(onSelection).toHaveBeenCalledTimes(3);
  } finally {
    await close();
  }
});
