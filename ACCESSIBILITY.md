# Accessibility

The design system is meant to be usable by everyone who uses the products built on it:
people using a screen reader, a keyboard, larger text or higher contrast. This page lists
what the current version supports, what it does not yet, and how to report a barrier.

The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA on the web and the
platform guidelines on iOS and Android. The packages are at `0.x`: components are still
few, and the limitations below are known work.

## What is supported

### Color tokens (`@majornutcracker/design-system-core`)

Color pairs in the light and dark themes meet AA contrast against the backgrounds
they are meant for:

| Pair                     | Light   | Dark    |
| ------------------------ | ------- | ------- |
| `onPrimary` on `primary` | 6.20:1  | 5.84:1  |
| `onSurface` on `surface` | 17.40:1 | 16.65:1 |
| `focus` on `background`  | 3.10:1  | 8.28:1  |

New color pairs must keep at least 4.5:1 for text and 3:1 for non-text UI (WCAG 1.4.3
and 1.4.11).

### `Button` on the web (`@majornutcracker/design-system-react`)

- Renders a native `<button>` (`type="button"` by default), so it gets the button role,
  keyboard activation with <kbd>Enter</kbd> and <kbd>Space</kbd>, and tab order for
  free.
- `disabled` sets the native attribute, which removes it from the tab order and announces
  it as unavailable.
- Every `<button>` attribute, `aria-*` included, passes through.
- It does not remove the browser's focus outline.

### `Button` on React Native (`@majornutcracker/design-system-react-native`)

- `accessibilityRole="button"`, and the label is the button's text, so VoiceOver and
  TalkBack announce it as "\<label\>, button".
- `disabled` is passed to `Pressable`, which also reports it to assistive technologies.
- The label is a `Text` with font scaling on, so it follows Dynamic Type (iOS) and the
  font size setting (Android).
- Every `Pressable` prop passes through (`accessibilityHint`, `hitSlop`,
  `accessibilityLabel`…).

## Known limitations

- **Focus indicator (web).** `Button` relies on the browser's default outline; the
  `focus` color token is not applied yet, and `focus` on `background` in the light theme
  is only just at 3:1.
- **Text size (web).** Font sizes are set in pixels, so they follow page zoom but not
  the browser's default font size setting.
- **Touch target size (React Native).** At the default line height, `sm` is about 27 pt
  tall and `md` about 37 pt, below the 44 pt (iOS) and 48 dp (Android) guidelines. Add
  `hitSlop` or use `lg` until this is fixed.
- **`secondary` button border.** The `outline` color is 1.30:1 against `surface` in the
  light theme (1.65:1 in dark). The label still meets contrast, but the button's edge is
  faint.
- **Disabled state.** Disabled buttons are shown at 50% opacity; WCAG does not require
  contrast for disabled controls, but they can be hard to read.
- **Reduced motion.** There are no animations yet. Any that are added must respect
  `prefers-reduced-motion` and the platform "reduce motion" setting.

## Reporting a barrier

If something in the design system keeps you, or the people using your app, from
completing a task, open an issue with the
[bug report form](https://github.com/majornutcracker/design-system/issues/new?template=bug_report.yml)
and add the `accessibility` label. Please include the package and version, the platform
and assistive technology (for example VoiceOver on iOS 26, NVDA with Firefox), what you
expected and what happened.

For questions or ideas, use
[Discussions](https://github.com/majornutcracker/design-system/discussions).
