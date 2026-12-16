# Security Policy

## Supported versions

Only the latest published minor release of each package receives security fixes.

| Package                                       | Version | Supported |
| --------------------------------------------- | ------- | --------- |
| `@majornutcracker/design-system-core`         | 0.3.x   | ✅        |
| `@majornutcracker/design-system-react`        | 0.3.x   | ✅        |
| `@majornutcracker/design-system-react-native` | 0.3.x   | ✅        |

The packages have no runtime dependencies besides `@majornutcracker/design-system-core`
(and the `react` / `react-native` peers you already install). Alerts on the
repository's dev tooling and example apps do not reach your app.

## Verifying a release

Versions after `0.1.0` are published only by this repository's
[`release.yml`](./.github/workflows/release.yml) workflow, through npm Trusted
Publishing (OIDC). Each of them carries a provenance attestation linking it to the
commit and workflow run that built it. `0.1.0`, the first version of each package,
was published by hand by a maintainer (npm needs the package to exist before a
trusted publisher can be attached), so it has no attestation. To check the packages
in your project:

```sh
npm audit signatures
```

On npmjs.com, a genuine version shows **GitHub Actions** as its publisher and a
provenance badge.

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Report privately through either channel:

1. **GitHub Security Advisories** (preferred) — use
   [Report a vulnerability](https://github.com/majornutcracker/design-system/security/advisories/new)
   on this repository. This keeps the report private until a fix is published.
2. **Email** — <support@majornutcracker.com> with `SECURITY` in the subject.

Please include the affected package and version, a description of the issue and its
impact, and a minimal reproduction if you have one.

You can expect an acknowledgement within **7 days** and a status update within
**30 days**. Once a fix ships, you will be credited in the advisory and in the
affected package's `CHANGELOG.md` unless you prefer to stay anonymous.

## Scope notes

The packages export design tokens, theme helpers and UI components. They make no
network requests, store nothing and request no permissions. The most useful reports
concern the published packages themselves (for example, unsafe handling of values
passed through the theme into styles) or the release pipeline.
