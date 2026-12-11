import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { parse, stringify } from "yaml";
import {
  validateReleaseWorkflows,
  validateVersionPrAuthentication,
} from "./check-release-workflow.mjs";
import "./ci-setup.test.mjs";
import "./main-spec-first.test.mjs";
import "./dependency-completed.test.mjs";
import "./check-release-lookup-auth.spec.mjs";

test("version PR job uses a repository-scoped App with read-only workflow authority", () => {
  const source = readFileSync(
    new URL("../.github/workflows/release.yml", import.meta.url),
    "utf8",
  );
  const job = parse(source).jobs.changesets;
  assert.deepEqual(job.permissions, { contents: "read", packages: "read" });
  assert.equal(job.if, "github.ref == 'refs/heads/main'");
  const checkout = job.steps.find((step) =>
    step.uses?.startsWith("actions/checkout@"),
  );
  assert.equal(checkout.with["persist-credentials"], false);
  const app = job.steps.find((step) => step.id === "app");
  assert.equal(app.with.owner, "${{ github.repository_owner }}");
  assert.equal(app.with.repositories, "${{ github.event.repository.name }}");
  assert.equal(app.with["permission-contents"], "write");
  assert.equal(app.with["permission-pull-requests"], "write");
  const version = job.steps.find((step) => step.id === "changesets");
  assert.equal(version.env.GITHUB_TOKEN, "${{ steps.app.outputs.token }}");
  assert.equal(version.with.version, "pnpm release:version");
  assert.equal(version.with.createGithubReleases, false);
  assert.doesNotThrow(() => validateVersionPrAuthentication(source));
});

for (const [name, mutate] of Object.entries({
  "workflow-token fallback": (job) => {
    job.steps.find((step) => step.id === "changesets").env.GITHUB_TOKEN =
      "${{ steps.app.outputs.token || github.token }}";
  },
  "expanded App scope": (job) => {
    job.steps.find((step) => step.id === "app").with.repositories =
      "lapis-notes,other-repo";
  },
  "persistent checkout": (job) => {
    job.steps.find((step) => step.uses?.startsWith("actions/checkout@")).with[
      "persist-credentials"
    ] = true;
  },
  "missing main gate": (job) => {
    delete job.if;
  },
  "publication during versioning": (job) => {
    job.steps.find((step) => step.id === "changesets").with.publish =
      "pnpm release:publish";
  },
  "workflow write authority": (job) => {
    job.permissions.contents = "write";
  },
}))
  test(`version validation rejects ${name}`, () => {
    const workflow = parse(
      readFileSync(
        new URL("../.github/workflows/release.yml", import.meta.url),
        "utf8",
      ),
    );
    mutate(workflow.jobs.changesets);
    assert.throws(
      () => validateVersionPrAuthentication(stringify(workflow)),
      /Version PR authentication:/,
    );
  });

const pinnedImage =
  "ghcr.io/lapismd/lapis-notes-ci@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";

const ci = [
  "workflow_call:",
  "build-cache:",
  "governance:",
  "quality:",
  "unit:",
  "storybook-static:",
  "storybook-interaction:",
  "storybook-specification:",
  "release-artifacts:",
  "validate:",
  "pnpm spec:first",
  "node scripts/main-spec-first.mjs",
  "pnpm packages:policy",
  "pnpm packages:pack -- --already-built",
  "node scripts/run-turbo.mjs ci:storybook-static --summarize",
  "pnpm test:storybook:run",
  "pnpm test:specification:dev",
  "STORYBOOK_INTERACTION: ${{ needs.storybook-interaction.result }}",
  "pnpm release:intent",
  "include-hidden-files: true",
  "TURBO_REMOTE_CACHE_SIGNATURE_KEY",
  "Initial packages require manual npm publication from the verified release artifact.",
  pinnedImage,
].join("\n");

const release = [
  "changesets/action@63a615b9cd06ba9a3e6d13796c7fbcb080a60a0b",
  "actions: write",
  "commitMode: github-api",
  "pnpm release:version",
  "uses: ./.github/workflows/lapis-ci.yml",
  "secrets: inherit",
  "pnpm release:publish",
  "pnpm release:verify",
  "pnpm release:notes",
  "npm-production",
  "id-token: write",
  'LAPIS_RELEASE_APPROVED: "1"',
  "github.event_name == 'workflow_dispatch' && inputs.publish == true && needs.validation.outputs.has_work == 'true'",
  pinnedImage,
].join("\n");

