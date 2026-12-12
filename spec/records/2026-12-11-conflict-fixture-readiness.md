# Conflict fixture readiness

LN-WS-010 retains real App, captured writer and conflict-review acceptance.
The first complete diagnostic shard passed94 stories and failed all3 conflict
stories at the default1000ms startup wait; the isolated original family passed3.
A controlled1.5-second startup in Edit And Save reproduces1 failure before the
repair. Fixture readiness previously preceded stale-writer staging. It now
follows staging; shell mount readiness remains an earlier internal phase.
The play uses the catalog's15-second App boot boundary and retains exactly one
staged conflict, visible retained review and guarded writer assertions.

This changes fixture coordination only. It does not qualify, suppress or explain
the separate intermittent browser RPC disconnect. Original browser/runtime
failures remain recorded in the task logs. No baseline is changed and visual
review remains pending. SDK0.2.2 tooling is installed locally against the source
preparation's0.2.1 manifest; the SDK-only adoption remains a separate candidate.
Final cold File Conflicts family:3 passed/0 failed, including the delayed
Edit And Save regression. All7 spec lanes, App ownership/metadata audits and
68 spec-validation tests pass. Full check/test/build/catalog and hosted
qualification remain pending.
