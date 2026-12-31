import { createContext, useContext } from "react";

/** Texts the components bring, in English. */
export const defaultLabels = {
  close: "Close",
  clear: "Clear",
  optional: "(optional)",
  loading: "Loading",
  /** `{name}` is the text of the tag. */
  remove: "Remove {name}",
  /** `{name}` is what the help is about. */
  help: "Help: {name}",
  navigation: "Main",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  breadcrumbs: "Breadcrumbs",
  pagination: "Pagination",
  previousPage: "Previous page",
  nextPage: "Next page",
};

export type Labels = typeof defaultLabels;

export const LabelsContext = createContext<Labels>(defaultLabels);

/** Texts of the closest `ThemeProvider`. The prop of a component wins. */
export function useLabels(): Labels {
  return useContext(LabelsContext);
}

export function withName(label: string, name: string): string {
  // A function, so a "$&" in the name is not read as a pattern.
  return label.replace("{name}", () => name);
}
