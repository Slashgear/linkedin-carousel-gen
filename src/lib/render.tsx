import satori, { type Font, type FontWeight } from "satori";
import { Resvg } from "@resvg/resvg-js";
import jpeg from "jpeg-js";
import { PDFDocument } from "pdf-lib";
import type { ReactNode } from "react";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { loadEmoji } from "./emoji";

const FONTS_DIR = resolve(import.meta.dirname, "../../assets/fonts");
const SLIDE_WIDTH = 1080;
const SLIDE_HEIGHT = 1080;

export type { Font };

export interface SvgOptions {
  /** Fonts to load in addition to Inter: one entry per weight and style */
  fonts?: Font[];
}

export interface ImageOptions extends SvgOptions {
  /** Pixels per slide pixel: 2 renders a 2160x2160 image. Defaults to 1 */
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
}

let interLoaded: Font[] | null = null;

async function loadInter() {
  if (interLoaded) return interLoaded;

  const [interRegular, interBold] = await Promise.all([
    readFile(resolve(FONTS_DIR, "Inter-Regular.ttf")),
    readFile(resolve(FONTS_DIR, "Inter-Bold.ttf")),
  ]);

  interLoaded = [
    { name: "Inter", data: interRegular, weight: 400 as FontWeight },
    { name: "Inter", data: interBold, weight: 700 as FontWeight },
  ];

  return interLoaded;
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

export async function renderSlideToSvg(
  element: ReactNode,
  options: SvgOptions = {},
): Promise<string> {
  const fonts = [...(await loadInter()), ...(options.fonts ?? [])];

  // With `loadAdditionalAsset`, Satori fails on null and undefined
  return satori(element ?? "", {
    width: SLIDE_WIDTH,
    height: SLIDE_HEIGHT,
    fonts,
    loadAdditionalAsset: loadMissingCharacter,
    onNodeDetected: (node) => warnIfFontIsMissing(node.props?.style?.fontFamily, fonts),
  });
}

async function renderImage(
  element: ReactNode,
  { scale = 1, ...options }: ImageOptions,
  background?: string,
) {
  if (!(scale > 0)) {
    throw new RangeError(`"scale" must be greater than 0, got ${scale}`);
  }
  const svg = await renderSlideToSvg(element, options);
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: Math.round(SLIDE_WIDTH * scale) },
    background,
  });
  return resvg.render();
}

export async function renderSlideToPng(
  element: ReactNode,
  options: ImageOptions = {},
): Promise<Buffer> {
  return Buffer.from((await renderImage(element, options)).asPng());
}

export async function renderSlideToJpeg(
  element: ReactNode,
  { quality = 90, ...options }: JpegOptions = {},
): Promise<Buffer> {
  if (!(quality >= 1 && quality <= 100)) {
    throw new RangeError(`"quality" must be from 1 to 100, got ${quality}`);
  }
  // JPEG has no transparency: without a background, it would become black
  const { pixels, width, height } = await renderImage(element, options, "#fff");
  return Buffer.from(jpeg.encode({ data: pixels, width, height }, quality).data);
}

export async function renderSlidesToPdf(
  slides: ReactNode[],
  { format = "png", quality, ...options }: PdfOptions = {},
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();

  for (const slide of slides) {
    const image =
      format === "jpeg"
        ? await pdfDoc.embedJpg(await renderSlideToJpeg(slide, { ...options, quality }))
        : await pdfDoc.embedPng(await renderSlideToPng(slide, options));

    const page = pdfDoc.addPage([SLIDE_WIDTH, SLIDE_HEIGHT]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: SLIDE_WIDTH,
      height: SLIDE_HEIGHT,
    });
  }

  return pdfDoc.save();
}

export { SLIDE_WIDTH, SLIDE_HEIGHT };
