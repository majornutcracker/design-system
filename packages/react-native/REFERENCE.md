# Reference — `@majornutcracker/design-system-react-native`

Complete API for the React Native adapter. For install and a minimal example, see [README.md](./README.md).

## Package

|              |                                                                    |
| ------------ | ------------------------------------------------------------------ |
| Depends on   | `@majornutcracker/design-system-core`                              |
| Peers        | `react` `>=18`, `react-native` `>=0.76`, `react-native-svg` `>=15` |
| Side effects | `false`                                                            |

No native code of its own: it works in Expo Go. Every component also exports its props type: `Button` → `ButtonProps`.

## Version

```ts
import {
  VERSION,
  CORE_VERSION,
} from "@majornutcracker/design-system-react-native";
```

| Export         | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| `VERSION`      | This package’s SemVer string (sync with `package.json`)           |
| `CORE_VERSION` | Re-export of `VERSION` from `@majornutcracker/design-system-core` |

## Theme

### `ThemeProvider`

Without it, components use the light theme and the system font.

| Prop    | Type                 | Default   | Description                                    |
| ------- | -------------------- | --------- | ---------------------------------------------- |
| `mode`  | `"light" \| "dark"`  | `"light"` | Used unless `theme.mode` is set                |
| `theme` | `CreateThemeOptions` | —         | Deep-partial overrides passed to `createTheme` |
| `fonts` | `ThemeFonts`         | —         | Names of the fonts the app loaded              |

Create `theme` and `fonts` outside the component, or memoize them.

`ThemeFonts` has one name per weight, because on native each file is its own family: `display` (Sora 600), `regular` (DM Sans 400), `medium` (DM Sans 500) and `mono`.

### `useTheme()`, `useTextStyle()`

`useTheme()` returns the `Theme`. `useTextStyle()` returns a function that gives the style of a `TextVariant` with the current fonts and window width: `text("label")`.

## Common rules

- Icons are components, not elements: `startIcon={PlusIcon}`. They receive `size` and `color`, as the ones in `@tabler/icons-react-native`.
- `style` goes to the outer element.
- Every default text (`"Close"`, `"Loading"`…) has a prop to translate it.
- Controls smaller than 44 pt extend their touch area with `hitSlop`.

## Typography and actions

### `Text`

React Native's `Text` with `variant` (`TextVariant`, default `"body"`) and `tone` (`"primary"` by default, `"secondary"`, `"tertiary"`, `"accent"` or `"inverse"`). Titles have the `header` role, and large styles shrink below 768 pt of width.

### `Button`

```tsx
<Button variant="accent" endIcon={ArrowRightIcon} onPress={open}>
  Tell us your problem
</Button>
```

| Prop                   | Type                                                          | Default     | Description                        |
| ---------------------- | ------------------------------------------------------------- | ----------- | ---------------------------------- |
| `children`             | `string`                                                      | required    | A verb and its object              |
| `variant`              | `"primary" \| "accent" \| "secondary" \| "ghost" \| "danger"` | `"primary"` | One `primary` or `accent` per view |
| `size`                 | `"sm" \| "md" \| "lg"`                                        | `"md"`      | 32, 40 or 48 pt tall               |
| `disabled`             | `boolean`                                                     | `false`     |                                    |
| `loading`              | `boolean`                                                     | `false`     | Spinner; ignores presses           |
| `startIcon`, `endIcon` | `IconComponent`                                               | —           |                                    |
| `...rest`              | `PressableProps`                                              | —           |                                    |

### `IconButton`

`label` (accessible name) and `icon` are required. `variant` is `"ghost"` by default; the rest, as in `Button`.

## Forms

### `TextField`

Every prop of `TextInput`, except `editable`, and:

| Prop            | Type                   | Default        | Description                                        |
| --------------- | ---------------------- | -------------- | -------------------------------------------------- |
| `label`         | `string`               | required       | Always visible                                     |
| `help`          | `string`               | —              | Below the input                                    |
| `error`         | `string \| null`       | —              | What is missing and how to fix it. Replaces `help` |
| `optional`      | `boolean`              | `false`        | Required fields carry no mark                      |
| `optionalLabel` | `string`               | `"(optional)"` |                                                    |
| `size`          | `"sm" \| "md" \| "lg"` | `"md"`         |                                                    |
| `disabled`      | `boolean`              | `false`        |                                                    |
| `startIcon`     | `IconComponent`        | —              |                                                    |

With `multiline` it is a text area.

### `Checkbox`, `Switch`

The whole row is the touch target.

| Prop              | Type                         | Default  | Description                                    |
| ----------------- | ---------------------------- | -------- | ---------------------------------------------- |
| `label`           | `string`                     | required |                                                |
| `help`            | `string`                     | —        |                                                |
| `checked`         | `boolean`                    | —        | Controlled value                               |
| `defaultChecked`  | `boolean`                    | `false`  | Initial value                                  |
| `onCheckedChange` | `(checked: boolean) => void` | —        |                                                |
| `disabled`        | `boolean`                    | `false`  |                                                |
| `indeterminate`   | `boolean`                    | `false`  | `Checkbox` only: some of its items are checked |

