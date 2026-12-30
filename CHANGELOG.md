# @slashgear/linkedin-carousel-gen

## 1.5.0

### Minor Changes

- 731313f: The projects created with `npx @slashgear/linkedin-carousel-gen@latest` have an `AGENTS.md`, which explains to coding agents how to write slides

## 1.4.0

### Minor Changes

- bcdfc4d: Add the `fill` option: the texts are larger on a slide with little content, and smaller on a full one. It is off by default. `SlideBody` makes it work on custom layouts
- 71786c9: Three new slides: `CodeSlide` (code with colors), `ChartSlide` (horizontal or vertical bars) and `BeforeAfterSlide` (two images to compare)

### Patch Changes

- 11ceba3: Very long content no longer stops the generation with an error of resvg. The slide is generated, with the usual warning about the texts that are cut
- c2b2a66: Recommend `npx @slashgear/linkedin-carousel-gen@latest`: without `@latest`, npx picks an old version without the command when Node is older than 24

## 1.3.0

### Minor Changes

- 7ee6250: Accessible text in the PDFs, and a text version of the carousel
  
  - The PDFs contain the text of the slides, invisible but available to screen readers, search and copy, with tags for the titles, lists and images. The slides look the same
  - `renderSlidesToPdf` accepts `title` and `lang`, and a description per slide: `{ slide: <CoverSlide ... />, alt: "A full lecture hall" }`
  - `renderSlidesToText` is new. It returns the text of the slides, to publish in the post or in a comment, because LinkedIn's viewer doesn't make good use of the tags
  - The slides use semantic HTML. Logos and avatars no longer have an `alt`, which only said "Logo" or repeated the name
- 506ba5c: Create a project with one command: `npx @slashgear/linkedin-carousel-gen my-carousel`. It installs the package and generates a first PDF
- e7fdd3b: Display emojis, and find images in your own project
  
  - Emojis are displayed with the [Twemoji](https://github.com/jdecked/twemoji) images, without a network call. They showed as "NO GLYPH" before. A warning is logged for the other characters that no loaded font has
  - `loadImageAsDataUrl` and `loadImageAsDataUrlSync` look for relative paths in the current directory, then in the assets of the package as before
- 0deb64d: Add a footer to the ready-made slides
  
  - `withFooter(slides, { text, logoUrl })` adds a logo, a text and the pagination to all the slides
  - Every ready-made slide has a `footer` prop, for another content or for no footer
- e1d8d33: **Node.js 24 is now the minimum version.** Node.js 20 is no longer maintained, and Node.js 22 only until April 2027. Node.js 26, the active LTS version, is recommended
- 57b82b9: Add the `size` option, to render portrait slides of 1080x1350 pixels: `renderSlidesToPdf(slides, { size: "portrait" })`. Slides are still square by default
- fde6d15: Warn when a part of a slide is missing from the PDF
  
  - A warning names the texts that don't fit in their slide
  - A warning is logged for the images that can't be displayed, such as WebP and AVIF. Their place stayed empty
  - `loadImageFromUrl` rejects when the URL doesn't return an image, such as a login page
  - The type of an image comes from its content, so an image with a wrong extension or content type is displayed

### Patch Changes

- 8ae53c8: `CoverSlide` and `ImageTextSlide` are readable with `lightTheme` and the other themes with a dark text: the band behind the text is now light. Themes with a light text don't change
- 87bad55: `renderSlidesToPdf` draws 4 slides at a time, on several processor cores
- 3bc9d09: The cards of `SolutionSlide` no longer touch the right edge of the slide. **This changes the carousels that use it:** the cards are narrower, so a long description can take one more line

## 1.2.0

### Minor Changes

- fa40b04: Custom fonts, several colored passages in titles, and export options
  
  - The render functions accept `fonts`, in addition to Inter. A warning is logged when a slide uses a font that isn't loaded
  - Themes accept `typography.headingFontFamily`, for the titles and key figures
  - `scale` sets the resolution of the images, and `renderSlidesToPdf` accepts `format: "jpeg"` and `quality` for lighter PDFs. `renderSlideToJpeg` is new
  - Titles color the passages between asterisks: `Boost your *productivity*`. `Title` also accepts `highlightColor`
  - **Rendering change:** a title no longer breaks around its `highlight`, so some titles can wrap differently. In `CoverSlide`, the spaces around the `highlight` are no longer lost
  - **Rendering change:** titles that already had words between asterisks now show them in color, without the asterisks
- 4bcbd38: New base components for custom layouts: `Pagination`, `Footer`, `IconRow`, `KeyValueRow` and `FadedImage`

## 1.1.0

### Minor Changes

- 4f79b83: Support Node.js 20.11 and newer, in addition to Bun
  
  - The package now contains compiled JavaScript and type declarations instead of TypeScript sources
  - The package no longer includes the Storybook stories and the WOFF2 fonts
  - The package is now published on npm instead of GitHub Packages

## 1.0.0

### Major Changes

- ac0ba58: First stable release
  
  - Projects that install the package can now render slides: the fonts are loaded from the package instead of the current folder

## 0.2.0

### Minor Changes

- 59fd2d2: Update dependencies, including Satori 0.19 to 0.67 and React 19.3
  
  - Generic slides without a `backgroundImage` no longer crash when rendered to PDF or PNG
  - The grid layouts of `SolutionSlide` and `StatsSlide` now render as two columns
  - `Slide` now sets `boxSizing: "border-box"`, because Satori follows the CSS default (`content-box`). Custom slides that set a fixed or 100% size together with padding need it too

## 0.1.1

### Patch Changes

- 66a47fe: Use .prettierignore instead of .oxfmtignore to ignore CHANGELOG.md in formatter

## 0.1.0

### Minor Changes

- 25f6725: Setup GitHub Packages publishing with automated releases via Changesets

  - Configure package for npm publishing with scoped name `@slashgear/linkedin-carousel-gen`
  - Add module exports for `./render`, `./images`, `./components`, `./slides`, `./theme`
  - Add release workflow with automatic changelog generation
  - Document release process in CONTRIBUTING.md
