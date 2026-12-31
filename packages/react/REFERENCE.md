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

**In a package that ships its own compiled CSS**, put the styles inside one of its Tailwind layers. The project that installs it may load another Tailwind, which would leave the layer `mn` after `utilities`:

```css
@import "tailwindcss";
@import "@majornutcracker/design-system-react/styles.css" layer(components);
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
| `labels`  | `Partial<Labels>`    | —         | Translates the texts the components bring      |
| `...rest` | `div` attributes     | —         | On the `div`                                   |

Only the variables that change with `theme` go inline; the rest come from the stylesheet. Without a provider, components use the light theme.

```tsx
<ThemeProvider
  labels={{ close: "Cerrar", optional: "(opcional)", remove: "Quitar {name}" }}
>
```

`Labels` has `close`, `clear`, `optional`, `loading`, `remove`, `help`, `navigation`, `openMenu`, `closeMenu`, `breadcrumbs`, `pagination`, `previousPage` and `nextPage`. `defaultLabels` has the English ones. Nested providers keep the labels of the outer one.

### `useTheme()`

Returns the `Theme` of the closest provider (`defaultTheme` without one), for values that CSS cannot reach, such as a canvas.

## Common rules

- Attributes and `ref` pass through to the main element. In fields and choices, `className` goes to the wrapper and the rest to the control.
- `as` changes the element, for router links: `<ButtonLink as={NextLink} href="/">`. In a Server Component of Next.js, see [Next.js links](#nextjs-links).
- Icons are elements: `startIcon={<PlusIcon />}`. Use [Tabler Icons](https://tabler.io/icons), outline. The stylesheet sets their size.
- Every default text (`"Close"`, `"Loading"`…) has a prop to translate it, and all of them can be translated once in `ThemeProvider`. The prop wins.
- What floats (`Tooltip`, `InfoTip`, `Popover`, `Menu`) stays on screen, changes side when it does not fit, and no container with scroll cuts it.
- `size="sm"` is for tight spaces. On touch screens a 32 px button takes 40 px of touch.

### Next.js links

In a Server Component, passing `next/link` to `as` breaks the build: `Functions cannot be passed directly to Client Components`. There, `next/link` is a server function. Export it once from a client module:

```ts
// next-link.ts
"use client";

export { default as NextLink } from "next/link";
```

```tsx
import { NextLink } from "./next-link";

<ButtonLink as={NextLink} href="/">
  Home
