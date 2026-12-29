import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImageTextSlide } from "../../slides/generic";

/**
 * Shows an image on the whole slide, with a short text over it.
 *
 * - **Use it** to give atmosphere between two dense slides. If the text matters more than the image, prefer `CoverSlide` or a `FadedImage`.
 * - **Image:** square, at least 1080x1080px. The edges of other formats are cropped.
 * - **Text:** put it where the image has the least detail, with `position`.
 */
const meta: Meta<typeof ImageTextSlide> = {
  title: "Slides/ImageTextSlide",
  component: ImageTextSlide,
};

export default meta;
type Story = StoryObj<typeof ImageTextSlide>;

/** At the bottom by default. */
export const Bottom: Story = {
  args: {
    title: "Découvrez notre univers",
    subtitle: "Une expérience unique vous attend",
    imageUrl: "photo.svg",
    position: "bottom",
    badge: "NOUVEAU",
  },
};

/** At the top, when the subject is in the lower part of the image. */
export const Top: Story = {
  args: {
    title: "Bienvenue",
    subtitle: "Explorez les possibilités",
    imageUrl: "photo.svg",
    position: "top",
  },
};

/** In the center, for an image used as a texture. */
export const Center: Story = {
  args: {
    title: "Au cœur de l'action",
    imageUrl: "photo.svg",
    position: "center",
  },
};

/** Without the band. Check that the text is readable on your image. */
export const NoOverlay: Story = {
  args: {
    title: "Titre sans overlay",
    imageUrl: "photo.svg",
    overlay: false,
  },
};
