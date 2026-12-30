import axe from "axe-core";

/** Ids of the accessibility rules the element breaks. Expect an empty list. */
export async function axeViolations(element: Element): Promise<string[]> {
  const { violations } = await axe.run(element, {
    rules: {
      // jsdom does not lay out or paint. The palette is checked in core.
      "color-contrast": { enabled: false },
      // Components are rendered alone, without a page around them.
      region: { enabled: false },
    },
  });

  return violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`);
}
