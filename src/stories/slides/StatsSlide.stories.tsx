import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatsSlide } from "../../slides/generic";

/**
 * Shows key figures in large type.
 *
 * - **Use it** to prove a point with numbers. For figures with a longer explanation, prefer `KeyValueRow`.
 * - **Length:** two to four figures, with one to three words each. The label gives the unit or the period.
 */
const meta: Meta<typeof StatsSlide> = {
  title: "Slides/StatsSlide",
  component: StatsSlide,
};

export default meta;
type Story = StoryObj<typeof StatsSlide>;

/** Up to three figures side by side. */
export const Row: Story = {
  args: {
    title: "Nos résultats",
    badge: "STATS",
    layout: "row",
    stats: [
      { value: "50+", label: "Participants" },
      { value: "12", label: "Meetups/an" },
      { value: "100%", label: "Satisfaction" },
    ],
  },
};

/** Two per row. It applies by itself from four figures. */
export const Grid: Story = {
  args: {
    title: "En chiffres",
    layout: "grid",
    stats: [
      { value: "10K+", label: "Utilisateurs" },
      { value: "99.9%", label: "Uptime" },
      { value: "< 50ms", label: "Latence" },
      { value: "24/7", label: "Support" },
    ],
  },
};

/** Without a title, when the previous slide introduces the figures. */
export const WithoutTitle: Story = {
  args: {
    badge: "IMPACT",
    stats: [
      { value: "3x", label: "Plus rapide" },
      { value: "-50%", label: "Bugs" },
    ],
  },
};

/** The logo goes in the top right corner. */
export const WithLogo: Story = {
  args: {
    title: "Nos résultats",
    badge: "STATS",
    layout: "row",
    logoUrl: "logo.svg",
    stats: [
      { value: "50+", label: "Participants" },
      { value: "12", label: "Meetups/an" },
      { value: "100%", label: "Satisfaction" },
    ],
  },
};
