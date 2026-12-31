import { useState, type ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/cx";
import { initials } from "../../utils/initials";

export type AvatarProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  /** Full name. Read by screen readers and used for the initials. */
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  /** Violet version, for teams and brands. */
  soft?: boolean;
  /** Hides it from screen readers when the name is already next to it. */
  decorative?: boolean;
};

export function Avatar({
  name,
  src,
  size = "md",
  soft = false,
  decorative = false,
  className,
  ...rest
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src !== undefined && src !== failedSrc;

  return (
    <span
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": name })}
      className={cx(
        "mn-avatar",
        size !== "md" && `mn-avatar--${size}`,
        soft && "mn-avatar--soft",
        className,
      )}
      {...rest}
    >
      {showImage ? (
        <img
          className="mn-avatar__image"
          src={src}
          alt=""
          onError={() => setFailedSrc(src)}
        />
      ) : (
        initials(name)
      )}
    </span>
  );
}
