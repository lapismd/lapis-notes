# Plugin Model / Declarative workflows

Declarative workflows are user-authored YAML definitions stored in the vault
under `.lapis/workflows/`. A workflow pairs triggers and optional conditions
with ordered actions that a native executor runs. They are distinct from the
plugin-shipped headless JavaScript jobs of LN-PLUG-141–146, which remain
unchanged.

The engine is native and owned by the shared Rust application services
(lapis-server `lapis-workflow-*` crates); Notes owns only the definition
contract, the admitted renderer port and the host-availability rules. The
workflow UI is a separately versioned first-party plugin
(`lapis-plugin-workflows`) that consumes this contract through public API
exports. Server is delivered first, Desktop reuses the same engine, and
standalone Web supplies no runner.

## LN-PLUG-151 — Vault workflow definitions

**Requirement.** Each file under `.lapis/workflows/` ending in `.yml` or `.yaml` MUST define at most one workflow. A definition MUST name its triggers and ordered actions and MAY add conditions, concurrency and retry policy. The native engine MUST validate definitions against a published schema. An invalid file MUST surface as a problem and MUST NOT run or disturb other workflows.

### Acceptance details

Definition handling satisfies all of the following:

- Unknown top-level keys, duplicate action ids and unresolved references are rejected with a path and line.
- Removing or renaming a file retires its workflow without deleting run history.
- Definition edits take effect for subsequent runs only; a running attempt keeps the version it started with.

## LN-PLUG-152 — Trigger vocabulary

**Requirement.** The v1 trigger set MUST be `manual`, `schedule`, `note` and `query`, with `task` as a defined alias of a query. A workflow MAY declare several triggers. Every run MUST record the trigger and a bounded event payload. Additional trigger kinds MUST be added by spec change and MUST be refused, not ignored, when unsupported.

## LN-PLUG-153 — Note change triggers

**Requirement.** A `note` trigger MAY filter by event kind (`create`, `modify`, `delete`, `rename`), path glob, tag and frontmatter value. Events MUST be debounced per path. A workflow MUST NOT be triggered by changes made by its own run unless the definition explicitly opts in. App state under `.lapis/` MUST NOT raise note events.

## LN-PLUG-154 — Query triggers

**Requirement.** A `query` trigger MUST evaluate a metadata, SQL, Tasks, Bases or Search query on a native schedule or index change. It MUST default to edge semantics: an item fires when it enters the result set and MUST NOT fire again until it has left. `nonempty` and `threshold` modes MAY be selected. Per-item state MUST survive restart.

### Acceptance details

Query edge semantics satisfy all of the following:

- An overdue task fires once when it becomes overdue, not on every evaluation.
- A task completed and later overdue again fires again.
- Query failures are recorded as trigger errors and do not create runs.

## LN-PLUG-155 — Conditions

**Requirement.** Conditions MUST use a bounded, side-effect-free expression language over the event, vault and run contexts. Evaluation MUST have step and time limits. A false condition MUST record a skipped run with its reason. Conditions MUST NOT read the filesystem, network, environment or secrets.

## LN-PLUG-156 — Executor contract

**Requirement.** Actions MUST run through a registered executor kind that prepares, streams evidence, cancels and returns a terminal result. An unregistered kind MUST fail the action explicitly. Executors MUST be pluggable without changing definitions that use another kind. The built-in kinds are `command`, `delay`, `webhook` and `set-metadata`; remote execution MUST use the same contract.

## LN-PLUG-157 — Command executor

**Requirement.** The `command` executor MUST run non-interactive processes with a working directory confined to the vault, an explicit environment allowlist, a timeout and process-group cancellation. Output MUST be captured as bounded evidence with secrets redacted across read boundaries. The exit status MUST determine action status. The executor MUST NOT reuse interactive terminal sessions.

## LN-PLUG-158 — Run lifecycle and evidence

**Requirement.** Each run MUST have a stable id, ordered attempts and a status from pending, running, cancel-requested, completed, failed, cancelled and skipped. Logs, step states and artifacts MUST be append-only evidence rows with a monotonic cursor. A restart MUST mark interrupted attempts rather than resume or replay them silently.

## LN-PLUG-159 — Concurrency, retry and retention

**Requirement.** A workflow MAY set a concurrency group with `skip`, `queue` or `cancel-previous`, and an action MAY set bounded retry with backoff. The engine MUST cap concurrent runs, log bytes per run and run history per workflow. Eviction MUST remove the oldest completed runs first and MUST NOT remove running ones.

## LN-PLUG-160 — Trust and consent

**Requirement.** Workflows MUST NOT execute while the vault is untrusted or in Safe Mode. A workflow MUST be disabled until the user approves its exact action text. Changing any command MUST withdraw approval. Credentials MUST come from the native credential store and MUST NOT appear in definitions, snapshots or evidence.

## LN-PLUG-161 — Admitted workflow port

**Requirement.** An App MAY receive an admitted native workflows port. The renderer MUST validate snapshots, keep the highest revision and fence late replies on detach without stopping native work. Mutations MUST NOT retry or replay automatically. Writes to definition files MUST use conditional vault writes and report conflicts.

