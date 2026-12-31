# Changelog

All notable changes to `@majornutcracker/design-system-react` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.4.0] - 2026-12-31

### Added

- `Logo`: the official logos, for the current theme. It links to majornutcracker.com unless told otherwise.
- Actions and forms: `FileButton`, `SegmentedControl` and `OptionTileGroup`.
- Content: `CollapsibleList` and `SelectableList`.
- Navigation: `SidePanel`.
- Feedback and overlays: `Popover` and `InfoTip`.
- `NavBar`: `variant="overlay"`, for a full-screen picture or scene.
- `Progress`: without `value` the bar moves on its own; `decorative` hides it from screen readers.
- `FieldError`: the error of a field, for controls of your own.
- `ThemeProvider`: `labels` translates once every text the components bring.
- `Button`: variants `dangerOutline` and `dashed`, `wrap` and `flush`. `IconButton`: `pressed`.
- `TextField`, `TextArea`, `Select` and `RadioGroup`: `hideLabel`. `TextField`: `endIcon`, `onClear` and `maxCount`. `TextArea`: `size`, `autoGrow` and `maxCount`. `Select`: `variant="ghost"`.
- `Checkbox`, `Switch` and `RadioGroup`: `size="sm"`. `RadioGroup`: `variant` `card` and `row`.
- `Dialog`: `dismissible`, `size`, `fullScreenOnMobile` and `bodyTone`.
- `Alert`: `variant="banner"` and `onClose`. `MenuItem`: `href` and `endIcon`. `TabList`: `variant="bar"`. `TabPanel`: `flush`. `Avatar`: `decorative`. `EmptyState`: `size="sm"`.

### Changed

- `Dialog`: the title and the actions stay in view while the content scrolls.
- `Button` and `Badge` cut a text that does not fit with "…" instead of overflowing.
- `NavBar` does not fold a single link into a menu, unless there is an `action`.
- Selected text is violet inside `ThemeProvider`.
- Small buttons take 40 px of touch on touch screens.
- `Tooltip` no longer shows after a click, only on hover and keyboard focus.
- Built on `@majornutcracker/design-system-core` 0.4.0.

### Fixed

- `Tooltip` and `Menu` stay inside the screen, and no container with scroll cuts them.
- A closed `TabPanel` stays hidden even if a class sets its `display`.

## [0.3.0] - 2026-12-29

The first complete set of components, with the look of the Majornutcracker brand. Import `styles.css` once: the components no longer use inline styles.

### Added

- `styles.css`: tokens and components in one stylesheet, inside cascade layers.
- Typography and actions: `Text`, `Link`, `ButtonLink`, `IconButton`.
- Forms: `TextField`, `TextArea`, `Select`, `Checkbox`, `RadioGroup`, `Radio`, `Switch`.
- Content: `Avatar`, `Badge`, `Card`, `CardLink`, `Tag`, `List`, `ListItem`, `Table`, `TableHeaderCell`, `TableCell`, `Accordion`, `AccordionItem`.
- Navigation: `NavBar`, `NavLink`, `Tabs`, `TabList`, `Tab`, `TabPanel`, `Breadcrumbs`, `Breadcrumb`, `Pagination`.
- Feedback and overlays: `Alert`, `ToastProvider`, `useToast`, `Dialog`, `Menu`, `MenuItem`, `MenuSeparator`, `Tooltip`, `Spinner`, `Progress`, `Skeleton`, `EmptyState`.
- `Button`: `accent` and `danger` variants, `loading`, `block`, `startIcon` and `endIcon`, hover and focus styles.
- The bundle has the `"use client"` directive, so it can be imported from Server Components.
- Tests of behavior, keyboard and accessibility (axe).

### Changed

- **Breaking:** the components need `@majornutcracker/design-system-react/styles.css`.
- **Breaking:** the tokens of `@majornutcracker/design-system-core` have new names; see its changelog.
- **Breaking:** `ThemeProvider` puts inline only the variables that `theme` overrides, and paints the background and text color of its `div`.
- Built on `@majornutcracker/design-system-core` 0.3.0.

## [0.2.0] - 2026-12-11

### Changed

- First version published from GitHub Actions with npm Trusted Publishing, with provenance. No API changes.
- Built on `@majornutcracker/design-system-core` 0.2.0.

## [0.1.0] - 2026-12-09

Initial release.

### Added

- `ThemeProvider` and `useTheme`: light or dark mode, theme overrides, and the theme exposed as CSS custom properties.
- `Button` with `primary`, `secondary` and `ghost` variants and `sm`, `md` and `lg` sizes.
- `VERSION` and `CORE_VERSION` constants.
- Built on `@majornutcracker/design-system-core` 0.1.0.
