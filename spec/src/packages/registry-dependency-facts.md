# Packages / Registry dependency facts

These are source registry coordinates for active first-party dependencies.
Each importer retains its own reviewed range and lock identity. Workspace-owned
packages, internal workspace links and Deno code stay outside dependency writes.
Source facts do not assert publication, CI, deployment or installed-host adoption.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json (devDependencies)` | `@lapis-notes/bases` | `^0.4.0` | `0.4.0` |
| `package.json (devDependencies)` | `@lapis-notes/bookmarks` | `^0.1.12` | `0.1.12` |
| `package.json (devDependencies)` | `@lapis-notes/graph` | `^0.1.12` | `0.1.12` |
| `package.json (devDependencies)` | `@lapis-notes/history` | `^0.5.0` | `0.5.0` |
| `package.json (devDependencies)` | `@lapis-notes/markdown` | `^0.3.1` | `0.3.1` |
| `package.json (devDependencies)` | `@lapis-notes/markdown-lint` | `^0.1.5` | `0.1.5` |
| `package.json (devDependencies)` | `@lapis-notes/search` | `^0.1.12` | `0.1.12` |
| `package.json (devDependencies)` | `@lapis-notes/source-editor` | `^0.1.11` | `0.1.11` |
| `package.json (devDependencies)` | `@lapis-notes/spellcheck` | `^0.1.6` | `0.1.6` |
| `package.json (devDependencies)` | `@lapis-notes/wordcount` | `^0.1.5` | `0.1.5` |
| `package.json (devDependencies)` | `@lapismd/design-core` | `^0.16.0` | `0.16.0` |
| `package.json (devDependencies)` | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `package.json (devDependencies)` | `@lapismd/mira-editor` | `~0.0.5` | `0.0.5` |
| `package.json (devDependencies)` | `@lapismd/mira-plugin-ai` | `~0.0.4` | `0.0.4` |
| `package.json (devDependencies)` | `@lapismd/mira-plugin-mermaid` | `~0.0.5` | `0.0.5` |
| `package.json (devDependencies)` | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |
| `package.json (devDependencies)` | `@lapismd/storybook-addon-visual-delta` | `0.1.5` | `0.1.5` |
| `packages/api/package.json (dependencies)` | `@lapismd/ai-host` | `^0.3.0` | `0.3.0` |
| `packages/api/package.json (dependencies)` | `@lapismd/design-core` | `^0.16.0` | `0.16.0` |
| `packages/api/package.json (dependencies)` | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `packages/api/package.json (peerDependencies)` | `@lapismd/design-core` | `^0.8.0 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0 \|\| ^0.14.0 \|\| ^0.15.0 \|\| ^0.16.0` | Peer support |
| `packages/api/package.json (peerDependencies)` | `@lapismd/mira` | `~0.1.3 \|\| ~0.2.0` | Peer support |
| `packages/app-profile/package.json (dependencies)` | `@lapis-notes/history` | `^0.5.1` | `0.5.1` |
| `packages/app-profile/package.json (dependencies)` | `@lapis-notes/markdown` | `^0.3.3` | `0.3.3` |
| `packages/app-profile/package.json (dependencies)` | `@lapis-notes/search` | `^0.1.13` | `0.1.13` |
| `packages/app-profile/package.json (dependencies)` | `@lapis-notes/source-editor` | `^0.1.12` | `0.1.12` |
| `packages/app-profile/package.json (dependencies)` | `@lapismd/agent-ui` | `^0.2.8` | `0.2.8` |
| `packages/app-profile/package.json (dependencies)` | `@lapismd/design-core` | `^0.16.0` | `0.16.0` |
| `packages/app-profile/package.json (dependencies)` | `@lapismd/jj-history` | `^0.1.0` | `0.1.0` |
| `packages/file-explorer/package.json (dependencies)` | `@lapismd/design-core` | `^0.7.0 \|\| ^0.8.0 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0 \|\| ^0.14.0 \|\| ^0.15.0 \|\| ^0.16.0` | `0.16.0` |
| `packages/ui/package.json (dependencies)` | `@lapismd/design-core` | `^0.16.0` | `0.16.0` |
| `packages/ui/package.json (peerDependencies)` | `@lapismd/design-core` | `^0.7.0 \|\| ^0.8.0 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0 \|\| ^0.14.0 \|\| ^0.15.0 \|\| ^0.16.0` | Peer support |
| `packages/web/package.json (dependencies)` | `@lapis-notes/history` | `^0.4.0` | `0.4.0` |
| `packages/web/package.json (dependencies)` | `@lapismd/design-core` | `^0.16.0` | `0.16.0` |
| `packages/web/package.json (dependencies)` | `@lapismd/jj-history` | `~0.1.0` | `0.1.0` |
| `packages/web/package.json (dependencies)` | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `packages/web/package.json (dependencies)` | `@lapismd/mira-editor` | `~0.0.5` | `0.0.5` |
| `packages/workspace/package.json (dependencies)` | `@lapismd/design-core` | `^0.16.0` | `0.16.0` |

Manifest, peer and integrity facts SHA256: `14726c34d920ff06a415adffb93896d6fd9999a9365675b55cfe5cf4e13beb86`.

<!-- dependency-intake:framework-registry:end -->
