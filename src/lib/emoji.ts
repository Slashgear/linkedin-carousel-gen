import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

const EMOJI_DIR = dirname(createRequire(import.meta.url).resolve("@twemoji/svg/package.json"));

/** Load the Twemoji image of an emoji as a data URL, or null if there is none */
export async function loadEmoji(emoji: string): Promise<string | null> {
  const codes = Array.from(emoji, (char) => char.codePointAt(0)!.toString(16));
  // Most files are named without the variation selector, but not all of them
  const names = [codes, codes.filter((code) => code !== "fe0f")].map((name) => name.join("-"));

  for (const name of names) {
    try {
      const svg = await readFile(resolve(EMOJI_DIR, `${name}.svg`));
      return `data:image/svg+xml;base64,${svg.toString("base64")}`;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }

  return null;
}
