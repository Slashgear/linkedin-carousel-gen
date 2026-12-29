---
"@slashgear/linkedin-carousel-gen": minor
---

Update dependencies, including Satori 0.19 to 0.67 and React 19.3

- Generic slides without a `backgroundImage` no longer crash when rendered to PDF or PNG
- The grid layouts of `SolutionSlide` and `StatsSlide` now render as two columns
- `Slide` now sets `boxSizing: "border-box"`, because Satori follows the CSS default (`content-box`). Custom slides that set a fixed or 100% size together with padding need it too
