/**
 * Example: Pollinator Count
 * Photos, a serif font and a light background, with descriptions for screen readers
 */
import { resolve } from "node:path";
import { loadImageAsDataUrl } from "../../src/lib/images";
import { renderSlidesToPdf, renderSlidesToText } from "../../src/lib/render";
import { createSlides } from "./slides";

const photo = (name: string) =>
  loadImageAsDataUrl(resolve(import.meta.dirname, "photos", `${name}.jpg`));
const font = (name: string) =>
  Bun.file(resolve(import.meta.dirname, "fonts", `${name}.ttf`)).arrayBuffer();

export const slides = createSlides({
  bumblebee: await photo("buff-tailed-bumblebee"),
  butterfly: await photo("peacock-butterfly"),
  hoverfly: await photo("marmalade-hoverfly"),
  redTailed: await photo("red-tailed-bumblebee"),
  field: await photo("cornflower-field"),
});

export const fonts = [
  { name: "Fraunces", data: await font("Fraunces-Regular"), weight: 400 as const },
  { name: "Fraunces", data: await font("Fraunces-Bold"), weight: 700 as const },
];

if (import.meta.main) {
  const outputPath = "out/pollinator-count.pdf";
  // JPEG, because of the photos
  const pdf = await renderSlidesToPdf(slides, { fonts, scale: 2, format: "jpeg", lang: "en" });
  await Bun.write(outputPath, pdf);
  // To publish next to the carousel
  await Bun.write("out/pollinator-count.txt", await renderSlidesToText(slides));
  console.log(`Saved to ${outputPath}`);
}
