import { useState } from "react";

type InputValue = string | number | readonly string[] | undefined;

/** Characters in a field, whether or not React controls its value. */
export function useTextLength(
  value: InputValue,
  defaultValue: InputValue,
): [length: number, update: (text: string) => void] {
  const [length, setLength] = useState(() => String(defaultValue ?? "").length);

  return [
    value === undefined ? length : String(value).length,
    (text) => setLength(text.length),
  ];
}
