# AGENTS.md

This file provides guidance to coding agents, such as Claude Code, Codex, Cursor or GitHub Copilot, when working with code in this repository. `CLAUDE.md` only imports it, for the versions of Claude Code that don't read `AGENTS.md`.

## Project Overview

Tool to generate LinkedIn carousel posts as PDFs. Built with React + Satori for declarative slide composition.

**Stack:** Bun + React + Satori + resvg + pdf-lib + Storybook

## Commands

```bash
bun install          # Install dependencies
bun run generate     # Generate carousel PDF from index.tsx
bun run storybook    # Start Storybook dev server
bun run build-storybook  # Build static Storybook
bun run test         # Run the tests in tests/
bun run test:update  # Update the images of tests/snapshots/, when a change of the slides is wanted
bun run test:package # Install the built package in an empty project, run it and the examples of the docs with Node and Bun
bun run build        # Build the npm package into dist/
bun run typecheck    # Type check with bun check
bun run lint         # Lint with bun lint
bun run format       # Format code with bun fmt
bun run format:check # Check formatting without writing
```

## Architecture

**Pipeline:** React components -> Satori (SVG) -> resvg (PNG) -> pdf-lib (PDF, with the text of the slides and tags)

### Core Files

- `src/lib/render.tsx` - Core rendering functions (`renderSlidesToPdf`, `renderSlidesToText`, `renderSlideToPng`, `renderSlideToJpeg`)
- `src/lib/content.ts` - Reads the texts, titles, lists and images of the slides, for the PDF tags and the text version
- `src/lib/locate.ts` - Finds where the words are on a slide
- `src/lib/overflow.ts` - Finds the texts that don't fit in a slide
- `src/lib/fill.ts` - Finds the scale of the content of a slide with the `fill` option
- `src/lib/outside.ts` - Removes what is far outside of a slide, because it makes resvg crash
- `src/lib/tagged-pdf.ts`, `src/lib/invisible-font.ts` - Invisible text and tags of the PDF
- `src/lib/images.ts` - Image loading utilities for Satori
- `src/lib/emoji.ts` - Emoji images (Twemoji)
- `src/cli.ts` - `npx` command that creates a project from `template/`. `template/AGENTS.md` is for the agents of this project: update it when a slide or an option changes
- `index.tsx` - Entry point, defines which slides to render

### Theme System

- `src/theme/types.ts` - Theme TypeScript interfaces
- `src/theme/tokens.ts` - Default typography, spacing, radii values
- `src/theme/presets/` - 7 built-in themes (dark, light, blue, green, red, purple, orange)
- `src/theme/index.ts` - Main exports

### Slide Components

- `src/slides/highlight.tsx` - Colors the `*passages*` of titles
- `src/slides/code.ts` - Splits a code into parts to color, for CodeSlide
- `src/slides/layout.tsx` - Background, header and footer that the generic slides share
- `src/slides/body.tsx` - `SlideBody`, the part of a slide that adapts with the `fill` option
- `src/slides/components.tsx` - Base components (Slide, Badge, Title, StatBox, CheckItem, CTABox, Pagination, Footer, IconRow, KeyValueRow, FadedImage) and `withFooter`
- `src/slides/generic/` - 15 generic slide components:
  - CoverSlide, ProblemSlide, SolutionSlide, ListSlide
  - QuoteSlide, StatsSlide, ComparisonSlide, ProcessSlide
  - ChecklistSlide, CTASlide, ImageTextSlide, ProfileSlide
  - CodeSlide, ChartSlide, BeforeAfterSlide

### Storybook

- `.storybook/` - Storybook configuration
- `src/stories/` - Component stories and documentation

### Assets

- `assets/fonts/` - Font files required by Satori: Inter, and JetBrains Mono for CodeSlide
- `assets/placeholders/` - Placeholder SVG images

## Creating Slides

Slides are React components using Satori-compatible CSS. Hooks and context don't work. Use semantic HTML and ARIA attributes (`aria-hidden` on decorations): they become the tags of the PDF. Use generic slides with themes:

```tsx
import { CoverSlide, ListSlide, CTASlide } from "./src/slides/generic";
import { blueTheme } from "./src/theme";

const slides = [
  <CoverSlide theme={blueTheme} title="My Title" badge="TIPS" />,
  <ListSlide theme={blueTheme} title="Key Points" items={[{ text: "First point" }]} />,
  <CTASlide theme={blueTheme} title="Follow me!" ctaLabel="Website" ctaUrl="example.com" />,
];
```

Or use base components for custom layouts:

```tsx
import { Slide, Title, Subtitle } from "./src/slides/components";
import { greenTheme } from "./src/theme";

<Slide theme={greenTheme}>
  <Title theme={greenTheme} highlight="keyword">
    Text with keyword
  </Title>
  <Subtitle theme={greenTheme}>Description</Subtitle>
</Slide>;
```

## Output

Generated PDFs and PNGs are stored in `out/`. Slides are 1080x1080px (LinkedIn carousel format), or 1080x1350px with the `size: "portrait"` option.

Use `renderSlidesToPdf(slides)` for PDF output and `renderSlideToPng(slide)` for individual PNG images.
