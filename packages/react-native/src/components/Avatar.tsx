import { useState } from "react";
import { Image, Text as NativeText, View, type ViewProps } from "react-native";
import { useTextStyle, useTheme } from "../theme/ThemeProvider";
import { initials } from "../utils/initials";

export type AvatarProps = Omit<ViewProps, "children"> & {
  /** Full name. Read by screen readers and used for the initials. */
  name: string;
  /** Address of the photo. */
  src?: string;
  size?: "sm" | "md" | "lg";
  /** Violet version, for teams and brands. */
  soft?: boolean;
};

const dimensions = {
  sm: { box: 32, font: 12 },
  md: { box: 40, font: 14 },
  lg: { box: 56, font: 18 },
} as const;

export function Avatar({
  name,
  src,
  size = "md",
  soft = false,
  style,
  ...rest
}: AvatarProps) {
  const { color, radius } = useTheme();
  const text = useTextStyle();
  const [failedSrc, setFailedSrc] = useState<string>();
  const { box, font } = dimensions[size];

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={name}
      style={[
        {
          width: box,
          height: box,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radius.full,
          backgroundColor: soft ? color.accentSubtle : color.surfaceInverse,
          overflow: "hidden",
        },
        style,
      ]}
      {...rest}
    >
      {src !== undefined && src !== failedSrc ? (
        <Image
          source={{ uri: src }}
          onError={() => setFailedSrc(src)}
          style={{ width: box, height: box }}
        />
      ) : (
        <NativeText
          // The box does not grow, so neither do the initials.
          allowFontScaling={false}
          style={[
            text("label"),
            {
              color: soft ? color.accentText : color.textInverse,
              fontSize: font,
              // Same height as the box, so any size stays centered.
              lineHeight: box,
            },
          ]}
        >
          {initials(name)}
        </NativeText>
      )}
    </View>
  );
}
