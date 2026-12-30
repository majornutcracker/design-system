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
import { Button } from "../Button/Button";

export type ToastOptions = {
  message: ReactNode;
  /** One short action, such as "Undo". */
  action?: { label: string; onClick: () => void };
  /** Milliseconds on screen. The time stops while it is hovered or focused. */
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

/** Goes once, inside `ThemeProvider`, around the app. */
export function ToastProvider({ children }: { children: ReactNode }) {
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
      {children}
      {/* Always in the page: a live region only announces what changes in it. */}
      <div className="mn-toast-region" role="status">
        {toast && <Toast key={toast.id} toast={toast} onDismiss={dismiss} />}
      </div>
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
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;

  useEffect(() => {
    if (paused) {
      return;
    }
    const timer = setTimeout(onDismiss, duration);

    return () => clearTimeout(timer);
  }, [paused, duration, onDismiss]);

  return (
    <div
      className="mn-toast"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {message}
      {action && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            action.onClick();
            onDismiss();
          }}
        >
          {action.label}
        </Button>
      )}
    </div>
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
