export const radius = {
  /** Checkboxes and skeletons. */
  sm: 4,
  /** Controls: buttons, inputs, menu items. */
  md: 8,
  /** Alerts, toasts and menus. */
  lg: 12,
  /** Cards and dialogs. */
  xl: 16,
  /** Pills, switches and avatars. */
  full: 9999,
} as const;

export type RadiusKey = keyof typeof radius;
export type RadiusTokens = Record<RadiusKey, number>;
