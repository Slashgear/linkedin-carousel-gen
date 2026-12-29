import { expect, test } from "bun:test";
import { bandColor } from "../src/slides/band";
import { darkTheme, lightTheme } from "../src/theme";

const withText = (text: string) => ({ ...darkTheme, colors: { ...darkTheme.colors, text } });

test("the band contrasts with the text of the theme", () => {
  const light = "rgba(255,255,255,0.85)";
  const dark = "rgba(0,0,0,0.8)";

  expect(bandColor(lightTheme)).toBe(light);
  expect(bandColor(withText("#111"))).toBe(light);
  expect(bandColor(withText("#111111ff"))).toBe(light);

  expect(bandColor(darkTheme)).toBe(dark);
  expect(bandColor(withText("#fff"))).toBe(dark);
  expect(bandColor(withText("white"))).toBe(dark);
});
