/**
 * Example: Tips Carousel
 * Share your knowledge, with ready-made slides
 */
import { renderSlidesToPdf } from "../../src/lib/render";
import { slides } from "./slides";

export { slides };

if (import.meta.main) {
  const outputPath = "out/tips-carousel.pdf";
  await Bun.write(outputPath, await renderSlidesToPdf(slides, { lang: "en" }));
  console.log(`Saved to ${outputPath}`);
}
