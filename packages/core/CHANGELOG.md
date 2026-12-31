# Changelog

All notable changes to `@majornutcracker/design-system-core` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.4.0] - 2026-12-31

### Added

- `brand`: name, tagline, public addresses and emails of Majornutcracker.
- `getLogo` and `logoSize`: address in the CDN, alternative text and size of every official logo.
- Color `scrim` (`--mn-scrim`): shade between a picture and the text on it. `text` and `textSecondary` keep AA contrast over any picture.

## [0.3.0] - 2026-12-29

The tokens are now the ones of the Majornutcracker brand: white, void and violet as the only accent. The names change with them, so this release breaks code that uses the previous ones.

### Added

- `tokens.css`: every token as a CSS custom property, in light and dark, inside a cascade layer.
- Tokens: `size`, `motion`, `breakpoint`, `layer`, `lightShadows` and `darkShadows`, also in `Theme`.
- `typography.text`: complete text styles, with a compact size for small screens.
- `shadowToCss` and `easingToCss`.
- Tests, including the WCAG AA contrast of every pair of colors in both themes.

### Changed

- **Breaking:** `color` has the scales `violet`, `neutral`, `success`, `warning` and `danger`. `white`, `black`, `gray`, `green`, `red`, `blue` and `amber` are gone.
- **Breaking:** semantic colors have new names:

  | Before                               | Now                                        |
  | ------------------------------------ | ------------------------------------------ |
  | `background`                         | `bg`                                       |
  | `onBackground`, `onSurface`          | `text`                                     |
  | `onSurfaceVariant`                   | `textSecondary`                            |
  | `surfaceVariant`, `secondary`        | `surfaceHover`                             |
  | `onSecondary`                        | `text`                                     |
  | `outline`                            | `border`                                   |
  | `outlineVariant`                     | `borderControl`                            |
  | `error`                              | `danger` (text), `dangerFill` (background) |
  | `onError`                            | `onDanger`                                 |
  | `inverseSurface`, `inverseOnSurface` | `surfaceInverse`, `textInverse`            |
  | `onSuccess`, `onWarning`             | Removed: status colors are not backgrounds |

- **Breaking:** some semantic colors keep their name with another meaning. `surface` is now the quiet gray block on a white `bg`, not the white card on a gray background, and `primary` is void (white in dark mode) instead of green. For violet use `accentFill`.
- **Breaking:** `spacing` keys are multiples of 4 instead of `none`–`xxxl`:

  | Before | Now  | Value |
  | ------ | ---- | ----- |
  | `none` | `0`  | 0     |
  | `xxs`  | —    | 2     |
  | `xs`   | `1`  | 4     |
  | `sm`   | `2`  | 8     |
  | `md`   | `3`  | 12    |
  | `lg`   | `4`  | 16    |
  | `xl`   | `6`  | 24    |
  | `xxl`  | `8`  | 32    |
  | `xxxl` | `12` | 48    |

- **Breaking:** `typography.fontSize`, `fontWeight` and `lineHeight` are replaced by `typography.text`.
- **Breaking:** `radius.none` is gone and `radius.xl` is new.
- **Breaking:** CSS variables use the prefix `mn` and kebab case: `--ds-color-primary` is now `--mn-primary`.
- **Breaking:** the type `ColorScale` is replaced by `ColorScaleName`.

### Fixed

- Theme overrides such as `radius: { md: 10 }` no longer fail to typecheck.

## [0.2.0] - 2026-12-11

### Changed

- First version published from GitHub Actions with npm Trusted Publishing, with provenance. No API changes.

## [0.1.0] - 2026-12-09

Initial release.

### Added

- Design tokens: `color` (palette scales), `spacing`, `typography` and `radius`, with their types.
- Light and dark themes (`lightTheme`, `darkTheme`, `defaultTheme`) built from semantic colors (`lightColors`, `darkColors`, `semanticColorsForMode`).
- `createTheme` to derive a theme from deep-partial overrides.
- `cssVariables` and `cssVariablesString` to expose a theme as CSS custom properties.
- `VERSION` constant.
