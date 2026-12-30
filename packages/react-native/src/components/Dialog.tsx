import type { ReactNode } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { shadowToCss } from "@majornutcracker/design-system-core";
import { useTheme } from "../theme/ThemeProvider";
import { IconButton } from "./Button";
import { Icon, type IconComponent } from "./Icon";
import { Text } from "./Text";

export type DialogProps = {
  open: boolean;
  /** Asks to close: the back button, the close button or a press outside. */
  onClose: () => void;
  /** Says what is going to happen. */
  title: string;
  /** Text, or any other content. */
  children?: ReactNode;
  /** Buttons. The main one goes last and shows on top. */
  actions?: ReactNode;
  /** `false` when a press outside must not lose what the person wrote. */
  closeOnOutsidePress?: boolean;
  closeLabel?: string;
};

const CloseIcon: IconComponent = (props) => <Icon name="x" {...props} />;

/** Interrupts to decide something. A dialog does not open another one. */
export function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  closeOnOutsidePress = true,
  closeLabel = "Close",
}: DialogProps) {
  const { color, radius, shadow, size, spacing } = useTheme();

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: spacing[4],
        }}
      >
        <Pressable
          // Screen readers already have the close button.
          accessible={false}
          importantForAccessibility="no"
          testID="dialog-overlay"
          onPress={closeOnOutsidePress ? onClose : undefined}
          style={[StyleSheet.absoluteFill, { backgroundColor: color.overlay }]}
        />
        <View
          accessibilityViewIsModal
          style={{
            width: "100%",
            maxWidth: 440,
            maxHeight: "90%",
            gap: spacing[4],
            padding: spacing[6],
            borderWidth: size.borderWidth,
            borderColor: color.border,
            borderRadius: radius.xl,
            backgroundColor: color.surfaceRaised,
            boxShadow: shadowToCss(shadow.lg),
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              gap: spacing[4],
            }}
          >
            <Text variant="headingSm" style={{ flex: 1, paddingTop: 3 }}>
              {title}
            </Text>
            <IconButton
              label={closeLabel}
              icon={CloseIcon}
              size="sm"
              onPress={onClose}
            />
          </View>
          {children !== undefined && (
            <ScrollView
              style={{ flexGrow: 0, flexShrink: 1 }}
              keyboardShouldPersistTaps="handled"
            >
              {typeof children === "string" ? (
                <Text tone="secondary">{children}</Text>
              ) : (
                children
              )}
            </ScrollView>
          )}
          {actions && (
            <View
              style={{
                flexDirection: "column-reverse",
                gap: spacing[3],
                marginTop: spacing[2],
              }}
            >
              {actions}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}
