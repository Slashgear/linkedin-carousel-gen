import { describe, expect, test } from "bun:test";
import { PDFDocument, PDFHexString, PDFName } from "pdf-lib";
import type { ReactNode } from "react";
import { readSlide, type TextBlock } from "../src/lib/content";
import { getPlaceholderSync } from "../src/lib/images";
import { placeText, type PlacedText } from "../src/lib/locate";
import {
  renderSlidesToPdf,
  renderSlidesToText,
  type CarouselSlide,
  type PdfOptions,
} from "../src/lib/render";
import { CheckItem, Footer, IconRow, Slide, Title } from "../src/slides/components";
import {
  ChecklistSlide,
  ComparisonSlide,
  CoverSlide,
  ListSlide,
  ProcessSlide,
  QuoteSlide,
} from "../src/slides/generic";
import { readTags, type Tag } from "./pdf";

const photo = getPlaceholderSync("photo");

const render = async (slides: CarouselSlide[], options?: PdfOptions) =>
  PDFDocument.load(await renderSlidesToPdf(slides, options), { updateMetadata: false });

/** Tags of a carousel with one slide */
async function tagsOf(slide: CarouselSlide): Promise<Tag[]> {
  const [[, sections]] = readTags(await render([slide])) as [[string, Tag[]]];
  return sections[0]![1] as Tag[];
}

describe("tags of the PDF", () => {
  test("have one section per slide", async () => {
    const pdf = await render([<CoverSlide title="One" />, <CoverSlide title="Two" />]);

    expect(readTags(pdf)).toEqual([
      [
        "Document",
        [
          ["Sect", [["H1", "One"]]],
          ["Sect", [["H1", "Two"]]],
        ],
      ],
    ]);
  });

  test("contain the text of the slide, without the asterisks of the titles", async () => {
    const slide = (
      <CoverSlide title="A *great* title, isn't it?" subtitle="Été & <co>" badge="TIPS" />
    );

    expect(await tagsOf(slide)).toEqual([
      ["P", "TIPS"],
      ["H1", "A great title, isn't it?"],
      ["P", "Été & <co>"],
    ]);
  });

  test("contain the characters that the fonts don't have", async () => {
    expect(await tagsOf(<Slide>Launch 🚀 in 🇫🇷 today</Slide>)).toEqual([
      ["P", "Launch 🚀 in 🇫🇷 today"],
    ]);
    expect(await tagsOf(<Slide>🚀</Slide>)).toEqual([["P", "🚀"]]);
  });

  test("keep the original case of the texts in capitals", async () => {
    const slide = <p style={{ textTransform: "uppercase" }}>Learn more</p>;

    expect(await tagsOf(slide)).toEqual([["P", "Learn more"]]);
  });

  test("describe lists, with the numbers of the items", async () => {
    const items = [{ text: "Write tests", highlight: "tests" }, { text: "Rest" }];
    const item = (text: string): Tag => ["LBody", [["P", text]]];

    expect(await tagsOf(<ListSlide title="List" items={items} numbered />)).toEqual([
      ["H1", "List"],
      [
        "L",
        [
          ["LI", [["Lbl", "1."], item("Write tests")]],
          ["LI", [["Lbl", "2."], item("Rest")]],
        ],
      ],
    ]);
    expect(await tagsOf(<ListSlide title="List" items={items} numbered={false} />)).toEqual([
      ["H1", "List"],
      [
        "L",
        [
          ["LI", [item("Write tests")]],
          ["LI", [item("Rest")]],
        ],
      ],
    ]);
  });

  test("don't skip a level of heading", async () => {
    const slide = (
      <Slide>
        <h2>Two</h2>
        <h6>Six</h6>
        <h1>One</h1>
      </Slide>
    );

    expect(await tagsOf(slide)).toEqual([
      ["H1", "Two"],
      ["H2", "Six"],
      ["H1", "One"],
    ]);
  });

  test("describe images with an alt, and skip the other ones", async () => {
    const slide = (
      <Slide>
        <img src={photo} width={200} height={200} alt="A beach" />
        <img src={photo} width={200} height={200} alt="" />
        <img src={photo} width={200} height={200} />
      </Slide>
    );

    expect(await tagsOf(slide)).toEqual([["Figure", "A beach"]]);
  });

  test("start with the description of the slide", async () => {
    const slide = { slide: <CoverSlide title="Title" />, alt: "A crowded room" };

    expect(await tagsOf(slide)).toEqual([
      ["Figure", "A crowded room"],
      ["H1", "Title"],
    ]);
  });

  test("follow the ARIA attributes", async () => {
    const slide = (
      <Slide>
        <div role="heading" aria-level={1} aria-label="Hello world">
          H e l l o
        </div>
        <div aria-hidden>★</div>
        <div role="list">
          <div role="listitem">Item</div>
        </div>
      </Slide>
    );

    expect(await tagsOf(slide)).toEqual([
      ["H1", "Hello world"],
      ["L", [["LI", [["LBody", [["P", "Item"]]]]]]],
    ]);
  });

  test("skip the decorations of the components", async () => {
    const slide = (
      <Slide>
        <Title>Title</Title>
        <CheckItem>Done</CheckItem>
        <IconRow icon="★" title="Open" />
        <Footer logoUrl={photo} current={1} total={2}>
          example.com
        </Footer>
      </Slide>
    );

    expect(await tagsOf(slide)).toEqual([
      ["H1", "Title"],
      ["P", "Done"],
      ["P", "Open"],
      ["P", "example.com"],
    ]);
  });

  test("accept a slide without text", async () => {
    expect(await tagsOf(null)).toEqual([]);
  });
});

