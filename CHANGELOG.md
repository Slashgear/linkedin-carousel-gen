# @slashgear/linkedin-carousel-gen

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
