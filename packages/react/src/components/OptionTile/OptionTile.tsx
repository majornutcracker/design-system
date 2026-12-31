import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import {
  RadioField,
  useRadioInput,
  type RadioFieldProps,
} from "../Choice/radio";
import { IconSlot } from "../Icon/Icon";

export type OptionTileGroupProps = RadioFieldProps & {
  /** Without it, as many as fit. */
  columns?: number;
  /** `OptionTile` elements, or `OptionTileSection` with them inside. */
  children: ReactNode;
};

/** One option among several pictures or icons. */
export function OptionTileGroup({ columns, ...rest }: OptionTileGroupProps) {
  return (
    <RadioField
      listClassName="mn-tiles"
      listStyle={
        columns === undefined
          ? undefined
          : ({
              "--mn-tiles-columns": `repeat(${columns}, minmax(0, 1fr))`,
            } as CSSProperties)
      }
      {...rest}
    />
  );
}

export type OptionTileSectionProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
};

/** Tiles of the same kind, under a title. */
export function OptionTileSection({
  label,
  className,
  children,
  ...rest
}: OptionTileSectionProps) {
  const labelId = useId();

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className={cx("mn-tiles-section", className)}
      {...rest}
    >
      <span id={labelId} className="mn-tiles-section__label">
        {label}
      </span>
      <div className="mn-tiles">{children}</div>
    </div>
  );
}

export type OptionTileProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "size" | "children" | "name" | "value" | "checked" | "defaultChecked"
> & {
  value: string;
  label: string;
  /** Keeps the label for screen readers and as a hint on hover. */
  hideLabel?: boolean;
  /** Address of the picture. It fills a square. */
  image?: string;
  icon?: ReactNode;
};

/** Goes inside an `OptionTileGroup`. */
export const OptionTile = forwardRef<HTMLInputElement, OptionTileProps>(
  function OptionTile(
    {
      value,
      label,
      hideLabel = false,
      image,
      icon,
      disabled,
      onChange,
      className,
      ...rest
    },
    ref,
  ) {
    const input = useRadioInput("OptionTile", { value, disabled, onChange });

    return (
      <label
        className={cx("mn-tile", className)}
        title={hideLabel ? label : undefined}
      >
        <input ref={ref} className="mn-cover-input" {...input} {...rest} />
        <span className="mn-tile__face">
          {image && <img className="mn-tile__image" src={image} alt="" />}
          {icon && <IconSlot>{icon}</IconSlot>}
          <span className={hideLabel ? "mn-sr-only" : "mn-tile__label"}>
            {label}
          </span>
        </span>
      </label>
    );
  },
);
