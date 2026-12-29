---
"@slashgear/linkedin-carousel-gen": minor
---

Custom fonts, several colored passages in titles, and export options

- The render functions accept `fonts`, in addition to Inter. A warning is logged when a slide uses a font that isn't loaded
- Themes accept `typography.headingFontFamily`, for the titles and key figures
- `scale` sets the resolution of the images, and `renderSlidesToPdf` accepts `format: "jpeg"` and `quality` for lighter PDFs. `renderSlideToJpeg` is new
- Titles color the passages between asterisks: `Boost your *productivity*`. `Title` also accepts `highlightColor`
- **Rendering change:** a title no longer breaks around its `highlight`, so some titles can wrap differently. In `CoverSlide`, the spaces around the `highlight` are no longer lost
- **Rendering change:** titles that already had words between asterisks now show them in color, without the asterisks
