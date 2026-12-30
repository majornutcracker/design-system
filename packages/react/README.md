# `@majornutcracker/design-system-react`

React (web) components built on [`@majornutcracker/design-system-core`](https://github.com/majornutcracker/design-system/tree/main/packages/core).

## Install

```bash
yarn add @majornutcracker/design-system-react @majornutcracker/design-system-core
```

**Peers:** `react` `>=18`, `react-dom` `>=18`. No other dependencies.

## Basic usage

```tsx
import "@majornutcracker/design-system-react/styles.css";
import {
  Button,
  Text,
  ThemeProvider,
} from "@majornutcracker/design-system-react";

export default function App() {
  return (
    <ThemeProvider mode="light">
      <Text as="h1" variant="headingXl">
        New project
      </Text>
      <Button variant="accent">Create project</Button>
    </ThemeProvider>
  );
}
```

The fonts (Sora and DM Sans) are loaded by the project. How to connect them, and how to use the package with Tailwind 4: [Styles](./REFERENCE.md#styles).

Full API and props: **[REFERENCE.md](./REFERENCE.md)**.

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
