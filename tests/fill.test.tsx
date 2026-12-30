import { afterEach, beforeEach, expect, spyOn, test, type Mock } from "bun:test";
import { PDFDocument } from "pdf-lib";
import { PNG } from "pngjs";
import type { ReactNode } from "react";
import { renderSlidesToPdf, renderSlideToPng, type SvgOptions } from "../src/lib/render";
import { Footer, Slide, SlideBody, StatBox, Title } from "../src/slides/components";
import { CoverSlide, ListSlide, StatsSlide } from "../src/slides/generic";
import { darkTheme } from "../src/theme";
import { readTags } from "./pdf";

let warn: Mock<typeof console.warn>;
beforeEach(() => {
  warn = spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => warn.mockRestore());

const items = (count: number) =>
  Array.from({ length: count }, (_, index) => ({ text: `Point ${index + 1}` }));

const list = (count: number) => (
  <ListSlide title="Points" items={items(count)} footer={<Footer>@jane</Footer>} />
);

async function render(slide: ReactNode, options: SvgOptions) {
  return PNG.sync.read(await renderSlideToPng(slide, options));
}

/** Last row of the image that has this color */
async function findBottom(slide: ReactNode, color: string, options: SvgOptions): Promise<number> {
  const { data, width } = await render(slide, options);
  const hex = Buffer.from(`${color.slice(1)}ff`, "hex");
  return Math.floor(data.lastIndexOf(hex) / 4 / width);
}

const { surface, accent } = darkTheme.colors;

test.each(["square", "portrait"] as const)("a short list fills a %s slide", async (size) => {
  const height = size === "square" ? 1080 : 1350;

  expect(await findBottom(list(3), surface, { size })).toBeLessThan(600);
  expect(await findBottom(list(3), surface, { size, fill: true })).toBeGreaterThan(height * 0.75);
});

test("a long list shrinks until it fits", async () => {
  await renderSlideToPng(list(9));
  expect(warn).toHaveBeenCalledTimes(1);

  warn.mockClear();
  await renderSlideToPng(list(9), { fill: true });
  expect(warn).not.toHaveBeenCalled();
});

test("a list that is still too long has a warning", async () => {
  await renderSlideToPng(list(16), { fill: true });

  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn.mock.calls[0]![0]).toContain("Not entirely visible");
});

test("the footer doesn't change", async () => {
  const readFooter = async (options: SvgOptions) => {
    const { data, width } = await render(list(3), options);
    return data.subarray(970 * width * 4).toString("base64");
  };

  expect(await readFooter({ fill: true })).toBe(await readFooter({}));
});

test("a long word doesn't leave its column", async () => {
  const stats = ["Accessibility", "Performance", "Security"].map((value) => ({ value, label: "" }));
  const { data, width, height } = await render(
    <StatsSlide stats={stats.map((stat) => ({ ...stat, value: stat.value.slice(0, 6) }))} />,
    { fill: true },
  );
  const text = Buffer.from(`${accent.slice(1)}ff`, "hex");

  // The accent color is also the one of the borders: nothing is on the margins of the slide
  for (let y = 0; y < height; y++) {
    const row = data.subarray(y * width * 4, (y + 1) * width * 4);
    expect(row.subarray(0, 59 * 4).includes(text)).toBe(false);
    expect(row.subarray(1021 * 4).includes(text)).toBe(false);
  }
});

test("a custom slide fills its SlideBody only", async () => {
  const custom = (body: ReactNode) => (
    <Slide>
      <Title>Numbers</Title>
      {body}
    </Slide>
  );
  const box = <StatBox value="42" label="answers" />;

  const before = await findBottom(custom(box), surface, {});
  expect(await findBottom(custom(box), surface, { fill: true })).toBe(before);
  expect(await findBottom(custom(<SlideBody>{box}</SlideBody>), surface, {})).toBe(before);
  expect(
    await findBottom(custom(<SlideBody>{box}</SlideBody>), surface, { fill: true }),
  ).toBeGreaterThan(before);
});

test("the text and the tags of the PDF don't change", async () => {
  const slides = [<CoverSlide title="A *good* cover" subtitle="Text" badge="NEW" />, list(4)];
  const [before, after] = await Promise.all([
    renderSlidesToPdf(slides),
    renderSlidesToPdf(slides, { fill: true }),
  ]);

  expect(readTags(await PDFDocument.load(after))).toEqual(readTags(await PDFDocument.load(before)));
});
