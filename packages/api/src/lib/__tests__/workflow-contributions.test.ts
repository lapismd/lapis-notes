import { describe, expect, it } from "vitest";
import {
  buildLapisContributionIndex,
  validateLapisManifest,
  type LapisExtensionManifest,
} from "../lapis-extension";
import {
  isWorkflowActionContribution,
  isWorkflowSourceGlob,
  isWorkflowTriggerContribution,
  pluginTriggerDeclarations,
} from "../workflow-contributions";

const trigger = {
  id: "comments.added",
  title: "Comment added",
  description: "A comment was added to a note.",
  source: { glob: ".lapis/comments/*.json" },
  rule: { kind: "array-item-added", path: "comments[]", key: "id" },
  payload: {
    notePath: { from: "$file.path", type: "string" },
    threadId: { from: "$item.threadId", type: "string" },
    commentId: { from: "$item.id", type: "string" },
    authorId: { from: "$item.author.id", type: "string" },
  },
};
const action = {
  id: "comments.resolve",
  operation: "resolve-thread",
  title: "Resolve thread",
  input: { threadId: { type: "string", required: true } },
};

function manifest(
  contributes: Record<string, unknown>,
): LapisExtensionManifest {
  return { manifestVersion: 1, contributes } as LapisExtensionManifest;
}

describe("workflow trigger contributions", () => {
  it("accepts each closed rule kind", () => {
    expect(isWorkflowTriggerContribution(trigger)).toBe(true);
    expect(
      isWorkflowTriggerContribution({
        ...trigger,
        rule: { kind: "array-item-removed", path: "a.b[]", key: "id" },
      }),
    ).toBe(true);
    expect(
      isWorkflowTriggerContribution({
        ...trigger,
        rule: {
          kind: "field-changed",
          path: "comments[]",
          key: "id",
          field: "resolved",
          from: false,
          to: true,
        },
      }),
    ).toBe(true);
  });

  it.each([
    ["unknown rule kind", { rule: { kind: "script", path: "c[]", key: "id" } }],
    [
      "array path without []",
      { rule: { kind: "array-item-added", path: "comments", key: "id" } },
    ],
    [
      "field-changed without field",
      { rule: { kind: "field-changed", path: "c[]", key: "id" } },
    ],
    [
      "extra rule key",
      { rule: { kind: "array-item-added", path: "c[]", key: "id", code: "x" } },
    ],
    ["unprefixed id", { id: "added" }],
    ["glob escaping the vault", { source: { glob: "../x/*.json" } }],
    ["absolute glob", { source: { glob: "/etc/*.json" } }],
    ["non-json glob", { source: { glob: ".lapis/comments/*.md" } }],
    [
      "payload source outside item/doc/file",
      { payload: { a: { from: "$env.HOME", type: "string" } } },
    ],
    ["payload type", { payload: { a: { from: "$item.id", type: "object" } } }],
    ["plugin code", { handler: "main.js#run" }],
  ])("rejects %s", (_name, patch) => {
    expect(isWorkflowTriggerContribution({ ...trigger, ...patch })).toBe(false);
  });

  it("confines hidden glob paths to the plugin namespace", () => {
    expect(
      isWorkflowSourceGlob(".lapis/comments/*.json", "lapis-comments"),
    ).toBe(true);
    expect(isWorkflowSourceGlob(".lapis/other/*.json", "lapis-comments")).toBe(
      false,
    );
    expect(isWorkflowSourceGlob(".git/x.json", "lapis-comments")).toBe(false);
    expect(isWorkflowSourceGlob("notes/.secret/x.json")).toBe(false);
    expect(isWorkflowSourceGlob("data/**/*.json")).toBe(true);
  });

  it("indexes owned declarations and reports foreign or unowned ones", () => {
    expect(
      validateLapisManifest(
        "lapis-comments",
        manifest({ workflowTriggers: [trigger] }),
      ),
    ).toEqual([]);
    const foreign = validateLapisManifest(
      "lapis-comments",
      manifest({
        workflowTriggers: [{ ...trigger, id: "tasks.added" }],
      }),
    );
    expect(foreign.join()).toContain("trigger id must start with");
    const glob = validateLapisManifest(
      "lapis-comments",
      manifest({
        workflowTriggers: [
          { ...trigger, source: { glob: ".lapis/tasks/*.json" } },
        ],
      }),
    );
    expect(glob.join()).toContain("source glob");
    expect(
      validateLapisManifest(
        "lapis-comments",
        manifest({
          workflowTriggers: [trigger, trigger],
        }),
      ).join(),
    ).toContain("duplicate workflow trigger IDs");
    expect(
      validateLapisManifest(
        "lapis-comments",
        manifest({
          workflowTriggers: Array.from({ length: 17 }, (_, i) => ({
            ...trigger,
            id: `comments.t${i}`,
          })),
        }),
      ).join(),
    ).toContain("invalid bounded workflow trigger");
  });

  it("builds port declarations from valid owned triggers", () => {
    const index = buildLapisContributionIndex({
      pluginId: "lapis-comments",
      manifestPath: "/manifest.json",
      classification: "lapis-extension",
      source: "official",
      lapis: manifest({ workflowTriggers: [trigger] }),
      grantedCapabilities: [],
    });
    const entry = index.contributions.find(
      (it) => it.kind === "workflowTriggers",
    );
    expect(entry?.state).toBe("valid");
    expect(
      pluginTriggerDeclarations("lapis-comments", [trigger as never]),
    ).toEqual([{ plugin_id: "lapis-comments", ...trigger }]);
    expect(pluginTriggerDeclarations("other", [trigger as never])).toEqual([]);
  });
});

describe("workflow action contributions", () => {
  it("accepts an action and requires an owned operation", () => {
    expect(isWorkflowActionContribution(action)).toBe(true);
    const base = { operations: [{ id: "resolve-thread", version: 1 }] };
    expect(
      validateLapisManifest(
        "lapis-comments",
        manifest({ ...base, workflowActions: [action] }),
      ),
    ).toEqual([]);
    expect(
      validateLapisManifest(
        "lapis-comments",
        manifest({ workflowActions: [action] }),
      ).join(),
    ).toContain("operation declared by the plugin");
    const index = buildLapisContributionIndex({
      pluginId: "lapis-comments",
      manifestPath: "/manifest.json",
      classification: "lapis-extension",
      source: "official",
      lapis: manifest({ workflowActions: [action] }),
      grantedCapabilities: [],
    });
    expect(
      index.contributions.find((it) => it.kind === "workflowActions")?.state,
    ).toBe("invalid");
  });

  it.each([
    ["bad input type", { input: { a: { type: "object" } } }],
    ["unprefixed id", { id: "resolve" }],
    ["bad operation id", { operation: "Resolve Thread" }],
    ["unknown key", { run: "rm -rf" }],
  ])("rejects %s", (_name, patch) => {
    expect(isWorkflowActionContribution({ ...action, ...patch })).toBe(false);
  });
});
