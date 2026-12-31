import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementType,
} from "react";
import {
  brand,
  getLogo,
  logoSize,
  type LogoStyle,
  type ThemeMode,
} from "@majornutcracker/design-system-core";
import { useTheme } from "../../theme/ThemeProvider";
import { cx } from "../../utils/cx";

export type LogoProps = Omit<ComponentPropsWithoutRef<"a">, "children"> &
  LogoStyle & {
    /**
     * Scheme of the background, when it is not the one of the theme: on an
     * inverse card or a photo.
     */
    mode?: ThemeMode;
    /** In pixels, clear space included. Never below the minimum of the logo. */
    width?: number;
    /** Accessible name. */
    label?: string;
    /** Router link, such as the one of Next.js. */
    as?: ElementType;
  };

/** Official logo, served by the CDN. It links to majornutcracker.com. */
export const Logo = forwardRef<HTMLAnchorElement, LogoProps>(function Logo(
  {
    variant,
    tone,
    mode,
    width,
    label,
    as: Component = "a",
    href = brand.urls.website,
    className,
    ...rest
  },
  ref,
) {
  const theme = useTheme();
  const logo = getLogo({
    ...({ variant, tone } as LogoStyle),
    mode: mode ?? theme.mode,
  });

  return (
    <Component
      ref={ref}
      href={href}
      className={cx("mn-logo", className)}
      {...rest}
    >
      <img
        className="mn-logo__image"
        src={logo.src}
        alt={label ?? logo.label}
        {...logoSize(logo, width)}
      />
    </Component>
  );
});
