import preview from "../../../.storybook/preview";
import { QuoteSlide } from "../../slides/generic";

/**
 * Puts a quote and its author forward.
 *
 * - **Use it** for a testimonial or a strong sentence. Ask people before you quote them.
 * - **Length:** one or two sentences. Under 200 characters, the quote stays easy to read on a phone.
 * - **Photo of the author:** square, at least 200x200px.
 */
const meta = preview.meta({
  title: "Slides/QuoteSlide",
  component: QuoteSlide,
});

/** The author and their role are below the quote. */
export const Default = meta.story({
  args: {
    quote: "Le code est comme l'humour. Quand on doit l'expliquer, c'est mauvais.",
    author: "Cory House",
    role: "Software Architect",
    badge: "CITATION",
  },
});

/** A photo makes a testimonial more personal. */
export const WithAvatar = meta.story({
  args: {
    quote: "La simplicité est la sophistication suprême.",
    author: "Leonardo da Vinci",
    role: "Artiste & Inventeur",
    avatarUrl: "avatar.svg",
  },
});

/** A longer quote takes more lines, at the same size. */
export const LongQuote = meta.story({
  args: {
    quote:
      "Tout le monde peut écrire du code qu'un ordinateur comprend. Les bons programmeurs écrivent du code que les humains comprennent.",
    author: "Martin Fowler",
    role: "Chief Scientist, ThoughtWorks",
  },
});

/** The logo goes in the top right corner. */
export const WithLogo = meta.story({
  args: {
    quote: "Le code est comme l'humour. Quand on doit l'expliquer, c'est mauvais.",
    author: "Cory House",
    role: "Software Architect",
    badge: "CITATION",
    logoUrl: "logo.svg",
  },
});
