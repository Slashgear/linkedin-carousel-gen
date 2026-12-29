import type { Meta, StoryObj } from "@storybook/react-vite";
import { CoverSlide } from "../../slides/generic";

/**
 * Opens the carousel, with a big title that makes people want to swipe.
 *
 * - **Use it** once, as the first slide. For a photo with a text in the middle of the carousel, prefer `ImageTextSlide`.
 * - **Title:** about 25 characters fit on a line. Two or three lines are easy to read.
 * - **Background image:** square, at least 1080x1080px. The band behind the text keeps it readable.
 */
const meta: Meta<typeof CoverSlide> = {
  title: "Slides/CoverSlide",
  component: CoverSlide,
};

export default meta;
type Story = StoryObj<typeof CoverSlide>;

/** A title with a colored word, a subtitle and a badge. */
export const Default: Story = {
  args: {
    title: "Et si c'était VOUS sur scène ?",
    subtitle: "Devenez speaker en 2026",
    badge: "LyonJS",
    highlight: "VOUS",
  },
};

/** Without a badge, for a carousel that isn't part of a series. */
export const WithoutBadge: Story = {
  args: {
    title: "5 conseils pour réussir vos présentations",
    subtitle: "Un guide pratique",
  },
};

/** `highlight` colors one word. For several ones, put them between asterisks in the title. */
export const WithHighlight: Story = {
  args: {
    title: "Découvrez les secrets du succès",
    highlight: "secrets",
    badge: "TIPS",
  },
};

/** Only the title, which is the only required prop. */
export const MinimalTitle: Story = {
  args: {
    title: "Hello World",
  },
};

/** The logo goes in the top right corner. */
export const WithLogo: Story = {
  args: {
    title: "Et si c'était VOUS sur scène ?",
    subtitle: "Devenez speaker en 2026",
    badge: "LyonJS",
    highlight: "VOUS",
    logoUrl: "logo.svg",
  },
};

/** `logoSize` changes the height of the logo. */
export const WithLargeLogo: Story = {
  args: {
    title: "Et si c'était VOUS sur scène ?",
    subtitle: "Devenez speaker en 2026",
    badge: "LyonJS",
    highlight: "VOUS",
    logoUrl: "logo.svg",
    logoSize: 96,
  },
};
