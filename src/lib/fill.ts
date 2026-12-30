import { createElement, Fragment, type CSSProperties, type ReactNode } from "react";
import { isHeading, isList, resolveNodes, type Element, type Node } from "./content";
import type { Block } from "./content";
import type { Box, PlacedText } from "./locate";

/** The texts are never smaller than this, to stay readable */
const MIN_SCALE = 0.8;
/** The texts are never larger than this: a slide with three words would look like a poster */
const MAX_SCALE = 1.75;
/** When the texts have their maximum size, the space inside and between the list items grows */
const MAX_SPACE = 2.25;
const PRECISION = 0.03;

const SIZES = new Set(
  (
    "width height minWidth minHeight maxWidth maxHeight top right bottom left flexBasis " +
    "borderRadius borderTopLeftRadius borderTopRightRadius borderBottomLeftRadius " +
    "borderBottomRightRadius"
  ).split(" "),
);
const FONT_SIZES = new Set(["fontSize", "letterSpacing", "textIndent"]);

interface Scale {
  text: number;
  /** Vertical space of the lists, in addition to the scale of the texts */
  space: number;
}

interface Context {
  scale: Scale;
  isMeasured: boolean;
  /** In a heading, which grows less than the other texts because it is already large */
  inHeading?: boolean;
  /** In an element that takes the free height of the slide */
  inGrowing?: boolean;
  inList?: boolean;
  parent: CSSProperties;
}

export interface Measure {
  blocks: Block[];
  words: Map<string, PlacedText[]>;
  boxes: Map<string, Box>;
}

const measureKey = ({ key }: Element) => `fill-${key}`;

const toScale = (value: number): Scale => ({
  text: Math.min(value, MAX_SCALE),
  space: Math.max(value / MAX_SCALE, 1),
});

const headingScale = (scale: number) => (scale > 1 ? 1 + (scale - 1) / 2 : scale);

/** Multiply a number of pixels, or the pixels in a string such as "calc(50% - 12px)" */
function multiply(value: unknown, factor: number): unknown {
  if (typeof value === "number") return value * factor;
  if (typeof value !== "string") return value;
  return value.replace(/(-?[\d.]+)px/g, (_, pixels) => `${Number(pixels) * factor}px`);
}

/** Multiply the sides of a margin, padding or gap: "10px 20px", in the order top, right... */
function multiplySides(value: unknown, vertical: number, horizontal: number): unknown {
  if (typeof value === "string" && value.includes("(")) return multiply(value, horizontal);
  const sides = typeof value === "number" ? [`${value}px`] : String(value).trim().split(/\s+/);
  if (sides.length === 1) sides.push(sides[0]!);
  return sides
    .map((side, index) => multiply(side, index % 2 === 0 ? vertical : horizontal))
    .join(" ");
}

function scaleStyle(style: CSSProperties, context: Context, isSpace: boolean): CSSProperties {
  const { scale, inHeading } = context;
  const { text } = scale;
  const vertical = context.inGrowing && context.inList ? text * scale.space : text;
  const scaled: Record<string, unknown> = {};

  for (const [name, value] of Object.entries(style)) {
    if (value === undefined || value === null) continue;
    if (FONT_SIZES.has(name) || (name === "lineHeight" && typeof value === "string")) {
      scaled[name] = multiply(value, inHeading ? headingScale(text) : text);
    } else if (name === "height" && isSpace) {
      scaled[name] = multiply(value, vertical);
    } else if (SIZES.has(name)) {
      scaled[name] = multiply(value, text);
    } else if (name === "gap") {
      const [row, column] = String(multiplySides(value, vertical, text)).split(" ");
      scaled.rowGap = row;
      scaled.columnGap = column;
    } else if (name === "margin" || name === "padding") {
      scaled[name] = multiplySides(value, vertical, text);
    } else if (/^(margin|padding)(Top|Bottom)$|^rowGap$/.test(name)) {
      scaled[name] = multiply(value, vertical);
    } else if (/^(margin|padding)(Left|Right)$|^columnGap$/.test(name)) {
      scaled[name] = multiply(value, text);
    } else {
      scaled[name] = value;
    }
  }
  return scaled;
}

const isColumn = ({ display, flexDirection }: CSSProperties) =>
  display === "flex" && Boolean(flexDirection?.startsWith("column"));

const growsVertically = ({ flex, flexGrow }: CSSProperties, parent: CSSProperties) =>
  isColumn(parent) && (Number.parseFloat(String(flex ?? flexGrow ?? 0)) || 0) > 0;

function scaleNode(node: Node, context: Context): ReactNode {
  if (typeof node === "string") return node;
  const { type, props, key, children } = node;
  const style = props.style ?? {};
  const grows = growsVertically(style, context.parent);
  const isCentered = /center|end/.test(style.justifyContent ?? "");
  const own: Context = {
    ...context,
    inHeading: context.inHeading || isHeading(node),
    inGrowing: (context.inGrowing || grows) && !(isCentered && !context.inList),
    inList: context.inList || isList(node),
    parent: style,
  };

  const scaledStyle = scaleStyle(style, own, children.length === 0 && type === "div");
  if (context.isMeasured && grows) {
    // To find the height of the content, instead of the one of the slide
    delete scaledStyle.flexGrow;
    scaledStyle.flex = "none";
  }

  const scaledProps: Record<string, unknown> = { ...props, key, style: scaledStyle };
  delete scaledProps.children;
  if (context.isMeasured) scaledProps["data-measure"] = measureKey(node);
  if (type === "img" || (type === "svg" && props.viewBox)) {
    for (const name of ["width", "height"]) {
      const size = Number(props[name]);
      if (size > 0) scaledProps[name] = size * context.scale.text;
    }
  }
  // The children of an SVG are not HTML
  if (type === "svg") return createElement(type, scaledProps, props.children);
  return createElement(type, scaledProps, ...children.map((child) => scaleNode(child, own)));
}

