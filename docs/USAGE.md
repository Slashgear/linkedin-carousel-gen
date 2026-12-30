# Usage Guide

This guide covers how to create LinkedIn carousels using the slide components.

## Basic Structure

To set up a project, follow the [Quick Start](../README.md#quick-start). A carousel is an array of React components that get rendered to a PDF:

```tsx
import { writeFile } from "node:fs/promises";
import { renderSlidesToPdf, renderSlideToPng } from "@slashgear/linkedin-carousel-gen/render";
import { CoverSlide, CTASlide } from "@slashgear/linkedin-carousel-gen/slides";
import { darkTheme } from "@slashgear/linkedin-carousel-gen/theme";

const slides = [
  <CoverSlide theme={darkTheme} title="My Title" />,
  <CTASlide theme={darkTheme} title="Follow me!" ctaLabel="Link" ctaUrl="example.com" />,
];

// Generate PDF
const pdfBytes = await renderSlidesToPdf(slides, { lang: "en" });
await writeFile("carousel.pdf", pdfBytes);

// Generate individual PNG images (optional)
for (const [index, slide] of slides.entries()) {
  await writeFile(`slide-${index + 1}.png`, await renderSlideToPng(slide));
}
```

### Export options

The render functions take options as their second argument:

```tsx
// 1080x1350 slides
await renderSlidesToPdf(slides, { size: "portrait" });

// 2160x2160 images, compressed as JPEG
await renderSlidesToPdf(slides, { scale: 2, format: "jpeg", quality: 90 });

// Single images
await renderSlideToPng(slide, { scale: 2 });
await renderSlideToJpeg(slide, { scale: 2, quality: 90 });
```

| Option    | Default    | Description                                                                                   |
| --------- | ---------- | --------------------------------------------------------------------------------------------- |
| `size`    | `"square"` | `"square"` is 1080x1080px. `"portrait"` is 1080x1350px, and takes more room on phones         |
| `fill`    | `false`    | Adapts the size of the texts to the free space, see [Filling the slides](#filling-the-slides) |
| `scale`   | `1`        | Pixels per slide pixel. `2` gives sharper text on high-density screens                        |
| `format`  | `"png"`    | Images of the PDF: `"png"` (lossless) or `"jpeg"` (lighter with photos)                       |
| `quality` | `90`       | JPEG quality, from 1 to 100                                                                   |
| `fonts`   | `[]`       | Fonts to load in addition to Inter, see [Fonts](THEMES.md#fonts)                              |
| `title`   |            | Title of the PDF. By default, the first title of the slides                                   |
| `lang`    |            | Language of the PDF, such as `"en"`, see [Accessibility](#accessibility)                      |

The slides adapt to both sizes. All the slides of a PDF have the same one.

### Filling the slides

By default, the texts always have the size of the theme: a list of three points leaves a large empty space, above all in portrait. With `fill`, each slide adapts to its content:

```tsx
await renderSlidesToPdf(slides, { size: "portrait", fill: true });
```

![Four portrait slides without the option, then with it: the short lists take all the height, and the list of nine points is no longer cut](fill.jpg)

- **With little content**, the texts, icons and images are up to 1.75 times larger. The titles grow half as much, and the items of the lists take the space that is left.
- **With a lot of content**, everything shrinks, down to 0.8 times the usual size. If it still doesn't fit, you get the usual [warning](#warnings): split the slide in two.
- **The badge and the logo at the top, the footer and the margins** keep the same size on all the slides. The badge of a `CoverSlide` is a part of its content.

The size depends on the content, so it is not exactly the same from one slide to the next. Storybook doesn't show the effect of this option.

On your own layouts, put the part that adapts in a `SlideBody`, once per slide:

```tsx
import {
  Footer,
  KeyValueRow,
  Slide,
  SlideBody,
  Title,
} from "@slashgear/linkedin-carousel-gen/components";

<Slide theme={blueTheme}>
  <SlideBody>
    <Title theme={blueTheme}>In numbers</Title>
    <KeyValueRow theme={blueTheme} value="1,200" label="participants" />
    <KeyValueRow theme={blueTheme} value="60" label="talks" />
  </SlideBody>
  <Footer theme={blueTheme}>example.com</Footer>
</Slide>;
```

## Accessibility

The slides are images, but the PDF also contains their text. It is invisible, and people can read it with a screen reader, search it and copy it. Tags say what is a title, a list or an image, in the order of your JSX.

Two things depend on you:

```tsx
const described = [
  { slide: <CoverSlide title="Our meetup" backgroundImage={photo} />, alt: "A full lecture hall" },
  <ListSlide title="Program" items={items} />,
];

await renderSlidesToPdf(described, { lang: "en" });
```

- **`lang`** is the language of the texts. Without it, a screen reader can read them with the wrong accent.
- **`alt`** describes what the text of the slide doesn't say, such as a photo or a chart. Leave it out when the images are only decorative. Don't repeat the text: it is already read.

### On LinkedIn

The carousel viewer of LinkedIn [doesn't make good use of the tags and descriptions](https://intopia.digital/articles/navigating-the-accessibility-challenges-of-linkedin-carousels). They mostly help the people who download the PDF, or who get it another way. For everyone else, publish the text of the slides in the post or in its first comment:

```tsx
const text = await renderSlidesToText(slides);
console.log(text);
```

Each slide starts with its number, then its description between brackets and its text. Read it again before you publish: you may want to shorten it, as LinkedIn limits the length of posts and comments.

### Your own layouts

The components of the package have the right tags. In your own JSX, use the same HTML tags and attributes as on a web page:

| To get                                  | Write                                                           |
| --------------------------------------- | --------------------------------------------------------------- |
| A title                                 | `<h1>` to `<h6>`, or `role="heading"` with `aria-level`         |
| A list                                  | `<ul>` or `<ol>` with `<li>`, or `role="list"` and `"listitem"` |
| The description of an image             | `alt` on `<img>`. Images without `alt` are skipped              |
| Nothing, for a decoration such as a "★" | `aria-hidden`                                                   |
| Another text than the one displayed     | `aria-label`                                                    |

`<ul>` and `<ol>` have margins and markers by default. Remove them with `style={{ listStyle: "none", margin: 0, padding: 0 }}`.

The generated PDFs pass the automatic checks of [veraPDF](https://verapdf.org) for PDF/UA-1, the standard of accessible PDFs, when they have a title and a `lang`, except one: they don't declare that they conform. No tool can check that your descriptions and reading order make sense, so listen to your PDF with a screen reader before you claim it.

## Coloring Titles

Put the passages to color between asterisks, in `Title` and in the title of every slide:

```tsx
<Title theme={darkTheme}>{"Boost your *productivity* with *daily habits*"}</Title>
<ListSlide theme={darkTheme} title="The *essentials*" items={items} />
```

- The asterisks must surround whole words: `5 * 3 * 2` and `2*3*4` are left as they are.
- `Title` and `CoverSlide` also have a `highlight` prop, which colors the first occurrence of a text, even in the middle of a word. Asterisks are then displayed.
- `Title` uses the accent color of the theme, or `highlightColor` if you set it.

## Slide Components

### CoverSlide

The opening hook slide. Use it to grab attention.

```tsx
<CoverSlide
  title="Et si c'était VOUS sur scène ?"
  subtitle="Devenez speaker en 2026"
  badge="LyonJS"
  highlight="VOUS" // Word to highlight in accent color
  backgroundImage="data:image/..." // Optional background
  theme={darkTheme}
/>
```

### ProblemSlide

Present pain points your audience relates to.

```tsx
<ProblemSlide
  title="Les problèmes courants"
  badge="PROBLÈME"
  problems={[
    { text: "Pas assez de temps", icon: "⏰" },
    { text: "Documentation obsolète", icon: "📚" },
    { text: "Tests difficiles" }, // Default icon: ✗
  ]}
  theme={darkTheme}
/>
```

### SolutionSlide

Present your solutions with vertical or grid layout.

```tsx
<SolutionSlide
  title="La solution"
  badge="SOLUTION"
  layout="grid" // "vertical" or "grid"
  solutions={[
    { title: "Automatisation", description: "CI/CD robustes", icon: "⚡" },
    { title: "Documentation", description: "Docs as Code", icon: "📚" },
  ]}
  theme={darkTheme}
/>
```

### ListSlide

Numbered or bulleted lists.

```tsx
<ListSlide
  title="5 étapes pour réussir"
  badge="GUIDE"
  numbered={true} // false for bullets
  items={[{ text: "Définir les objectifs" }, { text: "Focus sur la valeur", highlight: "valeur" }]}
  theme={darkTheme}
/>
```

### QuoteSlide

Feature a memorable quote.

```tsx
<QuoteSlide
  quote="Le code est comme l'humour..."
  author="Cory House"
  role="Software Architect"
  avatarUrl="data:image/..." // Optional
  badge="CITATION"
  theme={darkTheme}
/>
```

### StatsSlide

Display impressive metrics.

```tsx
<StatsSlide
  title="Nos résultats"
  badge="STATS"
  layout="row" // "row" or "grid"
  stats={[
    { value: "50+", label: "Participants" },
    { value: "99.9%", label: "Uptime" },
  ]}
  theme={darkTheme}
/>
```

### ComparisonSlide

Before/after or VS comparisons.

```tsx
<ComparisonSlide
  title="La transformation"
  badge="AVANT/APRÈS"
  mode="before-after" // "before-after" or "vs"
  leftTitle="Avant"
  rightTitle="Après"
  leftItems={[{ text: "Déploiements manuels" }]}
  rightItems={[{ text: "CI/CD automatisé" }]}
  theme={darkTheme}
/>
```

### ProcessSlide

Show step-by-step processes.

```tsx
<ProcessSlide
  title="Notre processus"
  badge="MÉTHODE"
  steps={[
    { title: "Découverte", description: "Comprendre vos besoins" },
    { title: "Conception", description: "Définir l'architecture", icon: "🎨" },
    { title: "Livraison" },
  ]}
  theme={darkTheme}
/>
```

### ChecklistSlide

Interactive-looking checklists.

```tsx
<ChecklistSlide
  title="Le CFP c'est :"
  badge="CHECKLIST"
  items={[
    { text: "Ouvert toute l'année", highlight: "Ouvert", checked: true },
    { text: "Tous niveaux bienvenus", checked: true },
    { text: "Encore à faire", checked: false },
  ]}
  theme={darkTheme}
/>
```

### CTASlide

The call-to-action finale.

```tsx
<CTASlide
  title="Prêt à partager votre passion ?"
  subtitle="Soumettez votre talk"
  ctaLabel="Proposez votre sujet"
  ctaUrl="conference-hall.io"
  icon="🚀" // Optional large icon
  badge="GRATUIT"
  theme={darkTheme}
/>
```

### ImageTextSlide

Full-bleed image with text overlay.

```tsx
<ImageTextSlide
  title="Découvrez notre univers"
  subtitle="Une expérience unique"
  imageUrl="data:image/..."
  position="bottom" // "top", "center", "bottom"
  overlay={true} // Semi-transparent background for text
  badge="NOUVEAU"
  theme={darkTheme}
/>
```

### ProfileSlide

Author/speaker profile card.

```tsx
<ProfileSlide
  name="Jean Dupont"
  role="Senior Developer"
  bio="Passionné de JavaScript depuis 10 ans..."
  avatarUrl="data:image/..."
  badge="SPEAKER"
  socials={[
    { platform: "Twitter", handle: "@jeandupont" },
    { platform: "GitHub", handle: "jeandupont" },
  ]}
  theme={darkTheme}
/>
```

### CodeSlide

Code in a window, with colors. They don't depend on the language.

```tsx
<CodeSlide
  title="One option, *taller* slides"
  fileName="carousel.tsx"
  code={`const pdf = await renderSlidesToPdf(slides, {
  size: "portrait",
  fill: true,
});`}
  highlightedLines={[2, 3]}
  lineNumbers={false}
  caption="Two lines are enough to change the format."
  badge="CODE"
  theme={darkTheme}
/>
```

The size of the code depends on its longest line, from 20 to 34px. Below 60 characters per line and 12 lines, it is easy to read on a phone. Set `codeSize` to choose it. The text version of the carousel has the code without its indentation: publish the code itself next to your post if people need to copy it.

### ChartSlide

A few values to compare. For a single figure, prefer `StatsSlide`.

```tsx
<ChartSlide
  title="The build is *eight times* faster"
  layout="bars" // "bars" (horizontal) or "columns" (vertical, for dates)
  unit=" s"
  items={[
    { label: "Webpack", value: 48 },
    { label: "Rollup", value: 31 },
    { label: "Our new build", value: 6, highlighted: true },
  ]}
  source="Average of ten builds, on the same computer"
  theme={darkTheme}
/>
```

- The longest bar is the highest value, and the bars start from zero. Negative values are refused.
- With `highlighted`, the other bars become gray.
- `valueLabel` replaces the text of a value, such as `"1.2M"` for 1,200,000.

### BeforeAfterSlide

Two images to compare, such as photos or screenshots.

```tsx
import { loadImageAsDataUrl } from "@slashgear/linkedin-carousel-gen/images";

const before = await loadImageAsDataUrl("images/before.png");
const after = await loadImageAsDataUrl("images/after.png");

<BeforeAfterSlide
  title="The home page, *simplified*"
  beforeUrl={before}
  afterUrl={after}
  beforeAlt="A page with 18 boxes"
  afterAlt="A page with one title and one button"
  layout="row" // "row" (side by side) or "column" (for wide images)
  fit="cover" // "cover" crops the edges, "contain" shows the whole images
  imagePosition="top" // Part of the images to keep with "cover"
  theme={darkTheme}
/>;
```

`beforeLabel` and `afterLabel` replace "Before" and "After". The images are data URLs, see [Using Images](#using-images).

## Footer on All Slides

`withFooter` adds a logo, a text and the pagination at the bottom of every slide:

```tsx
import { withFooter } from "@slashgear/linkedin-carousel-gen/components";
import { renderSlidesToPdf } from "@slashgear/linkedin-carousel-gen/render";
import { CoverSlide, CTASlide } from "@slashgear/linkedin-carousel-gen/slides";

const slides = withFooter(
  [
    <CoverSlide title="My Title" />,
    <CTASlide title="Follow me!" ctaLabel="Website" ctaUrl="example.com" />,
  ],
  { text: "@my-handle", logoUrl: logo },
);

const pdf = await renderSlidesToPdf(slides);
```

- Each footer uses the theme of its slide.
- `pagination: false` hides the dots, and `logoSize` is 36 by default.
- A slide with `footer={null}` has no footer. To change it on one slide, set `footer` to a [`Footer`](#pagination-and-footer) or to any other element.
- Your own components receive the footer in their `footer` prop: display it at the end of the slide.
- Screen readers only read it on the first slide.

## Layout Components

These components from `@slashgear/linkedin-carousel-gen/components` go inside a `Slide`, for your own layouts. They all take a `theme` and a `style`, except `FadedImage`, which has no `theme`.

### Pagination and Footer

`Pagination` shows one dot per slide, with a longer one for the current slide. `Footer` puts a logo and a text on the left and the pagination on the right, at the bottom of the slide:

```tsx
<Slide theme={darkTheme}>
  <Title theme={darkTheme}>My title</Title>
  <Footer theme={darkTheme} logoUrl={logo} logoSize={36} current={2} total={5}>
    example.com
  </Footer>
</Slide>
```

The logo, the text and the pagination are optional. A slide doesn't know its position in the carousel. To avoid numbering the slides by hand, write them as components and number them all at once:

```tsx
type Position = { current: number; total: number };

const Intro = (position: Position) => (
  <Slide theme={darkTheme}>
    <Title theme={darkTheme}>Hello</Title>
    <Footer theme={darkTheme} {...position} />
  </Slide>
);

const slides = [Intro, KeyPoints, Contact].map((Page, index, pages) => (
  <Page current={index + 1} total={pages.length} />
));
```

### IconRow

An icon with a title and a description. Stack several of them to make a list:

```tsx
<IconRow theme={darkTheme} iconUrl={icon} title="Accessible" description="Everyone can take part" />
<IconRow theme={darkTheme} icon="★" title="Open" divider={false} />
```

- `iconUrl` is an image, as a data URL. `icon` is an emoji or a character.
- `iconSize` is 72 by default.
- `divider={false}` removes the line below the row, for the last one.

### KeyValueRow

A highlighted value with its text, for key figures or dates:

```tsx
<KeyValueRow theme={darkTheme} value="March 3" label="Tickets on sale" />
<KeyValueRow theme={darkTheme} value="May 12" label="Conference day" divider={false} />
```

The value is 240px wide, so that the labels are aligned. For longer or bigger values, set the same `valueStyle={{ width: 300, fontSize: 104 }}` on all the rows.

### FadedImage

An image behind the content of the slide, which fades into its background:

```tsx
<Slide theme={darkTheme} style={{ justifyContent: "flex-end" }}>
  <FadedImage imageUrl={photo} height="60%" fadeStart={40} />
  <Title theme={darkTheme}>My event</Title>
</Slide>
```

- `height` starts from the top of the slide. It is `"100%"` by default.
- `fadeStart` is the point where the image starts to fade, in % of its height. `100` disables the fade.
- To choose which part of the image is visible, use `style={{ objectPosition: "top" }}`.

## Using Images

Load images as data URLs, then pass them to the slides:

```tsx
import { loadImageAsDataUrl, loadImageFromUrl } from "@slashgear/linkedin-carousel-gen/images";

const photo = await loadImageAsDataUrl("images/me.png");
const logo = await loadImageFromUrl("https://example.com/logo.png");

<ProfileSlide name="Jane Doe" role="Developer" avatarUrl={photo} logoUrl={logo} />;
```

A relative path starts from the directory where you run the command.

PNG, JPEG, GIF and SVG images are displayed. Convert WebP and AVIF images first: a warning tells you when a slide has one.

Built-in placeholders are available:

```tsx
import { getPlaceholder } from "@slashgear/linkedin-carousel-gen/images";

const avatar = await getPlaceholder("avatar");
const photo = await getPlaceholder("photo");
const logo = await getPlaceholder("logo");
```

## Emojis

Emojis work in every text and `icon`. They are displayed with the [Twemoji](https://github.com/jdecked/twemoji) images, so they look different in Storybook, which uses the ones of your system. For the other characters that Inter doesn't have, such as Chinese or Japanese, [load a font](THEMES.md#fonts) that has them.

## Warnings

A slide has a fixed size: what doesn't fit is cut. The render functions then display a warning with the texts that are not entirely visible:

```
Slide 2 is too small for its content. Not entirely visible: "Point 9", "Point 10", "Point 11" and 1 more.
```

Shorten the texts, or split them into two slides. Texts with `aria-hidden` are not checked, so decorations can go over the edges.

## Limitations

Slides are drawn by [Satori](https://github.com/vercel/satori), not by a browser:

- Most common CSS properties work, but not all of them. The Satori documentation lists them.
- React hooks and context don't work: a slide only depends on its props.

## Carousel Tips

1. **Hook first** - Start with an attention-grabbing CoverSlide
2. **3-7 slides** - Keep it digestible
3. **End with CTA** - Always include a clear call-to-action
4. **Consistent theme** - Use one theme throughout
5. **Highlight keywords** - Use the `highlight` prop strategically
