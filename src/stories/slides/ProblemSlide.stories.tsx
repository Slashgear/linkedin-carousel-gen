import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProblemSlide } from "../../slides/generic";

/**
 * Lists the problems that your audience knows, before you give your answer.
 *
 * - **Use it** just before a `SolutionSlide`. For neutral points, prefer `ListSlide`.
 * - **Length:** three or four short problems. Up to six fit if they stay on one line.
 */
const meta: Meta<typeof ProblemSlide> = {
  title: "Slides/ProblemSlide",
  component: ProblemSlide,
};

export default meta;
type Story = StoryObj<typeof ProblemSlide>;

/** Each problem has a cross by default. */
export const Default: Story = {
  args: {
    title: "Les problèmes courants",
    badge: "PROBLÈME",
    problems: [
      { text: "Pas assez de temps pour coder" },
      { text: "Documentation obsolète" },
      { text: "Tests difficiles à maintenir" },
    ],
  },
};

/** `icon` replaces the cross with an emoji or a character. */
export const WithCustomIcons: Story = {
  args: {
    title: "Ce qui ne fonctionne pas",
    problems: [
      { text: "Meetings trop longs", icon: "⏰" },
      { text: "Communication floue", icon: "💬" },
      { text: "Deadlines irréalistes", icon: "📅" },
    ],
  },
};

/** One strong problem can be enough. */
export const SingleProblem: Story = {
  args: {
    title: "Le problème principal",
    badge: "FOCUS",
    problems: [{ text: "Le code legacy ralentit toute l'équipe", icon: "🐌" }],
  },
};
