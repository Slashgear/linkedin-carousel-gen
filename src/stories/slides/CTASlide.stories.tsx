import type { Meta, StoryObj } from "@storybook/react-vite";
import { CTASlide } from "../../slides/generic";

/**
 * Closes the carousel and tells people what to do next.
 *
 * - **Use it** once, as the last slide, with a single action.
 * - **Link:** it is not clickable in the PDF. Keep it short enough to type, and put it in the text of the post too.
 */
const meta: Meta<typeof CTASlide> = {
  title: "Slides/CTASlide",
  component: CTASlide,
};

export default meta;
type Story = StoryObj<typeof CTASlide>;

/** A title, a subtitle and the link. */
export const Default: Story = {
  args: {
    title: "Prêt à partager votre passion ?",
    subtitle: "Soumettez votre talk dès maintenant",
    ctaLabel: "Proposez votre sujet",
    ctaUrl: "conference-hall.io/lyon-js",
    icon: "JS",
  },
};

/** A badge adds a detail, such as "FREE". */
export const WithBadge: Story = {
  args: {
    title: "Rejoignez-nous !",
    subtitle: "Plus de 1000 développeurs nous font confiance",
    ctaLabel: "Commencer gratuitement",
    ctaUrl: "example.com/signup",
    badge: "GRATUIT",
  },
};

/** Only the required props. */
export const Minimal: Story = {
  args: {
    title: "En savoir plus",
    ctaLabel: "Visitez notre site",
    ctaUrl: "example.com",
  },
};

/** `icon` shows a large emoji above the title. */
export const WithEmoji: Story = {
  args: {
    title: "Prêt pour l'aventure ?",
    subtitle: "Lancez-vous dès aujourd'hui",
    ctaLabel: "S'inscrire",
    ctaUrl: "signup.example.com",
    icon: "🚀",
  },
};

/** The logo goes in the top right corner. */
export const WithLogo: Story = {
  args: {
    title: "Prêt à partager votre passion ?",
    subtitle: "Soumettez votre talk dès maintenant",
    ctaLabel: "Proposez votre sujet",
    ctaUrl: "conference-hall.io/lyon-js",
    badge: "CALL FOR SPEAKERS",
    logoUrl: "logo.svg",
  },
};
