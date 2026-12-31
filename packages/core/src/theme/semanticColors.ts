import { color } from "../tokens/color";

export type ThemeMode = "light" | "dark";

/** Colors by role. Names match the Majornutcracker design system canvas. */
export type SemanticColorTokens = {
  /** Page background. */
  bg: string;
  /** Quiet blocks on top of the page. */
  surface: string;
  /** Hover of transparent controls and fill of neutral badges. */
  surfaceHover: string;
  /** Dialogs and menus. */
  surfaceRaised: string;
  /** Inverted blocks: toasts, tooltips, avatars. */
  surfaceInverse: string;
  /** Decorative lines. */
  border: string;
  /** Borders that identify a control (3:1). */
  borderControl: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  textDisabled: string;
  /** Text on `surfaceInverse`. */
  textInverse: string;
  /** Main action: void on white, white on void. */
  primary: string;
  primaryHover: string;
  onPrimary: string;
  /** Brand violet for shapes and lines, never behind small text. */
  accent: string;
  /** Accent background that carries text. */
  accentFill: string;
  accentFillHover: string;
  onAccent: string;
  /** Links and accent text. */
  accentText: string;
  accentSubtle: string;
  /** Focus ring. */
  focus: string;
  /** Status colors: icons and text, never backgrounds. */
  success: string;
  warning: string;
  danger: string;
  /** Background of the destructive button. */
  dangerFill: string;
  dangerFillHover: string;
  onDanger: string;
  /** Veil behind dialogs. */
  overlay: string;
  /** Shade between a picture and the text on it. */
  scrim: string;
};

export const lightColors: SemanticColorTokens = {
  bg: color.neutral[0],
  surface: color.neutral[50],
  surfaceHover: color.neutral[100],
  surfaceRaised: color.neutral[0],
  surfaceInverse: color.neutral[950],
  border: color.neutral[200],
  borderControl: color.neutral[500],
  text: color.neutral[950],
  textSecondary: color.neutral[700],
  textTertiary: color.neutral[600],
  textDisabled: color.neutral[400],
  textInverse: color.neutral[0],
  primary: color.neutral[950],
  primaryHover: color.neutral[800],
  onPrimary: color.neutral[0],
  accent: color.violet[500],
  accentFill: color.violet[600],
  accentFillHover: color.violet[700],
  onAccent: color.neutral[0],
  accentText: color.violet[600],
  accentSubtle: color.violet[100],
  focus: color.violet[500],
  success: color.success[600],
  warning: color.warning[600],
  danger: color.danger[600],
  dangerFill: color.danger[600],
  dangerFillHover: color.danger[700],
  onDanger: color.neutral[0],
  overlay: "rgba(16, 16, 20, 0.4)",
  scrim: "rgba(255, 255, 255, 0.8)",
};

export const darkColors: SemanticColorTokens = {
  bg: color.neutral[950],
  surface: color.neutral[900],
  surfaceHover: color.neutral[800],
  surfaceRaised: color.neutral[900],
  surfaceInverse: color.neutral[0],
  border: color.neutral[800],
  borderControl: color.neutral[500],
  text: color.neutral[0],
  textSecondary: color.neutral[300],
  textTertiary: color.neutral[400],
  textDisabled: color.neutral[600],
  textInverse: color.neutral[950],
  primary: color.neutral[0],
  primaryHover: color.neutral[200],
  onPrimary: color.neutral[950],
  accent: color.violet[500],
  accentFill: color.violet[600],
  accentFillHover: color.violet[700],
  onAccent: color.neutral[0],
  accentText: color.violet[300],
  accentSubtle: color.violet[900],
  focus: color.violet[400],
  success: color.success[300],
  warning: color.warning[300],
  danger: color.danger[300],
  dangerFill: color.danger[600],
  dangerFillHover: color.danger[700],
  onDanger: color.neutral[0],
  overlay: "rgba(0, 0, 0, 0.6)",
  scrim: "rgba(16, 16, 20, 0.8)",
};

export function semanticColorsForMode(mode: ThemeMode): SemanticColorTokens {
  return mode === "dark" ? darkColors : lightColors;
}
