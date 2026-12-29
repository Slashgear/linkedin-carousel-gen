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

function toDataUrl(path: string, buffer: Buffer): string {
  const ext = path.split(".").pop()?.toLowerCase();
  const mimeType = MIME_TYPES[ext || ""] || "application/octet-stream";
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

  const buffer = await response.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");

  const contentType = response.headers.get("content-type") || "image/png";
  return `data:${contentType};base64,${base64}`;
}
