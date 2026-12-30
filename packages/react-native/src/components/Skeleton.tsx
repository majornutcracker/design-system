import { View, type DimensionValue, type ViewProps } from "react-native";
import { useTheme } from "../theme/ThemeProvider";

export type SkeletonProps = Omit<ViewProps, "children"> & {
  width?: DimensionValue;
  height?: DimensionValue;
};

/** Holds the place of the content that is coming. Screen readers skip it. */
export function Skeleton({
  width = "100%",
  height = 16,
  style,
  ...rest
}: SkeletonProps) {
  const { color, radius } = useTheme();

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width,
          height,
          borderRadius: radius.sm,
          backgroundColor: color.surfaceHover,
        },
        style,
      ]}
      {...rest}
    />
  );
}
