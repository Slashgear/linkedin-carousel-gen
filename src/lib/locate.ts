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
  /** Whether a part of the text is outside of the slide, or hidden by `overflow: hidden` */
  isCut?: boolean;
}

const IDENTITY = [1, 0, 0, 1, 0, 0];
const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

const readAttributes = (tag: string): Record<string, string | undefined> =>
  Object.fromEntries(
    Array.from(tag.matchAll(/([\w-]+)="([^"]*)"/g), ([, name, value]) => [name!, value!]),
  );

const readClipId = (attributes: Record<string, string | undefined>) =>
  attributes["clip-path"]?.match(/#([^)]+)/)?.[1];

interface Area {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** Find the areas where the texts are visible, by id. An area can be inside another one */
function readClips(svg: string) {
  const clips = new Map<string, { area?: Area; parent?: string }>();

  for (const [, tag, shapeTag] of svg.matchAll(/<clipPath ([^>]*)><\w+ ([^>]*)\/>/g)) {
    const attributes = readAttributes(tag!);
    const shape = readAttributes(shapeTag!);
    const [left, top, width, height] = [shape.x, shape.y, shape.width, shape.height].map(Number);
    clips.set(attributes.id!, {
      parent: readClipId(attributes),
      // Rotated areas, circles and polygons are not checked
      area:
        shape.transform || shape.width === undefined
          ? undefined
          : { left: left!, top: top!, right: left! + width!, bottom: top! + height! },
    });
  }
  return clips;
}

/** Whether a text goes out of the area. The accents and the bottom of "g" or "p" are ignored */
function isOutside({ x, y, width, size, matrix }: PlacedText, area: Area): boolean {
  const [a, b, c, d, e, f] = matrix as [number, number, number, number, number, number];
  const top = y - size * 0.7;
  return [
    [x, top],
    [x + width, top],
    [x, y],
    [x + width, y],
  ].some(([left, bottom]) => {
    const pointX = a * left! + c * bottom! + e;
    const pointY = b * left! + d * bottom! + f;
    return (
      pointX < area.left - 1 ||
      pointX > area.right + 1 ||
      pointY < area.top - 1 ||
      pointY > area.bottom + 1
    );
  });
}

/** Read the words of an SVG made by Satori with `embedFont: false`, by color */
export function readSvgTexts(svg: string): Map<string, PlacedText[]> {
  const texts = new Map<string, PlacedText[]>();
  const clips = readClips(svg);
  const root = readAttributes(svg.slice(0, svg.indexOf(">")));
  const slide = { left: 0, top: 0, right: Number(root.width), bottom: Number(root.height) };

  for (const [, tag, content] of svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
    const attributes = readAttributes(tag!);
    const matrix = attributes.transform
      ?.match(/^matrix\((.*)\)$/)?.[1]
      ?.split(",")
      .map(Number);
    const text: PlacedText = {
      text: content!.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity]!),
      x: Number(attributes.x),
      y: Number(attributes.y),
      width: Number(attributes.width),
      size: Number(attributes["font-size"]),
      matrix: matrix ?? IDENTITY,
    };

    if (text.text.trim()) {
      const areas = [slide];
      let clip = clips.get(readClipId(attributes) ?? "");
      while (clip) {
        if (clip.area) areas.push(clip.area);
        clip = clips.get(clip.parent ?? "");
      }
      text.isCut = areas.some((area) => isOutside(text, area));
    }

    const fill = attributes.fill ?? "";
    if (!texts.has(fill)) texts.set(fill, []);
    texts.get(fill)!.push(text);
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
