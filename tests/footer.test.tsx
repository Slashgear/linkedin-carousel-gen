import { expect, test } from "bun:test";
import { PDFDocument } from "pdf-lib";
import type { ReactElement, ReactNode } from "react";
import { getPlaceholderSync } from "../src/lib/images";
import { renderSlidesToPdf, renderSlidesToText, renderSlideToPng } from "../src/lib/render";
import { Footer, Slide, Title, withFooter } from "../src/slides/components";
import * as genericSlides from "../src/slides/generic";
import { lightTheme } from "../src/theme";
import { readTags } from "./pdf";

const { CoverSlide, CTASlide, ListSlide } = genericSlides;
const slides = [
  <CoverSlide title="Cover" />,
  <ListSlide title="List" items={[{ text: "Item" }]} />,
  <CTASlide title="End" ctaLabel="Website" ctaUrl="example.com" />,
];

const getFooter = (slide: ReactNode) =>
  (slide as ReactElement<{ footer: ReactElement<Record<string, unknown>> }>).props.footer;

// All the props that the slides need
const content = {
  title: "Title",
  name: "Name",
  role: "Role",
  quote: "Quote",
  author: "Author",
  ctaLabel: "Label",
  ctaUrl: "example.com",
  imageUrl: getPlaceholderSync("photo"),
  leftTitle: "Left",
  rightTitle: "Right",
  leftItems: [],
  rightItems: [],
  items: [{ text: "Item", label: "Item", value: 1 }],
  code: "let a = 1;",
  beforeUrl: getPlaceholderSync("photo"),
  afterUrl: getPlaceholderSync("photo"),
  problems: [{ text: "Problem" }],
  solutions: [{ title: "Solution" }],
  stats: [{ value: "1", label: "Label" }],
  steps: [{ title: "Step" }],
};

test.each(Object.entries(genericSlides))("%s displays its footer", async (_, Component) => {
  const Generic = Component as (props: { footer: ReactNode }) => ReactElement;
  const text = await renderSlidesToText([
    <Generic {...content} footer={<Footer>@handle</Footer>} />,
  ]);

  expect(text.trimEnd()).toEndWith("\n@handle");
});

test("withFooter numbers the slides", () => {
  const footers = withFooter(slides, { text: "@handle" }).map((slide) => getFooter(slide).props);

  expect(footers.map(({ current, total, children }) => [current, total, children])).toEqual([
    [1, 3, "@handle"],
    [2, 3, "@handle"],
    [3, 3, "@handle"],
  ]);
});

test("withFooter can hide the pagination", () => {
  const [slide] = withFooter(slides, { text: "@handle", pagination: false });

  expect(getFooter(slide).props.current).toBeUndefined();
});

test("withFooter keeps the footers of the slides, and uses their theme", () => {
  const custom = <CoverSlide title="Cover" footer={<Footer>Custom</Footer>} />;
  const without = <CoverSlide title="Cover" footer={null} />;
  const light = <CoverSlide title="Cover" theme={lightTheme} />;
  const result = withFooter([custom, without, light], { text: "@handle" });

  expect(result[0]).toBe(custom);
  expect(result[1]).toBe(without);
  expect(getFooter(result[2]).props.theme).toBe(lightTheme);
});

test("withFooter works with described slides and with other components", async () => {
  const Custom = ({ footer }: { footer?: ReactNode }) => (
    <Slide>
      <Title>Custom</Title>
      {footer}
    </Slide>
  );
  const result = withFooter([{ slide: <Custom />, alt: "A photo" }, <div>Text</div>, null], {
    text: "@handle",
  });

  expect(await renderSlidesToText(result)).toBe(
    "1/3\n[A photo]\nCustom\n@handle\n\n2/3\nText\n\n3/3\n",
  );
});

test("the PDF only repeats the footer in its images", async () => {
  const pdf = await PDFDocument.load(
    await renderSlidesToPdf(withFooter(slides, { text: "@handle" })),
  );
  const tags = JSON.stringify(readTags(pdf));

  expect(tags.match(/@handle/g)).toHaveLength(1);

  const [, list] = withFooter(slides, { text: "@handle" });
  expect((await renderSlideToPng(list)).equals(await renderSlideToPng(slides[1]))).toBe(false);
});
