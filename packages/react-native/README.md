# `@majornutcracker/design-system-react-native`

React Native components built on [`@majornutcracker/design-system-core`](https://github.com/majornutcracker/design-system/tree/main/packages/core).

## Install

```bash
npx expo install react-native-svg
yarn add @majornutcracker/design-system-react-native @majornutcracker/design-system-core
```

**Peers:** `react` `>=18`, `react-native` `>=0.76`, `react-native-svg` `>=15`. It works in Expo Go.

## Basic usage

```tsx
import {
  Button,
  Text,
  ThemeProvider,
} from "@majornutcracker/design-system-react-native";
import { useColorScheme } from "react-native";

// Optional: the names of the fonts the app loaded, for example with expo-font.
const fonts = {
  display: "Sora_600SemiBold",
  regular: "DMSans_400Regular",
  medium: "DMSans_500Medium",
};

export default function App() {
  const mode = useColorScheme() === "dark" ? "dark" : "light";

  return (
    <ThemeProvider mode={mode} fonts={fonts}>
      <Text variant="headingXl">New project</Text>
      <Button variant="accent" onPress={() => {}}>
        Create project
      </Button>
    </ThemeProvider>
  );
}
```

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
