import preview from "../../../.storybook/preview";
import { ProblemSlide } from "../../slides/generic";

/**
 * Lists the problems that your audience knows, before you give your answer.
 *
 * - **Use it** just before a `SolutionSlide`. For neutral points, prefer `ListSlide`.
 * - **Length:** three or four short problems. Up to six fit if they stay on one line.
 */
const meta = preview.meta({
  title: "Slides/ProblemSlide",
  component: ProblemSlide,
});

/** Each problem has a cross by default. */
export const Default = meta.story({
  args: {
    title: "Les problèmes courants",
    badge: "PROBLÈME",
    problems: [
      { text: "Pas assez de temps pour coder" },
      { text: "Documentation obsolète" },
      { text: "Tests difficiles à maintenir" },
    ],
  },
});

/** `icon` replaces the cross with an emoji or a character. */
export const WithCustomIcons = meta.story({
  args: {
    title: "Ce qui ne fonctionne pas",
    problems: [
      { text: "Meetings trop longs", icon: "⏰" },
      { text: "Communication floue", icon: "💬" },
      { text: "Deadlines irréalistes", icon: "📅" },
    ],
  },
});

/** One strong problem can be enough. */
export const SingleProblem = meta.story({
  args: {
    title: "Le problème principal",
    badge: "FOCUS",
    problems: [{ text: "Le code legacy ralentit toute l'équipe", icon: "🐌" }],
  },
});
