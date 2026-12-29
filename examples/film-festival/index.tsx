/**
 * Example: Film Festival
 * A poster: huge titles, geometric shapes and different colors on each slide
 */
import { resolve } from "node:path";
import { renderSlidesToPdf, renderSlidesToText } from "../../src/lib/render";
import { slides } from "./slides";

export { slides };

export const fonts = [
  {
    name: "Archivo Black",
    data: await Bun.file(
      resolve(import.meta.dirname, "fonts/ArchivoBlack-Regular.ttf"),
    ).arrayBuffer(),
    weight: 400 as const,
  },
];

if (import.meta.main) {
  const outputPath = "out/film-festival.pdf";
  await Bun.write(outputPath, await renderSlidesToPdf(slides, { fonts, scale: 2, lang: "en" }));
  await Bun.write("out/film-festival.txt", await renderSlidesToText(slides));
  console.log(`Saved to ${outputPath}`);
}
