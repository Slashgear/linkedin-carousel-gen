import preview from "../../../.storybook/preview";
import { SolutionSlide } from "../../slides/generic";

/**
 * Presents your solution or the benefits of a product, point by point.
 *
 * - **Use it** after a `ProblemSlide`, or alone for a list of features. For steps in order, prefer `ProcessSlide`.
 * - **Length:** two to four solutions, with a description of a few words.
 */
const meta = preview.meta({
  title: "Slides/SolutionSlide",
  component: SolutionSlide,
});

/** One solution per row, for longer descriptions. */
export const Vertical = meta.story({
  args: {
    title: "La solution",
    badge: "SOLUTION",
    layout: "vertical",
    solutions: [
      { title: "Automatisation", description: "Scripts CI/CD robustes", icon: "⚡" },
      { title: "Documentation", description: "Docs as Code", icon: "📚" },
      { title: "Tests", description: "TDD et coverage", icon: "✅" },
    ],
  },
});

/** Two per row, for up to four short solutions. */
export const Grid = meta.story({
  args: {
    title: "Nos avantages",
    badge: "FEATURES",
    layout: "grid",
    solutions: [
      { title: "Rapide", description: "Performance optimale", icon: "🚀" },
      { title: "Simple", description: "API intuitive", icon: "✨" },
      { title: "Fiable", description: "99.9% uptime", icon: "🛡️" },
      { title: "Évolutif", description: "Scale à volonté", icon: "📈" },
    ],
  },
});

/** Without icons, the texts take the whole width. */
export const WithoutIcons = meta.story({
  args: {
    title: "Comment on résout ça",
    solutions: [
      { title: "Refactoring progressif", description: "Petits changements, gros impacts" },
      { title: "Code review systématique", description: "Qualité garantie" },
    ],
  },
});
