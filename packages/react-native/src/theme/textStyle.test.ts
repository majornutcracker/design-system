import { lightTheme } from "@majornutcracker/design-system-core";
import { textStyle } from "./textStyle";

const PHONE = 390;
const TABLET = 1024;

it("uses the compact size on phones and the full one on tablets", () => {
  expect(textStyle(lightTheme, {}, "display", PHONE)).toMatchObject({
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -0.8,
  });
  expect(textStyle(lightTheme, {}, "display", TABLET)).toMatchObject({
    fontSize: 64,
    lineHeight: 68,
  });
});

it("asks for the weight only when there is no font file", () => {
  const fonts = { regular: "DMSans_400Regular", medium: "DMSans_500Medium" };

  expect(textStyle(lightTheme, {}, "label", PHONE)).toMatchObject({
    fontWeight: "500",
  });
  expect(textStyle(lightTheme, fonts, "label", PHONE)).toMatchObject({
    fontFamily: "DMSans_500Medium",
  });
  expect(textStyle(lightTheme, fonts, "label", PHONE)).not.toHaveProperty(
    "fontWeight",
  );
  expect(textStyle(lightTheme, fonts, "body", PHONE)).toMatchObject({
    fontFamily: "DMSans_400Regular",
  });
});
