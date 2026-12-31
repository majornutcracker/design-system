import type { ThemeMode } from "../theme/semanticColors";
import { brand } from "./brand";

export type LogoVariant = "logotype" | "isotype" | "tagline" | "poweredBy";
export type LogoTone = "full" | "mono";
export type LogoFormat = "svg" | "webp" | "png";

/** The combinations that exist: the tagline has no single-ink version. */
export type LogoStyle =
  | { variant?: Exclude<LogoVariant, "tagline">; tone?: LogoTone }
  | { variant: "tagline"; tone?: "full" };

export type LogoOptions = LogoStyle & {
  /** Scheme of the background the logo sits on. */
  mode?: ThemeMode;
  /** SVG for websites and apps, PNG for emails. */
  format?: LogoFormat;
};

export type LogoAsset = {
  /** Address in the CDN. */
  src: string;
  /** Text for whoever cannot see it. */
  label: string;
  /** Size of the file. It includes the clear space around the logo. */
  width: number;
  height: number;
  defaultWidth: number;
  /** Below it the logo cannot be read. */
  minWidth: number;
};

type LogoFile = Omit<LogoAsset, "src"> & {
  files: Record<LogoTone, Record<ThemeMode, string>>;
};

const logotypeFiles = (folder: string): LogoFile["files"] => ({
  full: {
    light: `${folder}logotipo-full-light`,
    dark: `${folder}logotipo-full-dark`,
  },
  mono: {
    light: `${folder}logotipo-black-light`,
    dark: `${folder}logotipo-white-dark`,
  },
});

const logos: Record<LogoVariant, LogoFile> = {
  logotype: {
    label: brand.name,
    width: 413,
    height: 138,
    defaultWidth: 160,
    minWidth: 96,
    files: logotypeFiles(""),
  },
  isotype: {
    label: brand.name,
    width: 145,
    height: 138,
    defaultWidth: 32,
    minWidth: 16,
    files: {
      // All violet, so the same file works on both backgrounds.
      full: { light: "isotipo-full-light", dark: "isotipo-full-light" },
      mono: { light: "isotipo-black-light", dark: "isotipo-white-dark" },
    },
  },
  tagline: {
    label: `${brand.name}. ${brand.tagline}`,
    width: 541,
    height: 172,
    defaultWidth: 208,
    minWidth: 96,
    files: logotypeFiles("tagline/"),
  },
  poweredBy: {
    label: `Powered by ${brand.name}`,
    width: 412,
    height: 138,
    defaultWidth: 160,
    minWidth: 96,
    files: logotypeFiles("powerby/"),
  },
};

/** Address, text and size of an official logo. */
export function getLogo({
  variant = "logotype",
  tone = "full",
  mode = "light",
  format = "svg",
}: LogoOptions = {}): LogoAsset {
  const { files, ...asset } = logos[variant];

  return {
    ...asset,
    src: `${brand.urls.cdn}/ui-kit/logo/${files[tone][mode]}.${format}`,
  };
}

/** Size on screen for a width, never below the minimum of the logo. */
export function logoSize(
  { width, height, defaultWidth, minWidth }: LogoAsset,
  requestedWidth: number = defaultWidth,
): { width: number; height: number } {
  const finalWidth = Math.max(requestedWidth, minWidth);

  return {
    width: finalWidth,
    height: Math.round((finalWidth * height) / width),
  };
}
