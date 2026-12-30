# Themes Guide

This guide explains how to use and customize themes.

## Built-in Themes

Seven themes are included out of the box:

```tsx
import {
  darkTheme, // Yellow accent on dark (default)
  lightTheme, // Blue accent on white
  blueTheme, // Bright blue accent on navy
  greenTheme, // Emerald accent on dark green
  redTheme, // Red accent on dark
  purpleTheme, // Violet accent on purple
  orangeTheme, // Orange accent on dark
} from "@slashgear/linkedin-carousel-gen/theme";
```

### Theme Preview

| Theme         | Background | Accent  | Best For           |
| ------------- | ---------- | ------- | ------------------ |
| `darkTheme`   | #1a1a1a    | #f5c518 | Tech, Professional |
| `lightTheme`  | #ffffff    | #2563eb | Corporate, Clean   |
| `blueTheme`   | #0f172a    | #3b82f6 | Tech, Trust        |
| `greenTheme`  | #022c22    | #10b981 | Eco, Growth        |
| `redTheme`    | #1c1917    | #ef4444 | Urgency, Energy    |
| `purpleTheme` | #1e1b4b    | #a855f7 | Creative, Premium  |
| `orangeTheme` | #1c1917    | #f97316 | Warm, Friendly     |

## Using Themes

Pass the theme prop to any slide component:

```tsx
import { CoverSlide } from "@slashgear/linkedin-carousel-gen/slides";
import { blueTheme } from "@slashgear/linkedin-carousel-gen/theme";

<CoverSlide theme={blueTheme} title="My Professional Title" badge="TIPS" />;
```

## Theme Structure

A theme is an object with the following structure:

```typescript
interface Theme {
  name: string;
  colors: {
    background: string; // Main background
    surface: string; // Cards, boxes
    accent: string; // Highlights, badges
    text: string; // Primary text
    textMuted: string; // Secondary text
    border: string; // Borders
  };
  typography: {
    fontFamily: string; // "Inter", see Fonts below
    headingFontFamily?: string; // Titles and key figures, fontFamily if not set
    fontSizeXl: number; // 64 - Titles
    fontSizeLg: number; // 48 - Large text
    fontSizeMd: number; // 32 - Body
    fontSizeSm: number; // 24 - Small text
  };
  spacing: {
    sm: number; // 16
    md: number; // 24
    lg: number; // 32
    xl: number; // 48
    slidePadding: number; // 60
  };
  radii: {
    sm: number; // 4
    md: number; // 8
    lg: number; // 16
  };
}
```

## Creating Custom Themes

### Option 1: Extend a preset

```tsx
import { darkTheme, type Theme } from "@slashgear/linkedin-carousel-gen/theme";

const myTheme: Theme = {
  ...darkTheme,
  name: "my-theme",
  colors: {
    ...darkTheme.colors,
    accent: "#ff6b6b", // Custom accent color
    border: "#ff6b6b",
  },
};
```

### Option 2: Create from scratch

```tsx
import { typography, spacing, radii, type Theme } from "@slashgear/linkedin-carousel-gen/theme";

const customTheme: Theme = {
  name: "custom",
  colors: {
    background: "#0d1117",
    surface: "#161b22",
    accent: "#58a6ff",
    text: "#c9d1d9",
    textMuted: "#8b949e",
    border: "#30363d",
  },
  // Reuse default tokens
  typography,
  spacing,
  radii,
};
```

### Option 3: Override typography/spacing

```tsx
import { darkTheme, type Theme } from "@slashgear/linkedin-carousel-gen/theme";

const compactTheme: Theme = {
  ...darkTheme,
  name: "compact",
  typography: {
    ...darkTheme.typography,
    fontSizeXl: 56, // Smaller titles
    fontSizeLg: 40,
  },
  spacing: {
    ...darkTheme.spacing,
    slidePadding: 40, // Less padding
  },
};
```

## Fonts

Only Inter (400 and 700) is included, with JetBrains Mono for the code of `CodeSlide`. To use another font, set it in the theme and pass its files to the render function, one per weight:

```tsx
import { readFile } from "node:fs/promises";
import { renderSlidesToPdf } from "@slashgear/linkedin-carousel-gen/render";
import { darkTheme, type Theme } from "@slashgear/linkedin-carousel-gen/theme";

const myTheme: Theme = {
  ...darkTheme,
  typography: { ...darkTheme.typography, fontFamily: "My Font" },
};

const pdf = await renderSlidesToPdf(slides, {
  fonts: [
    { name: "My Font", data: await readFile("fonts/MyFont-Regular.ttf"), weight: 400 },
    { name: "My Font", data: await readFile("fonts/MyFont-Bold.ttf"), weight: 700 },
  ],
});
```

- TTF, OTF, WOFF and WOFF2 files work. Variable fonts are rendered with their default weight only, so use static files.
- To use the font in titles and key figures only, set `headingFontFamily` in the theme instead of `fontFamily`.
- If a slide uses a font that isn't loaded, a warning is logged and another font is used.
- If you run Storybook from the repository, declare the font with `@font-face` in `.storybook/preview.css` to see it there.

## Default Theme

If no theme is passed, components use `darkTheme`:

```tsx
// These are equivalent:
const implicit = <CoverSlide title="Hello" />;
const explicit = <CoverSlide title="Hello" theme={darkTheme} />;
```

## Theme Context

Pass the `theme` prop to each slide and component. They don't read `ThemeProvider`, and React context doesn't work in PDF and PNG files: there, `ThemeProvider` has no effect and `useTheme` fails.

`ThemeProvider` and `useTheme` are only useful in the browser, for your own components in Storybook or in an application.

## Backward Compatibility

The legacy `colors` object is still exported for existing code:

```tsx
import { colors } from "@slashgear/linkedin-carousel-gen/components";
// colors === darkTheme.colors
```

## Tips

1. **Consistency** - Use one theme per carousel
2. **Contrast** - Ensure text is readable against backgrounds
3. **Accent sparingly** - Use accent color for emphasis, not everywhere
4. **Test in Storybook** - Preview themes in [Storybook](https://slashgear.github.io/linkedin-carousel-gen/)