</ButtonLink>;
```

This works in Server and Client Components. In a file that already has `"use client"`, `next/link` can be passed directly. Without `as`, the link is a plain `<a>`, which reloads the page.

Props that are functions, such as `getHref` in `Pagination`, always need a Client Component.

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

| Prop                   | Type                              | Default     | Description                                                                                                          |
| ---------------------- | --------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `variant`              | `ButtonVariant`                   | `"primary"` | `primary`, `accent`, `secondary`, `ghost`, `danger`, `dangerOutline` or `dashed`. One `primary` or `accent` per view |
| `size`                 | `"sm" \| "md" \| "lg"`            | `"md"`      | 32, 40 or 48 px tall                                                                                                 |
| `block`                | `boolean`                         | `false`     | Full width of the container                                                                                          |
| `loading`              | `boolean`                         | `false`     | Spinner; ignores clicks without losing focus                                                                         |
| `startIcon`, `endIcon` | `ReactNode`                       | —           |                                                                                                                      |
| `wrap`                 | `boolean`                         | `false`     | Several lines for a long text. Without it, it is cut with "…"                                                        |
| `flush`                | `"start" \| "end"`                | —           | Lines up the text of a `ghost` button with what is above or below                                                    |
| `type`                 | `"button" \| "submit" \| "reset"` | `"button"`  |                                                                                                                      |

### `ButtonLink`

A link that looks like a button. Same `variant`, `size`, `block`, `wrap`, `flush`, `startIcon` and `endIcon`, plus `as`.

### `IconButton`

`variant` (default `"ghost"`), `size` and `loading`, as in `Button`.

| Prop       | Type        | Default  | Description                                  |
| ---------- | ----------- | -------- | -------------------------------------------- |
| `label`    | `string`    | required | Accessible name                              |
| `children` | `ReactNode` | required | The icon                                     |
| `pressed`  | `boolean`   | —        | For a button that turns something on and off |

### `FileButton`

A `Button`, `dashed` by default, that opens the file picker.

| Prop       | Type                      | Default  | Description                                             |
| ---------- | ------------------------- | -------- | ------------------------------------------------------- |
| `onFiles`  | `(files: File[]) => void` | required | Not called when the person cancels                      |
| `accept`   | `string`                  | —        | Only filters what the picker shows: check the files too |
| `multiple` | `boolean`                 | `false`  |                                                         |

## Forms

### Field props

Shared by `TextField`, `TextArea`, `Select` and `RadioGroup`:

| Prop            | Type        | Default        | Description                                        |
| --------------- | ----------- | -------------- | -------------------------------------------------- |
| `label`         | `ReactNode` | required       | A placeholder does not replace it                  |
| `hideLabel`     | `boolean`   | `false`        | Keeps the label for screen readers only            |
| `help`          | `ReactNode` | —              | Below the control                                  |
| `error`         | `ReactNode` | —              | What is missing and how to fix it. Replaces `help` |
| `optional`      | `boolean`   | `false`        | Required fields carry no mark                      |
| `optionalLabel` | `string`    | `"(optional)"` |                                                    |

### `TextField`, `TextArea`, `Select`

Native `<input>`, `<textarea>` and `<select>`, controlled or not. The options of `Select` are native `<option>` elements.

| Prop                   | In                      | Default     | Description                                                       |
| ---------------------- | ----------------------- | ----------- | ----------------------------------------------------------------- |
| `size`                 | all                     | `"md"`      | `sm`, `md` or `lg`                                                |
| `maxCount`             | `TextField`, `TextArea` | —           | Counts the characters: "12 / 60". It warns, but cuts nothing      |
| `startIcon`, `endIcon` | `TextField`             | —           |                                                                   |
| `onClear`              | `TextField`             | —           | Adds a button that empties the field. With `value`, empty it here |
| `autoGrow`             | `TextArea`              | `false`     | Starts at `rows` (1) and grows with the text                      |
| `variant`              | `Select`                | `"outline"` | `ghost` has no border, for a toolbar                              |

```tsx
<TextField
  label="Email"
  type="email"
  help="We only use it to answer you."
  error={error}
/>
```

### `FieldError`

The error of a field alone, for a control that is not one of these. Keep it mounted and change its `children`, so screen readers announce it.

```tsx
<FieldError id="date-error">{error}</FieldError>
```

### `Checkbox`, `Switch`

Native checkboxes: `checked`, `defaultChecked`, `onChange`, `disabled`.

| Prop            | Type           | Default  | Description                                    |
| --------------- | -------------- | -------- | ---------------------------------------------- |
| `label`         | `ReactNode`    | required |                                                |
| `help`          | `ReactNode`    | —        |                                                |
| `size`          | `"sm" \| "md"` | `"md"`   | `sm` has 14 px text                            |
| `indeterminate` | `boolean`      | `false`  | `Checkbox` only: some of its items are checked |

Use `Switch` for what takes effect right away, and `Checkbox` for what is sent with a form.

### `RadioGroup`, `Radio`

```tsx
<RadioGroup label="Plan" defaultValue="month">
  <Radio value="month" label="Monthly" help="Cancel anytime." />
  <Radio value="year" label="Yearly" />
