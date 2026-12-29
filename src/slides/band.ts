import type { Theme } from "../theme";

/** Whether a hexadecimal color is dark. Other formats are considered light */
function isDark(color: string): boolean {
  const hex = color.match(/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i)?.[1];
  if (!hex) return false;

  const size = hex.length < 6 ? 1 : 2;
  const [red, green, blue] = [0, 1, 2].map((index) =>
    parseInt(hex.slice(index * size, (index + 1) * size).padEnd(2, hex[index * size]), 16),
  );
  return 0.299 * red! + 0.587 * green! + 0.114 * blue! < 128;
}

/** Color of the band behind a text placed over an image, so that the text stays readable */
export function bandColor(theme: Theme): string {
  return isDark(theme.colors.text) ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.8)";
}
