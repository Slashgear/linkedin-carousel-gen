import { darkTheme, type Theme } from "../../src/theme";

const ink = "#17130f";
const paper = "#fff4e0";

/** Each slide has its own colors: the font and the shapes keep them together */
const poster = (name: string, background: string, text: string, accent: string): Theme => ({
  ...darkTheme,
  name: `film-festival-${name}`,
  colors: { background, surface: background, accent, text, textMuted: text, border: text },
  typography: {
    ...darkTheme.typography,
    headingFontFamily: "Archivo Black",
    fontSizeXl: 112,
    fontSizeLg: 60,
    fontSizeMd: 36,
    fontSizeSm: 30,
  },
});

export const tomato = poster("tomato", "#f2542d", ink, paper);
export const cobalt = poster("cobalt", "#2438c9", paper, "#ffc531");
export const mustard = poster("mustard", "#ffc531", ink, "#b32a0c");
export const green = poster("green", "#0b5c48", paper, "#ffb3cf");
export const pink = poster("pink", "#ffb3cf", ink, "#2438c9");
export const night = poster("night", ink, paper, "#ff7a55");