</RadioGroup>
```

`RadioGroup` takes the field props and:

| Prop            | Type                         | Default   | Description                          |
| --------------- | ---------------------------- | --------- | ------------------------------------ |
| `value`         | `string \| null`             | —         | Controlled value                     |
| `defaultValue`  | `string \| null`             | —         | Initial value                        |
| `onValueChange` | `(value: string) => void`    | —         |                                      |
| `name`          | `string`                     | generated | Name sent with the form              |
| `disabled`      | `boolean`                    | `false`   | Disables every option                |
| `size`          | `"sm" \| "md"`               | `"md"`    | `sm` has 14 px text                  |
| `variant`       | `"plain" \| "card" \| "row"` | `"plain"` | `card` and `row` take the full width |

`Radio` takes `value`, `label`, `help` and `disabled`.

### `SegmentedControl`, `Segment`

One option among two to five, for a view or a setting that changes right away. To switch parts of a page use `Tabs`.

```tsx
<SegmentedControl label="Align" value={align} onValueChange={setAlign}>
  <Segment value="left" label="Left" icon={<AlignLeftIcon />} hideLabel />
  <Segment value="center" label="Center" icon={<AlignCenterIcon />} hideLabel />
</SegmentedControl>
```

`SegmentedControl` takes `value`, `defaultValue`, `onValueChange`, `name` and `disabled`, as `RadioGroup`, and:

| Prop        | Type           | Default  | Description                                    |
| ----------- | -------------- | -------- | ---------------------------------------------- |
| `label`     | `string`       | required |                                                |
| `hideLabel` | `boolean`      | `false`  | Keeps the label for screen readers only        |
| `info`      | `ReactNode`    | —        | Explanation, in an `InfoTip` next to the label |
| `size`      | `"sm" \| "md"` | `"md"`   | 32 or 40 px tall                               |
| `block`     | `boolean`      | `false`  | Full width, shared out among the segments      |

`Segment` takes `value`, `label`, `icon`, `disabled`, `hideLabel` (only the icon, with a tooltip) and `mark`: a dot and what it means, such as `"With changes"`.

### `OptionTileGroup`, `OptionTile`, `OptionTileSection`

One option among several pictures or icons.

```tsx
<OptionTileGroup
  label="Photo"
  columns={3}
  value={photo}
  onValueChange={setPhoto}
>
  <OptionTile value="desk" label="Desk" image="/photos/desk.webp" hideLabel />
