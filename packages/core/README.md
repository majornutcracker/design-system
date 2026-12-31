# `@majornutcracker/design-system-core`

Framework-agnostic design tokens, theme helpers and brand data. No React dependency.

## Install

```bash
yarn add @majornutcracker/design-system-core
```

## Basic usage

In TypeScript:

```ts
import { createTheme } from "@majornutcracker/design-system-core";

const theme = createTheme({ mode: "dark" });

theme.color.accentFill; // "#5A51E6"
theme.spacing[4]; // 16
```

In CSS, with light and dark through `data-theme`:

```css
@import "@majornutcracker/design-system-core/tokens.css";

h1 {
  color: var(--mn-text);
  font: var(--mn-type-heading-xl);
}
```

The titles use [Sora](https://fonts.google.com/specimen/Sora) and the text [DM Sans](https://fonts.google.com/specimen/DM+Sans). Loading them is up to the project.

Full API, tokens, and types: **[REFERENCE.md](./REFERENCE.md)**.

## Scripts

```bash
yarn build
yarn dev
yarn typecheck
yarn test
yarn lint
yarn clean
```

## Docs

- [REFERENCE.md](./REFERENCE.md) — complete API
- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker/design-system/blob/main/docs/versioning.md)

## License

MIT — see [LICENSE](./LICENSE).
