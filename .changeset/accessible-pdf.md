---
"@slashgear/linkedin-carousel-gen": minor
---

Accessible text in the PDFs, and a text version of the carousel

- The PDFs contain the text of the slides, invisible but available to screen readers, search and copy, with tags for the titles, lists and images. The slides look the same
- `renderSlidesToPdf` accepts `title` and `lang`, and a description per slide: `{ slide: <CoverSlide ... />, alt: "A full lecture hall" }`
- `renderSlidesToText` is new. It returns the text of the slides, to publish in the post or in a comment, because LinkedIn's viewer doesn't make good use of the tags
- The slides use semantic HTML. Logos and avatars no longer have an `alt`, which only said "Logo" or repeated the name
