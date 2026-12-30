# LinkedIn Carousel Generator

[![npm version](https://img.shields.io/npm/v/@slashgear/linkedin-carousel-gen?logo=npm)](https://www.npmjs.com/package/@slashgear/linkedin-carousel-gen)
[![npm downloads](https://img.shields.io/npm/dm/@slashgear/linkedin-carousel-gen?logo=npm)](https://www.npmjs.com/package/@slashgear/linkedin-carousel-gen)
[![Node.js](https://img.shields.io/node/v/@slashgear/linkedin-carousel-gen?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Bun](https://img.shields.io/badge/Bun-compatible-fbf0df?logo=bun&logoColor=white)](https://bun.sh)
[![CI](https://github.com/Slashgear/linkedin-carousel-gen/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Slashgear/linkedin-carousel-gen/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Storybook](https://img.shields.io/badge/Storybook-FF4785?logo=storybook&logoColor=white)](https://slashgear.github.io/linkedin-carousel-gen/)

Tool to generate LinkedIn carousel posts as PDFs. Built with TypeScript, Bun, React and Satori. Works with Node.js and Bun.

<p align="center">
  <img src="https://github.com/Slashgear/linkedin-carousel-gen/raw/main/examples/pollinator-count/preview.jpg" width="270" alt="Six slides with photos of insects, a cream background and a serif font" />
  <img src="https://github.com/Slashgear/linkedin-carousel-gen/raw/main/examples/cli-release/preview.jpg" width="270" alt="Six dark slides with code, a terminal and a bar chart" />
  <img src="https://github.com/Slashgear/linkedin-carousel-gen/raw/main/examples/film-festival/preview.jpg" width="270" alt="Six slides in bright colors, with huge titles and film reels" />
</p>

**[View Storybook Demo](https://slashgear.github.io/linkedin-carousel-gen/)** | **[Download Example PDFs](#examples)**

## Features

- **Theme System** - 7 built-in color themes (dark, light, blue, green, red, purple, orange)
- **15 Generic Slides** - Lists, quotes, code, charts, before/after images... for common carousel patterns
- **Storybook** - Visual documentation and component playground
- **PDF Export** - Square (1080x1080px) or portrait (1080x1350px) slides, with PNG or JPEG images at the resolution of your choice
- **Slides That Fill Their Space** - Optional: larger texts on short slides, smaller ones on full slides ([`fill`](docs/USAGE.md#filling-the-slides))
- **Accessible Text** - The PDF contains the text of the slides, your descriptions and tags for screen readers, and you can [export a text version](docs/USAGE.md#accessibility)
- **Custom Fonts** - Inter included, or [bring your own](docs/THEMES.md#fonts)

## Quick Start

You need [Node.js](https://nodejs.org) 24 or newer, or [Bun](https://bun.sh). For Node.js, prefer the active LTS version, currently 26.

**1. Create a project**

```bash
npx @slashgear/linkedin-carousel-gen@latest my-carousel         # Node.js
bunx --bun @slashgear/linkedin-carousel-gen@latest my-carousel  # Bun
```

It installs the package and generates a first `carousel.pdf`. The project has an `AGENTS.md`, so that coding agents such as Claude Code, Codex or Cursor know how to write slides.

**2. Change your slides in `carousel.tsx`**

```tsx
import { writeFile } from "node:fs/promises";
import { renderSlidesToPdf } from "@slashgear/linkedin-carousel-gen/render";
import { CoverSlide, CTASlide, ListSlide } from "@slashgear/linkedin-carousel-gen/slides";
import { blueTheme } from "@slashgear/linkedin-carousel-gen/theme";

const slides = [
  <CoverSlide theme={blueTheme} title="5 Tips for *Better* Code" badge="TIPS" />,
  <ListSlide
    theme={blueTheme}
    title="The essentials"
    items={[
      { text: "Write tests first" },
      { text: "Keep functions small" },
      { text: "Document your decisions" },
    ]}
  />,
  <CTASlide theme={blueTheme} title="Ready to start?" ctaLabel="Learn more" ctaUrl="example.com" />,
];

await writeFile("carousel.pdf", await renderSlidesToPdf(slides, { lang: "en" }));
```

**3. Generate the PDF again**

```bash
cd my-carousel
npm run generate  # or: bun run generate
```

Then create a post on LinkedIn and add `carousel.pdf` [as a document](https://www.linkedin.com/help/linkedin/answer/97459).

<details>
<summary>Add it to an existing project</summary>

```bash
npm install @slashgear/linkedin-carousel-gen react
npm install --save-dev tsx @types/node
```

The `package.json` needs `"type": "module"`, and the `tsconfig.json` needs these options:

```json
{
  "compilerOptions": {
    "module": "nodenext",
    "jsx": "react-jsx",
    "types": ["node"],
    "strict": true
  }
}
```

Then run your file with `npx tsx carousel.tsx`, or `bun carousel.tsx` with Bun, which doesn't need `tsx`.

</details>

**Next:** make it yours with [your colors, font, logo and photos](docs/YOUR_BRAND.md), or browse all the slides in [Storybook](https://slashgear.github.io/linkedin-carousel-gen/).

## Available Themes

| Theme         | Description                                  |
| ------------- | -------------------------------------------- |
| `darkTheme`   | Dark background with yellow accent (default) |
| `lightTheme`  | Light background with blue accent            |
| `blueTheme`   | Dark blue background with bright blue accent |
| `greenTheme`  | Dark green background with emerald accent    |
| `redTheme`    | Dark background with red accent              |
| `purpleTheme` | Dark purple background with violet accent    |
| `orangeTheme` | Dark background with orange accent           |

## Available Slides

| Slide             | Description                                     |
| ----------------- | ----------------------------------------------- |
| `CoverSlide`      | Hook/title slide with optional background image |
| `ProblemSlide`    | List of pain points with icons                  |
| `SolutionSlide`   | Features with vertical/grid layout              |
| `ListSlide`       | Numbered or bulleted list                       |
| `QuoteSlide`      | Citation with author avatar                     |
| `StatsSlide`      | Metrics in row or grid layout                   |
| `ComparisonSlide` | Before/after or VS comparison                   |
| `ProcessSlide`    | Steps with visual connectors                    |
| `ChecklistSlide`  | Styled checklist                                |
| `CTASlide`        | Call-to-action finale                           |
| `ImageTextSlide`  | Full image with text overlay                    |
| `ProfileSlide`    | Author profile card                             |

## Examples

The brands and figures of these carousels are fictional. Their code is in the `examples/` folder of the repository.

**With your own style**, composed with the base components:

| Example                                                  | What it shows                                                                                   | PDF                                                                                          |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [pollinator-count](examples/pollinator-count/slides.tsx) | Photos that fade into the background, a serif font, a logo, and descriptions for screen readers | [Download](https://slashgear.github.io/linkedin-carousel-gen/downloads/pollinator-count.pdf) |
| [cli-release](examples/cli-release/slides.tsx)           | A monospaced font, code with its changes, a terminal and a bar chart, without any image file    | [Download](https://slashgear.github.io/linkedin-carousel-gen/downloads/cli-release.pdf)      |
| [film-festival](examples/film-festival/slides.tsx)       | Huge titles, geometric shapes and different colors on each slide                                | [Download](https://slashgear.github.io/linkedin-carousel-gen/downloads/film-festival.pdf)    |

**In a few lines**, with the ready-made slides:

| Example                                              | Description                                | PDF                                                                                        |
| ---------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------ |
| [tips-carousel](examples/tips-carousel/slides.tsx)   | Tips or guide, with the blue theme         | [Download](https://slashgear.github.io/linkedin-carousel-gen/downloads/tips-carousel.pdf)  |
| [product-launch](examples/product-launch/slides.tsx) | Product announcement, with the green theme | [Download](https://slashgear.github.io/linkedin-carousel-gen/downloads/product-launch.pdf) |
| [event-promo](examples/event-promo/slides.tsx)       | Event promotion, with the purple theme     | [Download](https://slashgear.github.io/linkedin-carousel-gen/downloads/event-promo.pdf)    |

<p align="center">
  <img src="https://github.com/Slashgear/linkedin-carousel-gen/raw/main/examples/tips-carousel/preview.jpg" width="800" alt="Four blue slides: cover, list, checklist and call to action" />
</p>

## Base Components API

For custom layouts, use the base components from `@slashgear/linkedin-carousel-gen/components`:

| Component     | Props                                                                                   | Description                                        |
| ------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `Slide`       | `theme`, `style`, `children`                                                            | Base container, as big as the slide                |
| `Badge`       | `theme`, `style`, `children`                                                            | Colored label/tag                                  |
| `Title`       | `theme`, `style`, `children`, `highlight?`, `highlightColor?`                           | Main heading, with `*passages*` to color           |
| `Subtitle`    | `theme`, `style`, `children`                                                            | Secondary text                                     |
| `StatBox`     | `theme`, `style`, `value`, `label`                                                      | Metric display box                                 |
| `CheckItem`   | `theme`, `children`, `highlight?`                                                       | Checklist item with checkmark                      |
| `CTABox`      | `theme`, `style`, `title`, `url`                                                        | Call-to-action box                                 |
| `Pagination`  | `theme`, `style`, `current`, `total`                                                    | Progress dots                                      |
| `Footer`      | `theme`, `style`, `children?`, `logoUrl?`, `logoSize?`, `current?`, `total?`            | Logo, text and pagination at the bottom of a slide |
| `withFooter`  | `slides`, `{ text?, logoUrl?, logoSize?, pagination? }`                                 | Function that adds a `Footer` to all the slides    |
| `IconRow`     | `theme`, `style`, `title`, `description?`, `icon?`, `iconUrl?`, `iconSize?`, `divider?` | Icon with a title and a description                |
| `KeyValueRow` | `theme`, `style`, `value`, `label`, `valueStyle?`, `divider?`                           | Key figure or date with its text                   |
| `FadedImage`  | `style`, `imageUrl`, `height?`, `fadeStart?`                                            | Image that fades into the background               |

Example:

```tsx
import { Slide, Title, Badge, CheckItem } from "@slashgear/linkedin-carousel-gen/components";
import { purpleTheme } from "@slashgear/linkedin-carousel-gen/theme";

<Slide theme={purpleTheme}>
  <Badge theme={purpleTheme}>PRO TIP</Badge>
  <Title theme={purpleTheme} highlight="faster">
    Ship code faster
  </Title>
  <CheckItem theme={purpleTheme} highlight="tests">
    Write tests first
  </CheckItem>
</Slide>;
```

See [Layout Components](docs/USAGE.md#layout-components) for the footer, rows and faded image.

Export with a higher resolution, lighter images or other fonts with the [options of the render functions](docs/USAGE.md#export-options).

## Accessibility

Each page of the PDF is an image, with the text of the slide above it: invisible, but available to screen readers, search and copy. LinkedIn's carousel viewer doesn't make good use of it, so publish a text version too. See [Accessibility](docs/USAGE.md#accessibility).

## Documentation

- [Storybook](https://slashgear.github.io/linkedin-carousel-gen/) - Every slide and component, with its props
- [Your Brand from A to Z](docs/YOUR_BRAND.md) - Colors, font, logo, photos, export and publication
- [Usage Guide](docs/USAGE.md) - Slides, export options, accessibility and images
- [Themes Guide](docs/THEMES.md) - Theme customization and fonts

## Working on This Repository

Requires [Bun](https://bun.sh) 1.5 or newer (run `bun upgrade` to update).

```bash
bun install          # Install dependencies
bun run storybook    # Start Storybook on http://localhost:6006
bun run generate     # Generate the carousel of index.tsx in out/
bun run examples/tips-carousel/index.tsx  # Generate an example in out/
```

In the repository, slides import from `./src/...` instead of the package. See [Contributing](CONTRIBUTING.md) for the other commands and how to add slides.

**Stack:** TypeScript, Bun, React, [Satori](https://github.com/vercel/satori) (React to SVG), resvg (SVG to PNG), pdf-lib (PDF) and Storybook.

## License

MIT. Emojis are images from [Twemoji](https://github.com/jdecked/twemoji), licensed under [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/). The code uses a part of [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono). This font and the ones of the examples are under the SIL Open Font License, and their photos in the [public domain](examples/pollinator-count/photos/CREDITS.md).
