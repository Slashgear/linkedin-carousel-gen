# LinkedIn carousel

This project generates a carousel for LinkedIn, as a PDF, with [@slashgear/linkedin-carousel-gen](https://github.com/Slashgear/linkedin-carousel-gen).

- `carousel.tsx`: the slides. This is the file to change.
- `npm run generate`: writes `carousel.pdf`. Run it after each change.

## Slides

Import them from `@slashgear/linkedin-carousel-gen/slides`:

| Slide              | Use it to                                                |
| ------------------ | -------------------------------------------------------- |
| `CoverSlide`       | Open the carousel with a promise                         |
| `ProblemSlide`     | Start from a problem the readers know                    |
| `SolutionSlide`    | Present an answer or features, in a list or a grid       |
| `ListSlide`        | Give tips or takeaways                                   |
| `ProcessSlide`     | Show steps in order                                      |
| `ChecklistSlide`   | Show what is included or done                            |
| `CodeSlide`        | Explain a piece of code, up to 12 lines of 60 characters |
| `ComparisonSlide`  | Compare two sides, with texts                            |
| `BeforeAfterSlide` | Compare two images                                       |
| `StatsSlide`       | Prove something with two to four figures                 |
| `ChartSlide`       | Compare three to six values with bars                    |
| `QuoteSlide`       | Let someone else say it                                  |
| `ImageTextSlide`   | Give atmosphere, with a photo on the whole slide         |
| `ProfileSlide`     | Introduce a person                                       |
| `CTASlide`         | End with one action                                      |

The props and their descriptions are in `node_modules/@slashgear/linkedin-carousel-gen/dist/slides/generic/*.d.ts`. Read them instead of guessing the names.

- In titles, `*asterisks*` color a passage.
- `theme` sets the colors. The package has these ones: `darkTheme`, `lightTheme`, `blueTheme`, `greenTheme`, `redTheme`, `purpleTheme` and `orangeTheme`. Use the same one on all the slides. Import them from `@slashgear/linkedin-carousel-gen/theme`.
- `withFooter(slides, { text: "@handle" })`, from `@slashgear/linkedin-carousel-gen/components`, adds a footer and the pagination to all the slides.
- For a custom layout, use `Slide`, `SlideBody`, `Title`, `Subtitle`, `IconRow` and the other components of the same import.

## Images

Slides take images as data URLs. Load a file with `await loadImageAsDataUrl("photo.jpg")`, from `@slashgear/linkedin-carousel-gen/images`. PNG, JPEG, GIF and SVG work. Convert WebP and AVIF images first.

## Options

The second argument of `renderSlidesToPdf`:

- `size: "portrait"`: 1080x1350px instead of 1080x1080px. It takes more room on phones.
- `fill: true`: larger texts on short slides, smaller ones on full slides.
- `lang: "en"`: the language of the texts, for screen readers. Always set it.
- `format: "jpeg"`: a lighter file when the slides have photos.
- `fonts`: the files of a font other than Inter.

## Rules

- Slides are drawn by Satori, not by a browser. React hooks and context don't work, and some CSS properties are not supported. An element with several children needs `display: "flex"`.
- Fix all the warnings of the command. "Too small for its content" means that a text is cut: shorten it, or split the slide in two.
- Look at the result. `renderSlideToPng(slide)`, from `@slashgear/linkedin-carousel-gen/render`, gives an image of a slide.
- One idea per slide, and three to seven slides. The texts are read on a phone: keep them short.
- Don't invent figures, quotes or sources.
- When an image says something that the text doesn't, describe it: `{ slide: <CoverSlide ... />, alt: "A full lecture hall" }` in the list of slides.

[Full documentation](https://github.com/Slashgear/linkedin-carousel-gen/blob/main/docs/USAGE.md)
