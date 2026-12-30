export type ClassValue = string | false | null | undefined;

/** Joins class names and skips the empty ones. */
export function cx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
