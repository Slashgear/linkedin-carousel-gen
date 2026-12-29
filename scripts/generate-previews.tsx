/**
 * Generate the images of the README: the slides of each example, side by side
 */
import type { ReactNode } from "react";
import jpeg from "jpeg-js";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { renderSlideToPng, type CarouselSlide, type Font } from "../src/lib/render";

const SIZE = 540;
const GAP = 20;

interface Example {
  slides: CarouselSlide[];
  fonts?: Font[];
}

/** Example, and its number of slides per row */
const examples: Record<string, number> = {
  "pollinator-count": 3,
  "cli-release": 3,
  "film-festival": 3,
  "tips-carousel": 4,
  "product-launch": 4,
  "event-promo": 4,
};

const getSlide = (slide: CarouselSlide): ReactNode =>
  typeof slide === "object" && slide !== null && "slide" in slide ? slide.slide : slide;

async function renderPreview({ slides, fonts }: Example, columns: number) {
  const images = await Promise.all(
    slides.map(async (slide) => {
      const png = await renderSlideToPng(getSlide(slide), { fonts, scale: SIZE / 1080 });
      return `data:image/png;base64,${png.toString("base64")}`;
    }),
  );
  const width = columns * (SIZE + GAP) + GAP;
  const height = Math.ceil(images.length / columns) * (SIZE + GAP) + GAP;
  const svg = await satori(
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: GAP,
        padding: GAP,
        width,
        height,
        boxSizing: "border-box",
        backgroundColor: "#e5e7eb",
      }}
    >
      {images.map((image) => (
        <img src={image} width={SIZE} height={SIZE} style={{ borderRadius: 12 }} />
      ))}
    </div>,
    { width, height, fonts: [] },
  );
  const { pixels: data } = new Resvg(svg).render();
  return jpeg.encode({ data, width, height }, 88).data;
}

for (const [name, columns] of Object.entries(examples)) {
  const example: Example = await import(`../examples/${name}/index.tsx`);
  const outputPath = `examples/${name}/preview.jpg`;
  await Bun.write(outputPath, await renderPreview(example, columns));
  console.log(`Saved to ${outputPath}`);
}
