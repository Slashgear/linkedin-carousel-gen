import satori, { type Font, type FontWeight } from "satori";
import { renderAsync } from "@resvg/resvg-js";
import jpeg from "jpeg-js";
import { PDFDocument } from "pdf-lib";
import type { ReactNode } from "react";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { readSlide, toLines, usesFont, type Block } from "./content";
import { loadEmoji } from "./emoji";
import { fillSlide } from "./fill";
import { readSvgTexts, type Box, type PlacedText } from "./locate";
import { describeCutTexts } from "./overflow";
import { removeOutsideShapes } from "./outside";
import { TaggedPdf } from "./tagged-pdf";

const FONTS_DIR = resolve(import.meta.dirname, "../../assets/fonts");
const SLIDE_WIDTH = 1080;
const SLIDE_HEIGHT = 1080;

// Node.js has 4 threads for this work by default. A limit also saves memory with long carousels
const SLIDES_AT_ONCE = 4;
const HEIGHTS = { square: SLIDE_HEIGHT, portrait: 1350 };

export type { Font };

/** Size of the slides: 1080x1080 for "square", 1080x1350 for "portrait" */
export type SlideSize = keyof typeof HEIGHTS;

export interface SvgOptions {
  /** "square" (1080x1080) or "portrait" (1080x1350, taller on phones). Defaults to "square" */
  size?: SlideSize;
  /**
   * Adapt the size of the texts to the free space: larger on a slide with little content, smaller
   * on a full one. For the ready-made slides, and the content of a `SlideBody`. Defaults to false
   */
  fill?: boolean;
  /** Fonts to load in addition to Inter: one entry per weight and style */
  fonts?: Font[];
}

export interface ImageOptions extends SvgOptions {
  /** Pixels per slide pixel: 2 renders a 2160x2160 image for a square slide. Defaults to 1 */
  scale?: number;
}

export interface JpegOptions extends ImageOptions {
  /** From 1 to 100. Defaults to 90 */
  quality?: number;
}

export interface PdfOptions extends ImageOptions {
  /** Format of the images in the PDF. Defaults to "png", which is lossless */
  format?: "png" | "jpeg";
  /** Quality of the images with the "jpeg" format, from 1 to 100. Defaults to 90 */
  quality?: number;
  /** Title of the document. Defaults to the first title of the slides */
  title?: string;
  /** Language of the texts, such as "en" or "fr-FR". Screen readers use it to choose their voice */
  lang?: string;
}

/** Slide with a description, for what its text doesn't say: a photo, a chart... */
export interface DescribedSlide {
  slide: ReactNode;
  alt: string;
}

export type CarouselSlide = ReactNode | DescribedSlide;

function getHeight(size: SlideSize = "square"): number {
  if (!Object.hasOwn(HEIGHTS, size)) {
    throw new RangeError(`"size" must be "square" or "portrait", got "${size}"`);
  }
  return HEIGHTS[size];
}

const CODE_FONT = "JetBrains Mono";
const fontFiles = new Map<string, Promise<Font[]>>();

async function readFont(name: string, file: string): Promise<Font[]> {
  const [regular, bold] = await Promise.all([
    readFile(resolve(FONTS_DIR, `${file}-Regular.ttf`)),
    readFile(resolve(FONTS_DIR, `${file}-Bold.ttf`)),
  ]);
  return [
    { name, data: regular, weight: 400 as FontWeight },
    { name, data: bold, weight: 700 as FontWeight },
  ];
}

function loadFont(name: string, file: string): Promise<Font[]> {
  const font = fontFiles.get(name) ?? readFont(name, file);
  fontFiles.set(name, font);
  return font;
}

/** Fonts of the package that the slide needs, and the ones of the options */
async function loadFonts(slide: ReactNode, fonts: Font[] = []): Promise<Font[]> {
  const inter = await loadFont("Inter", "Inter");
  // Only on the slides with code: Satori also uses the loaded fonts for the missing characters
  const isCodeFontMissing =
    !fonts.some(({ name }) => name === CODE_FONT) && (await usesFont(slide, CODE_FONT));
  const code = isCodeFontMissing ? await loadFont(CODE_FONT, "JetBrainsMono") : [];
  return [...inter, ...code, ...fonts];
}

const missingFonts = new Set<string>();

