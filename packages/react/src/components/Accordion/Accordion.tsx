import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";

export type AccordionProps = ComponentPropsWithoutRef<"div">;

/** Built on `<details>`, so it works before JavaScript loads. */
export function Accordion({ className, ...rest }: AccordionProps) {
  return <div className={cx("mn-accordion", className)} {...rest} />;
}

export type AccordionItemProps = Omit<
  ComponentPropsWithoutRef<"details">,
  "title" | "open"
> & {
  title: ReactNode;
  defaultOpen?: boolean;
  /** Items with the same name close each other. */
  name?: string;
};

export function AccordionItem({
  title,
  defaultOpen = false,
  className,
  children,
  ...rest
}: AccordionItemProps) {
  return (
    <details
      className={cx("mn-accordion__item", className)}
      open={defaultOpen}
      {...rest}
    >
      <summary className="mn-accordion__summary">
        {title}
        <Icon name="chevronDown" />
      </summary>
      <div className="mn-accordion__content">{children}</div>
    </details>
  );
}
