import { expect, test } from "bun:test";
import { PDFDocument } from "pdf-lib";
import { renderSlidesToPdf } from "../src/lib/render";
import { CTASlide, CoverSlide, ListSlide } from "../src/slides/generic";

test("renderSlidesToPdf creates one 1080x1080 page per slide", async () => {
  const pdf = await PDFDocument.load(
    await renderSlidesToPdf([
      <CoverSlide title="Cover" />,
      <ListSlide title="List" items={[{ text: "Item" }]} />,
      <CTASlide title="CTA" ctaLabel="Label" ctaUrl="example.com" />,
    ]),
  );

  expect(pdf.getPages().map((page) => page.getSize())).toEqual(
    Array.from({ length: 3 }, () => ({ width: 1080, height: 1080 })),
  );
});

test("renderSlidesToPdf rejects when a slide cannot be rendered", async () => {
  const slides = [<CoverSlide title="Cover" logoUrl="not-a-url.png" />];

  await expect(renderSlidesToPdf(slides)).rejects.toThrow("not-a-url.png");
});
