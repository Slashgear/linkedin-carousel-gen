import type { Block, TextBlock } from "./content";
import type { PlacedText } from "./locate";

const MAX_TEXTS = 3;
const MAX_LENGTH = 40;

const getTexts = (blocks: Block[]): TextBlock[] =>
  blocks.flatMap((block) => {
    if (block.type === "list") return block.items.flatMap((item) => getTexts(item.blocks));
    return block.type === "text" ? [block] : [];
  });

/** Describe the texts that are not entirely visible on the slide, or return null if all are */
export function describeCutTexts(blocks: Block[], words: Map<string, PlacedText[]>): string | null {
  const cut = getTexts(blocks).filter(({ fill }) => words.get(fill)?.some((word) => word.isCut));
  if (cut.length === 0) return null;

  const texts = cut.slice(0, MAX_TEXTS).map(({ text }) => {
    const characters = Array.from(text);
    return characters.length > MAX_LENGTH
      ? `"${characters.slice(0, MAX_LENGTH).join("").trimEnd()}…"`
      : `"${text}"`;
  });
  const others = cut.length - texts.length;
  return texts.join(", ") + (others > 0 ? ` and ${others} more` : "");
}
