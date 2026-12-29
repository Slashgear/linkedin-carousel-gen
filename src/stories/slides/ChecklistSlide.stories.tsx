import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChecklistSlide } from "../../slides/generic";

/**
 * Shows a list of items, checked or not.
 *
 * - **Use it** for what is included, for requirements or for progress. For tips, prefer `ListSlide`.
 * - **Length:** three to six items, on one line each.
 */
const meta: Meta<typeof ChecklistSlide> = {
  title: "Slides/ChecklistSlide",
  component: ChecklistSlide,
};

export default meta;
type Story = StoryObj<typeof ChecklistSlide>;

/** All the items are checked by default. */
export const AllChecked: Story = {
  args: {
    title: "Le CFP LyonJS, c'est :",
    badge: "CHECKLIST",
    items: [
      { text: "Ouvert toute l'année", highlight: "Ouvert" },
      { text: "10 à 45 min de talk", highlight: "10 à 45 min" },
      { text: "Tous niveaux bienvenus", highlight: "Tous niveaux" },
      { text: "JS/TS et écosystème web", highlight: "JS/TS" },
    ],
  },
};

/** `checked: false` dims an item and empties its circle. */
export const PartiallyChecked: Story = {
  args: {
    title: "Votre progression",
    items: [
      { text: "Créer un compte", checked: true },
      { text: "Configurer le projet", checked: true },
      { text: "Écrire les tests", checked: false },
      { text: "Déployer en production", checked: false },
    ],
  },
};

/** `highlight` colors the important word of each item. */
export const WithHighlights: Story = {
  args: {
    title: "Ce qu'on offre",
    badge: "AVANTAGES",
    items: [
      { text: "Support 24/7 inclus", highlight: "24/7" },
      { text: "Mises à jour gratuites", highlight: "gratuites" },
      { text: "Formation personnalisée", highlight: "personnalisée" },
    ],
  },
};

/** The logo goes in the top right corner. */
export const WithLogo: Story = {
  args: {
    title: "Le CFP LyonJS, c'est :",
    badge: "CHECKLIST",
    logoUrl: "logo.svg",
    items: [
      { text: "Ouvert toute l'année", highlight: "Ouvert" },
      { text: "10 à 45 min de talk", highlight: "10 à 45 min" },
      { text: "Tous niveaux bienvenus", highlight: "Tous niveaux" },
      { text: "JS/TS et écosystème web", highlight: "JS/TS" },
    ],
  },
};
