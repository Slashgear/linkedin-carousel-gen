import type { Meta, StoryObj } from "@storybook/react-vite";
import { ComparisonSlide } from "../../slides/generic";

/**
 * Compares two sides, in two columns.
 *
 * - **Use it** for a before and after, or for two options. For more than two options, use one slide for each.
 * - **Length:** three to five rows per side, of a few words. The same number on both sides is easier to compare.
 */
const meta: Meta<typeof ComparisonSlide> = {
  title: "Slides/ComparisonSlide",
  component: ComparisonSlide,
};

export default meta;
type Story = StoryObj<typeof ComparisonSlide>;

/** The left side is dimmed, and the right side is the good one. */
export const BeforeAfter: Story = {
  args: {
    title: "La transformation",
    badge: "AVANT/APRÈS",
    mode: "before-after",
    leftTitle: "Avant",
    rightTitle: "Après",
    leftItems: [
      { text: "Déploiements manuels" },
      { text: "Tests sporadiques" },
      { text: "Documentation absente" },
    ],
    rightItems: [
      { text: "CI/CD automatisé" },
      { text: "TDD systématique" },
      { text: "Docs as Code" },
    ],
  },
};

/** `mode="vs"` treats both sides alike, without choosing a winner. */
export const VsMode: Story = {
  args: {
    title: "Quel choix faire ?",
    mode: "vs",
    leftTitle: "Option A",
    rightTitle: "Option B",
    leftItems: [{ text: "Gratuit" }, { text: "Open source" }, { text: "Communauté active" }],
    rightItems: [{ text: "Support pro" }, { text: "SLA garanti" }, { text: "Features avancées" }],
  },
};

/** Without a title, when the titles of the columns are enough. */
export const WithoutTitle: Story = {
  args: {
    mode: "before-after",
    leftTitle: "Sans nous",
    rightTitle: "Avec nous",
    leftItems: [{ text: "Stress" }, { text: "Retards" }],
    rightItems: [{ text: "Sérénité" }, { text: "Livraisons à l'heure" }],
  },
};
