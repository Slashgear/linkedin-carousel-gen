import preview from "../../../.storybook/preview";
import { ImageTextSlide } from "../../slides/generic";

/**
 * Shows an image on the whole slide, with a short text over it.
 *
 * - **Use it** to give atmosphere between two dense slides. If the text matters more than the image, prefer `CoverSlide` or a `FadedImage`.
 * - **Image:** of the size of the slide, at least 1080px wide. The edges of other formats are cropped.
 * - **Text:** put it where the image has the least detail, with `position`.
 */
const meta = preview.meta({
  title: "Slides/ImageTextSlide",
  component: ImageTextSlide,
});

/** At the bottom by default. */
export const Bottom = meta.story({
  args: {
    title: "Découvrez notre univers",
    subtitle: "Une expérience unique vous attend",
    imageUrl: "photo.svg",
    position: "bottom",
    badge: "NOUVEAU",
  },
});

/** At the top, when the subject is in the lower part of the image. */
export const Top = meta.story({
  args: {
    title: "Bienvenue",
    subtitle: "Explorez les possibilités",
    imageUrl: "photo.svg",
    position: "top",
  },
});

/** In the center, for an image used as a texture. */
export const Center = meta.story({
  args: {
    title: "Au cœur de l'action",
    imageUrl: "photo.svg",
    position: "center",
  },
});

/** Without the band. Check that the text is readable on your image. */
export const NoOverlay = meta.story({
  args: {
    title: "Titre sans overlay",
    imageUrl: "photo.svg",
    overlay: false,
  },
});
