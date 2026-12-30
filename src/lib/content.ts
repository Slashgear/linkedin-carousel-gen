import {
  createElement,
  Fragment,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { SlideBody } from "../slides/body";

/** What a slide says, in reading order */
export type Block = TextBlock | FigureBlock | ListBlock;

export interface TextBlock {
  type: "text";
  /** From 1 to 6 for headings */
  level?: number;
  text: string;
  /** Color of this text in the element to measure */
  fill: string;
  /** Key of the element that contains the text */
  key: string;
}

export interface FigureBlock {
  type: "figure";
  alt: string;
  key: string;
}

export interface ListBlock {
  type: "list";
  ordered: boolean;
  items: { label?: string; key: string; blocks: Block[] }[];
}

export interface SlideContent {
  blocks: Block[];
  /** Same slide, where each text has its own color and each element its own key, to locate them */
  measurable: ReactNode;
}

type Props = Record<string, unknown> & { children?: ReactNode; style?: CSSProperties };

export interface Element {
  type: string;
  props: Props;
  key: string;
  children: Node[];
}

// The React tree, without components, fragments and empty values
export type Node = string | Element;

const INLINE_TAGS = new Set(
  "a abbr b bdi bdo cite code del em i ins kbd mark q s small span strong sub sup time u".split(
    " ",
  ),
);

/** With `keepBody`, a `SlideBody` becomes a "slide-body" element */
export async function resolveNodes(
  node: ReactNode,
  nextKey: () => string,
  keepBody = false,
): Promise<Node[]> {
  if (node === null || node === undefined || typeof node === "boolean") return [];
  if (typeof node !== "object") return [String(node)];
  if (Array.isArray(node)) {
    const nodes: Node[] = [];
    for (const child of node) nodes.push(...(await resolveNodes(child, nextKey, keepBody)));
    return nodes;
  }

  const { type, props } = node as ReactElement<Props>;
  if (type === (Fragment as unknown)) return resolveNodes(props.children, nextKey, keepBody);
  if (keepBody && type === (SlideBody as unknown)) {
    const children = await resolveNodes(props.children, nextKey, keepBody);
    return [{ type: "slide-body", props, key: nextKey(), children }];
  }
  // Same components as Satori: functions, and the ones made with forwardRef
  const component = typeof type === "object" ? (type as { render?: unknown }).render : type;
  if (typeof component === "function")
    return resolveNodes(await component(props), nextKey, keepBody);
  if (typeof type !== "string") return [];

  const key = nextKey();
  const children = type === "svg" ? [] : await resolveNodes(props.children, nextKey, keepBody);
  return [{ type, props, key, children }];
}

/** Whether an element of the slide has this font */
export async function usesFont(slide: ReactNode, font: string): Promise<boolean> {
  const hasFont = (node: Node): boolean =>
    typeof node !== "string" &&
    (String(node.props.style?.fontFamily ?? "").includes(font) || node.children.some(hasFont));
  return (await resolveNodes(slide, () => "")).some(hasFont);
}

const isBlank = (text: string) => text.trim() === "";
const cleanText = (text: string) => text.replace(/[\s\p{Cc}\uFEFF]+/gu, " ").trim();

const isHidden = ({ props }: Element) =>
  String(props["aria-hidden"]) === "true" || props.style?.display === "none";
const isImage = ({ type, props }: Element) =>
  type === "img" || type === "svg" || props.role === "img";
export const isList = ({ type, props }: Element) =>
  type === "ul" || type === "ol" || props.role === "list";
const laysOutChildren = ({ props }: Element) => /flex|grid/.test(props.style?.display ?? "");

function imageAlt({ props }: Element): string {
  return cleanText(String(props["aria-label"] ?? props.alt ?? ""));
}

function headingLevel({ type, props }: Element): number | undefined {
  if (/^h[1-6]$/.test(type)) return Number(type[1]);
  // As in HTML, a heading without a level is of level 2
  if (props.role === "heading") return Math.min(Math.max(Number(props["aria-level"] ?? 2), 1), 6);
  return undefined;
}

export const isHeading = (node: Element) => headingLevel(node) !== undefined;

/** Whether the element is a part of a sentence */
function isInline(node: Element): boolean {
  const display = node.props.style?.display ?? "inline";
  return (
    node.type === "br" ||
    (INLINE_TAGS.has(node.type) &&
      display === "inline" &&
      node.props["aria-label"] === undefined &&
      node.children.some((child) => typeof child === "string" || !isImage(child)) &&
      node.children.every(
        (child) => typeof child === "string" || isImage(child) || isInline(child),
      ))
  );
}

/** Text of an element, with spaces between the parts that are not in the same sentence */
function textOf(node: Node, separate = false): string {
  if (typeof node === "string") return node;
  if (isHidden(node)) return "";
  if (node.type === "br") return " ";
  const text = isImage(node)
    ? imageAlt(node)
    : (node.props["aria-label"]?.toString() ??
      node.children.map((child) => textOf(child, laysOutChildren(node))).join(""));
  return separate || !(isImage(node) || isInline(node)) ? ` ${text} ` : text;
}

/**
 * Read the texts, headings, lists and images of a slide, from its HTML tags and ARIA attributes
 */
export async function readSlide(slide: ReactNode): Promise<SlideContent> {
  let keys = 0;
  let fills = 0;
  const nodes = await resolveNodes(slide, () => `node-${++keys}`);
  const nextFill = () => `#${(++fills).toString(16).padStart(6, "0")}`;

  // Colors to give to the strings, by element that contains them
  const fillOf = new Map<Element, Map<number, string>>();

  function setFill(node: Element, fill: string, index?: number) {
    if (isHidden(node)) return;
    const strings = fillOf.get(node) ?? new Map<number, string>();
    fillOf.set(node, strings);
    for (const [childIndex, child] of node.children.entries()) {
      if (index !== undefined && index !== childIndex) continue;
      if (typeof child === "string") strings.set(childIndex, fill);
      else setFill(child, fill);
    }
  }

  function readElement(node: Element): Block[] {
    if (isHidden(node)) return [];
    if (isImage(node)) {
      const alt = imageAlt(node);
      return alt ? [{ type: "figure", alt, key: node.key }] : [];
    }
    if (isList(node)) return readList(node);

    const level = headingLevel(node);
    if (level || node.type === "p" || node.props["aria-label"] !== undefined) {
      const text = cleanText(textOf(node));
      if (!text) return [];
      const fill = nextFill();
      setFill(node, fill);
      return [{ type: "text", level, text, fill, key: node.key }];
    }
    return readChildren(node);
  }

  function readChildren(node: Element): Block[] {
    const blocks: Block[] = [];
    const separate = laysOutChildren(node);
    let sentence: TextBlock | undefined;

    for (const [index, child] of node.children.entries()) {
      const isString = typeof child === "string";
      if (separate || !(isString || isInline(child))) sentence = undefined;
      if (!isString && !isInline(child)) {
        blocks.push(...readElement(child));
        continue;
      }
      if (!sentence) {
        sentence = {
          type: "text",
          text: "",
          fill: nextFill(),
          key: isString ? node.key : child.key,
        };
        blocks.push(sentence);
      }
      sentence.text += textOf(child);
      setFill(node, sentence.fill, index);
    }

    for (const block of blocks) {
      if (block.type === "text") block.text = cleanText(block.text);
    }
    return blocks.filter((block) => block.type !== "text" || block.text);
  }

  function readList(node: Element): Block[] {
    const ordered = node.type === "ol";
    let number = Number(node.props.start ?? 1);
    const items: ListBlock["items"] = [];

    for (const child of node.children) {
      if (typeof child === "string") continue;
      const blocks = readElement(child);
      if (blocks.length === 0) continue;
      number = Number(child.props.value ?? number);
      items.push({ label: ordered ? `${number++}.` : undefined, key: child.key, blocks });
    }
    return items.length > 0 ? [{ type: "list", ordered, items }] : [];
  }

  function toReact(node: Node, fill?: string): ReactNode {
    if (typeof node === "string") {
      if (!fill || isBlank(node)) return node;
      return createElement("span", { style: { WebkitTextFillColor: fill } }, node);
    }
    const { type, props, key, children } = node;
    // The children of an SVG are not HTML
    if (type === "svg" || children.length === 0) return createElement(type, { ...props, key });
    const content = children.map((child, index) => toReact(child, fillOf.get(node)?.get(index)));
    return createElement(type, { ...props, key }, ...content);
  }

  const root: Element = { type: "div", props: {}, key: "root", children: nodes };
  const blocks = readChildren(root);
  const strings = fillOf.get(root);
  return { blocks, measurable: nodes.map((node, index) => toReact(node, strings?.get(index))) };
}

/** Text of the blocks, one per line */
export function toLines(blocks: Block[]): string[] {
  return blocks.flatMap((block) => {
    if (block.type === "text") return [block.text];
    if (block.type === "figure") return [`[${block.alt}]`];

    return block.items.flatMap(({ label = "-", blocks: content }) => {
      const [first = "", ...others] = toLines(content).reduce<string[]>((lines, line) => {
        const previous = lines.at(-1);
        // "10k participants" or "GitHub: name" stay on one line
        const continues =
          previous !== undefined && (!/\p{L}{2}/u.test(previous) || previous.endsWith(":"));
        return continues ? [...lines.slice(0, -1), `${previous} ${line}`] : [...lines, line];
      }, []);
      return [`${label} ${first}`, ...others.map((line) => `  ${line}`)];
    });
  });
}
