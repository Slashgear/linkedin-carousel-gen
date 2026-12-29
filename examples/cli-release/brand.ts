import { darkTheme, type Theme } from "../../src/theme";

/** A terminal: monospaced everywhere, almost black, with a mint accent */
export const theme: Theme = {
  ...darkTheme,
  name: "cli-release",
  colors: {
    background: "#0d1117",
    surface: "#161c26",
    accent: "#5eead4",
    text: "#e8edf4",
    textMuted: "#9aa7b8",
    border: "#2b3544",
  },
  typography: {
    ...darkTheme.typography,
    fontFamily: "JetBrains Mono",
    fontSizeXl: 68,
    fontSizeMd: 34,
    fontSizeSm: 27,
  },
};

/** Colors of the code */
export const syntax = {
  keyword: "#c4a7ff",
  string: "#ffcf7d",
  added: "#7ee2a8",
  removed: "#ff9b9b",
};

export const logo = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${theme.colors.accent}"/><path d="M18 18l14 14-14 14M36 46h12" fill="none" stroke="${theme.colors.background}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
)}`;
