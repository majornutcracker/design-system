import { forwardRef, useRef } from "react";
import { Button, type ButtonProps } from "../Button/Button";

export type FileButtonProps = Omit<ButtonProps, "onClick" | "type"> & {
  /** Types it takes, as in `<input type="file">`: `"image/*"`. */
  accept?: string;
  multiple?: boolean;
  /** Never empty: cancelling does not call it. */
  onFiles: (files: File[]) => void;
};

/**
 * Opens the file picker. `accept` only filters what the picker shows: check
 * the type and the size of what arrives.
 */
export const FileButton = forwardRef<HTMLButtonElement, FileButtonProps>(
  function FileButton(
    { accept, multiple = false, onFiles, variant = "dashed", ...rest },
    ref,
  ) {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
      <>
        <Button
          ref={ref}
          variant={variant}
          {...rest}
          onClick={() => inputRef.current?.click()}
        />
        <input
          ref={inputRef}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          onChange={(event) => {
            const files = [...(event.target.files ?? [])];
            // So choosing the same file again also counts as a change.
            event.target.value = "";
            if (files.length > 0) {
              onFiles(files);
            }
          }}
        />
      </>
    );
  },
);
