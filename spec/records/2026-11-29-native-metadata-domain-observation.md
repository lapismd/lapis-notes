# Native metadata domain observation

LN-DB-064. Server PR167 CI46266393053 reaches the unchanged100-database-call
cold startup limit. Its earlier same-production main run passes at93. The
unmodified Omarchy boundary passes once at93 calls; this is nonreproduction,
not a repair. A separate metrics-only diagnostic also observes93 calls and
identifies generated sync-state reads associated with configuration saves.

Native MetadataCache.handleDatabaseChange currently emits index-changed for
every durable domain, including meta-only commits. Native metadata consumers
then requery facets even though their metadata index did not change. The new
focused test retains the raw database meta notification, follows it with a real
metadata commit and asserts only that metadata commit invalidates the facade.
Product behavior is unchanged before the focused failing run is recorded.

Source regression, complete API/source qualification, registry publication and
Desktop/Server acceptance remain pending. Original budgets, deadlines and all
failed receipts remain intact; a passing diagnostic does not waive failed CI.

The first test-authoring attempt6057ad91a76741b12b87edfaa91f27899e42d2c5
fails before the domain assertion because it calls a nonexistent observe method.
The corrected fixture uses the existing subscribeToChanges API; that attempt is
retained as a test-authoring failure, not a reproduced product defect.

The corrected exact regression on756a2c23ad57510b87b39ca0e43ea9a7d09c7eb2
fails once: the metadata facade reports the meta-only event before the real
metadata commit. The raw database notification is retained. The repair filters
only native facade invalidation: metadata commits and resets continue through
the existing ordered observation path. No renderer parser, writer, transport
cache, deadline or request-budget change is added.

On d9c4dbfaf2be5bd5ef04b28c1e91432c6ca05980 the exact regression passes,
all eight native observation cases pass, and all1,871 API cases pass. The
following spec-first gate correctly reports missing Packages and Plugin Model
chapters; both mapped chapters are now reviewed. That document attempt remains
retained. Full source/catalog and released consumer proof remain separate gates.
