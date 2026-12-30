# Accessibility

The design system is meant to be usable by everyone who uses the products built on it:
people using a screen reader, a keyboard, larger text or higher contrast. This page lists
what the current version supports, what it does not yet, and how to report a barrier.

The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA on the web and the
platform guidelines on iOS and Android. The packages are at `0.x`, and the limitations
below are known work.

## What is supported

### Color tokens (`@majornutcracker/design-system-core`)

Every pair of colors that components use together meets AA in both themes: 4.5:1 for
text and 3:1 for borders, icons and focus (WCAG 1.4.3 and 1.4.11). The tests in
`packages/core/src/theme/contrast.test.ts` fail if a change breaks one. Some of them:

| Pair                        | Light   | Dark    |
| --------------------------- | ------- | ------- |
| `text` on `bg`              | 18.98:1 | 18.98:1 |
| `textTertiary` on `surface` | 5.92:1  | 6.34:1  |
| `accentText` on `bg`        | 5.59:1  | 10.29:1 |
| `onAccent` on `accentFill`  | 5.59:1  | 5.59:1  |
| `danger` on `bg`            | 5.61:1  | 7.54:1  |
| `borderControl` on `bg`     | 4.50:1  | 4.22:1  |
| `focus` on `bg`             | 4.32:1  | 6.76:1  |

`accent` (violet 500) is for shapes and lines. Text over violet goes on `accentFill`.

### On both platforms

- A status never depends on color alone: badges, alerts and field errors also have an
  icon and a text.
- Fields always show their label. An error replaces the help text and is announced.
- Icon-only buttons require a `label`.
- `loading` announces the button as busy and ignores repeated presses.
- Toasts are announced, last six seconds and are not for errors, which go in an `Alert`.
- Every default text for screen readers (`"Close"`, `"Loading"`…) can be translated with
  a prop.

### Web (`@majornutcracker/design-system-react`)

- Built on native elements: `<button>`, `<dialog>`, `<details>`, `<select>` and real
  checkboxes and radios.
- Keyboard: arrows, <kbd>Home</kbd> and <kbd>End</kbd> in `Tabs` and `Menu`, first letter
  in `Menu`, <kbd>Escape</kbd> in `Dialog`, `Menu`, `Tooltip` and the mobile menu of
  `NavBar`. Closing gives the focus back.
- A 2 px focus ring on every control, visible only with the keyboard.
- `prefers-reduced-motion` turns off animations and transitions. Controls stay visible in
  forced colors (Windows high contrast).
- Inputs use 16 px text on phones, so iOS does not zoom in.
- Every component runs through [axe](https://github.com/dequelabs/axe-core) in the tests.

### React Native (`@majornutcracker/design-system-react-native`)

- Roles, names and states (`checked`, `selected`, `expanded`, `busy`, `disabled`) for
  VoiceOver and TalkBack.
- Touch targets of at least 44 pt: smaller controls extend their area with `hitSlop`.
- Text follows Dynamic Type (iOS) and the font size setting (Android), and controls grow
  with it.
- `Switch` and `Spinner` are the ones of the platform.

## Known limitations

- **Not tested by hand with every screen reader.** Checks are automated, plus keyboard
  use in Chromium. Reports from real use are very welcome.
- **Text size (web).** Font sizes are set in pixels, so they follow page zoom but not
  the browser's default font size setting.
- **`Menu` and `Tooltip` (web)** do not move to the other side when there is no room, and
  a container with `overflow: hidden` clips them.
- **Android target size.** 44 dp is below the 48 dp that Material recommends. It meets
  WCAG 2.5.8.
- **Hardware keyboard (React Native).** The focus indicator is the one of the platform.
- **Disabled controls** have low contrast on purpose. WCAG does not require it, but keep
  the reason visible nearby.

## Reporting a barrier

If something in the design system keeps you, or the people using your app, from
completing a task, open an issue with the
[bug report form](https://github.com/majornutcracker/design-system/issues/new?template=bug_report.yml)
and add the `accessibility` label. Please include the package and version, the platform
and assistive technology (for example VoiceOver on iOS 26, NVDA with Firefox), what you
expected and what happened.

For questions or ideas, use
[Discussions](https://github.com/majornutcracker/design-system/discussions).
