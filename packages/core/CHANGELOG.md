# Changelog

All notable changes to `@majornutcracker/design-system-core` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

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
