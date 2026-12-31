import { describe, expect, it } from "vitest";
import { brand, getLogo, logoSize } from ".";

const cdn = "https://cdn.majornutcracker.com/ui-kit/logo";

describe("brand", () => {
  it("only has https addresses, without a slash at the end", () => {
    for (const url of Object.values(brand.urls)) {
      expect(url).toMatch(/^https:\/\/.*[^/]$/);
    }
  });

  it("does not publish the login address", () => {
    expect(JSON.stringify(brand)).not.toContain("admin@");
  });
});

describe("getLogo", () => {
  // The files that exist in the CDN: a published name never changes.
  it.each([
    [{}, "logotipo-full-light.svg"],
    [{ mode: "dark" }, "logotipo-full-dark.svg"],
    [{ tone: "mono" }, "logotipo-black-light.svg"],
    [{ tone: "mono", mode: "dark" }, "logotipo-white-dark.svg"],
    [{ variant: "isotype" }, "isotipo-full-light.svg"],
    [{ variant: "isotype", mode: "dark" }, "isotipo-full-light.svg"],
    [{ variant: "isotype", tone: "mono" }, "isotipo-black-light.svg"],
    [
      { variant: "isotype", tone: "mono", mode: "dark" },
      "isotipo-white-dark.svg",
    ],
    [{ variant: "tagline" }, "tagline/logotipo-full-light.svg"],
    [{ variant: "tagline", mode: "dark" }, "tagline/logotipo-full-dark.svg"],
    [{ variant: "poweredBy" }, "powerby/logotipo-full-light.svg"],
    [{ variant: "poweredBy", mode: "dark" }, "powerby/logotipo-full-dark.svg"],
    [
      { variant: "poweredBy", tone: "mono" },
      "powerby/logotipo-black-light.svg",
    ],
    [
      { variant: "poweredBy", tone: "mono", mode: "dark" },
      "powerby/logotipo-white-dark.svg",
    ],
    [{ format: "png" }, "logotipo-full-light.png"],
  ] as const)("%o is %s", (options, file) => {
    expect(getLogo(options).src).toBe(`${cdn}/${file}`);
  });
});

describe("logoSize", () => {
  it("keeps the proportions", () => {
    expect(logoSize(getLogo(), 413)).toEqual({ width: 413, height: 138 });
    expect(logoSize(getLogo())).toEqual({ width: 160, height: 53 });
  });

  it("does not go below the minimum", () => {
    expect(logoSize(getLogo(), 40).width).toBe(96);
    expect(logoSize(getLogo({ variant: "isotype" }), 4).width).toBe(16);
  });
});
