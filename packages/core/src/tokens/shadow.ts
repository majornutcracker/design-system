export type ShadowValue = {
  offsetX: number;
  offsetY: number;
  blur: number;
  color: string;
};

export type ShadowKey = "md" | "lg";
export type ShadowTokens = Record<ShadowKey, ShadowValue>;

/** Only for what floats above the page: menus and toasts (`md`), dialogs (`lg`). */
export const lightShadows: ShadowTokens = {
  md: { offsetX: 0, offsetY: 8, blur: 24, color: "rgba(16, 16, 20, 0.08)" },
  lg: { offsetX: 0, offsetY: 24, blur: 64, color: "rgba(16, 16, 20, 0.16)" },
};

export const darkShadows: ShadowTokens = {
  md: { offsetX: 0, offsetY: 8, blur: 24, color: "rgba(0, 0, 0, 0.5)" },
  lg: { offsetX: 0, offsetY: 24, blur: 64, color: "rgba(0, 0, 0, 0.6)" },
};
