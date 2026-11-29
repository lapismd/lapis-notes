# Native metadata domain publication and consumer closure

LN-DB-064 source, package publication and both native-host registry-adoption
gates are complete. The [original source receipt](2026-11-29-native-metadata-domain-observation.md)
retains its reproduced failure, corrected fixture, exact repaired test, eight-case
native observation family and1,871 API cases. Metadata commits and reset still
invalidate the facade; unrelated durable domains keep their raw database
notifications without refreshing native metadata consumers.

## Source and public package

[Notes PR214](https://github.com/lapismd/lapis-notes/pull/214) merges source
`a28867c2722f0925df85b38a4b313a8952d93b8c` after green required CI46271048861.
[Release PR215](https://github.com/lapismd/lapis-notes/pull/215) publishes API0.6.20
from `813fbcb1eb28f30dab606bc6d4a9366a1ba8baea`. Release run46274891414 succeeds;
its verification-only retry followed actual registry visibility and did not
republish the package. Registry bytes are independently verified:

- Tarball: `https://registry.npmjs.org/@lapis-notes/api/-/api-0.6.20.tgz`.
- Bytes: `778921`.
- SHA256: `458ec67a143266b3e371567efdcc8e20d9c5c22b5bdcc3d5436c0196f15b18f8`.
- SRI: `sha512-bK7Gqd63Jls/7hLYiu60CkX2psK7rHOAFfHILGSih5drc+/asMC7W0TajfolwniOEqtwVqnjbVpFGi0sgAxHkw==`.

An additional manual full run46272044635 is not an overall pass: governance
comparison context and a PWA artifact fetch fail. Its complete Storybook
interaction job passes247 cases across59 files. Those original attempts remain
retained with the governance/Web-host owners. Regular source PR214 and the later
[documentation PR216](https://github.com/lapismd/lapis-notes/pull/216) pass their
required Web and source checks. Native-domain qualification does not relabel the
failed manual run or waive unrelated Web work.

## Registry consumers

| Consumer | Delivered source and acceptance                                                                                                                                                                                                                                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server   | [PR168](https://github.com/lapismd/lapis-server/pull/168) adopts API0.6.20; subsequent source52fb9fcca542f0c3abd8e881bf9f5617bdfd6c3d has green CI46281792885 and the [verified public image](https://github.com/lapismd/lapis-server/blob/86df0e098b513f53f814ad400ad2904f50d83157/spec/records/2026-11-29-background-network-final-image.md). |
| Desktop  | [PR76](https://github.com/lapismd/lapis-desktop/pull/76) merges checked headba7f0422ab7c973d0c8e2b1dd73ba248a519f045 as ee45b0387f2a06fd16c1993c3b750bc29eacf9ed after every required check passes in CI46289872187. The merged Git tree c297e3c55f1ca2868a6cdd744296cfd7896d9dc5 matches the checked head.                                     |

Both delivered manifests declare API `^0.6.20`; public Workspace remains on its
released range and one API peer context. Desktop's private AI archive remains a
separate prerequisite. Neither consumer uses an SDK source overlay.

Server's frozen-registry local intake passes the original20-second startup
boundary with600 dormant plugins:87 commands and93 database calls. Original
request budgets and failed receipts remain unchanged. Its full hosted/catalog,
source and package-intake checks pass before normal merge.

Desktop's current-runtime actual Linux family passes all12 cases on
source5282ee9800b4b32006c574fbeacfc5146f8d63d2, including metadata/Search/Graph,
detach, cold rebuild, Tasks, background jobs and scoped network journeys. Runtime
code, dependency lock and native fixture inputs are unchanged at deliveredba7;
its metadata/provenance-only repair then passes981 governance,749 TypeScript and
301 Rust cases, with2 existing ignored. The exact evidence regression and all23
evidence fixture cases also pass. Hosted catalog, both actual native build
checks and validation are green. Existing macOS OS acceptance remains separate
and is not replayed for the metadata-domain patch.

Desktop PR75's later qualification-only supplement remains separately tracked;
its runtime parent repair is already included and qualified in delivered PR76.
It does not reopen LN-DB-064's completed package and consumer gates.
