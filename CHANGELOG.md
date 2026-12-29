# @slashgear/linkedin-carousel-gen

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