describe("information about the document", () => {
  const read = (pdf: PDFDocument, key: string) => pdf.catalog.lookup(PDFName.of(key));

  test("uses the title and the language of the options", async () => {
    const pdf = await render([<CoverSlide title="Cover" />], { title: "Q&A", lang: "fr" });

    expect(pdf.getTitle()).toBe("Q&A");
    expect((read(pdf, "Lang") as PDFHexString).decodeText()).toBe("fr");
  });

  test("defaults to the first title of the slides, without a language", async () => {
    const pdf = await render([
      <Slide>Intro</Slide>,
      <CoverSlide title="My *cover*" badge="TIPS" />,
    ]);

    expect(pdf.getTitle()).toBe("My cover");
    expect(read(pdf, "Lang")).toBeUndefined();
  });
});

describe("placeText", () => {
  const block = (text: string): TextBlock => ({ type: "text", text, fill: "#000001", key: "a" });
  const word = (text: string, x: number, y = 0): PlacedText => ({
    text,
    x,
    y,
    width: 10,
    size: 20,
    matrix: [1, 0, 0, 1, 0, 0],
  });
  const box = { left: 1, top: 2, width: 300, height: 40 };

  test("gives the spaces and emojis to the word before, up to the next one", () => {
    const placed = placeText(
      block("🎉 Hi 🚀 you all"),
      [word("HI", 0), word("YOU", 50), word("ALL", 0, 30)],
      box,
    );

    expect(placed.map(({ text, x, width }) => [text, x, width])).toEqual([
      ["🎉 Hi 🚀 ", 0, 50],
      ["you ", 50, 10],
      ["all", 0, 10],
    ]);
  });

  test("fills the box when the slide shows another text", () => {
    const placed = placeText(block("Hello world"), [word("Hello", 0)], box);

    expect(placed).toEqual([{ ...word("Hello world", 1, 42), width: 300, size: 40 }]);
  });
});

test("readSlide finds the text of components, fragments and nested elements", async () => {
  const Async = async ({ children }: { children?: ReactNode }) => <p>{children}</p>;
  const { blocks } = await readSlide(
    <>
      <Async>
        One <b>two</b>
        <br />
        {3}
      </Async>
      <div style={{ display: "flex" }}>
        <span>Four</span>
        <span>five</span>
      </div>
      <div style={{ display: "none" }}>Six</div>
    </>,
  );

  expect(blocks.map((block) => block.type === "text" && block.text)).toEqual([
    "One two 3",
    "Four",
    "five",
  ]);
});

test("renderSlidesToText writes one paragraph per slide", async () => {
  const text = await renderSlidesToText([
    { slide: <CoverSlide title="My *title*" />, alt: "A crowded room" },
    <ProcessSlide
      title="Steps"
      steps={[{ title: "Try", description: "Often" }, { title: "Learn" }]}
    />,
    <ChecklistSlide title="List" items={[{ text: "Done" }, { text: "To do", checked: false }]} />,
    <ComparisonSlide
      leftTitle="Old"
      rightTitle="New"
      leftItems={[{ text: "Slow" }]}
      rightItems={[{ text: "Fast" }]}
    />,
    <QuoteSlide quote="Quote" author="Author" avatarUrl={photo} />,
  ]);

  expect(text).toBe(`1/5
[A crowded room]
My title

2/5
Steps
1. Try
  Often
2. Learn

3/5
List
- ✓ Done
- ☐ To do

4/5
Old
- Slow
New
- Fast

5/5
Quote
Author
`);
});
