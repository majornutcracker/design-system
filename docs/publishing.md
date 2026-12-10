# Publishing

Packages are published from **GitHub Actions** only, via one **manual** workflow. Nothing publishes on push or PR.

## CI (automatic)

Workflow **CI** runs on every push and pull request targeting `main`:

1. **Lint · test · typecheck** (Ubuntu) — commit messages (Commitlint over the PR's or push's commits), format, `yarn build`, lint, typecheck. This is the check the `main` ruleset requires.
2. Then, in parallel, the example builds — **Build web (example)** (Next.js `example-react`), **Build Android (example)** (Expo prebuild + `assembleDebug`) and **Build iOS (example)** (macOS, Expo prebuild + `pod install` + simulator build), with Next.js, Gradle and CocoaPods caches.

Dependabot PRs that only touch the root toolchain stop after the first job; pushes to `main`, human PRs, GitHub Actions updates, updates under `apps/` and the grouped security updates (they change the shared `yarn.lock`) run the example builds too.

## Publish (manual)

**Publishing always runs from `main`.** Work is merged through pull requests first (see [branching.md](./branching.md)); a release is then cut from the resulting `main` commit, so what reaches npm is always reviewed, CI-verified code.

The **Run workflow** dropdown in the Actions UI lets you pick any branch. A real publish from anything other than `main` is rejected by the workflow. Dry runs are allowed from any branch, so you can rehearse a release branch — including the version-consistency checks in `scripts/publish-package.mjs` — before merging it.

One workflow, **Release** (`.github/workflows/release.yml`), with a **package** input. Run it from Actions → **Release** → **Run workflow**:

| `package` input | npm package                                   |
| --------------- | --------------------------------------------- |
| `core`          | `@majornutcracker/design-system-core`         |
| `react`         | `@majornutcracker/design-system-react`        |
| `react-native`  | `@majornutcracker/design-system-react-native` |

Each run:

1. Installs, lints, typechecks and builds all packages
2. Publishes **only** the chosen package, with a provenance attestation, if its `package.json` version is not already on npm
3. Creates a GitHub Release tagged `{packageName}@{version}` (skipped on dry run)

Use the **dry_run** input to log what would happen without publishing.

### Recommended order

When releasing a `core` bump (adapters reset to the same version — see [versioning.md](./versioning.md)):

1. Release **core**
2. Release **react**
3. Release **react-native**

Adapter-only patches: run **Release** only for that adapter.

Bump versions and changelogs in a PR **before** running publish, on a `release/<package>/<version>` branch.

Full sequence for a release:

1. Merge the feature and fix branches that make up the release.
2. Open the release PR (versions, `VERSION` constants, changelogs) and let CI pass.
3. Optionally dry-run **Release** from the release branch, once per package, to check version consistency.
4. Merge the release PR into `main`.
5. Run **Release** from `main` for each package, `core` first.

## Authentication: npm Trusted Publishing

There is **no npm token** in this repository. `release.yml` authenticates to npm through [Trusted Publishing](https://docs.npmjs.com/trusted-publishers) (OIDC, the job's `id-token: write` permission) and upgrades npm to 11 first, because trusted publishing needs npm ≥ 11.5.1 and Node 22 bundles npm 10.

Each of the three packages has its own trusted publisher on npmjs.com → package → **Settings → Trusted Publisher**:

| Field             | Value             |
| ----------------- | ----------------- |
| Provider          | GitHub Actions    |
| Owner             | `majornutcracker` |
| Repository        | `design-system`   |
| Workflow filename | `release.yml`     |
| Environment       | _(empty)_         |

Every field is case-sensitive, and a trusted publisher cannot be edited — delete it and create it again. Renaming the GitHub account, the repository or `release.yml` breaks publishing until all three are recreated.

Also set **Publishing access** to "Require two-factor authentication and disallow tokens" on each package.

### First release

npm needs a package to exist before a trusted publisher can be attached to it, so the **first version of each package is published by hand** by a maintainer, with 2FA, from the `main` commit being released, `core` first (`npm publish` in each package folder). After that, configure the three trusted publishers and every later version goes through **Release**.

A manual publish carries no provenance: npm only generates it inside a supported CI. That is why `publishConfig` sets only `access: public`, and `release.yml` passes `--provenance` itself. `0.1.0` of all three packages was published this way on 2026-12-10.

To check a published version: `npm view <package> _npmUser --prefer-online` reports `GitHub Actions` for versions published by the workflow.

## Related

- [versioning.md](./versioning.md)
- [branching.md](./branching.md)
- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `scripts/publish-package.mjs`