// Satori silently uses another font when the one of a slide isn't loaded
function warnIfFontIsMissing(fontFamily: unknown, fonts: Font[]) {
  if (typeof fontFamily !== "string" || missingFonts.has(fontFamily)) return;

  const loaded = new Set(fonts.map((font) => font.name.toLowerCase()));
  const families = fontFamily.split(",").map((name) => name.trim().replace(/^["']|["']$/g, ""));
  if (families.some((name) => loaded.has(name.toLowerCase()))) return;

  missingFonts.add(fontFamily);
  console.warn(
    `Font not loaded: ${fontFamily}. Another font is used instead. Pass it in the "fonts" option.`,
  );
}

const missingCharacters = new Set<string>();

// Called by Satori for the characters that no loaded font has
async function loadMissingCharacter(language: string, text: string) {
  const emoji = language === "emoji" ? await loadEmoji(text) : null;
  if (emoji) return emoji;

  if (!missingCharacters.has(text)) {
    missingCharacters.add(text);
    console.warn(`No loaded font can display "${text}". Pass one that can in the "fonts" option.`);
  }
  return [];
}

const unsupportedImages = new Set<string>();

// resvg silently leaves these images empty
function warnIfImageIsUnsupported(svg: string) {
  for (const [, type] of svg.matchAll(/ href="data:image\/([\w.+-]+)/g)) {
    if (/^(png|jpe?g|gif|svg\+xml)$/.test(type!) || unsupportedImages.has(type!)) continue;
    unsupportedImages.add(type!);
    console.warn(
      `The "${type}" images can't be displayed: their place stays empty. Convert them to PNG or JPEG.`,
    );
  }
}

async function drawSvg(element: ReactNode, options: SvgOptions): Promise<string> {
  const fonts = await loadFonts(element, options.fonts);

  // With `loadAdditionalAsset`, Satori fails on null and undefined
  const svg = await satori(element ?? "", {
    width: SLIDE_WIDTH,
    height: getHeight(options.size),
    fonts,
    loadAdditionalAsset: loadMissingCharacter,
    onNodeDetected: (node) => warnIfFontIsMissing(node.props?.style?.fontFamily, fonts),
  });
  warnIfImageIsUnsupported(svg);
  return svg;
}

function warnIfTextIsCut({ blocks, words }: SlideLocation, name: string) {
  const texts = describeCutTexts(blocks, words);
  if (texts) {
    console.warn(`${name} is too small for its content. Not entirely visible: ${texts}.`);
  }
}

export async function renderSlideToSvg(
  element: ReactNode,
  options: SvgOptions = {},
): Promise<string> {
  const slide = await applyFill(element, options);
  const svg = await drawSvg(slide, options);
  warnIfTextIsCut(await locateContent(slide, options), "The slide");
  return svg;
}

async function renderImage(
  element: ReactNode,
  { scale = 1, ...options }: ImageOptions,
  background?: string,
) {
  if (!(scale > 0)) {
    throw new RangeError(`"scale" must be greater than 0, got ${scale}`);
  }
  const svg = removeOutsideShapes(
    await drawSvg(element, options),
    SLIDE_WIDTH,
    getHeight(options.size),
  );
  // Unlike the `Resvg` class, it draws in another thread
  return renderAsync(svg, {
    fitTo: { mode: "width", value: Math.round(SLIDE_WIDTH * scale) },
    background,
  });
}

async function drawPng(element: ReactNode, options: ImageOptions): Promise<Buffer> {
  return Buffer.from((await renderImage(element, options)).asPng());
}

async function drawJpeg(
  element: ReactNode,
  { quality = 90, ...options }: JpegOptions,
): Promise<Buffer> {
  if (!(quality >= 1 && quality <= 100)) {
    throw new RangeError(`"quality" must be from 1 to 100, got ${quality}`);
  }
  // JPEG has no transparency: without a background, it would become black
  const { pixels, width, height } = await renderImage(element, options, "#fff");
  return Buffer.from(jpeg.encode({ data: pixels, width, height }, quality).data);
}

export async function renderSlideToPng(
  element: ReactNode,
  options: ImageOptions = {},
): Promise<Buffer> {
  const slide = await applyFill(element, options);
  const image = await drawPng(slide, options);
  warnIfTextIsCut(await locateContent(slide, options), "The slide");
  return image;
}

export async function renderSlideToJpeg(
  element: ReactNode,
  options: JpegOptions = {},
): Promise<Buffer> {
  const slide = await applyFill(element, options);
  const image = await drawJpeg(slide, options);
  warnIfTextIsCut(await locateContent(slide, options), "The slide");
  return image;
}

function describe(slide: CarouselSlide): { slide: ReactNode; alt?: string } {
  const isDescribed = typeof slide === "object" && slide !== null && "slide" in slide;
  return isDescribed ? { slide: slide.slide, alt: slide.alt.trim() } : { slide };
}

interface SlideLocation {
  blocks: Block[];
  /** Words of the slide, by color */
  words: Map<string, PlacedText[]>;
  /** Position of the elements, by key */
  boxes: Map<string, Box>;
}

/** Read the text of a slide, and find where it is */
async function locateContent(slide: ReactNode, options: SvgOptions): Promise<SlideLocation> {
  const { blocks, measurable } = await readSlide(slide);
  const boxes = new Map<string, Box>();
  // With `embedFont: false`, the words are texts instead of paths
  const svg = await satori(<>{measurable}</>, {
    width: SLIDE_WIDTH,
    height: getHeight(options.size),
    fonts: await loadFonts(slide, options.fonts),
    embedFont: false,
    loadAdditionalAsset: loadMissingCharacter,
    onNodeDetected: ({ key, props, left, top, width, height }) => {
      const box = { left, top, width, height };
      if (key) boxes.set(String(key), box);
      // Set by `fillSlide`
      if (props?.["data-measure"]) boxes.set(props["data-measure"], box);
    },
  });
  return { blocks, words: readSvgTexts(svg), boxes };
}

async function applyFill(slide: ReactNode, options: SvgOptions): Promise<ReactNode> {
  return options.fill ? fillSlide(slide, (scaled) => locateContent(scaled, options)) : slide;
}

function findTitle(blocks: Block[]): string | undefined {
  const texts = blocks.filter((block) => block.type === "text");
  return (texts.find(({ level }) => level) ?? texts[0])?.text;
}

/** Run the task on several items at a time, and yield the results in the order of the items */
async function* mapInOrder<Item, Result>(
  items: Item[],
  task: (item: Item) => Promise<Result>,
): AsyncGenerator<Result> {
  const running: Promise<Result>[] = [];

  for (const item of items) {
    const result = task(item);
    // When a task fails, the next ones can fail too, but only the first error is thrown
    result.catch(() => {});
    running.push(result);
    if (running.length === SLIDES_AT_ONCE) yield running.shift()!;
  }
  while (running.length > 0) yield running.shift()!;
}

export async function renderSlidesToPdf(
  slides: CarouselSlide[],
  { format = "png", quality, title, lang, ...options }: PdfOptions = {},
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const pdf = new TaggedPdf(pdfDoc);
  const allBlocks: Block[] = [];

  const pages = mapInOrder(slides.map(describe), async ({ slide: element, alt }) => {
    const slide = await applyFill(element, options);
    return {
      file: await (format === "jpeg"
        ? drawJpeg(slide, { ...options, quality })
        : drawPng(slide, options)),
      content: await locateContent(slide, options),
      alt,
    };
  });

  let number = 0;
  for await (const { file, content, alt } of pages) {
    warnIfTextIsCut(content, `Slide ${++number}`);
    allBlocks.push(...content.blocks);
    const image = await (format === "jpeg" ? pdfDoc.embedJpg(file) : pdfDoc.embedPng(file));
    pdf.addPage({ image, alt, ...content }, SLIDE_WIDTH, getHeight(options.size));
  }

  pdf.finish({ title: title ?? findTitle(allBlocks), lang });
  return pdfDoc.save();
}

/** Text of the slides, to publish next to the carousel */
export async function renderSlidesToText(slides: CarouselSlide[]): Promise<string> {
  const pages: string[] = [];

  for (const [index, { slide, alt }] of slides.map(describe).entries()) {
    const { blocks } = await readSlide(slide);
    const description = alt ? [`[${alt}]`] : [];
    pages.push([`${index + 1}/${slides.length}`, ...description, ...toLines(blocks)].join("\n"));
  }
  return `${pages.join("\n\n")}\n`;
}

export { SLIDE_WIDTH, SLIDE_HEIGHT };
