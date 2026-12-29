import { readFileSync, existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const ASSETS_DIR = resolve(import.meta.dirname, "../../assets");

const MIME_TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  svg: "image/svg+xml",
  webp: "image/webp",
  avif: "image/avif",
};

function findImage(imagePath: string): string {
  // The assets folder of this package is searched last, for the placeholders
  const candidates = [resolve(imagePath), resolve(ASSETS_DIR, imagePath)];
  const fullPath = candidates.find((path) => existsSync(path));

  if (!fullPath) {
    throw new Error(`Image not found: ${candidates[0]}`);
  }
  return fullPath;
}

/** Find the type of an image from its first bytes */
function detectType(buffer: Buffer): string | undefined {
  const start = buffer.toString("latin1", 0, 12);
  if (start.startsWith("\x89PNG")) return "image/png";
  if (start.startsWith("\xff\xd8\xff")) return "image/jpeg";
  if (start.startsWith("GIF8")) return "image/gif";
  if (/^RIFF.{4}WEBP/s.test(start)) return "image/webp";
  if (/^.{4}ftypavi[fs]/s.test(start)) return "image/avif";
  // An SVG can start with comments and an XML header, but not with another tag
  const text = buffer.toString("utf8", 0, 4096).replace(/<!--.*?-->|<[?!][^>]*>|\uFEFF/gs, "");
  return /^\s*<svg[\s>]/.test(text) ? "image/svg+xml" : undefined;
}

function toDataUrl(path: string, buffer: Buffer): string {
  const ext = path.split(".").pop()?.toLowerCase();
  const mimeType = detectType(buffer) ?? MIME_TYPES[ext || ""] ?? "application/octet-stream";
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}

/**
 * Load an image file and convert it to a base64 data URL.
 * A relative path starts from the current directory
 */
export async function loadImageAsDataUrl(imagePath: string): Promise<string> {
  const fullPath = findImage(imagePath);
  return toDataUrl(fullPath, await readFile(fullPath));
}

/**
 * Load an image file synchronously and convert it to a base64 data URL.
 * A relative path starts from the current directory
 */
export function loadImageAsDataUrlSync(imagePath: string): string {
  const fullPath = findImage(imagePath);
  return toDataUrl(fullPath, readFileSync(fullPath));
}

/**
 * Placeholder image paths (relative to assets directory)
 */
export const placeholders = {
  avatar: "placeholders/avatar.svg",
  photo: "placeholders/photo.svg",
  logo: "placeholders/logo.svg",
} as const;

/**
 * Get a placeholder image as a data URL
 */
export async function getPlaceholder(name: keyof typeof placeholders): Promise<string> {
  return loadImageAsDataUrl(resolve(ASSETS_DIR, placeholders[name]));
}

/**
 * Get a placeholder image as a data URL (synchronous)
 */
export function getPlaceholderSync(name: keyof typeof placeholders): string {
  return loadImageAsDataUrlSync(resolve(ASSETS_DIR, placeholders[name]));
}

/**
 * Load an image from a URL and convert it to a base64 data URL
 */
export async function loadImageFromUrl(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image: ${url}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const contentType = response.headers.get("content-type")?.split(";")[0]?.trim();
  const mimeType =
    detectType(buffer) ?? (contentType?.startsWith("image/") ? contentType : undefined);
  if (!mimeType) {
    throw new Error(`Not an image: ${url} (${contentType ?? "unknown type"})`);
  }
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}