</OptionTileGroup>
```

`OptionTileGroup` takes the same props as `RadioGroup`, except `size` and `variant`, and `columns`; without it, as many as fit. `OptionTile` takes `value`, `label`, `hideLabel`, `disabled` and `image` or `icon`. `OptionTileSection` groups tiles under its `label`.

The arrow keys choose while they move. Inside a `Popover`, do not close it in `onValueChange`: whoever uses the keyboard could not get past the next tile.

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

| Prop         | Type                   | Default  | Description                                   |
| ------------ | ---------------------- | -------- | --------------------------------------------- |
| `name`       | `string`               | required | Accessible name and initials                  |
| `src`        | `string`               | —        | Without it, or if it fails, the initials show |
| `size`       | `"sm" \| "md" \| "lg"` | `"md"`   | 32, 40 or 56 px                               |
| `soft`       | `boolean`              | `false`  | Violet version, for teams and brands          |
| `decorative` | `boolean`              | `false`  | When the name is already next to it           |

### `List`, `ListItem`

`ListItem` takes `icon` and `meta`, the secondary data at the end of the row.

### `Table`, `TableHeaderCell`, `TableCell`

`Table` needs a `label` and takes native `<thead>`, `<tbody>` and `<tr>`. If it does not fit, it scrolls inside its own box. Cells take `numeric`, for right-aligned figures.

### `Accordion`, `AccordionItem`

Built on `<details>`. `AccordionItem` takes `title`, `defaultOpen` and `name`: items with the same `name` close each other.

### `CollapsibleList`, `CollapsibleItem`

Things the person adds, sorts and removes. Closed, an item is a row; open, it shows its fields. For text to read use `Accordion`.

| Prop                                  | Type        | Default  | Description                                    |
| ------------------------------------- | ----------- | -------- | ---------------------------------------------- |
| `title`                               | `ReactNode` | required |                                                |
| `summary`                             | `ReactNode` | —        | What it does, in one line                      |
| `media`                               | `ReactNode` | —        | Icon or thumbnail, 32 px high                  |
| `badge`                               | `ReactNode` | —        | Next to the title                              |
| `actions`                             | `ReactNode` | —        | `IconButton` elements, outside the main button |
| `error`                               | `ReactNode` | —        | What to fix. Replaces `summary`                |
| `open`, `defaultOpen`, `onOpenChange` |             |          | Controlled or not                              |

### `SelectableList`, `SelectableItem`

Rows to press, such as projects or messages. `className` goes to the row and the rest to its button.

| Prop          | Type        | Default  | Description                                                        |
| ------------- | ----------- | -------- | ------------------------------------------------------------------ |
| `title`       | `ReactNode` | required |                                                                    |
| `description` | `ReactNode` | —        | Second line                                                        |
| `error`       | `ReactNode` | —        | What needs fixing, in its own line                                 |
| `end`         | `ReactNode` | —        | Usually a `Badge`                                                  |
| `current`     | `boolean`   | `false`  | The one on screen now                                              |
| `arrow`       | `boolean`   | `false`  | Pressing it goes to another view                                   |
| `expanded`    | `boolean`   | —        | With `true` or `false` the row opens in place and shows `children` |

## Navigation

### `NavBar`, `NavLink`

Site header. Below 768 px the links fold into a menu, unless there is only one and no `action`.

| Prop             | Type                   | Default        | Description                                             |
| ---------------- | ---------------------- | -------------- | ------------------------------------------------------- |
| `brand`          | `ReactNode`            | required       | Usually a `Logo`                                        |
| `children`       | `ReactNode`            | required       | `NavLink` elements                                      |
| `action`         | `ReactNode`            | —              | The main action                                         |
| `label`          | `string`               | `"Main"`       | Accessible name                                         |
| `openMenuLabel`  | `string`               | `"Open menu"`  |                                                         |
| `closeMenuLabel` | `string`               | `"Close menu"` |                                                         |
| `variant`        | `"solid"`, `"overlay"` | `"solid"`      | `overlay` goes on top of a full-screen picture or scene |

`NavLink` takes `current`, for the open page, and `as`.

`overlay` is fixed to the top of the window, without background or border, and brings its own shade. Other text on a picture needs one too: a gradient that starts at `var(--mn-scrim)`. At full strength, `text` and `textSecondary` keep AA contrast over any picture; where the gradient fades, check it.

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

`Tabs` takes `value`, `defaultValue` and `onValueChange`. `TabList` needs a `label`; with `variant="bar"` it goes inside a toolbar, without the line below. `TabPanel` takes `flush`, to remove the space above. The content of a panel exists only while its tab is open.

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

### `SidePanel`

Filters, details or settings next to the content, without blocking it. From 1024 px on it is a column; below, a sheet at the bottom that pushes the content instead of covering it.

```tsx
<div className="layout">
  {/* display: flex; a column below 1024 px, a row above. With a height. */}
  <main>…</main>
  <SidePanel label="Filters" onClose={hideFilters}>
    …
  </SidePanel>
