import { lightTheme, type Theme } from "../../src/theme";

/** Cream paper, forest green and a serif font for the titles */
export const theme: Theme = {
  ...lightTheme,
  name: "pollinator-count",
  colors: {
    background: "#fbf6ea",
    surface: "#ffffff",
    accent: "#a83a6f",
    text: "#1f3527",
    textMuted: "#4f6355",
    border: "#d9d3bf",
  },
  typography: {
    ...lightTheme.typography,
    headingFontFamily: "Fraunces",
    fontSizeXl: 76,
    fontSizeLg: 60,
    fontSizeMd: 34,
    fontSizeSm: 28,
  },
};

const petals = [0, 72, 144, 216, 288]
  .map((angle) => `<ellipse cx="32" cy="16" rx="10" ry="14" transform="rotate(${angle} 32 32)"/>`)
  .join("");

export const logo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g fill="${theme.colors.accent}">${petals}</g><circle cx="32" cy="32" r="8" fill="#f2b632"/></svg>`,
)}`;
