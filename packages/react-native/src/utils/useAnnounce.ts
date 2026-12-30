import { useEffect } from "react";
import { AccessibilityInfo, Platform } from "react-native";

/**
 * Reads a message aloud when it appears. Android does it on its own with
 * `accessibilityLiveRegion`; iOS has no live regions. With `queue` it waits
 * for what is being read instead of interrupting it.
 */
export function useAnnounce(
  message: string | null | undefined,
  { queue = false }: { queue?: boolean } = {},
) {
  useEffect(() => {
    if (message && Platform.OS === "ios") {
      AccessibilityInfo.announceForAccessibilityWithOptions(message, { queue });
    }
  }, [message, queue]);
}
