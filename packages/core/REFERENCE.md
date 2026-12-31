# Reference — `@majornutcracker/design-system-core`

Complete API for tokens, theme helpers and brand data. For install and a minimal example, see [README.md](./README.md).

## Package

|              |                                                        |
| ------------ | ------------------------------------------------------ |
| Entry        | `"."` → CJS / ESM / types in `dist/`; `"./tokens.css"` |
| Side effects | `**/*.css`                                             |
| Framework    | None                                                   |

## Version

```ts
import { VERSION } from "@majornutcracker/design-system-core";
```

`VERSION` is a string matching this package’s SemVer (keep in sync with `package.json`).

## Tokens

Numbers are pixels (points on React Native) unless noted. Names and values match the Majornutcracker design system.

### `color`

Raw palette. Interfaces should read the [semantic colors](#semanticcolortokens) instead.

| Scale     | Steps                         |
| --------- | ----------------------------- |
| `violet`  | `100`–`900`                   |
| `neutral` | `0`, `50`, `100`–`900`, `950` |
| `success` | `300`, `600`                  |
| `warning` | `300`, `600`                  |
| `danger`  | `300`, `600`, `700`           |

```ts
import { color } from "@majornutcracker/design-system-core";

color.violet[500]; // "#6C63FF"
color.neutral[950]; // "#101014"
```

**Types:** `ColorTokens`, `ColorScaleName`.

### `spacing`

Multiples of 4: `spacing[4]` is `16`.

| Key   | `0` | `1` | `2` | `3` | `4` | `6` | `8` | `12` | `16` | `24` | `32` |
| ----- | --- | --- | --- | --- | --- | --- | --- | ---- | ---- | ---- | ---- |
| Value | 0   | 4   | 8   | 12  | 16  | 24  | 32  | 48   | 64   | 96   | 128  |

**Types:** `SpacingTokens`, `SpacingKey`.

### `typography`

`typography.fontFamily` has `display` (Sora), `sans` (DM Sans) and `mono` (system). The package does not load the fonts.

`typography.text` has the text styles: `fontFamily` (a key of the above), `fontSize`, `lineHeight`, `fontWeight` and `letterSpacing` in `em`. Large styles also have `compact`, their size below the `md` breakpoint.

| Style       | Size / line | Compact | Weight | Family    |
| ----------- | ----------- | ------- | ------ | --------- |
| `display`   | 64 / 68     | 40 / 44 | 600    | `display` |
| `headingXl` | 48 / 56     | 32 / 40 | 600    | `display` |
| `headingLg` | 32 / 40     | 26 / 34 | 600    | `display` |
| `headingMd` | 24 / 32     | 22 / 30 | 600    | `display` |
| `headingSm` | 18 / 26     | —       | 600    | `display` |
| `bodyLg`    | 18 / 28     | —       | 400    | `sans`    |
| `body`      | 16 / 24     | —       | 400    | `sans`    |
| `bodySm`    | 14 / 20     | —       | 400    | `sans`    |
| `label`     | 14 / 20     | —       | 500    | `sans`    |
| `caption`   | 12 / 16     | —       | 400    | `sans`    |
| `code`      | 14 / 20     | —       | 400    | `mono`    |

**Types:** `TypographyTokens`, `TextStyleTokens`, `TextVariant`, `FontFamilyKey`.

### `radius`

| Key    | Value  | For                         |
| ------ | ------ | --------------------------- |
| `sm`   | `4`    | Checkboxes, skeletons       |
| `md`   | `8`    | Buttons, inputs, menu items |
| `lg`   | `12`   | Alerts, toasts, menus       |
| `xl`   | `16`   | Cards, dialogs              |
| `full` | `9999` | Pills, switches, avatars    |

**Types:** `RadiusTokens`, `RadiusKey`.

### `size`

| Key                          | Value              |
| ---------------------------- | ------------------ |
| `control.sm` / `md` / `lg`   | `32` / `40` / `48` |
| `icon.sm` / `md` / `lg`      | `16` / `20` / `24` |
| `targetMin`                  | `44`               |
| `borderWidth`                | `1`                |
| `focusWidth` / `focusOffset` | `2` / `2`          |
| `container.text` / `page`    | `640` / `1200`     |

**Types:** `SizeTokens`, `ControlSize`.

### `lightShadows` and `darkShadows`

`md` for menus and toasts, `lg` for dialogs. Each is `{ offsetX, offsetY, blur, color }`; `shadowToCss(shadow)` returns the `box-shadow` value, which also works as `boxShadow` on React Native.

**Types:** `ShadowTokens`, `ShadowValue`, `ShadowKey`.

### `motion`

`motion.duration`: `fast` 120, `base` 200, `slow` 320 (milliseconds). `motion.easing`: `standard` and `exit`, as `[x1, y1, x2, y2]`; `easingToCss(curve)` returns the `cubic-bezier()`.

**Types:** `MotionTokens`, `CubicBezier`.

### `breakpoint` and `layer`

`breakpoint`: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. `layer` (`z-index`): `sticky` 100, `menu` 200, `dialog` 300, `toast` 400.

**Types:** `BreakpointTokens`, `BreakpointKey`, `LayerTokens`, `LayerKey`.

## Theme

### `ThemeMode`

`"light" | "dark"`

### `SemanticColorTokens`

| Token                                                   | Role                                                    |
| ------------------------------------------------------- | ------------------------------------------------------- |
| `bg`                                                    | Page background                                         |
| `surface`, `surfaceHover`, `surfaceRaised`              | Quiet blocks, hover, dialogs and menus                  |
| `surfaceInverse`, `textInverse`                         | Inverted blocks and their text                          |
| `border`, `borderControl`                               | Decorative lines; borders that identify a control (3:1) |
| `text`, `textSecondary`, `textTertiary`, `textDisabled` | Text, from most to least prominent                      |
| `primary`, `primaryHover`, `onPrimary`                  | Main action: void on white, white on void               |
| `accent`                                                | Violet for shapes and lines, never behind small text    |
| `accentFill`, `accentFillHover`, `onAccent`             | Violet background that carries text                     |
| `accentText`, `accentSubtle`                            | Links; soft violet background                           |
| `focus`                                                 | Focus ring                                              |
| `success`, `warning`, `danger`                          | Status, in icons and text. Never as a background        |
| `dangerFill`, `dangerFillHover`, `onDanger`             | Destructive button                                      |
| `overlay`                                               | Veil behind dialogs                                     |
| `scrim`                                                 | Shade between a picture and the text on it              |

### `Theme`

```ts
type Theme = {
  mode: ThemeMode;
  color: SemanticColorTokens;
  spacing: SpacingTokens;
  typography: TypographyTokens;
  radius: RadiusTokens;
  shadow: ShadowTokens;
  size: SizeTokens;
  motion: MotionTokens;
  breakpoint: BreakpointTokens;
  layer: LayerTokens;
};
```

### Presets

| Export                        | Description                           |
| ----------------------------- | ------------------------------------- |
| `lightTheme` / `darkTheme`    | Complete themes                       |
| `defaultTheme`                | Alias of `lightTheme`                 |
| `lightColors` / `darkColors`  | Semantic color maps only              |
| `semanticColorsForMode(mode)` | Returns `lightColors` or `darkColors` |

### `createTheme(options?)`

Builds a `Theme` from the light or dark base with deep-partial overrides.

```ts
createTheme(); // light
createTheme({ mode: "dark" });
createTheme({ radius: { md: 10 }, color: { accent: "#123456" } });
```

New color overrides do not go through the contrast tests: check them.

**Types:** `CreateThemeOptions`, `DeepPartial<T>`.

## Brand

### `brand`

Public data of Majornutcracker, so no project writes it by hand.

| Key       | Value                                              |
| --------- | -------------------------------------------------- |
| `name`    | `"Majornutcracker"`                                |
| `tagline` | `"We crack complex problems"`                      |
| `urls`    | `website`, `developers`, `cdn`, `github` and `npm` |
| `emails`  | `contact`, `support`, `developers` and `social`    |

```ts
import { brand } from "@majornutcracker/design-system-core";

brand.urls.developers; // "https://developer.majornutcracker.com"
```

Addresses have no slash at the end.

### `getLogo(options?)`

The official logos, served by the CDN. The React and React Native packages have a `Logo` component that uses it; call it directly for emails, metadata or a site without React.

| Option    | Type                                                  | Default      | Description                                                |
| --------- | ----------------------------------------------------- | ------------ | ---------------------------------------------------------- |
| `variant` | `"logotype" \| "isotype" \| "tagline" \| "poweredBy"` | `"logotype"` | `poweredBy` signs, in the footer, what we build for others |
| `tone`    | `"full" \| "mono"`                                    | `"full"`     | `mono` is a single ink. `tagline` only has `full`          |
| `mode`    | `ThemeMode`                                           | `"light"`    | Scheme of the background the logo sits on                  |
| `format`  | `"svg" \| "webp" \| "png"`                            | `"svg"`      | PNG is for emails                                          |

It returns a `LogoAsset`: `src`, `label` (the alternative text), `width`, `height`, `defaultWidth` and `minWidth`. The files include the clear space around the logo.

```ts
import { getLogo, logoSize } from "@majornutcracker/design-system-core";

const logo = getLogo({ variant: "poweredBy", mode: "dark", format: "png" });
logoSize(logo, 200); // { width: 200, height: 67 }
```

`logoSize(asset, width?)` keeps the proportions and never goes below `minWidth`.

**Types:** `Brand`, `LogoAsset`, `LogoFormat`, `LogoOptions`, `LogoStyle`, `LogoTone`, `LogoVariant`.

## CSS

### `tokens.css`

Every token as a custom property, for projects without React:

```css
@import "@majornutcracker/design-system-core/tokens.css";

.card {
  padding: var(--mn-space-6);
  border: var(--mn-border-width) solid var(--mn-border);
  border-radius: var(--mn-radius-xl);
  font: var(--mn-type-body);
}
```

`data-theme="dark"` on any element switches the colors inside it. The file lives in the cascade layer `mn.tokens`, so a variable declared outside a layer wins:

```css
:root {
  --mn-font-display: "Sora", sans-serif;
}
```

| Token           | Variable                                                                                                                                  |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Semantic color  | `--mn-bg`, `--mn-accent-fill`, `--mn-text-secondary`…                                                                                     |
| Palette         | `--mn-violet-500`, `--mn-neutral-950`…                                                                                                    |
| Spacing, radius | `--mn-space-4`, `--mn-radius-md`                                                                                                          |
| Font family     | `--mn-font-display`, `--mn-font-sans`, `--mn-font-mono`                                                                                   |
| Text style      | `--mn-type-heading-lg` (for `font`) and `--mn-type-heading-lg-tracking` (for `letter-spacing`)                                            |
| Size            | `--mn-control-md`, `--mn-icon-md`, `--mn-target-min`, `--mn-border-width`, `--mn-focus-width`, `--mn-focus-offset`, `--mn-container-page` |
| Shadow          | `--mn-shadow-md`, `--mn-shadow-lg`                                                                                                        |
| Motion          | `--mn-duration-base`, `--mn-ease-standard`                                                                                                |
| Layer           | `--mn-z-dialog`                                                                                                                           |

Breakpoints have no variable, because media queries cannot read them.

### Helpers

| Function             | Signature                                     | Description                                               |
| -------------------- | --------------------------------------------- | --------------------------------------------------------- |
| `cssVariables`       | `(theme?, prefix?) => Record<string, string>` | Variables of a theme (without the palette). Prefix `"mn"` |
| `cssVariablesString` | `(theme?, prefix?) => string`                 | Same, as a CSS declaration string                         |
| `shadowToCss`        | `(shadow) => string`                          | `box-shadow` value                                        |
| `easingToCss`        | `(curve) => string`                           | `cubic-bezier()` value                                    |

## Related

- [CHANGELOG.md](./CHANGELOG.md)
- [Versioning](https://github.com/majornutcracker/design-system/blob/main/docs/versioning.md)
