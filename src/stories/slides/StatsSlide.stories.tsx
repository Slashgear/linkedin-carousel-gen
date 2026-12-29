import preview from "../../../.storybook/preview";
import { StatsSlide } from "../../slides/generic";

/**
 * Shows key figures in large type.
 *
 * - **Use it** to prove a point with numbers. For figures with a longer explanation, prefer `KeyValueRow`.
 * - **Length:** two to four figures, with one to three words each. The label gives the unit or the period.
 */
const meta = preview.meta({
  title: "Slides/StatsSlide",
  component: StatsSlide,
});

/** Up to three figures side by side. */
export const Row = meta.story({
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
});

/** Two per row. It applies by itself from four figures. */
export const Grid = meta.story({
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
});

/** Without a title, when the previous slide introduces the figures. */
export const WithoutTitle = meta.story({
  args: {
    badge: "IMPACT",
    stats: [
      { value: "3x", label: "Plus rapide" },
      { value: "-50%", label: "Bugs" },
    ],
  },
});

/** The logo goes in the top right corner. */
export const WithLogo = meta.story({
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
});
