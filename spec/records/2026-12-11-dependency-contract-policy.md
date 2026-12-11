# Dependency contract policy

Routine version updates and lockfile refreshes use content-based classification
for every author on PRs and main. Stable exact contract slots replace repeated
versions/hashes. Source-owned manifests, registry/peer coverage and integrity
remain authoritative; functional, source, release and App ownership gates remain.

Exact unchanged-contract regression fails before and passes after the migration.
All 28 canonical intake cases and seven spec lanes plus App ownership and
spec regression tests pass. The new fixture advances Core while keeping all
canonical chapters unchanged and still rejects oversized contracts.

The source graph is preserved for this migration; released validator 0.2.2
adoption follows separately without specification edits. No visual baselines
were changed. Hosted checks remain pending and blocking.
