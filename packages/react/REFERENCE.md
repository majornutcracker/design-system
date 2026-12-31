# Reference — `@majornutcracker/design-system-react`

Complete API for the React (web) adapter. For install and a minimal example, see [README.md](./README.md).

## Package

|              |                                       |
| ------------ | ------------------------------------- |
| Depends on   | `@majornutcracker/design-system-core` |
| Peers        | `react` `>=18`, `react-dom` `>=18`    |
| Entries      | `"."` and `"./styles.css"`            |
| Side effects | `**/*.css`                            |

The bundle has the `"use client"` directive. Every component also exports its props type: `Button` → `ButtonProps`.

## Version

```ts
import { VERSION, CORE_VERSION } from "@majornutcracker/design-system-react";
```

| Export         | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| `VERSION`      | This package’s SemVer string (sync with `package.json`)           |
| `CORE_VERSION` | Re-export of `VERSION` from `@majornutcracker/design-system-core` |

## Styles

Import once, at the root of the app:

```ts
import "@majornutcracker/design-system-react/styles.css";
```

It includes the tokens (`--mn-*`) and the components (classes `mn-*`), inside the cascade layers `mn.tokens` and `mn.components`. Any CSS outside a layer wins without raising specificity.

**With Tailwind 4**, declare the order of the layers before the imports, so its reset does not undo the components and its utilities still win:

```css
@layer theme, base, mn, components, utilities;
@import "tailwindcss";
@import "@majornutcracker/design-system-react/styles.css";
```

**Fonts.** The package does not load them. Point the variables to yours, in a selector that covers the whole app:

```css
:root {
  --mn-font-display: "Sora", sans-serif;
  --mn-font-sans: "DM Sans", sans-serif;
}
```

## Theme

### `ThemeProvider`

A `div` with `data-theme`, the background and the text color of the theme. Providers can be nested.

| Prop      | Type                 | Default   | Description                                    |
| --------- | -------------------- | --------- | ---------------------------------------------- |
| `mode`    | `"light" \| "dark"`  | `"light"` | Used unless `theme.mode` is set                |
| `theme`   | `CreateThemeOptions` | —         | Deep-partial overrides passed to `createTheme` |
| `...rest` | `div` attributes     | —         | On the `div`                                   |

Only the variables that change with `theme` go inline; the rest come from the stylesheet. Without a provider, components use the light theme.

### `useTheme()`

Returns the `Theme` of the closest provider (`defaultTheme` without one), for values that CSS cannot reach, such as a canvas.

## Common rules

