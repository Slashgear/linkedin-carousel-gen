/**
 * Example: CLI Release
 * A monospaced font, code, a terminal and a chart, without any image file
 */
import { resolve } from "node:path";
import { renderSlidesToPdf, renderSlidesToText } from "../../src/lib/render";
import { slides } from "./slides";

const font = (name: string) =>
  Bun.file(resolve(import.meta.dirname, "fonts", `${name}.ttf`)).arrayBuffer();

export { slides };

export const fonts = [
  { name: "JetBrains Mono", data: await font("JetBrainsMono-Regular"), weight: 400 as const },
  { name: "JetBrains Mono", data: await font("JetBrainsMono-Bold"), weight: 700 as const },
];

if (import.meta.main) {
  const outputPath = "out/cli-release.pdf";
  await Bun.write(outputPath, await renderSlidesToPdf(slides, { fonts, scale: 2, lang: "en" }));
  await Bun.write("out/cli-release.txt", await renderSlidesToText(slides));
  console.log(`Saved to ${outputPath}`);
}
