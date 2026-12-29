import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListSlide } from "../../slides/generic";

/**
 * Shows key points in a numbered or bulleted list.
 *
 * - **Use it** for tips or takeaways. If each point needs a title and an icon, prefer `IconRow` or `SolutionSlide`.
 * - **Length:** three to five items. Up to six fit, on one or two lines each.
 */
const meta: Meta<typeof ListSlide> = {
  title: "Slides/ListSlide",
  component: ListSlide,
};

export default meta;
type Story = StoryObj<typeof ListSlide>;

/** With numbers, for a ranking or a count such as "5 tips". */
export const Numbered: Story = {
  args: {
    title: "5 étapes pour réussir",
    badge: "GUIDE",
    numbered: true,
    items: [
      { text: "Définir les objectifs" },
      { text: "Planifier les sprints" },
      { text: "Développer en itérations" },
      { text: "Tester régulièrement" },
      { text: "Livrer et itérer" },
    ],
  },
};

/** `numbered={false}` shows bullets, when the order doesn't matter. */
export const Bulleted: Story = {
  args: {
    title: "Ce qu'il faut retenir",
    numbered: false,
    items: [
      { text: "La simplicité prime" },
      { text: "Automatisez tout" },
      { text: "Documentez vos choix" },
    ],
  },
};

/** `highlight` colors the word to remember in each item. */
export const WithHighlights: Story = {
  args: {
    title: "Les points clés",
    badge: "RÉSUMÉ",
    items: [
      { text: "Focus sur la valeur utilisateur", highlight: "valeur" },
      { text: "Tests avant tout", highlight: "Tests" },
      { text: "Itérations courtes", highlight: "courtes" },
    ],
  },
};

/** The logo goes in the top right corner. */
export const WithLogo: Story = {
  args: {
    title: "5 étapes pour réussir",
    badge: "GUIDE",
    numbered: true,
    logoUrl: "logo.svg",
    items: [
      { text: "Définir les objectifs" },
      { text: "Planifier les sprints" },
      { text: "Développer en itérations" },
      { text: "Tester régulièrement" },
      { text: "Livrer et itérer" },
    ],
  },
};

/** `logoSize` changes the height of the logo. */
export const WithLargeLogo: Story = {
  args: {
    title: "5 étapes pour réussir",
    badge: "GUIDE",
    numbered: true,
    logoUrl: "logo.svg",
    logoSize: 96,
    items: [
      { text: "Définir les objectifs" },
      { text: "Planifier les sprints" },
      { text: "Développer en itérations" },
    ],
  },
};