const pages = [
  "node scripts/run-turbo.mjs build --summarize",
  "node scripts/report-turbo-cache.mjs --github-summary",
  "actions/configure-pages@v6",
  "actions/upload-pages-artifact@v5",
  "actions/deploy-pages@v5",
  "node scripts/run-turbo.mjs ci:storybook-static --summarize",
  "storybook-static/index.html",
  "storybook-static/iframe.html",
  "uses: ./.github/actions/ci-setup",
  pinnedImage,
].join("\n");

test("accepts the expected parallel workflow structure", () => {
  assert.doesNotThrow(() => validateReleaseWorkflows({ ci, release, pages }));
});

test("rejects bootstrap token publishing", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({ ci, release: `${release}\nNPM_TOKEN`, pages }),
    /must not include NPM_TOKEN/,
  );
});

test("requires hidden release candidates in the reusable validation workflow", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({
        ci: ci.replace("include-hidden-files: true\n", ""),
        release,
        pages,
      }),
    /must include include-hidden-files: true/,
  );
});

test("requires an explicit manual dispatch before package publication", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({
        ci,
        release: release.replace(
          "github.event_name == 'workflow_dispatch' && inputs.publish == true && needs.validation.outputs.has_work == 'true'\n",
          "needs.validation.outputs.has_work == 'true'\n",
        ),
        pages,
      }),
    /must include github\.event_name == 'workflow_dispatch' && inputs\.publish == true/,
  );
});

test("rejects GitHub Actions file caching for Turbo", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({ ci: `${ci}\nactions/cache`, release, pages }),
    /must not include actions\/cache/,
  );
});

test("requires immutable CI image digests", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({
        ci: ci.replace(pinnedImage, "ghcr.io/lapismd/lapis-notes-ci:latest"),
        release,
        pages,
      }),
    /must use a digest-pinned Lapis CI image/,
  );
});

const workflow = parse(
  readFileSync(
    new URL("../.github/workflows/lapis-ci.yml", import.meta.url),
    "utf8",
  ),
);
for (const name of ["Spec-first gate", "Release intent gate"]) {
  test(`${name} preserves generated-PR exemptions and only spec checks exempt dependency bots`, () => {
    const step = workflow.jobs.governance.steps.find(
      (step) => step.name === name,
    );
    assert.ok(step, `${name} remains present`);
    const expression = new Function(
      "github",
      "contains",
      "fromJSON",
      "vars",
      `return (${step.if});`,
    );
    const condition = (github) =>
      expression(
        {
          event: {
            pull_request: { user: { login: "maintainer", type: "User" } },
          },
          ...github,
        },
        (list, item) => list.includes(item),
        JSON.parse,
        { LAPIS_DEPENDENCY_BOT_LOGIN: "" },
      );
    assert.equal(
      condition({
        event_name: "pull_request",
        head_ref: "changeset-release/main",
      }),
      false,
    );
    for (const head_ref of [
      "fix/plugin-browser",
      "changeset-release/other",
      "main",
      "",
    ]) {
      assert.equal(
        condition({ event_name: "pull_request", head_ref }),
        true,
        head_ref,
      );
    }
    for (const event_name of ["push", "workflow_call", "workflow_dispatch"]) {
      assert.equal(condition({ event_name, head_ref: "" }), false, event_name);
    }
    for (const login of [
      "dependabot[bot]",
      "renovate[bot]",
      "lapismd-dependency-bot[bot]",
    ]) {
      assert.equal(
        condition({
          event_name: "pull_request",
          head_ref: "lapis-dependencies/lapis-first-party",
          event: { pull_request: { user: { login, type: "Bot" } } },
        }),
        name === "Release intent gate",
        login,
      );
    }
  });
}

test("generated Changesets PR retains remaining validation lanes", () => {
  for (const command of ["pnpm spec:validate", "pnpm spec:build"]) {
    const step = workflow.jobs.governance.steps.find(
      (step) => step.run === command,
    );
    assert.ok(step, command);
    assert.equal(step.if, undefined, command);
  }
  for (const lane of [
    "build-cache",
    "quality",
    "unit",
    "storybook-static",
    "storybook-specification",
    "release-artifacts",
  ]) {
    assert.equal(workflow.jobs[lane].if, undefined, lane);
    assert.ok(workflow.jobs.validate.needs.includes(lane), lane);
  }
  assert.equal(workflow.jobs.validate.if, "always()");
});

