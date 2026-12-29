import type { ReactNode } from "react";

// A passage between asterisks. "5 * 3 * 2" and "2*3*4" are left as they are:
// an asterisk only counts next to the passage, and not in the middle of a word.
const MARKED = /(?<![\p{L}\p{N}*])\*(?=\S)([^*]+)(?<=\S)\*(?![\p{L}\p{N}*])/u;

/**
 * Color the passages between *asterisks*, or only the first occurrence of
 * `highlight` if it is set
 */
export function highlightText(text: string, color: string, highlight?: string): ReactNode {
  // The odd parts are the ones to color
  let parts = [text];
  if (!highlight) {
    parts = text.split(MARKED);
  } else if (text.includes(highlight)) {
    const start = text.indexOf(highlight);
    parts = [text.slice(0, start), highlight, text.slice(start + highlight.length)];
  }

  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} style={{ color }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
