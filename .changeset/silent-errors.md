---
"@slashgear/linkedin-carousel-gen": minor
---

Warn when a part of a slide is missing from the PDF

- A warning names the texts that don't fit in their slide
- A warning is logged for the images that can't be displayed, such as WebP and AVIF. Their place stayed empty
- `loadImageFromUrl` rejects when the URL doesn't return an image, such as a login page
- The type of an image comes from its content, so an image with a wrong extension or content type is displayed
