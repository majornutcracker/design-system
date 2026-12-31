import {
  Linking,
  Pressable,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { SvgUri } from "react-native-svg";
import {
  brand,
  getLogo,
  logoSize,
  type LogoStyle,
  type ThemeMode,
} from "@majornutcracker/design-system-core";
import { useTheme } from "../theme/ThemeProvider";
import { hitSlopFor } from "../utils/hitSlop";
import { Text } from "./Text";

export type LogoProps = LogoStyle & {
  /**
   * Scheme of the background, when it is not the one of the theme: on an
   * inverse card or a photo.
   */
  mode?: ThemeMode;
  /** In points, clear space included. Never below the minimum of the logo. */
  width?: number;
  /** Accessible name. */
  label?: string;
  /** Address it opens. */
  href?: string;
  /** Does this instead of opening `href`, for example to go to the home. */
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

/** Official logo, served by the CDN. It opens majornutcracker.com. */
export function Logo({
  variant = "logotype",
  tone,
  mode,
  width,
  label,
  href = brand.urls.website,
  onPress,
  style,
}: LogoProps) {
  const theme = useTheme();
  const background = mode ?? theme.mode;
  const logo = getLogo({
    ...({ variant, tone } as LogoStyle),
    mode: background,
  });
  const size = logoSize(logo, width);

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label ?? logo.label}
      hitSlop={hitSlopFor(theme, Math.min(size.width, size.height))}
      onPress={onPress ?? (() => void Linking.openURL(href))}
      style={({ pressed }) => [
        { alignSelf: "flex-start", opacity: pressed ? 0.6 : 1 },
        style,
      ]}
    >
      {/* The space is there from the start, so nothing moves when it loads. */}
      <View
        style={[{ justifyContent: "center" }, size]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <SvgUri
          // A new address starts over, also after an error.
          key={logo.src}
          uri={logo.src}
          {...size}
          onError={ignoreError}
          fallback={
            // Without connection, the name in text. It does not fit the symbol.
            variant === "isotype" ? undefined : (
              <Text
                variant="label"
                numberOfLines={1}
                adjustsFontSizeToFit
                tone={background === theme.mode ? "primary" : "inverse"}
              >
                {brand.name}
              </Text>
            )
          }
        />
      </View>
    </Pressable>
  );
}

/** Being offline is not an error of the app: the fallback is enough. */
function ignoreError() {}
