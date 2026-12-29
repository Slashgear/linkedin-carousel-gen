---
"@slashgear/linkedin-carousel-gen": minor
---

Display emojis, and find images in your own project

- Emojis are displayed with the [Twemoji](https://github.com/jdecked/twemoji) images, without a network call. They showed as "NO GLYPH" before. A warning is logged for the other characters that no loaded font has
- `loadImageAsDataUrl` and `loadImageAsDataUrlSync` look for relative paths in the current directory, then in the assets of the package as before