test("CI runs complete web acceptance and does not package the desktop app", () => {
  assert.equal(
    workflow.jobs["web-acceptance"].steps.some(
      (step) => step.run === "pnpm test:web:e2e",
    ),
    true,
  );
  assert.equal(workflow.jobs["desktop-packaged"], undefined);
  assert.equal(workflow.env.LAPIS_CONTROLLER_CANDIDATE_COMMIT, undefined);
  const workflowText = readFileSync(
    new URL("../.github/workflows/lapis-ci.yml", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(workflowText, /package:desktop|test:desktop:packaged/);
  assert.ok(workflow.jobs.validate.needs.includes("web-acceptance"));
  assert.equal(
    workflow.jobs.validate.needs.includes("server-acceptance"),
    false,
  );
  assert.equal(
    workflow.jobs.validate.needs.includes("desktop-packaged"),
    false,
  );
});

test("required CI jobs remain retryable after a failure", () => {
  assert.notEqual(workflow.permissions.actions, "write");
  assert.equal(workflow.concurrency["cancel-in-progress"], false);
  assert.equal(workflow.jobs.validate.if, "always()");
  for (const [name, job] of Object.entries(workflow.jobs)) {
    for (const step of job.steps ?? []) {
      assert.doesNotMatch(step.run ?? "", /actions\/runs\/.*\/cancel/u, name);
      assert.notEqual(
        step.name,
        "Cancel this run after a required failure",
        name,
      );
    }
    assert.equal(job.strategy, undefined, name);
  }
});

test("rejects workflow self-cancellation", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({
        ci: `${ci}\n$GITHUB_API_URL/repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/cancel`,
        release,
        pages,
      }),
    /must not.*cancel/,
  );
});

test("Storybook browsers block every candidate", () => {
  assert.equal(workflow.on.workflow_dispatch?.inputs, undefined);
  const browser = workflow.jobs["storybook-interaction"];
  assert.equal(browser.if, undefined);
  assert.equal(browser["continue-on-error"], undefined);
  assert.ok(
    browser.steps.some((step) => step.run === "pnpm test:storybook:run"),
  );
  assert.ok(workflow.jobs.validate.needs.includes("storybook-interaction"));
  const aggregate = workflow.jobs.validate.steps[0];
  assert.equal(
    aggregate.env.STORYBOOK_INTERACTION,
    "${{ needs.storybook-interaction.result }}",
  );
  assert.match(aggregate.run, /"\$STORYBOOK_INTERACTION"/);
  const specification = workflow.jobs["storybook-specification"];
  assert.equal(specification.if, undefined);
  assert.ok(workflow.jobs.validate.needs.includes("storybook-specification"));
  assert.ok(
    specification.steps.some(
      (step) => step.run === "pnpm test:specification:dev",
    ),
  );
  assert.ok(
    !specification.steps.some((step) =>
      /quarantined|quarantine/.test(step.run ?? ""),
    ),
  );
});

test("a quarantined Storybook dispatch input is rejected", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({
        ci: `${ci}\nrun_quarantined_storybook`,
        release,
        pages,
      }),
    /run_quarantined_storybook/,
  );
});

test("release CI includes browser coverage", () => {
  const lanes = JSON.parse(
    readFileSync(new URL("./validation/lanes.json", import.meta.url), "utf8"),
  );
  assert.match(lanes["ci:release"], /pnpm test:storybook &&/);
  assert.match(lanes["ci:release"], /pnpm test:specification:dev/);
});

test("Web fixtures come from an immutable Plugins candidate", () => {
  assert.match(workflow.env.LAPIS_PLUGIN_CANDIDATE_COMMIT, /^[a-f0-9]{40}$/);
  const fixture = workflow.jobs["registry-fixture"];
  const checkout = fixture.steps.find(
    (step) => step.with?.repository === "lapismd/lapis-plugins",
  );
  assert.equal(checkout.with.ref, "${{ env.LAPIS_PLUGIN_CANDIDATE_COMMIT }}");
  const build = fixture.steps.find(
    (step) => step.name === "Build test-signed registry candidate",
  );
  assert.match(build.run, /pnpm install --frozen-lockfile/);
  assert.match(
    build.run,
    /node scripts\/create-registry-acceptance-fixture\.mjs/,
  );
  assert.ok(workflow.jobs["web-acceptance"].needs.includes("registry-fixture"));
});

test("registry fixtures reject retired Plugins source before installing or building", (t) => {
  const root = mkdtempSync(
    path.join(tmpdir(), "notes-retired-registry-source-"),
  );
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const build = workflow.jobs["registry-fixture"].steps.find(
    (step) => step.name === "Build test-signed registry candidate",
  );
  const candidate = workflow.env.LAPIS_PLUGIN_CANDIDATE_COMMIT;
  const run = (state) => {
    const log = path.join(root, `${state}.log`);
    const result = spawnSync(
      "bash",
      [
        "-e",
        "-o",
        "pipefail",
        "-c",
        `
      git() { printf '%s\\n' "$LAPIS_PLUGIN_CANDIDATE_COMMIT"; }
      pnpm() { printf '%s\\n' "$*" >> "$INSTALL_LOG"; }
      node() {
        if [ "$1" = scripts/check-retired-ai.mjs ]; then
          test "$RETIRED_SOURCE" = absent
        fi
      }
      ${build.run}
    `,
      ],
      {
        env: {
          ...process.env,
          LAPIS_PLUGIN_CANDIDATE_COMMIT: candidate,
          RETIRED_SOURCE: state,
          INSTALL_LOG: log,
        },
        encoding: "utf8",
      },
    );
    return { result, log };
  };
  const legacy = run("present");
  assert.notEqual(legacy.result.status, 0, "retired source must fail closed");
  assert.equal(existsSync(legacy.log), false, "no install or build may start");
  const current = run("absent");
  assert.equal(current.result.status, 0, current.result.stderr);
  assert.match(readFileSync(current.log, "utf8"), /install --frozen-lockfile/);
  assert.equal(build.env?.LAPIS_PLUGINS_VALIDATION_RUNTIME, "native");
});

