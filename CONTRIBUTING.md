# Contributing

Thanks for contributing to `@majornutcracker/design-system`. This monorepo uses Yarn workspaces and Turborepo. Follow the setup and conventions below so lint, format, and commits stay consistent.

## Setup

1. Use Node from `.nvmrc` (`22.23.1`; engines require `>=20`):

   ```bash
   nvm use
   ```

2. Install with Yarn Classic (`1.22`):

   ```bash
   yarn install
   ```

   The `prepare` script runs Husky and wires git hooks.

3. Build packages (required before examples that import `dist/`):

   ```bash
   yarn build
   ```

### Native Android / iOS (optional)

For `yarn dev:react-native:android` / `:ios`, configure shell env (see [README](./README.md#environment-variables-turbo-pass-through)):

- `JAVA_HOME` (JDK 17)
- `ANDROID_HOME` / `ANDROID_SDK_ROOT`
- `PATH` including SDK tools
- `GRADLE_USER_HOME` (optional)

iOS needs Xcode on the system `PATH`.

## Repository layout

```
apps/
  example-react/           # Next.js example
  example-react-native/    # Expo 58 bare example (version source of truth for critical deps)
packages/
  core/                    # tokens + theme
  react/                   # web components
  react-native/            # RN components
docs/
  branching.md             # branch naming + release branches
  versioning.md            # package SemVer policy
  publishing.md            # CI + manual publish workflows
```

## Scripts

| Script                           | Purpose                                                   |
| -------------------------------- | --------------------------------------------------------- |
| `yarn build`                     | Build all packages under `packages/*`                     |
| `yarn lint`                      | Lint via Turbo (tsc / `expo lint`)                        |
| `yarn typecheck`                 | Typecheck via Turbo                                       |
| `yarn format`                    | Prettier write                                            |
| `yarn format:check`              | Prettier check (no write)                                 |
| `yarn precommit`                 | Same as Husky pre-commit (lint-staged + lint + typecheck) |
| `yarn clean`                     | Clean package outputs                                     |
| `yarn dev:react`                 | Next example                                              |
| `yarn dev:react-native`          | Expo Metro                                                |
| `yarn dev:react-native:prebuild` | Generate `android/` / `ios/`                              |
| `yarn dev:react-native:android`  | Native Android run                                        |
| `yarn dev:react-native:ios`      | Native iOS run                                            |

## Turborepo

Config: [`turbo.json`](./turbo.json).

- `"ui": "tui"` — Terminal UI required for interactive tasks.
- `globalPassThroughEnv` — forwards Android/Java/`PATH` (and related) into tasks.
- Task flags used by examples:
  - `persistent` + `interactive` on `dev`, `android`, `ios` (Next / Expo need a real TTY)
  - `dependsOn: ["^build"]` so package `dist/` exists before apps run
  - `cache: false` on long-lived / native tasks

Run Turbo commands from the **repo root**. Prefer root scripts (`yarn dev:react-native:android`, etc.) over calling Turbo from a nested app folder.

## Prettier

Config: [`.prettierrc.json`](./.prettierrc.json). Ignore list: [`.prettierignore`](./.prettierignore).

| Option          | Value                         |
| --------------- | ----------------------------- |
| Quotes          | double (`singleQuote: false`) |
| Print width     | `80`                          |
| Indent          | `2` spaces                    |
| Semicolons      | yes                           |
| Trailing commas | `all`                         |
| End of line     | `lf`                          |

Ignored paths include `node_modules`, `dist`, `build`, `.next`, `.expo`, `android/`, `ios/`, lockfiles, and generated stubs (`expo-env.d.ts`, `next-env.d.ts`).

```bash
yarn format        # apply
yarn format:check  # CI (the pre-commit hook formats staged files instead)
```

## Git hooks (Husky)

Hooks live in [`.husky/`](./.husky/). Installed via `"prepare": "husky"`.

### `pre-commit`

Runs (same as `yarn precommit`):

1. `yarn lint-staged` — Prettier on the staged files only; it fixes them and adds them back to the commit (config: `lint-staged` in the root `package.json`).
2. `yarn turbo run lint typecheck` — lint and typecheck every workspace. Turbo's cache skips the ones that did not change, so only the first commit after touching a package pays for a full run.

Fix lint or type errors before committing. `yarn format:check` is not part of the hook: it only reports, and CI runs it.

### `commit-msg`

Runs Commitlint with [`@commitlint/config-conventional`](./commitlint.config.cjs).

Examples:

```text
feat(core): add amber color scale
fix(react): correct Button disabled opacity
docs: update versioning policy
chore: bump prettier
```

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

## Versioning and changelogs

Package SemVer rules (when `core` vs adapters bump, and how adapters reset on `core` releases) are documented in:

**[docs/versioning.md](./docs/versioning.md)**

Also note:

- Align monorepo critical deps to **`apps/example-react-native` (Expo)** — least permissive stack.
- Each published package has `README.md` (basic usage), `REFERENCE.md` (full API), and `CHANGELOG.md` under `packages/*/`. On release, update changelog always; update README/REFERENCE when usage or API docs change (see [docs/versioning.md](./docs/versioning.md)).
- Package SemVer rules: **[docs/versioning.md](./docs/versioning.md)**.
- Branch naming, release branches, and `main` protection: **[docs/branching.md](./docs/branching.md)**.
- npm publish is manual via Actions only: **[docs/publishing.md](./docs/publishing.md)**.
- Community standards: **[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)**.
- Security reports: **[SECURITY.md](./SECURITY.md)** (do not open public issues for vulnerabilities).

## Pull request checklist

- [ ] Branch name follows [docs/branching.md](./docs/branching.md) (`<type>/<scope>/<short-description>`)
- [ ] PR title is a Conventional Commit (it becomes the squash commit on `main`)
- [ ] `yarn build` succeeds
- [ ] `yarn lint`, `yarn typecheck`, and `yarn format:check` pass
- [ ] Commit messages follow Conventional Commits
- [ ] Package version / changelog updated if publishing (see [versioning](./docs/versioning.md) and [publishing](./docs/publishing.md))
- [ ] Examples still run if you touched public APIs (`yarn dev:react` / `yarn dev:react-native`)
- [ ] PR description uses the repository pull request template