### Acceptance details

Port admission satisfies all of the following:

- A host admits the port with `admitNativeWorkflows(app, transport)`, which the App Profile session calls when its host supplies a factory.
- The admitted session validates each reply and never retries a mutation.
- Detaching the session fences late replies without cancelling accepted native work.

## LN-PLUG-162 — Host availability

**Requirement.** Server and Desktop MAY admit the port; standalone Web MUST NOT and MUST NOT add a renderer scheduler or process fallback. Hosts without the port MUST report workflows as unavailable, explicitly and visibly. Native work MUST outlive client detach.

## LN-PLUG-163 — Workflow plugin surface

**Requirement.** The workflows plugin MUST register its movable view with `ViewAccess` command classification. Its UI MUST use the design-core App Shell with workflow, run and activity regions. It MUST render run logs incrementally from the evidence cursor and edit definitions through the Form and YAML views. Invalid YAML MUST remain editable without being saved.

## LN-PLUG-164 — Metadata filter declaration

**Requirement.** A `query` trigger of type `metadata` MUST declare a `filters` group of `and`, `or` or `not` rows of `{column, op, value}`. The workflows plugin MUST offer it without requiring the Bases plugin. A stored `bases` type MUST stay readable and run as a metadata query. A formula row MUST be reported, never ignored.

## LN-PLUG-168 — Note criteria

**Requirement.** A `note` trigger MAY declare `matches` as structured filters or one SQL query over the metadata views. The engine MUST evaluate it for the event's note only and start no run when the note does not match. A deleted note MUST be evaluated against its last indexed snapshot.

## LN-PLUG-169 — Metadata SQL views

**Requirement.** Workflow SQL MUST be one read-only `SELECT` or `WITH` over the views `notes`, `note_properties`, `note_tags` and `note_links`. It MUST NOT reach other tables, attach databases, run pragmas or write. Results MUST be row-capped and time-limited, and event values MUST bind as named parameters.

## LN-PLUG-170 — Delay step

**Requirement.** The `delay` kind MUST wait for `duration` using the definition's duration syntax, up to a documented cap. It MUST end early and report cancelled when its run is cancelled, and it MUST NOT hold a process or file open while waiting.

## LN-PLUG-171 — Webhook step

**Requirement.** The `webhook` kind MUST send one HTTP request to a URL that is part of the approved definition text and whose host is on the operator allowlist. It MUST follow no redirects, refuse private and loopback addresses unless the operator allows them, cap the recorded response and redact named secrets.

## LN-PLUG-172 — Set-metadata step

**Requirement.** The `set-metadata` kind MUST add, update or remove frontmatter properties on the event's note or a named note inside the vault. It MUST write conditionally against the note's version and retry on conflict. Its writes MUST be attributed to the run so they do not retrigger it.

## LN-PLUG-173 — Schedule triggers

**Requirement.** A `schedule` trigger MUST fire on `every` or a five-field `cron` expression in an optional IANA `timezone`, defaulting to the vault's local zone. Its last fire time MUST persist so a restart neither replays nor duplicates a run. Missed runs while the host was stopped MUST be skipped.

## LN-PLUG-174 — Plugin-contributed triggers

**Requirement.** A plugin MAY contribute workflow triggers and actions through its manifest. A trigger MUST be declarative: a sidecar glob plus a JSON difference rule and payload schema, never plugin code. The engine MUST refuse a trigger or action it does not know.

## LN-PLUG-175 — Criteria preview command

**Requirement.** The admitted workflows port MUST type a `criteria_preview` command carrying structured `filters` or `sql` criteria and an optional limit, and a `criteria_preview` reply of matching paths, total, truncation and sample rows. The session MUST accept that reply only for that command. The command MUST start no run.

## LN-PLUG-176 — Workflow trigger declaration

**Requirement.** A plugin MAY declare up to 16 `lapis.contributes.workflowTriggers`, each with an `id`, `title`, optional `description`, `source`, `rule` and `payload` and no other key. The `id` MUST be a lowercase namespace and name joined by a dot, the namespace being the plugin id or that id without a leading `lapis-`. A manifest with an unowned, duplicate or malformed trigger MUST report a diagnostic and index that trigger as invalid.

## LN-PLUG-177 — Trigger source glob