test("Notes CI does not run server acceptance", () => {
  assert.equal(workflow.jobs["server-acceptance"], undefined);
  assert.equal(
    workflow.jobs.validate.needs.includes("server-acceptance"),
    false,
  );
  const workflowText = readFileSync(
    new URL("../.github/workflows/lapis-ci.yml", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(
    workflowText,
    /pnpm test:server|pnpm build:server:container|pnpm test:server:container|desktop-packaged/,
  );
});

test("fixture build uses the checked-out Plugins source instead of the host workflow SHA", () => {
  const build = workflow.jobs["registry-fixture"].steps.find(
    (step) => step.name === "Build test-signed registry candidate",
  );
  const candidate = workflow.env.LAPIS_PLUGIN_CANDIDATE_COMMIT;
  const script = `
    pnpm() { :; }
    git() { printf '%s\\n' "$TEST_CHECKOUT_SHA"; }
    node() { printf '%s\\n' "$GITHUB_SHA"; }
    ${build.run}
  `;
  const run = (checkout) =>
    spawnSync("bash", ["-e", "-o", "pipefail", "-c", script], {
      env: {
        ...process.env,
        GITHUB_SHA: "b".repeat(40),
        LAPIS_PLUGIN_CANDIDATE_COMMIT: candidate,
        TEST_CHECKOUT_SHA: checkout,
      },
      encoding: "utf8",
    });
  const matched = run(candidate);
  assert.equal(matched.status, 0, matched.stderr);
  assert.equal(
    matched.stdout.trim(),
    `${candidate}\n${candidate}\n${candidate}`,
  );
  assert.notEqual(run("c".repeat(40)).status, 0);
});

test("the actual Notes aggregate rejects missing acceptance in every lane", () => {
  const step = workflow.jobs.validate.steps[0];
  const success = Object.fromEntries(
    Object.keys(step.env).map((name) => [name, "success"]),
  );
  const run = (env) =>
    spawnSync("bash", ["-c", step.run], {
      env: { ...process.env, ...env },
      encoding: "utf8",
    });
  assert.equal(run(success).status, 0);
  for (const name of Object.keys(success))
    for (const result of ["skipped", "failure", "cancelled"])
      assert.notEqual(
        run({ ...success, [name]: result }).status,
        0,
        `${name}: ${result}`,
      );
});

test("Pages restores workspace builds before loading Storybook configuration", () => {
  const pagesWorkflow = parse(
    readFileSync(
      new URL(
        "../.github/workflows/publish-storybook-pages.yml",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  const steps = pagesWorkflow.jobs.build.steps;
  const setup = steps.findIndex(
    (step) => step.uses === "./.github/actions/ci-setup",
  );
  const build = steps.findIndex(
    (step) => step.run === "node scripts/run-turbo.mjs build --summarize",
  );
  const storybook = steps.findIndex(
    (step) =>
      step.run === "node scripts/run-turbo.mjs ci:storybook-static --summarize",
  );
  assert.ok(
    setup >= 0 && build > setup && storybook > build,
    "Workspace dist outputs must be available before Storybook loads its public build-tools imports.",
  );
});

test("Pages policy rejects a missing package build preflight", () => {
  assert.throws(
    () =>
      validateReleaseWorkflows({
        ci,
        release,
        pages: pages.replace(
          "node scripts/run-turbo.mjs build --summarize\n",
          "",
        ),
      }),
    /must include node scripts\/run-turbo\.mjs build --summarize/,
  );
});

test("Pages policy rejects a package build after Storybook", () => {
  const reordered =
    pages.replace("node scripts/run-turbo.mjs build --summarize\n", "") +
    "\nnode scripts/run-turbo.mjs build --summarize";
  assert.throws(
    () => validateReleaseWorkflows({ ci, release, pages: reordered }),
    /must restore package builds before building Storybook/,
  );
});
