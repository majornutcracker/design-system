import { forwardRef } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text as NativeText,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import type { ControlSize, Theme } from "@majornutcracker/design-system-core";
import { useTextStyle, useTheme } from "../theme/ThemeProvider";
import { hitSlopFor } from "../utils/hitSlop";
import type { PressableRef, RefComponent } from "../utils/refs";
import type { IconComponent } from "./Icon";

export type ButtonVariant =
  "primary" | "accent" | "secondary" | "ghost" | "danger";
export type ButtonSize = ControlSize;

type SharedProps = Omit<
  PressableProps,
  "children" | "style" | "disabled" | "ref"
> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  /** Shows a spinner and ignores presses. */
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

type VariantColors = {
  background: string;
  pressed: string;
  border: string;
  content: string;
};

function variantColors(
  { color }: Theme,
  variant: ButtonVariant,
  disabled: boolean,
): VariantColors {
  if (disabled) {
    const isFilled = variant !== "secondary" && variant !== "ghost";
    const background = isFilled ? color.surfaceHover : "transparent";

    return {
      background,
      pressed: background,
      border: variant === "secondary" ? color.border : "transparent",
      content: color.textDisabled,
    };
  }

  const variants: Record<ButtonVariant, VariantColors> = {
    primary: {
      background: color.primary,
      pressed: color.primaryHover,
      border: "transparent",
      content: color.onPrimary,
    },
    accent: {
      background: color.accentFill,
      pressed: color.accentFillHover,
      border: "transparent",
      content: color.onAccent,
    },
    secondary: {
      background: "transparent",
      pressed: color.surfaceHover,
      border: color.borderControl,
      content: color.text,
    },
    ghost: {
      background: "transparent",
      pressed: color.surfaceHover,
      border: "transparent",
      content: color.text,
    },
    danger: {
      background: color.dangerFill,
      pressed: color.dangerFillHover,
      border: "transparent",
      content: color.onDanger,
    },
  };

  return variants[variant];
}

/** Everything both buttons share: colors, states and touch area. */
function useButton({
  variant,
  size,
  disabled = false,
  loading = false,
}: Pick<SharedProps, "disabled" | "loading"> & {
  variant: ButtonVariant;
  size: ButtonSize;
}) {
  const theme = useTheme();
  const colors = variantColors(theme, variant, disabled);
  const height = theme.size.control[size];

  return {
    theme,
    height,
    contentColor: colors.content,
    pressableProps: {
      accessibilityRole: "button",
      accessibilityState: { disabled: disabled || loading, busy: loading },
      disabled: disabled || loading,
      hitSlop: hitSlopFor(theme, height),
    } as const,
    boxStyle: (pressed: boolean): ViewStyle => ({
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      minHeight: height,
      borderWidth: theme.size.borderWidth,
      borderColor: colors.border,
      borderRadius: theme.radius.md,
      backgroundColor: pressed ? colors.pressed : colors.background,
    }),
  };
}

const paddingFor = { sm: 3, md: 4, lg: 6 } as const;

export type ButtonProps = SharedProps & {
  /** A verb and its object: "Send message", not "OK". */
  children: string;
  startIcon?: IconComponent;
  endIcon?: IconComponent;
};

export const Button: RefComponent<ButtonProps, PressableRef> = forwardRef<
  PressableRef,
  ButtonProps
>(function Button(
  {
    variant = "primary",
    size = "md",
    disabled,
    loading = false,
    startIcon: StartIcon,
    endIcon: EndIcon,
    style,
    children,
    ...rest
  },
  ref,
) {
  const text = useTextStyle();
  const { theme, contentColor, pressableProps, boxStyle } = useButton({
    variant,
    size,
    disabled,
    loading,
  });
  const icon = { size: theme.size.icon.md, color: contentColor };

  return (
    <Pressable
      ref={ref}
      {...pressableProps}
      style={({ pressed }) => [
        boxStyle(pressed),
        {
          gap: theme.spacing[2],
          paddingHorizontal: theme.spacing[paddingFor[size]],
          paddingVertical: theme.spacing[1],
        },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={contentColor} />
      ) : (
        StartIcon && <StartIcon {...icon} />
      )}
      <NativeText
        style={[
          text("label"),
          { color: contentColor, flexShrink: 1, textAlign: "center" },
          size === "lg" && { fontSize: 16, lineHeight: 24 },
        ]}
      >
        {children}
      </NativeText>
      {EndIcon && !loading && <EndIcon {...icon} />}
    </Pressable>
  );
});

export type IconButtonProps = SharedProps & {
  /** Accessible name: the icon alone says nothing to a screen reader. */
  label: string;
  icon: IconComponent;
};

export const IconButton: RefComponent<IconButtonProps, PressableRef> =
  forwardRef<PressableRef, IconButtonProps>(function IconButton(
    {
      label,
      icon: IconElement,
      variant = "ghost",
      size = "md",
      disabled,
      loading = false,
      style,
      ...rest
    },
    ref,
  ) {
    const { theme, height, contentColor, pressableProps, boxStyle } = useButton(
      {
        variant,
        size,
        disabled,
        loading,
      },
    );

    return (
      <Pressable
        ref={ref}
        {...pressableProps}
        accessibilityLabel={label}
        style={({ pressed }) => [boxStyle(pressed), { width: height }, style]}
        {...rest}
      >
        {loading ? (
          <ActivityIndicator size="small" color={contentColor} />
        ) : (
          <IconElement size={theme.size.icon.md} color={contentColor} />
        )}
      </Pressable>
    );
  });
