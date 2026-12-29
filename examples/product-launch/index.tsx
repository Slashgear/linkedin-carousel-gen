/**
 * Example: Product Launch
 * Announce a product or a feature, with ready-made slides
 */
import { renderSlidesToPdf } from "../../src/lib/render";
import { slides } from "./slides";

export { slides };

if (import.meta.main) {
  const outputPath = "out/product-launch.pdf";
  await Bun.write(outputPath, await renderSlidesToPdf(slides, { lang: "en" }));
  console.log(`Saved to ${outputPath}`);
}