**Requirement.** `source` MUST be `{ "glob": string }`, a vault-relative glob of at most 256 characters whose final segment ends in `.json`. The glob MUST NOT be absolute, contain `..`, `\` or `:`, or reach a hidden path other than `.lapis/<namespace>/` of the declaring plugin. The engine MUST watch only matching files inside the vault.

## LN-PLUG-178 — JSON difference rules

**Requirement.** `rule` MUST be one of three kinds compared between the last seen and current document: `array-item-added`, `array-item-removed` or `field-changed`. Each names `path`, a dotted array location ending in `[]`, and `key`, the item field that identifies an item. `field-changed` also requires a dotted `field` and MAY add scalar `from` and `to` filters.

### Acceptance details

Rule evaluation satisfies all of the following:

- `array-item-added` raises one occurrence per key present now and absent before.
- `array-item-removed` raises one per key present before and absent now, using the previous item.
- `field-changed` raises one per key present in both whose `field` value differs and matches `from` and `to` when given.
- Items without a scalar key, and duplicate keys, are skipped and recorded as trigger errors.

## LN-PLUG-179 — Trigger payload schema

**Requirement.** `payload` MUST map up to 16 camel-case names to an object with a `from` source and a `type` of `string`, `number` or `boolean`. A `from` MUST be `$item` or `$doc` followed by a dotted path, or `$file` followed by `path` or `name`. The engine MUST expose the typed result as `event.payload` for conditions and templating, and MUST record an absent or mistyped value as a trigger error that drops the occurrence.

## LN-PLUG-180 — Observation baseline

**Requirement.** The engine MUST seed each matching file's baseline silently at startup and raise nothing for existing content. A file created or changed afterwards MUST be compared with its baseline, an absent baseline being empty. Unparseable JSON MUST record a trigger error and keep the baseline. A write attributed to the triggered workflow's own run MUST NOT raise an occurrence unless the definition opts in.

## LN-PLUG-181 — Workflow action declaration

**Requirement.** A plugin MAY declare up to 16 `lapis.contributes.workflowActions`. Each declares an `id` owned as in LN-PLUG-176, an `operation`, a `title`, optional `description` and an optional `input` of up to 16 camel-case names mapped to `{ "type", "required"?, "description"? }`. The `operation` MUST be an id in the same plugin's `operations`, so the action reuses the native operation host and runs no plugin code.

## LN-PLUG-182 — Plugin triggers and actions in definitions

**Requirement.** A definition MAY list `on: - plugin: { trigger: "<id>", where?: <condition> }`, where `where` is an LN-PLUG-155 condition over `event`. It MAY run a `plugin-action` step `{ action: "<id>", input?: {...} }`. An unknown trigger or action id, or a mistyped input, MUST be a definition problem, MUST NOT run and MUST NOT be silently ignored.

## LN-PLUG-183 — Plugin trigger registration port

**Requirement.** The admitted port MUST type `register_plugin_triggers` carrying `triggers`, answered `done`, and `plugin_triggers`, answered `{ kind: "plugin_triggers", triggers }`. A host MUST send only validated declarations of enabled plugins, and each registration replaces the previous set. The session MUST accept each reply only for its command and MUST reject a declaration lacking its identity, source, rule or payload.

### Acceptance details

Each declaration in `triggers` satisfies all of the following:

- It has `plugin_id`, `id`, `title`, optional `description`, `source`, `rule` and `payload`.
- Its `rule` and `payload` use the manifest shapes, with `from`, `to` and `type` unchanged.
- The engine refuses a declaration whose id duplicates another plugin's id and reports both.
- Disabling a plugin removes its triggers at the next registration.

## LN-PLUG-184 — Comments plugin triggers

**Requirement.** The comments plugin SHOULD declare `comments.added` as an `array-item-added` rule over `comments[]` keyed by `id` on `.lapis/comments/*.json`, with payload `notePath`, `threadId`, `commentId` and `authorId`. It MAY declare `comments.resolved` as a `field-changed` rule on `resolved` to `true`. Those declarations belong to the lapis-plugins repository.

## LN-PLUG-185 — Plugin trigger registrar

**Requirement.** The host MUST register the validated triggers of enabled plugins through one replacing `register_plugin_triggers` whenever plugins load, enable, disable or unload, and whenever a workflows port is admitted. It MUST debounce bursts, skip an unchanged set for the same session and send nothing without an admitted, attached port. It MUST NOT hide duplicate ids and MUST stop on disposal.

## LN-PLUG-186 — Workflow contribution exports

**Requirement.** The API package MUST export `pluginTriggerDeclarations`, `validateWorkflowContributions`, the ownership and shape checks and the contribution types from `@lapis-notes/api/workflow-contributions`. Plugin authors and hosts MUST be able to validate a manifest without importing package internals.

## LN-PLUG-187 — Plugin action registration port

**Requirement.** The admitted port MUST type `register_plugin_actions` carrying `actions`, answered `done`, and `plugin_actions`, answered `{ kind: "plugin_actions", actions }`. Each declaration carries `plugin_id`, `id`, `operation`, `title`, optional `description` and an `input` map of `{ type, required?, description? }`. Each registration replaces the previous set, and the engine refuses any declaration it cannot resolve to a native operation.

## LN-PLUG-188 — Plugin action registrar

**Requirement.** The host MUST register the validated workflow actions of enabled plugins through one replacing `register_plugin_actions` whenever plugins load, enable, disable or unload, and whenever a workflows port is admitted. It MUST debounce bursts, skip an unchanged set for the same session, send nothing without an admitted, attached port, and stop on disposal. It MUST NOT execute an action or invoke an operation itself.

## LN-PLUG-189 — Action execution belongs to the engine

**Requirement.** A `plugin-action` step MUST run only through the engine's native operations under the engine's own grant for the workflow. The renderer MUST NOT receive, claim or run workflow actions, and a vault with no native provider for the declared operation MUST refuse the action rather than defer it to a renderer.
