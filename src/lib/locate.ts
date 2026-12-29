import type { TextBlock } from "./content";

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Text at a position of the slide. `y` is the baseline, from the top */
export interface PlacedText {
  text: string;
  x: number;
  y: number;
  width: number;
  size: number;
  /** Rotation, scale... of the element, as in CSS and SVG */
  matrix: number[];
}

const IDENTITY = [1, 0, 0, 1, 0, 0];
const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

/** Read the words of an SVG made by Satori with `embedFont: false`, by color */
export function readSvgTexts(svg: string): Map<string, PlacedText[]> {
  const texts = new Map<string, PlacedText[]>();

  for (const [, tag, content] of svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
    const attributes = Object.fromEntries(
      Array.from(tag!.matchAll(/([\w-]+)="([^"]*)"/g), ([, name, value]) => [name!, value!]),
    );
    const matrix = attributes.transform
      ?.match(/^matrix\((.*)\)$/)?.[1]
      ?.split(",")
      .map(Number);
    const fill = attributes.fill ?? "";
    if (!texts.has(fill)) texts.set(fill, []);
    texts.get(fill)!.push({
      text: content!.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity]!),
      x: Number(attributes.x),
      y: Number(attributes.y),
      width: Number(attributes.width),
      size: Number(attributes["font-size"]),
      matrix: matrix ?? IDENTITY,
    });
  }
  return texts;
}

/** A text on a single line that fills the box */
export function fillBox(text: string, { left, top, width, height }: Box): PlacedText {
  return { text, x: left, y: top + height, width, size: height, matrix: IDENTITY };
}

const hasWord = (text: string) => /[\p{L}\p{N}]/u.test(text);

/**
 * Share the text of a block between its words on the slide. What isn't drawn as text, such as
 * the spaces and emojis, goes with the word before.
 */
export function placeText({ text }: TextBlock, words: PlacedText[], box: Box): PlacedText[] {
  const lowerCase = text.toLowerCase(); // `textTransform` can change the case
  const placed: PlacedText[] = [];
  let end = 0;

  for (const word of words) {
    const content = word.text.replace(/\s+/g, " ").trim().toLowerCase();
    const start = content ? lowerCase.indexOf(content, end) : -1;
    if (start === -1 || hasWord(text.slice(end, start))) continue;

    const between = text.slice(end, start);
    end = start + content.length;
    const previous = placed.at(-1);
    if (previous) previous.text += between;
    placed.push({ ...word, text: (previous ? "" : between) + text.slice(start, end) });
  }

  // The slide doesn't show exactly this text, for example with an `aria-label`
  if (placed.length === 0 || lowerCase.length !== text.length || hasWord(text.slice(end))) {
    return [fillBox(text, box)];
  }

  placed.at(-1)!.text += text.slice(end);
  // The space after a word ends where the next word of the line starts
  for (const [index, word] of placed.entries()) {
    const next = placed[index + 1];
    if (next && next.y === word.y && next.x > word.x) word.width = next.x - word.x;
  }
  return placed;
}
