# Your Brand from A to Z

This guide starts from the project of the [Quick Start](../README.md#quick-start) and ends with a carousel in your colors, published on LinkedIn.

## 1. Gather Your Files

Put them next to `carousel.tsx`:

```
my-carousel/
├── brand.ts
├── carousel.tsx
├── fonts/
│   ├── MyFont-Regular.ttf
│   └── MyFont-Bold.ttf
└── images/
    ├── logo.svg
    └── photo.jpg
```

- **Logo:** an SVG stays sharp at any size. A PNG works too, if it is at least twice as high as it is displayed. Choose a version that is readable on your background color.
- **Font:** one static file per weight, regular and bold. On Google Fonts, they are in the `static` folder of the download. Skip it to keep Inter.
- **Photo:** at least 1080px wide, or 2160px if you export with `scale: 2`.

## 2. Describe Your Brand

Everything about your brand goes in `brand.ts`, so that all your carousels can use it:

```tsx
import { readFile } from "node:fs/promises";
import { loadImageAsDataUrl } from "@slashgear/linkedin-carousel-gen/images";
import { darkTheme, type Theme } from "@slashgear/linkedin-carousel-gen/theme";

export const theme: Theme = {
  ...darkTheme,
  name: "my-brand",
  colors: {
    background: "#12263a",
    surface: "#1c3650", // Cards
    accent: "#ffb27a", // Badges, key figures and colored words
    text: "#ffffff",
    textMuted: "#b8c7d6", // Descriptions
    border: "#34506c", // Borders and lines between rows
  },
  typography: {
    ...darkTheme.typography,
    headingFontFamily: "My Font", // Titles and key figures. The other texts keep Inter
  },
};

export const fonts = [
  { name: "My Font", data: await readFile("fonts/MyFont-Regular.ttf"), weight: 400 as const },
  { name: "My Font", data: await readFile("fonts/MyFont-Bold.ttf"), weight: 700 as const },
];

export const logo = await loadImageAsDataUrl("images/logo.svg");
export const photo = await loadImageAsDataUrl("images/photo.jpg");
```

Two things to check when you choose the colors:

- The text of badges is always black, so the accent color must be light enough.
- `text` and `textMuted` must be readable on `background` and on `surface`. A contrast checker helps.

To use your font everywhere, set `fontFamily` instead of `headingFontFamily`.

## 3. Compose the Slides

In `carousel.tsx`, write each slide as a component. They get their position, so that the footer can show the progress:

```tsx
import { writeFile } from "node:fs/promises";
import {
  Badge,
  FadedImage,
  Footer,
  IconRow,
  Slide,
  Title,
} from "@slashgear/linkedin-carousel-gen/components";
import { renderSlidesToPdf, renderSlidesToText } from "@slashgear/linkedin-carousel-gen/render";
import { fonts, logo, photo, theme } from "./brand.js";

type Position = { current: number; total: number };

const Cover = () => (
  <Slide theme={theme} style={{ justifyContent: "flex-end" }}>
    <FadedImage imageUrl={photo} height="65%" />
    <div style={{ display: "flex", marginBottom: 32 }}>
      <Badge theme={theme}>MEETUP</Badge>
    </div>
    <Title theme={theme}>{"An evening to *share* what we *learned*"}</Title>
  </Slide>
);

const Reasons = (position: Position) => (
  <Slide theme={theme}>
    <Title theme={theme} style={{ marginBottom: 32 }}>
      {"Three *reasons* to come"}
    </Title>
    <IconRow theme={theme} icon="🎤" title="Short talks" description="15 minutes each" />
    <IconRow theme={theme} icon="🤝" title="Friendly people" description="Come as you are" />
    <IconRow theme={theme} icon="🍕" title="Free pizza" divider={false} />
    <Footer theme={theme} logoUrl={logo} {...position} />
  </Slide>
);

const Join = (position: Position) => (
  <Slide theme={theme}>
    <Title theme={theme} style={{ marginBottom: 32 }}>
      {"See you *on May 12*"}
    </Title>
    <div style={{ display: "flex" }}>
      <Badge theme={theme} style={{ fontSize: 40, padding: "20px 40px" }}>
        example.com
      </Badge>
    </div>
    <Footer theme={theme} logoUrl={logo} {...position} />
  </Slide>
);

const slides = [Cover, Reasons, Join].map((Page, index, pages) => (
  <Page current={index + 1} total={pages.length} />
));

const pdf = await renderSlidesToPdf(slides, { fonts, scale: 2, format: "jpeg", lang: "en" });
await writeFile("carousel.pdf", pdf);
await writeFile("carousel.txt", await renderSlidesToText(slides));
```

The ready-made slides, such as `ListSlide` or `QuoteSlide`, take the same `theme`: mix them with your own. They have a `logoUrl` prop too, which puts the logo at the top.

## 4. Export

Generate the PDF with the same command as in the Quick Start, then look at it before you publish:

- **Sharpness and size:** `scale: 2` keeps texts sharp when people zoom in. With photos, `format: "jpeg"` makes the file much lighter. Without photos, the default `"png"` is often lighter and always lossless.
- **Warnings:** if the command says that a font isn't loaded, its `name` is not the same in `fonts` and in the theme.
- **Readability:** most people read on their phone. If you can't read a slide in a window as wide as a phone, make the text bigger or shorter.

## 5. Publish on LinkedIn

1. Create a post, and choose to add a document.
2. Upload `carousel.pdf` and give it a title: LinkedIn displays it with the carousel.
3. Write the text of the post. Links in the PDF are only images: put the one you want people to open in the text, or in a comment.
4. Paste the text of the slides, from `carousel.txt`, in the post or in its first comment: screen readers have trouble with LinkedIn carousels. To describe your photos, see [Accessibility](USAGE.md#accessibility).
5. Check the preview, then publish.

The [LinkedIn help](https://www.linkedin.com/help/linkedin/answer/97459) has the current steps and limits for documents.