</div>
```

| Prop          | Type         | Default   | Description                             |
| ------------- | ------------ | --------- | --------------------------------------- |
| `label`       | `string`     | required  | Title of the panel                      |
| `hideLabel`   | `boolean`    | `false`   | Keeps the label for screen readers only |
| `onClose`     | `() => void` | —         | Adds the close button                   |
| `footer`      | `ReactNode`  | —         | Stays in view while the content scrolls |
| `width`       | `number`     | `320`     | From 1024 px on                         |
| `sheetHeight` | `string`     | `"55dvh"` | Most the sheet takes below 1024 px      |

## Feedback and overlays

### `Alert`

Stays next to what it is about until it is solved.

| Prop      | Type                                           | Default  | Description                                              |
| --------- | ---------------------------------------------- | -------- | -------------------------------------------------------- |
| `tone`    | `"info" \| "success" \| "warning" \| "danger"` | `"info"` | `danger` interrupts screen readers                       |
| `title`   | `ReactNode`                                    | —        |                                                          |
| `icon`    | `ReactNode`                                    | by tone  |                                                          |
| `action`  | `ReactNode`                                    | —        | Something the person can do                              |
| `variant` | `"box" \| "banner"`                            | `"box"`  | `banner` goes from side to side, under the bar of an app |
| `onClose` | `() => void`                                   | —        | Adds a close button                                      |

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

| Prop                  | Type                       | Default       | Description                                                                   |
| --------------------- | -------------------------- | ------------- | ----------------------------------------------------------------------------- |
| `open`                | `boolean`                  | required      |                                                                               |
| `onClose`             | `() => void`               | required      | Escape, the close button or a click outside                                   |
| `dismissible`         | `boolean`                  | `true`        | `false` when the person has to choose one of the `actions`. Without `onClose` |
| `size`                | `"sm" \| "md" \| "lg"`     | `"md"`        | 360, 440 or 560 px                                                            |
| `fullScreenOnMobile`  | `boolean`                  | `false`       | For long content                                                              |
| `bodyTone`            | `"primary" \| "secondary"` | `"secondary"` | `primary` when the content is what matters                                    |
| `title`               | `ReactNode`                | required      | Says what is going to happen                                                  |
| `actions`             | `ReactNode`                | —             | Buttons. The main one goes last. They stay in view while the rest scrolls     |
| `closeOnOutsideClick` | `boolean`                  | `true`        | `false` to protect what the person wrote                                      |
| `closeLabel`          | `string`                   | `"Close"`     |                                                                               |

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

`Menu` takes `trigger`, `label` and `align` (`"start"` or `"end"`). `MenuItem` takes `onSelect`, `icon`, `endIcon`, `tone` and `disabled`. With `href` it is a link, and also takes `target`, `rel` and `as`.

### `Popover`

A box with free content next to a button, without blocking the page. The focus goes to its first control and comes back on close.

```tsx
<Popover label="Pending changes" trigger={<Button>2 changes</Button>}>
  {({ close }) => <Button onClick={close}>Publish</Button>}
</Popover>
```

| Prop                   | Type                           | Default    | Description                            |
| ---------------------- | ------------------------------ | ---------- | -------------------------------------- |
| `trigger`              | element                        | required   | `Button` or `IconButton`               |
| `label`                | `string`                       | required   | Accessible name                        |
| `children`             | `ReactNode` or function        | required   | As a function, it receives `close`     |
| `open`, `onOpenChange` |                                |            | To control it                          |
| `side`                 | `"top" \| "bottom"`            | `"bottom"` |                                        |
| `align`                | `"start" \| "center" \| "end"` | `"start"`  |                                        |
| `width`                | `number \| "trigger"`          | `320`      | Below 640 px it goes from side to side |

### `InfoTip`

Explains something next to it. Unlike `Tooltip`, its text is information: it opens on touch too and screen readers always have it. Takes `about` (what it explains), `side` and the text as `children`.

```tsx
<InfoTip about="Columns">On a phone there is always one.</InfoTip>
```

### `Tooltip`

Names a button without text; never something the person cannot do without. Takes `content`, `side` (`"top"` or `"bottom"`), `delay` in milliseconds and one focusable child.

### `Progress`, `Spinner`, `Skeleton`, `EmptyState`

- `Progress`: `label`, `value`, `max` (`100`), `valueText`, `hideLabel` and `decorative`. Without `value` the bar moves on its own, for when it is not known how much is left. `decorative` leaves only the bar, hidden from screen readers.
- `Spinner`: `size` (`"sm"` or `"lg"`) and `label` (`"Loading"`).
- `Skeleton`: `width` and `height`. Screen readers skip it: mark the region that loads with `aria-busy`.
- `EmptyState`: `title`, `titleAs`, `icon`, `children`, `action`, the next step, and `size` (`"sm"` for a narrow column).

## Related

- Core theme API: [core/REFERENCE.md](https://github.com/majornutcracker/design-system/blob/main/packages/core/REFERENCE.md)
- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker/design-system/blob/main/docs/versioning.md)
