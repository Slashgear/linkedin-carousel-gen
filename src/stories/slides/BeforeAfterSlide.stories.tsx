import preview from "../../../.storybook/preview";
import { BeforeAfterSlide } from "../../slides/generic";

const draw = (color: string, shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1300" viewBox="0 0 900 1300"><rect width="900" height="1300" fill="${color}"/>${shapes}</svg>`,
  )}`;

const boxes = Array.from(
  { length: 18 },
  (_, index) =>
    `<rect x="${40 + (index % 3) * 285}" y="${150 + Math.floor(index / 3) * 185}" width="250" height="150" fill="#c9bfae" stroke="#7a6f60" stroke-width="4"/>`,
);

const before = draw("#e8e4da", `<rect width="900" height="110" fill="#8b7d6b"/>${boxes.join("")}`);
const after = draw(
  "#f6f8fb",
  `<rect x="60" y="180" width="640" height="60" rx="12" fill="#1e293b"/>
  <rect x="60" y="270" width="460" height="60" rx="12" fill="#1e293b"/>
  <rect x="60" y="380" width="260" height="80" rx="40" fill="#2563eb"/>
  <rect x="60" y="560" width="780" height="620" rx="32" fill="#cfe0fc"/>
  <circle cx="450" cy="870" r="150" fill="#2563eb"/>`,
);

/**
 * Shows two images to compare.
 *
 * - **Use it** for photos or screenshots of the same thing. To compare texts, prefer `ComparisonSlide`.
 * - **Images:** same framing and same size, so that only the change is visible.
 * - **Descriptions:** write in `beforeAlt` and `afterAlt` what changed, for people who don't see the images.
 */
const meta = preview.meta({
  title: "Slides/BeforeAfterSlide",
  component: BeforeAfterSlide,
  args: {
    beforeUrl: before,
    afterUrl: after,
    beforeAlt: "A page with 18 boxes",
    afterAlt: "A page with one title and one button",
  },
});

/** Side by side, for tall images. */
export const Row = meta.story({
  args: {
    title: "The home page, *simplified*",
    badge: "REDESIGN",
  },
});

/** One above the other, for wide images. `imagePosition` chooses the part to keep. */
export const Column = meta.story({
  args: {
    layout: "column",
    imagePosition: "top",
    beforeLabel: "2019",
    afterLabel: "2026",
  },
});

/** With `fit: "contain"`, nothing is cropped. */
export const WholeImages = meta.story({
  args: {
    title: "Nothing is cropped",
    layout: "column",
    fit: "contain",
  },
});
