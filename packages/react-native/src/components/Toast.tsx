import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Pressable, View } from "react-native";
import { shadowToCss } from "@majornutcracker/design-system-core";
import { useTheme } from "../theme/ThemeProvider";
import { useAnnounce } from "../utils/useAnnounce";
import { Text } from "./Text";

export type ToastOptions = {
  message: string;
  /** One short action, such as "Undo". */
  action?: { label: string; onPress: () => void };
  /** Milliseconds on screen. */
  duration?: number;
};

export type ToastApi = {
  /** Replaces the toast on screen, if any: only one at a time. */
  show: (options: ToastOptions) => void;
  dismiss: () => void;
};

type ActiveToast = ToastOptions & { id: number };

const DEFAULT_DURATION = 6000;
const ToastContext = createContext<ToastApi | null>(null);

export type ToastProviderProps = {
  /** Bottom safe area, such as `useSafeAreaInsets().bottom`. */
  bottomInset?: number;
  children: ReactNode;
};

/** Goes once, inside `ThemeProvider`, around the app. */
export function ToastProvider({
  bottomInset = 0,
  children,
}: ToastProviderProps) {
  const { layer, spacing } = useTheme();
  const [toast, setToast] = useState<ActiveToast | null>(null);
  const nextId = useRef(0);

  const dismiss = useCallback(() => setToast(null), []);
  const show = useCallback((options: ToastOptions) => {
    nextId.current += 1;
    setToast({ ...options, id: nextId.current });
  }, []);
  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      <View style={{ flex: 1 }}>
        {children}
        <View
          pointerEvents="box-none"
          style={{
            position: "absolute",
            zIndex: layer.toast,
            right: spacing[4],
            bottom: spacing[6] + bottomInset,
            left: spacing[4],
            alignItems: "center",
          }}
        >
          {toast && <Toast key={toast.id} toast={toast} onDismiss={dismiss} />}
        </View>
      </View>
    </ToastContext.Provider>
  );
}

function Toast({
  toast: { message, action, duration = DEFAULT_DURATION },
  onDismiss,
}: {
  toast: ActiveToast;
  onDismiss: () => void;
}) {
  const { color, radius, shadow, size, spacing } = useTheme();
  useAnnounce(message, { queue: true });

  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);

    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[2],
        minHeight: 48,
        paddingLeft: spacing[4],
        paddingRight: action ? spacing[1] : spacing[4],
        borderRadius: radius.lg,
        backgroundColor: color.surfaceInverse,
        boxShadow: shadowToCss(shadow.md),
      }}
    >
      <Text
        variant="bodySm"
        tone="inverse"
        style={{ flexShrink: 1, paddingVertical: spacing[2] }}
      >
        {message}
      </Text>
      {action && (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            action.onPress();
            onDismiss();
          }}
          style={({ pressed }) => ({
            minHeight: size.targetMin,
            justifyContent: "center",
            paddingHorizontal: spacing[3],
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Text variant="label" tone="inverse">
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

/** Confirms something minor. Errors go in an `Alert`, which does not vanish. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);

  if (!api) {
    throw new Error("useToast must be used inside a ToastProvider.");
  }

  return api;
}