### `RadioGroup`, `Radio`

`RadioGroup` takes `label`, `help`, `error`, `optional`, `value`, `defaultValue`, `onValueChange` and `disabled`. `Radio` takes `value`, `label`, `help` and `disabled`.

## Content

### `Logo`

Official logo, served by the CDN. It opens [majornutcracker.com](https://majornutcracker.com) and follows the theme. Without connection it shows the name in text; the isotype leaves its space empty.

| Prop      | Type                                                  | Default                          | Description                                                      |
| --------- | ----------------------------------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| `variant` | `"logotype" \| "isotype" \| "tagline" \| "poweredBy"` | `"logotype"`                     | `poweredBy` signs, in the footer, what we build for others       |
| `tone`    | `"full" \| "mono"`                                    | `"full"`                         | `mono` is a single ink. `tagline` only has `full`                |
| `mode`    | `ThemeMode`                                           | the theme                        | Scheme of the background, for a logo on an inverse card or photo |
| `width`   | `number`                                              | 160, 32 (isotype), 208 (tagline) | In pt, clear space included. At least 96, or 16 for the isotype  |
| `label`   | `string`                                              | the name                         | Accessible name                                                  |
| `href`    | `string`                                              | `brand.urls.website`             | Address it opens                                                 |
| `onPress` | `() => void`                                          | —                                | Does this instead of opening `href`                              |

### Other components

- `Card`: `variant` (`"outline"` by default, `"quiet"` or `"inverse"`). With `onPress` the whole card is one button. Inside `inverse`, texts use `tone="inverse"`.
- `Badge`: `tone` (`"neutral"` by default, `"accent"`, `"solid"`, `"success"`, `"warning"` or `"danger"`) and `icon`; `null` removes the one of the tone.
- `Tag`: `children` as a string, `onRemove` and `removeLabel` (`"Remove <children>"`).
- `Avatar`: `name`, `src`, `size` (`"sm"`, `"md"` or `"lg"`: 32, 40 or 56 pt) and `soft`.
- `List`, `ListItem`: rows with `icon`, `meta` and `onPress`. For long lists use `ListItem` in a `FlatList`.
- `Accordion`, `AccordionItem`: `title` and `defaultOpen`.
- `Tabs`, `TabList`, `Tab`, `TabPanel`: `Tabs` takes `value`, `defaultValue` and `onValueChange`; `TabList` needs a `label`. The content of a panel exists only while its tab is open.

## Feedback

### `Alert`

`tone` (`"info"` by default, `"success"`, `"warning"` or `"danger"`), `title`, `icon`, `action` and `children` as a string. Announced when it appears. Do not confuse it with the `Alert` of React Native.

### `ToastProvider`, `useToast`

The provider goes once, inside `ThemeProvider`. `bottomInset` keeps the toast above the bottom safe area.

```tsx
const toast = useToast();

toast.show({
  message: "Project archived",
  action: { label: "Undo", onPress: restore },
  duration: 6000,
});
toast.dismiss();
```

### `Dialog`

| Prop                  | Type         | Default   | Description                                          |
| --------------------- | ------------ | --------- | ---------------------------------------------------- |
| `open`                | `boolean`    | required  |                                                      |
| `onClose`             | `() => void` | required  | The back button, the close button or a press outside |
| `title`               | `string`     | required  | Says what is going to happen                         |
| `children`            | `ReactNode`  | —         | Text or any content; scrolls if it does not fit      |
| `actions`             | `ReactNode`  | —         | Buttons. The main one goes last and shows on top     |
| `closeOnOutsidePress` | `boolean`    | `true`    | `false` to protect what the person wrote             |
| `closeLabel`          | `string`     | `"Close"` |                                                      |

It renders in a native window: a toast shown while it is open stays behind.

### `Progress`, `Spinner`, `Skeleton`, `EmptyState`

- `Progress`: `label`, `value`, `max` (`100`), `valueText` and `hideLabel`.
- `Spinner`: `size` (`"sm"` or `"lg"`) and `label` (`"Loading"`).
- `Skeleton`: `width` and `height`. Screen readers skip it.
- `EmptyState`: `title`, `icon`, `children` as a string and `action`, the next step.

## Not included

`NavBar`, `Breadcrumbs`, `Pagination`, `Table`, `Tooltip`, `Select` and `Menu` are web patterns. On a phone use the navigation of the app (Expo Router, React Navigation) and the pickers and menus of the platform.

## Related

- Core theme API: [core/REFERENCE.md](https://github.com/majornutcracker/design-system/blob/main/packages/core/REFERENCE.md)
- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker/design-system/blob/main/docs/versioning.md)
