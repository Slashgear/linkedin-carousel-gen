// Definitions are kept: what they contain is not displayed where it is
const SHAPES = /<(mask|clipPath|defs|filter)\b.*?<\/\1>|<(?:path|image|rect)\b[^>]*\/>/gs;

/** Coordinates between which a shape is */
function readArea(tag: string): { x: number[]; y: number[] } | undefined {
  const read = (name: string) =>
    Number(tag.match(new RegExp(` ${name}="(-?[\\d.]+)"`))?.[1] ?? Number.NaN);
  const [x, y, width, height] = [read("x"), read("y"), read("width"), read("height")];
  if (Number.isFinite(x + y + width + height)) return { x: [x, x + width], y: [y, y + height] };

  const path = tag.match(/ d="([^"]*)"/)?.[1] ?? "";
  const numbers = path.match(/-?[\d.]+/g)?.map(Number) ?? [];
  const [startX, startY] = numbers;
  if (startX === undefined || startY === undefined) return undefined;

  // The borders have a size, but no position: they start somewhere on their sides
  if (Number.isFinite(width + height)) {
    return { x: [startX - width, startX + width], y: [startY - height, startY + height] };
  }
  // The texts only have absolute commands, where each number is an x or a y in turn
  if (/[^MLQCZ\d\s,.-]/.test(path)) return undefined;
  return {
    x: numbers.filter((_, index) => index % 2 === 0),
    y: numbers.filter((_, index) => index % 2 === 1),
  };
}

/**
 * Remove the shapes that are far outside of the slide, such as the end of a very long list.
 * They are not visible, and resvg stops the whole process when one of them has a mask.
 */
export function removeOutsideShapes(svg: string, width: number, height: number): string {
  const isFar = (values: number[], size: number) =>
    values.every((value) => value > size * 1.5) || values.every((value) => value < size * -0.5);

  return svg.replace(SHAPES, (tag, definition) => {
    if (definition || tag.includes(" transform=")) return tag;
    const area = readArea(tag);
    return area && (isFar(area.x, width) || isFar(area.y, height)) ? "" : tag;
  });
}
