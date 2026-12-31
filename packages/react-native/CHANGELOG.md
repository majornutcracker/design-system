# Changelog

All notable changes to `@majornutcracker/design-system-react-native` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.4.0] - 2026-12-31

### Added

- `Logo`: the official logos, for the current theme. It opens majornutcracker.com unless told otherwise.

### Changed

- Built on `@majornutcracker/design-system-core` 0.4.0.

## [0.3.0] - 2026-12-29

The first complete set of components, with the look of the Majornutcracker brand.

### Added

- `ThemeProvider`, `useTheme` and `useTextStyle`: light or dark mode, theme overrides and custom fonts.
- Typography and actions: `Text`, `IconButton`.
- Forms: `TextField`, `Checkbox`, `RadioGroup`, `Radio`, `Switch`.
- Content: `Avatar`, `Badge`, `Card`, `Tag`, `List`, `ListItem`, `Accordion`, `AccordionItem`, `Tabs`, `TabList`, `Tab`, `TabPanel`.
- Feedback: `Alert`, `ToastProvider`, `useToast`, `Dialog`, `Spinner`, `Progress`, `Skeleton`, `EmptyState`.
- `Button`: `accent` and `danger` variants, `loading`, `startIcon`, `endIcon` and a touch target of at least 44 pt.
- Tests of behavior and accessibility.

### Changed

- **Breaking:** new peer dependency `react-native-svg` `>=15`, for the icons.
- **Breaking:** `react-native` `>=0.76` instead of `>=0.73`, for `boxShadow`.
- **Breaking:** `Button` takes the theme from `ThemeProvider`; the props `theme` and `textStyle` are gone.
- **Breaking:** the tokens of `@majornutcracker/design-system-core` have new names; see its changelog.
- Built on `@majornutcracker/design-system-core` 0.3.0.

## [0.2.0] - 2026-12-11

### Changed

- First version published from GitHub Actions with npm Trusted Publishing, with provenance. No API changes.
- Built on `@majornutcracker/design-system-core` 0.2.0.

## [0.1.0] - 2026-12-09

Initial release.

### Added

- `Button` (on `Pressable`) with `primary`, `secondary` and `ghost` variants, `sm`, `md` and `lg` sizes, and an optional `theme` prop.
- `VERSION` and `CORE_VERSION` constants.
- Built on `@majornutcracker/design-system-core` 0.1.0.