- Attributes and `ref` pass through to the main element. In fields and choices, `className` goes to the wrapper and the rest to the control.
- `as` changes the element, for router links: `<ButtonLink as={NextLink} href="/">`.
- Icons are elements: `startIcon={<PlusIcon />}`. Use [Tabler Icons](https://tabler.io/icons), outline. The stylesheet sets their size.
- Every default text (`"Close"`, `"Loading"`…) has a prop to translate it.

## Typography and actions

### `Text`

| Prop      | Type                                                  | Default     | Description                                                                                |
| --------- | ----------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------ |
| `variant` | `TextVariant`                                         | `"body"`    | `display`, `headingXl`–`headingSm`, `bodyLg`, `body`, `bodySm`, `label`, `caption`, `code` |
| `tone`    | `"inherit" \| "primary" \| "secondary" \| "tertiary"` | `"inherit"` | `inherit` keeps the color of the container                                                 |
| `as`      | `ElementType`                                         | `"p"`       | Pick the heading level by structure, not by size                                           |

### `Link`

| Prop    | Type          | Default | Description                           |
| ------- | ------------- | ------- | ------------------------------------- |
| `quiet` | `boolean`     | `false` | Keeps the color of the text around it |
| `as`    | `ElementType` | `"a"`   | Router link                           |

### `Button`

```tsx
<Button variant="accent" endIcon={<ArrowRightIcon />}>
  Tell us your problem
</Button>
```

| Prop                   | Type                                                          | Default     | Description                                  |
| ---------------------- | ------------------------------------------------------------- | ----------- | -------------------------------------------- |
| `variant`              | `"primary" \| "accent" \| "secondary" \| "ghost" \| "danger"` | `"primary"` | One `primary` or `accent` per view           |
| `size`                 | `"sm" \| "md" \| "lg"`                                        | `"md"`      | 32, 40 or 48 px tall                         |
| `block`                | `boolean`                                                     | `false`     | Full width of the container                  |
| `loading`              | `boolean`                                                     | `false`     | Spinner; ignores clicks without losing focus |
| `startIcon`, `endIcon` | `ReactNode`                                                   | —           |                                              |
| `type`                 | `"button" \| "submit" \| "reset"`                             | `"button"`  |                                              |

### `ButtonLink`

A link that looks like a button. Same `variant`, `size`, `block`, `startIcon` and `endIcon`, plus `as`.

### `IconButton`

`variant` (default `"ghost"`), `size` and `loading`, as in `Button`.

| Prop       | Type        | Default  | Description     |
| ---------- | ----------- | -------- | --------------- |
| `label`    | `string`    | required | Accessible name |
| `children` | `ReactNode` | required | The icon        |

## Forms

### Field props

Shared by `TextField`, `TextArea`, `Select` and `RadioGroup`:

| Prop            | Type        | Default        | Description                                        |
| --------------- | ----------- | -------------- | -------------------------------------------------- |
| `label`         | `ReactNode` | required       | Always visible                                     |
| `help`          | `ReactNode` | —              | Below the control                                  |
| `error`         | `ReactNode` | —              | What is missing and how to fix it. Replaces `help` |
| `optional`      | `boolean`   | `false`        | Required fields carry no mark                      |
| `optionalLabel` | `string`    | `"(optional)"` |                                                    |

### `TextField`, `TextArea`, `Select`

Native `<input>`, `<textarea>` and `<select>`, controlled or not. `TextField` and `Select` take `size` (`"md"`); `TextField` also takes `startIcon`. The options of `Select` are native `<option>` elements.

```tsx
<TextField
  label="Email"
  type="email"
  help="We only use it to answer you."
  error={error}
/>
```

### `Checkbox`, `Switch`

Native checkboxes: `checked`, `defaultChecked`, `onChange`, `disabled`.

| Prop            | Type        | Default  | Description                                    |
| --------------- | ----------- | -------- | ---------------------------------------------- |
| `label`         | `ReactNode` | required |                                                |
| `help`          | `ReactNode` | —        |                                                |
| `indeterminate` | `boolean`   | `false`  | `Checkbox` only: some of its items are checked |

Use `Switch` for what takes effect right away, and `Checkbox` for what is sent with a form.

### `RadioGroup`, `Radio`

```tsx
<RadioGroup label="Plan" defaultValue="month">
  <Radio value="month" label="Monthly" help="Cancel anytime." />
  <Radio value="year" label="Yearly" />
</RadioGroup>
```

`RadioGroup` takes the field props and:

| Prop            | Type                      | Default   | Description             |
| --------------- | ------------------------- | --------- | ----------------------- |
| `value`         | `string \| null`          | —         | Controlled value        |
| `defaultValue`  | `string \| null`          | —         | Initial value           |
| `onValueChange` | `(value: string) => void` | —         |                         |
| `name`          | `string`                  | generated | Name sent with the form |
| `disabled`      | `boolean`                 | `false`   | Disables every option   |

`Radio` takes `value`, `label`, `help` and `disabled`.

## Content

### `Logo`

Official logo, served by the CDN. It links to [majornutcracker.com](https://majornutcracker.com) and follows the theme.

| Prop      | Type                                                  | Default                          | Description                                                      |
| --------- | ----------------------------------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| `variant` | `"logotype" \| "isotype" \| "tagline" \| "poweredBy"` | `"logotype"`                     | `poweredBy` signs, in the footer, what we build for others       |
| `tone`    | `"full" \| "mono"`                                    | `"full"`                         | `mono` is a single ink. `tagline` only has `full`                |
| `mode`    | `ThemeMode`                                           | the theme                        | Scheme of the background, for a logo on an inverse card or photo |
| `width`   | `number`                                              | 160, 32 (isotype), 208 (tagline) | In px, clear space included. At least 96, or 16 for the isotype  |
| `label`   | `string`                                              | the name                         | Accessible name                                                  |
| `href`    | `string`                                              | `brand.urls.website`             |                                                                  |
| `as`      | `ElementType`                                         | `"a"`                            | Router link                                                      |

```tsx
<Logo variant="poweredBy" tone="mono" />
```

### `Card`, `CardLink`

`Card` takes `variant` (`"outline"` by default, `"quiet"` or `"inverse"`) and `as`. `CardLink` is one whole link: keep other links and buttons out of it.

### `Badge`

Short, read-only information.

| Prop   | Type                                                                     | Default     | Description                               |
| ------ | ------------------------------------------------------------------------ | ----------- | ----------------------------------------- |
| `tone` | `"neutral" \| "accent" \| "solid" \| "success" \| "warning" \| "danger"` | `"neutral"` |                                           |
| `icon` | `ReactNode`                                                              | by tone     | Status tones bring one; `null` removes it |

### `Tag`

An active filter. `children` is a string; `onRemove` adds the button, named by `removeLabel` (`"Remove <children>"`).

### `Avatar`

| Prop   | Type                   | Default  | Description                                   |
| ------ | ---------------------- | -------- | --------------------------------------------- |
| `name` | `string`               | required | Accessible name and initials                  |
| `src`  | `string`               | —        | Without it, or if it fails, the initials show |
| `size` | `"sm" \| "md" \| "lg"` | `"md"`   | 32, 40 or 56 px                               |
| `soft` | `boolean`              | `false`  | Violet version, for teams and brands          |

### `List`, `ListItem`

`ListItem` takes `icon` and `meta`, the secondary data at the end of the row.

### `Table`, `TableHeaderCell`, `TableCell`

`Table` needs a `label` and takes native `<thead>`, `<tbody>` and `<tr>`. If it does not fit, it scrolls inside its own box. Cells take `numeric`, for right-aligned figures.

### `Accordion`, `AccordionItem`

Built on `<details>`. `AccordionItem` takes `title`, `defaultOpen` and `name`: items with the same `name` close each other.

## Navigation

### `NavBar`, `NavLink`

Site header. Below 768 px the links fold into a menu.

| Prop             | Type        | Default        | Description        |
| ---------------- | ----------- | -------------- | ------------------ |
| `brand`          | `ReactNode` | required       | Usually a `Logo`   |
| `children`       | `ReactNode` | required       | `NavLink` elements |
| `action`         | `ReactNode` | —              | The main action    |
| `label`          | `string`    | `"Main"`       | Accessible name    |
| `openMenuLabel`  | `string`    | `"Open menu"`  |                    |
| `closeMenuLabel` | `string`    | `"Close menu"` |                    |

`NavLink` takes `current`, for the open page, and `as`.

### `Tabs`, `TabList`, `Tab`, `TabPanel`

```tsx
<Tabs defaultValue="summary">
  <TabList label="Project">
    <Tab value="summary">Summary</Tab>
    <Tab value="code">Code</Tab>
  </TabList>
  <TabPanel value="summary">…</TabPanel>
  <TabPanel value="code">…</TabPanel>
</Tabs>
```

`Tabs` takes `value`, `defaultValue` and `onValueChange`. `TabList` needs a `label`. The content of a panel exists only while its tab is open.

### `Breadcrumbs`, `Breadcrumb`

`Breadcrumb` without `href` is the current page. Takes `as`. `Breadcrumbs` takes `label`.

### `Pagination`

| Prop                                  | Type                       | Default    | Description                  |
| ------------------------------------- | -------------------------- | ---------- | ---------------------------- |
| `page`                                | `number`                   | required   | Starts at 1                  |
| `pageCount`                           | `number`                   | required   |                              |
| `getHref`                             | `(page: number) => string` | —          | With it, the pages are links |
| `onPageChange`                        | `(page: number) => void`   | —          |                              |
| `as`                                  | `ElementType`              | `"a"`      | Router link, with `getHref`  |
| `label`, `previousLabel`, `nextLabel` | `string`                   | in English | Accessible names             |

## Feedback and overlays

### `Alert`

Stays next to what it is about until it is solved.

| Prop     | Type                                           | Default  | Description                        |
| -------- | ---------------------------------------------- | -------- | ---------------------------------- |
| `tone`   | `"info" \| "success" \| "warning" \| "danger"` | `"info"` | `danger` interrupts screen readers |
| `title`  | `ReactNode`                                    | —        |                                    |
| `icon`   | `ReactNode`                                    | by tone  |                                    |
| `action` | `ReactNode`                                    | —        | Something the person can do        |

### `ToastProvider`, `useToast`

The provider goes once, inside `ThemeProvider`. One toast at a time, for minor confirmations.

```tsx
const toast = useToast();

toast.show({
  message: "Project archived",
  action: { label: "Undo", onClick: restore },
  duration: 6000,
});
toast.dismiss();
```

### `Dialog`

Native `<dialog>`: keeps the focus inside and returns it on close. Keep it mounted and change `open`.

| Prop                  | Type         | Default   | Description                                 |
| --------------------- | ------------ | --------- | ------------------------------------------- |
| `open`                | `boolean`    | required  |                                             |
| `onClose`             | `() => void` | required  | Escape, the close button or a click outside |
| `title`               | `ReactNode`  | required  | Says what is going to happen                |
| `actions`             | `ReactNode`  | —         | Buttons. The main one goes last             |
| `closeOnOutsideClick` | `boolean`    | `true`    | `false` to protect what the person wrote    |
| `closeLabel`          | `string`     | `"Close"` |                                             |

### `Menu`, `MenuItem`, `MenuSeparator`

```tsx
<Menu
  label="Project actions"
  trigger={
    <IconButton label="More actions">
      <DotsIcon />
    </IconButton>
  }
>
  <MenuItem onSelect={duplicate}>Duplicate</MenuItem>
  <MenuSeparator />
  <MenuItem tone="danger" onSelect={askToDelete}>
    Delete
  </MenuItem>
</Menu>
```

`Menu` takes `trigger`, `label` and `align` (`"start"` or `"end"`). `MenuItem` takes `onSelect`, `icon`, `tone` and `disabled`.

### `Tooltip`

Names a button without text; never something the person cannot do without. Takes `content`, `side` (`"top"` or `"bottom"`), `delay` in milliseconds and one focusable child.

### `Progress`, `Spinner`, `Skeleton`, `EmptyState`

- `Progress`: `label`, `value`, `max` (`100`), `valueText` and `hideLabel`. For when it is known how much is left.
- `Spinner`: `size` (`"sm"` or `"lg"`) and `label` (`"Loading"`).
- `Skeleton`: `width` and `height`. Screen readers skip it: mark the region that loads with `aria-busy`.
- `EmptyState`: `title`, `titleAs`, `icon`, `children` and `action`, the next step.

## Related

- Core theme API: [core/REFERENCE.md](https://github.com/majornutcracker/design-system/blob/main/packages/core/REFERENCE.md)
- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker/design-system/blob/main/docs/versioning.md)