/** Same slide, where the content of `SlideBody` has another scale */
function scaleSlide(nodes: Node[], value: number, isMeasured: boolean): ReactNode {
  const scale = toScale(value);

  function toReact(node: Node, parent: CSSProperties, fontSize: unknown): ReactNode {
    if (typeof node === "string") return node;
    const { type, props, key, children } = node;

    if (type === "slide-body") {
      const { alignItems, justifyContent, rowGap, columnGap, gap } = parent;
      const style: CSSProperties = {
        display: "flex",
        flexDirection: "column",
        ...scaleStyle(
          { alignItems, justifyContent, rowGap, columnGap, gap, fontSize: fontSize as number },
          { scale, isMeasured, parent },
          false,
        ),
      };
      const content = children.map((child) =>
        scaleNode(child, { scale, isMeasured, parent: style }),
      );
      const area: CSSProperties = { flex: 1, alignSelf: "stretch", minHeight: 0 };
      if (!isMeasured)
        return createElement("div", { key, style: { ...style, ...area } }, ...content);
      return createElement(
        "div",
        {
          key,
          "data-measure": "area",
          style: { display: "flex", flexDirection: "column", ...area },
        },
        createElement(
          "div",
          { "data-measure": "content", style: { ...style, flexShrink: 0 } },
          ...content,
        ),
      );
    }

    const style = props.style ?? {};
    if (type === "svg" || children.length === 0) return createElement(type, { ...props, key });
    return createElement(
      type,
      { ...props, key },
      ...children.map((child) => toReact(child, style, style.fontSize ?? fontSize)),
    );
  }

  return createElement(Fragment, null, ...nodes.map((node) => toReact(node, {}, 16)));
}

const getTexts = (blocks: Block[]): Extract<Block, { type: "text" }>[] =>
  blocks.flatMap((block) => {
    if (block.type === "list") return block.items.flatMap((item) => getTexts(item.blocks));
    return block.type === "text" ? [block] : [];
  });

/** Space on the left and on the right of the content of an element */
function sidePaddings({ padding, paddingLeft, paddingRight }: CSSProperties): [number, number] {
  const [top, right = top, , left = right] = String(padding ?? 0)
    .trim()
    .split(/\s+/);
  return [paddingLeft ?? left, paddingRight ?? right].map(
    (side) => Number.parseFloat(String(side)) || 0,
  ) as [number, number];
}

/** Whether an element is larger than the one that contains it, as with a long word in a column */
function isTooWide(node: Node, parent: Box, scale: number, boxes: Map<string, Box>): boolean {
  if (typeof node === "string") return false;
  const { position, ...style } = node.props.style ?? {};
  const box = boxes.get(measureKey(node));
  if (!box || position === "absolute") return false;

  if (box.left < parent.left - 1 || box.left + box.width > parent.left + parent.width + 1) {
    return true;
  }
  const [left, right] = sidePaddings(style).map((side) => side * scale) as [number, number];
  const inside = { ...box, left: box.left + left, width: box.width - left - right };
  return node.children.some((child) => isTooWide(child, inside, scale, boxes));
}

const findBody = (nodes: Node[]): Element | undefined => {
  for (const node of nodes) {
    if (typeof node === "string") continue;
    const body = node.type === "slide-body" ? node : findBody(node.children);
    if (body) return body;
  }
  return undefined;
};

function fits({ blocks, words, boxes }: Measure, body: Element, scale: number): boolean {
  const area = boxes.get("area");
  const content = boxes.get("content");
  if (!area || !content || content.height > area.height + 1) return false;
  if (body.children.some((child) => isTooWide(child, area, scale, boxes))) return false;

  return getTexts(blocks).every(({ fill, key }) => {
    const box = boxes.get(key);
    return (words.get(fill) ?? []).every(({ x, width, size, isCut }) => {
      // Satori sometimes draws a text a little larger than it measures it
      const margin = size * 0.1;
      const isInside = !box || (x > box.left - margin && x + width < box.left + box.width + margin);
      return isInside && !isCut;
    });
  });
}

/** Find the largest scale with which the content of the slide fits, and apply it */
export async function fillSlide(
  slide: ReactNode,
  measure: (slide: ReactNode) => Promise<Measure>,
): Promise<ReactNode> {
  let keys = 0;
  const nodes = await resolveNodes(slide, () => `node-${++keys}`, true);
  const body = findBody(nodes);
  if (!body) return slide;

  const fitsAt = async (scale: number) =>
    fits(await measure(scaleSlide(nodes, scale, true)), body, toScale(scale).text);
  let min = MIN_SCALE;
  let max = MAX_SCALE * MAX_SPACE;

  if (await fitsAt(max)) return scaleSlide(nodes, max, false);
  while (max - min > PRECISION) {
    const middle = (min + max) / 2;
    if (await fitsAt(middle)) min = middle;
    else max = middle;
  }
  return scaleSlide(nodes, min, false);
}
