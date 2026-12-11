# Packages / Registry dependency facts

These are source registry coordinates for active first-party dependencies.
Each importer retains its own reviewed range and lock identity. Workspace-owned
packages, internal workspace links and Deno code stay outside dependency writes.
Source facts do not assert publication, CI, deployment or installed-host adoption.

<!-- dependency-intake:framework-registry:start -->

Dependency versions and integrity are verified from manifests and lockfiles.
Routine version updates do not require changes to this specification contract.

<!-- dependency-intake:framework-registry:end -->
