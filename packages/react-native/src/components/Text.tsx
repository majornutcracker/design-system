import {
  Text as NativeText,
  type TextProps as NativeProps,
} from "react-native";
import type { TextVariant } from "@majornutcracker/design-system-core";
import { useTextStyle, useTheme } from "../theme/ThemeProvider";

export type TextTone =
  "primary" | "secondary" | "tertiary" | "accent" | "inverse";

export type TextProps = NativeProps & {
  variant?: TextVariant;
  tone?: TextTone;
};

const headings: ReadonlySet<TextVariant> = new Set([
  "display",
  "headingXl",
  "headingLg",
  "headingMd",
  "headingSm",
]);

export function Text({
  variant = "body",
  tone = "primary",
  style,
  ...rest
}: TextProps) {
  const { color } = useTheme();
  const text = useTextStyle();
  const toneColor: Record<TextTone, string> = {
    primary: color.text,
    secondary: color.textSecondary,
    tertiary: color.textTertiary,
    accent: color.accentText,
    inverse: color.textInverse,
  };

  return (
    <NativeText
      accessibilityRole={headings.has(variant) ? "header" : undefined}
      style={[text(variant), { color: toneColor[tone] }, style]}
      {...rest}
    />
  );
}
