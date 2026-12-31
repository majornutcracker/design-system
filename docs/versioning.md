# Versioning

Packages follow [SemVer](https://semver.org/). Published packages:

| Package                                       | Role                                                                                |
| --------------------------------------------- | ----------------------------------------------------------------------------------- |
| `@majornutcracker/design-system-core`         | Tokens and theme API. Owns **minor** and **major**. Patch is always `0`.            |
| `@majornutcracker/design-system-react`        | React (web) components. Depends on `core`. **Patch-only** between `core` releases.  |
| `@majornutcracker/design-system-react-native` | React Native components. Depends on `core`. **Patch-only** between `core` releases. |

The repository root (`@majornutcracker/design-system`) is not versioned: it is `private`, carries no `version` field, and is the workspace manager rather than a package.

## How the `core` dependency resolves

`react` and `react-native` pin `core` to an **exact** version (`"@majornutcracker/design-system-core": "0.1.0"`) — never `*`, never a local path. That single value is both what the monorepo links against and what ships to npm.

**Locally.** Yarn 1 workspaces link a dependency to the package on disk when the local workspace's version _satisfies_ the declared range. `packages/core` is `0.1.0` and the adapters ask for `0.1.0`, so Yarn symlinks `node_modules/@majornutcracker/design-system-core` to `packages/core` and never contacts the registry — there is no `yarn.lock` entry for these packages at all. This is why the pin works even while `core` is unpublished.

**When published.** `npm publish` uploads `package.json` verbatim; Yarn 1 has no `workspace:*` protocol and rewrites nothing on the way out. The exact pin is what consumers install, so an adapter always resolves the `core` it was built and tested against.

The private examples under `apps/` depend on `*` deliberately — they are never published, so any local version satisfies them. Published packages must keep the exact pin.

> **The pin must move with `core`'s version.** If `core` goes to `0.2.0` and an adapter still asks for `0.1.0`, Yarn stops linking the workspace, and since `core` is on npm it fails **silently**: Yarn installs the released `0.1.0` under `node_modules/@majornutcracker/design-system-react/node_modules/`, and the adapter builds against a different `core` than the one in `packages/core`, with `CORE_VERSION` reporting the stale one. `scripts/publish-package.mjs` refuses to publish on this mismatch, but the place to fix it is the bump, not the publish.

## Bumping package versions

### Rules

- **`core`** only bumps **minor** or **major**. After a bump, its version always ends in `.0` (patch stays `0`). Never publish a `core` patch (`x.y.Z` with `Z > 0`).
- **`react`** and **`react-native`** only bump **patch** when they change without a `core` release.
- When **`core`** releases, both adapters are **reset** to the same version as `core` (`x.y.0`), even if an adapter was already ahead on patches (e.g. `1.3.1`).
- Pre-`1.0` releases follow the same rules: the first published line is `0.1.0`, the next `core` release is `0.2.0`, and an adapter patch is `0.1.1`. Reaching `1.0.0` is a deliberate statement about API stability, not an automatic step.

### `core` changes

1. Bump `core`:
   - **minor** — additive API, new tokens/themes, non-breaking fixes that ship with `core`
   - **major** — breaking changes to tokens, theme shape, or exports. Before `1.0.0` these go in a **minor**, marked as **Breaking** in the changelog
2. Set **both** `react` and `react-native` to that exact version (`x.y.0`).
3. Point their dependency on `@majornutcracker/design-system-core` to that version.
4. Sync runtime version strings (see [Version constants](#version-constants)).

Example:

| Package        | Before  | After `core` minor |
| -------------- | ------- | ------------------ |
| `core`         | `1.3.0` | `1.4.0`            |
| `react`        | `1.3.1` | `1.4.0` (reset)    |
| `react-native` | `1.3.0` | `1.4.0` (reset)    |

This avoids collisions: if `react` is already `1.3.1`, the next `core` line must be `1.4.0`, not another `1.3.x`.

### Only `react` or only `react-native` changes

No `core` API change:

- Bump **only that package** with a **patch** (`x.y.Z`).
- Leave `core` and the other adapter unchanged.
- Sync that package’s `VERSION` string (and leave `CORE_VERSION` as-is unless `core` also changed).

Example: `core` / `react-native` at `1.3.0`, fix in `react` only → `react` `1.3.0` → `1.3.1`.

### Version constants

Each package exports a string that must match its `package.json` `"version"` after every bump:

| Package        | File                                   | Export         | Value                                             |
| -------------- | -------------------------------------- | -------------- | ------------------------------------------------- |
| `core`         | `packages/core/src/version.ts`         | `VERSION`      | same as `core`’s `package.json`                   |
| `react`        | `packages/react/src/version.ts`        | `VERSION`      | same as `react`’s `package.json`                  |
| `react`        | same file                              | `CORE_VERSION` | re-export of `core`’s `VERSION` (do not hardcode) |
| `react-native` | `packages/react-native/src/version.ts` | `VERSION`      | same as `react-native`’s `package.json`           |
| `react-native` | same file                              | `CORE_VERSION` | re-export of `core`’s `VERSION` (do not hardcode) |

On a **`core`** release: update `core`’s `VERSION`, then set both adapters’ `VERSION` to the same `x.y.0`. `CORE_VERSION` in adapters follows automatically from the dependency once `core` is rebuilt.

On an **adapter-only** patch: update only that adapter’s `VERSION` (and its `package.json`).

Examples (`example-react`, `example-react-native`) import these exports to display package versions; after a bump, rebuild packages so `dist/` picks up the new strings.

### Summary

| What changed        | `core`                                | `react`               | `react-native`        |
| ------------------- | ------------------------------------- | --------------------- | --------------------- |
| `core`              | bump **minor** or **major** (`*.*.0`) | set to same as `core` | set to same as `core` |
| only `react`        | unchanged                             | **patch** only        | unchanged             |
| only `react-native` | unchanged                             | unchanged             | **patch** only        |

**Rule of thumb:** adapters advance with patches under the current `core` minor. The next `core` release opens a new minor/major and snaps both adapters back to `x.y.0`.

## Documentation updates on every release

When you bump a package, update its docs in the same change:

| Artifact         | When                                                                                                                                                        |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`   | **Always** — SemVer bump for the package(s) you release.                                                                                                    |
| `src/version.ts` | **Always** — keep `VERSION` equal to that package’s `package.json` version (`CORE_VERSION` stays a re-export from `core`).                                  |
| `CHANGELOG.md`   | **Always** — move notes under the new version (Keep a Changelog).                                                                                           |
| `README.md`      | **Always** if install, basic usage, peers, or links changed; keep it short (basic usage only).                                                              |
| `REFERENCE.md`   | **When the public API changes** — props, exports, tokens, types, or behavior documented there. Skip only for pure internals with no user-facing API change. |

Links inside those files must stay within the package (`./REFERENCE.md`, `./CHANGELOG.md`, `./LICENSE`) or use an absolute `https` URL. A published package ships alone, without its siblings or the repo's `docs/`, so a relative link that escapes the folder — `](../` — is broken for every reader on npm. `scripts/publish-package.mjs` refuses to publish when it finds one.

If `core` changes the theme/token contract, update `core`’s `REFERENCE.md` and check adapter references (`react`, `react-native`) for stale prop or theme docs. Adapter-only patches update that adapter’s changelog and, if needed, its README/REFERENCE.

## Critical dependencies (monorepo)

Runtime versions are pinned at the workspace root via `resolutions` (and apps/examples):

- `react` / `react-dom` — `19.3.0`
- `react-native` — `0.88.2`
- `typescript` — `~6.0.3`
- `@types/react` — `~19.3.0`

**Align the monorepo to `apps/example-react-native` (Expo).** That app is the most constrained and the least tolerant of mismatched versions (`react`, `react-native`, peer tooling). Prefer bumping critical deps when Expo / React Native require it, then bring `example-react` (Next) and the packages into the same versions. Do not let the web example or packages drift ahead of the Expo stack.

Bump those only when upgrading that Expo / React Native line; that is separate from package SemVer above.

### Security overrides

Two more `resolutions` force a patched major where the package that asks for it still pins a vulnerable one. They only affect this repo, not who installs our packages. Remove each one when its parent catches up:

| Override                      | Remove when                                                                 |
| ----------------------------- | --------------------------------------------------------------------------- |
| `react-native-svg/css-select` | `react-native-svg` asks for `css-select` 7 (patched `css-what`, `domutils`) |
| `@expo/fingerprint/minimatch` | `@expo/fingerprint` asks for `minimatch` 11                                 |

## Bump checklist

Every file that carries a package's version, to go through on each release PR. Work out first which packages the release touches: a **`core` release** touches all three (the adapters reset to `core`'s version), an **adapter patch** touches only that adapter.

### For each package in the release

- [ ] `packages/<pkg>/package.json` — `"version"`.
- [ ] `packages/<pkg>/src/version.ts` — `VERSION`, equal to `package.json`. Leave `CORE_VERSION` alone: it is a re-export from `core`.
- [ ] `packages/<pkg>/CHANGELOG.md` — rename `## [Unreleased]` to `## [x.y.z] - YYYY-MM-DD` and add a new empty `## [Unreleased]` above it.
- [ ] `packages/<pkg>/README.md` and `REFERENCE.md` — only if install, usage or the public API changed (see [Documentation updates](#documentation-updates-on-every-release)).

### Only on a `core` release

- [ ] `packages/react/package.json` and `packages/react-native/package.json` — the exact pin in `dependencies["@majornutcracker/design-system-core"]`, set to the new `core` version.
- [ ] `packages/react/CHANGELOG.md` and `packages/react-native/CHANGELOG.md` — a `- Built on \`@majornutcracker/design-system-core\` x.y.0.` line in the new section, even when the adapter itself has no other change.
- [ ] `SECURITY.md` — the **Supported versions** table: the new line (`x.y.x`) for all three packages. Before `1.0.0` every `core` minor is a new line; from `1.0.0` on, change it only on a major.
- [ ] `.github/ISSUE_TEMPLATE/bug_report.yml` — the example in the `version` field's `description` and its `placeholder`.

### Do not change

- `apps/example-react` and `apps/example-react-native` — they depend on the packages with `*`, so any local version links. They show the versions at run time through `VERSION` and `CORE_VERSION`.
- `yarn.lock` — it has no entries for the workspace packages; a bump leaves it unchanged.
- Historical mentions of a published version: the older sections of each `CHANGELOG.md`, the worked examples in [branching.md](./branching.md) and in this file, and the notes on the manual `0.1.0` publish in [publishing.md](./publishing.md) and `SECURITY.md`.

### Find what is left

After the edits, search for the previous version, here `0.1.0` (and its line, `0.1.x`):

```sh
git grep -nE '0\.1\.(0|x)' -- ':!yarn.lock'
```

Every match left should be one of the historical mentions above. Then run the checks in the next section.

## Before publishing: verify the bump

After editing versions, before opening the PR:

```sh
yarn build
yarn workspaces info   # every mismatchedWorkspaceDependencies must be []
grep -h '"version"' packages/*/package.json
grep -rh 'VERSION = ' packages/*/src/version.ts
```

`yarn workspaces info` is the authoritative check on the pin: a package listed under `mismatchedWorkspaceDependencies` is one Yarn refused to link locally — exactly the drift described above. It must be empty for every workspace.

Each published package's `package.json` version, its `src/version.ts` `VERSION`, and the adapters' pin on `core` must all agree with the release you intend.

`scripts/publish-package.mjs` re-checks this at publish time and refuses to publish when the `VERSION` constant disagrees with `package.json`, when an adapter's pin disagrees with the local `core`, or when the `core` version an adapter requires is not on npm yet. That last one enforces the publish order: **`core` first**, then the adapters.

## Publishing

Bump versions in a PR on a `release/<package>/<version>` branch, merge to `main`, then run the **Release** workflow manually from `main`, once per package, `core` first. See [branching.md](./branching.md) and [publishing.md](./publishing.md).

## Fixing a bad release

npm versions are immutable. Once `1.4.0` is published you cannot republish it — the workflow reports `Skip ... (already on npm)` and exits. The only remedy is to bump again and publish a new version: a patch for an adapter, the next minor for `core`.

If a released version is actively broken, `npm deprecate` it with a message pointing at the replacement, then publish the fix. Avoid `npm unpublish`: it breaks any lockfile that already references the version.
