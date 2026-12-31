# Changelog

All notable changes to `@majornutcracker/design-system-react` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- `Logo`: the official logos, for the current theme. It links to majornutcracker.com unless told otherwise.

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
