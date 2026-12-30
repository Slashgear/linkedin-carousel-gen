import preview from "../../../.storybook/preview";
import { ChartSlide } from "../../slides/generic";

/**
 * Compares a few values with bars.
 *
 * - **Use it** to show a difference or a trend. For a single figure, prefer `StatsSlide`.
 * - **Title:** write what the chart shows, such as "The build is eight times faster", rather than "Build time".
 * - **Length:** three to six values. Bring one out with `highlighted`, and give the origin of the figures in `source`.
 */
const meta = preview.meta({
  title: "Slides/ChartSlide",
  component: ChartSlide,
});

/** Horizontal, with place for long names. */
export const Bars = meta.story({
  args: {
    title: "The build is *eight times* faster",
    badge: "PERFORMANCE",
    unit: " s",
    items: [
      { label: "Webpack", value: 48 },
      { label: "Rollup", value: 31 },
      { label: "Our new build", value: 6, highlighted: true },
    ],
    source: "Average of ten builds, on the same computer",
  },
});

/** Vertical, for dates. `valueLabel` shortens the values. */
export const Columns = meta.story({
  args: {
    title: "Downloads doubled in *five months*",
    layout: "columns",
    items: [
      { label: "January", value: 1200, valueLabel: "1.2k" },
      { label: "February", value: 1400, valueLabel: "1.4k" },
      { label: "March", value: 1600, valueLabel: "1.6k" },
      { label: "April", value: 2100, valueLabel: "2.1k" },
      { label: "May", value: 2500, valueLabel: "2.5k", highlighted: true },
    ],
  },
});

/** Without `highlighted`, all the bars have the color of the theme. */
export const SameColor = meta.story({
  args: {
    title: "What our readers use",
    unit: "%",
    items: [
      { label: "Phone", value: 68 },
      { label: "Computer", value: 27 },
      { label: "Tablet", value: 5 },
    ],
  },
});
