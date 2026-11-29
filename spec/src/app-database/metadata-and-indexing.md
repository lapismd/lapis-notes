# App Database / Metadata and indexing

Metadata teardown also drains the owning App's native operation observer under
[LN-PLUG-129](../plugin-model/application-services.md#ln-plug-129), including
selected-native teardown. Accepted native work remains owned by its host.

LN-PKG-185 filters the core Vault enumeration used by discovery consumers.
The retained resource map, explicit metadata reads and database persistence
formats remain unchanged; discovery exclusions are not backup or access policy.

An explicitly selected [native background owner](../architecture/rust-indexing-lifetime.md)
fences client-generated metadata and its known projections under LN-CORE-006.
Accepted client writes drain before ownership changes; queries and unrelated
domains remain available. An absent App-owned port retains browser processing.

## LN-DB-064 — Native metadata observation ordering

<a id="ln-db-064"></a>

**Requirement.** The native metadata facade MUST deliver compatible metadata changes whether a committed database change precedes or follows its Vault create, modify or rename event. Delivery MUST use the current committed row and matching readable source bytes, without renderer parsing or publication. Detach MUST prevent late compatibility events while leaving native work admitted.

Native observation does not invalidate metadata consumers for unrelated durable
state commits. Resets still invalidate the facade; metadata commits retain
LN-DB-064 ordering. The [domain-isolation receipt](../../records/2026-11-29-native-metadata-domain-observation.md)
keeps source, request budgets and consumer release qualification separate.
[Registry closure](../../records/2026-11-29-native-metadata-domain-closure.md)
qualifies published API0.6.20 in both actual native consumers without changing
request budgets or native ownership.

## LN-DB-002 — Database: expose a descriptor with provider, engine, transport

<a id="ln-db-002"></a>

**Requirement.** Every database MUST expose a descriptor with provider, engine, transport, role, storage mode, and query capabilities. Consumers MUST NOT infer capabilities from implementation names.

## LN-DB-004 — Turso storage: persist indexed files, metadata, links, tags, properties

<a id="ln-db-004"></a>

**Requirement.** Turso storage MUST persist indexed files, metadata, links, tags, properties, plugin projections, notifications, history, search documents, chunks, embedding state, and application metadata in normalized tables. Metadata and other durable domains MUST NOT depend on a whole-database compatibility snapshot.

## LN-DB-057 — Complete Search index statistics

<a id="ln-db-057"></a>

**Requirement.** Search index statistics MUST count each stored chunk as ready,
pending or error, treating missing or unknown embedding status as pending.
Nullable error strings MUST retain empty strings, including after replacing or
deleting an error-owning document. Memory and Turso MUST retain this classification.

The shared native storage owner retains LN-DB-004/057 through the same prepared
document/chunk fixture. Publication, rollback, cold reopen and body-free manifest
reads qualify storage independently of native embedding generation and retrieval.

## LN-DB-058 — Unicode-safe Search chunk boundaries

<a id="ln-db-058"></a>

**Requirement.** Generated Search chunks MUST retain their exact source text and
UTF-16 offsets without dividing a surrogate pair. A target cutoff inside a pair
MUST advance to the pair's end before chunk construction. The retained and native
preparation implementations MUST share conformance evidence for this boundary.

## LN-DB-059 — Complete Search table evaluation

<a id="ln-db-059"></a>

**Requirement.** Search table evaluation MUST evaluate every eligible candidate
before ranking and applying the final result limit. Provider and path predicates
MAY narrow candidates only when preserving the complete query's result
membership and ordering. Path-only Search MUST retain the same final results.

## LN-DB-060 — Unicode-safe Search snippets

<a id="ln-db-060"></a>

**Requirement.** Clipped Search snippets MUST retain complete Unicode scalars at
both boundaries. Offsets and match ranges MUST remain UTF-16-based and refer to
the retained source text. Retained and native implementations MUST share
conformance evidence for this boundary.

## LN-DB-061 — Native indexed-file upsert stages

<a id="ln-db-061"></a>

**Requirement.** Native indexed-file upsert MUST commit core metadata before
optional task projection work, retaining LN-DB-020. An omitted task MUST leave
existing task state unchanged; explicit null MUST delete it; a task record MUST
upsert it. A later projection failure MUST preserve and publish earlier committed
stages under LN-CORE-003.

## LN-DB-062 — Native indexed-file rename

<a id="ln-db-062"></a>

**Requirement.** Native indexed-file rename MUST preserve the retained direct-Turso
metadata, incoming links, notebook, task, projection and Search effects in one
transaction. An absent indexed source MUST remain a no-op. Successful publication
MUST include both paths and their rename pair; failure MUST roll back every
domain and revision.

## LN-DB-063 — Native indexed-file deletion

<a id="ln-db-063"></a>

**Requirement.** Native indexed-file deletion MUST atomically tombstone the file
and clear its source-owned metadata, notebook, task, projection and Search state
as retained by direct Turso. Its committed notification MUST identify every
affected domain, including notebook. Failed publication MUST retain the previous
state and revision.

## LN-DB-005 — Lexical retrieval: use Turso full-text search when available. Unsupported

<a id="ln-db-005"></a>

**Requirement.** Lexical retrieval MUST use Turso full-text search when available. Unsupported optimizations MAY degrade to Turso table evaluation while reporting the degraded capability.

## LN-DB-006 — Semantic retrieval: store float vectors in Turso and use

<a id="ln-db-006"></a>

**Requirement.** Semantic retrieval MUST store float vectors in Turso and use Turso vector distance or indexes. Active query paths MUST NOT load sqlite-vec.

## LN-DB-007 — Document and query embeddings: generated locally through the provider-neutral embedding contract

<a id="ln-db-007"></a>

**Requirement.** Document and query embeddings MUST be generated locally through the provider-neutral embedding contract. Configuration MUST remain lazy until the first semantic index or query, and changing model identity or dimensions MUST invalidate affected vectors.

Native inference qualification under LN-DB-007 uses real model outputs and exact
retained tokenization, padding and truncation. CPU floating-point comparisons
retain an explicit tolerance; a fake encoder or token-hash fallback cannot
qualify the current model. Native host-supplied runtime/model assets remain
separate from portable configuration and host adoption.
Reference acceptance includes Unicode, mixed padded batches, configured
truncation, normalized and unnormalized vectors, and explicit unavailable errors.

Native provider configuration retains portable model identity and options, with
no native path fields. The database owner persists configuration and invalidates
old vectors in one committed Search change. Configuration and cold reopen stay
lazy. Admitted model assets load on an owned blocking worker; a detached waiter
cannot cancel publication. Runtime status remains observable while that worker
loads or infers. Missing assets produce explicit error state without token-hash
substitution. Native asset installation/download remains a separate intake gate.

## LN-DB-008 — Hybrid retrieval: combine lexical and vector candidates

<a id="ln-db-008"></a>

**Requirement.** Hybrid retrieval MUST combine lexical and vector candidates through the shared API result contract and reciprocal-rank fusion. Structured-query correctness MUST remain API-owned.

## LN-DB-009 — Legacy SQLite files remain untouched

<a id="ln-db-009"></a>

**Requirement.** Legacy SQLite files MUST NOT be opened, imported, migrated, or deleted. Removing backward compatibility MUST also remove their runtime dependencies and query paths.

## LN-DB-014 — API-owned property evaluation: merge indexed vault properties with normalized search-document

<a id="ln-db-014"></a>

**Requirement.** API-owned property evaluation MUST merge indexed vault properties with normalized search-document metadata without persisting provider fields into the metadata index.

## LN-DB-015 — Search document: retain its singular domain source-provider id,

<a id="ln-db-015"></a>

**Requirement.** Each search document MUST retain its singular domain source-provider id, and search queries MUST support an optional allowlist of source-provider ids across memory, Turso, and browser-proxy transports. Provider filtering MUST occur before result limits are applied, while an absent or empty allowlist MUST preserve unfiltered search behavior.

## LN-DB-016 — Search queries: support one normalized vault-relative path prefix across

<a id="ln-db-016"></a>

**Requirement.** Search queries MUST support one normalized vault-relative path prefix across memory, Turso, and browser-proxy transports. Prefix filtering MUST occur before ranking and result limits, match only the selected path or descendants, and preserve unfiltered behavior when absent.

## LN-DB-017 — AppDatabase: persist namespaced plugin projections as disposable rows

<a id="ln-db-017"></a>

**Requirement.** AppDatabase MUST persist namespaced plugin projections as disposable rows with typed indexed values, source freshness, and edges. The vault file remains authoritative.

## LN-DB-018 — AppDatabase: expose allowlisted queryProjection, getProjectionRow, and queryRelated over

<a id="ln-db-018"></a>

**Requirement.** AppDatabase MUST expose allowlisted `queryProjection`, `getProjectionRow`, and `queryRelated` over a serializable query AST. Callers MUST NOT receive raw SQL.

## LN-DB-019 — Core Markdown indexing: store links as reference. A domain projection

<a id="ln-db-019"></a>

**Requirement.** Core Markdown indexing MUST store links as `reference`. A domain projection MAY derive `task-entry`, `list-entry`, or `navigation-item` only from its resolved document model; heading text alone MUST NOT assign structural meaning.

## LN-DB-020 — Core file-index writes: commit independently of plugin projections. A failed

<a id="ln-db-020"></a>

**Requirement.** Core file-index writes MUST commit independently of plugin projections. A failed projection MUST NOT block metadata and MUST hide stale rows.

## LN-DB-021 — Query AST: support and, or, not, compare, in, exists

<a id="ln-db-021"></a>

**Requirement.** The query AST MUST support and, or, not, compare, in, exists, select, orderBy, limit, and cursor after. Default queries MUST return only current ready rows.

Projection fields name direct own properties, including literal dots. The shared
evaluator defines scalar/null comparisons and locale ordering. SQL candidate
planning can retain extra rows but cannot discard a possible evaluator match or
cut a page before that complete ordering. Cursor continuation follows the same
null policy and row-ID tie ordering. Selection retains own JSON fields without
changing the result object's prototype.

Related queries apply the same target registration, private-read authority and
current-source checks as direct row reads. Incoming queries resolve path-only
edges against the queried row's source path. Target filtering precedes the final
result limit.

## LN-DB-022 — Plugin namespaces for projection IDs

<a id="ln-db-022"></a>

**Requirement.** Projection IDs MUST be namespaced by plugin id. Other plugins MAY query public projections and MUST NOT query private ones or write another plugin's rows.

## LN-DB-023 — Public task projection queries

<a id="ln-db-023"></a>

**Requirement.** `queryTasks` and `getTaskRow` MAY wrap the public `tasks/task` projection. `listTaskDescendants` MUST follow resolved `task-entry` and `list-entry` projection edges rather than infer structure from generic indexed links.

The retained Turso facade uses current projection reads for ID lookup and task
view queries. Its path lookup reads the compatibility `task_records` table;
descendant traversal retains breadth-first edge-ordinal order, path-only targets
and cycle deduplication. Native staging keeps this boundary while general
`queryRelated` retains its explicit private/current-target checks.

## LN-DB-024 — Public tasks/task projection version 4: retain the complete RRULE and tracking contracts

<a id="ln-db-024"></a>

**Requirement.** Public `tasks/task` projection version 4 MUST retain the complete RRULE and tracking contracts as disposable JSON, MUST index the current effective occurrence date and state plus the local date for which they were resolved, and task view queries MUST use those effective fields so Review contains only carried overdue occurrences and Upcoming contains one future occurrence per Task row.

## LN-DB-025 — Public tasks/occurrence projection rows: disposable observations sourced from exact daily Markdown

<a id="ln-db-025"></a>

**Requirement.** Public `tasks/occurrence` projection rows MUST be disposable observations sourced from exact daily Markdown ranges, MUST identify one task and occurrence date with pending, completed, or missed outcome data, and MUST retain quantitative value, unit, duration, and source offsets without becoming occurrence authority.

## LN-DB-027 — Indexed metadata: expose async per-file, paginated, tag-facet, property-facet, incoming-link

<a id="ln-db-027"></a>

**Requirement.** Indexed metadata MUST expose async per-file, paginated, tag-facet, property-facet, incoming-link, outgoing-link, resolved-link, and unresolved-link queries. Queryable tag, property, and link fields MUST use typed indexed columns rather than JSON scans.

## LN-DB-030 — Turso v2 migration: validate normalized metadata, Search, History, task, notification

<a id="ln-db-030"></a>

**Requirement.** The Turso v2 migration MUST validate normalized metadata, Search, History, task, notification, and projection rows before activating direct SQL. Failure MUST preserve the prior database and MUST NOT rebuild or discard database-only History.

## LN-DB-031 — Warm metadata startup: make persisted queries available before background vault

<a id="ln-db-031"></a>

**Requirement.** Warm metadata startup MUST make persisted queries available before background vault reconciliation. A matching reconciliation checkpoint MUST skip the full manifest scan, and an unchanged vault MUST NOT read note bodies, metadata payload JSON, Search content, or History payloads during database open.

## LN-DB-032 — 50,000-note warm-vault performance lane: enforce bounded metadata memory and native/WASM readiness

<a id="ln-db-032"></a>

**Requirement.** A 50,000-note warm-vault performance lane MUST enforce bounded metadata memory and native/WASM readiness and query budgets. A 100,000-note lane MUST report non-blocking stress results.

### Acceptance details

The dedicated performance runner verifies a warm 50,000-note vault:

- Database open plus queryable metadata readiness MUST complete within 1 second for native Turso and 2.5 seconds for WASM/OPFS at p95 over five runs.
- Per-file lookup MUST complete within 25ms native and 75ms WASM/OPFS at p95.
- Indexed tag, property, and backlink queries MUST complete within 200ms native and 500ms WASM/OPFS at p95.
- The metadata hot cache MUST retain at most 512 entries, and unchanged warm startup MUST read zero Markdown bodies.
- A 100,000-note run MUST report the same measurements without blocking the required lane.

The vault side of warm reconciliation MUST iterate loaded files without
constructing a second vault-sized collection. Exact-path manifest lookups are
bounded to 500 paths so new files can be found without hydrating metadata JSON.
The recorded 2026-08-23 native and WASM/OPFS results are retained in
`performance/metadata-database-2026-08-23.md`.

The public `tasks/task` `planKind` field mirrors Tasks document `plan.at`:
`anytime`, `morning`, `afternoon`, `evening`, or `time`, with `planTime` for
clock values. Task YAML does not store `all-day`; that token is reserved for
a future calendar or event resource.

The task projection stores the recurrence object rather than expanding a task
into virtual rows. Its indexed `effectiveOccurrenceDate`,
`effectiveOccurrenceState`, and `effectiveForDate` fields are refreshable
runtime projections. The `tasks/occurrence` projection is separate: it records
what daily Markdown says happened and may be deleted and rebuilt without
changing either the Task document or the daily note.

## LN-DB-033 — Compatibility metadata snapshot import and export: remain deprecated for one release. Production startup

<a id="ln-db-033"></a>

**Requirement.** Compatibility metadata snapshot import and export MAY remain deprecated for one release. Production startup MUST NOT invoke either operation or maintain the snapshot after normalized writes.

## LN-DB-035 — Metadata and Search reconciliation: store independent versioned checkpoints in app_meta. Metadata

<a id="ln-db-035"></a>

**Requirement.** Metadata and Search reconciliation MUST store independent versioned checkpoints in `app_meta`. Metadata fingerprints MUST cover processable path, mtime, size, and parser signature and MAY restrict those inputs to consumer-selected files; Search fingerprints MUST additionally cover provider identity and version, projection signature, and chunk settings. A checkpoint MUST advance only after successful reconciliation or a drained incremental update, while missing, stale, failed, or cancelled work MUST remain fail-closed.

## LN-DB-036 — Opt-in desktop telemetry: trace bounded native database lifecycle, manifest, query

<a id="ln-db-036"></a>

**Requirement.** Opt-in desktop telemetry MAY trace bounded native database lifecycle, manifest, query, and indexing-boundary operations. It MUST preserve the AppDatabase method contract and MUST NOT export database identifiers, arguments, paths, Search text, document rows, or result contents.

## LN-DB-037 — Metadata and Search reconciliation telemetry: distinguish checkpoint hit, miss, completion, cancellation,

<a id="ln-db-037"></a>

**Requirement.** Metadata and Search reconciliation telemetry MUST distinguish checkpoint hit, miss, completion, cancellation, and failure without changing `app_meta` checkpoint semantics. It MAY report bounded totals, processed, changed, deleted, result, provider-failure, and batch counts, but MUST NOT export manifest rows, fingerprints, paths, Search terms, snippets, or exception messages.

## LN-DB-038 — Indexed metadata paging: accept an optional metadata-domain projection while preserving

<a id="ln-db-038"></a>

**Requirement.** Indexed metadata paging MUST accept an optional metadata-domain projection while preserving the complete-row default. Direct Turso providers MUST materialize each requested page with bounded table-level reads and bind-safe path chunks rather than per-file child queries. AppDatabase MUST also expose an allowlisted path-only Search operation so consumers that need membership sets do not receive document bodies, snippets, or metadata payloads.

## LN-DB-039 — Indexed metadata path-prefix filters: remain valid for large bounded sets. Direct

<a id="ln-db-039"></a>

**Requirement.** Indexed metadata path-prefix filters MUST remain valid for large bounded sets. Direct SQLite providers MUST compile disjunctions with bounded expression depth instead of a linear `OR` tree, while callers that expand graph neighbourhoods MUST still split path sets below the provider bind budget.

## LN-DB-041 — Episodic and curated memory Search documents: use distinct provider ids and scope-bearing synthetic

<a id="ln-db-041"></a>

**Requirement.** Episodic and curated memory Search documents MUST use distinct provider ids and scope-bearing synthetic paths. Provider and scope filters MUST apply before candidate limits, while embedding identity changes MUST retain the existing disposable reindex behavior.

## LN-DB-042 — Memory recall signals: store only a per-vault salted query fingerprint

<a id="ln-db-042"></a>

**Requirement.** Memory recall signals MUST store only a per-vault salted query fingerprint, day, bounded score, and count. Raw queries MUST NOT enter memory state, telemetry, job errors, or review artifacts.

## LN-DB-043 — Memory jobs: support one renewable owner lease, bounded attempts

<a id="ln-db-043"></a>

**Requirement.** Memory jobs MUST support one renewable owner lease, bounded attempts, resumable cursors, and post-commit `memory` change notifications. Losing a lease or failing a job MUST leave published Search rows and durable vault files intact.

## LN-DB-044 — Memory schema migration: additive and transactional. Deleting all derived memory

<a id="ln-db-044"></a>

**Requirement.** The memory schema migration MUST be additive and transactional. Deleting all derived memory tables and Search rows MUST permit a deterministic rebuild from transcripts, curated Markdown, revision files, reviews, and exclusions without touching unrelated AppDatabase domains.

## Native Search observation

Search uses the same App-owned observer when a native port is selected. Its
client MUST NOT publish Search documents, chunks or reconciliation checkpoints;
queries retain the existing AppDatabase contract.
Progress MUST retain native failures and pending convergence without announcing
the Search index ready.

## LN-DB-065 — Search selection during App replacement

<a id="ln-db-065"></a>

**Requirement.** A new native App whose Search plugin is absent, disabled or failed MUST explicitly drain retained native Search before completing metadata startup. An enabled plugin awaiting metadata-loaded declaration MUST retain its owner. Search controls MUST preserve declaration/disable order, including a late enable during startup drain. Passive App detach MUST retain native work; failed drains MUST remain visible without renderer fallback.

Plugin skill receipts are vault-owned files under `.agents`; the installer does not add an AppDatabase writer or change metadata ownership. See [the skill contract](../plugin-model/application-services.md#ln-plug-131).

App teardown drains its optional background-job observation under LN-PLUG-142
after metadata disposal; it does not stop the native owner or add a writer.
