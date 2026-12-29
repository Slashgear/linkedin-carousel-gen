import { expect, test } from "bun:test";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { PDFDocument } from "pdf-lib";
import { renderSlidesToPdf } from "../src/lib/render";
import { CTASlide, CoverSlide, ListSlide } from "../src/slides/generic";
import { pngSize } from "./png";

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

test("slides render from any working directory", async () => {
  // A project that installs the package runs it from its own folder
  const render = resolve(import.meta.dir, "../src/lib/render.tsx");
  const script = `
    const { renderSlideToPng } = await import(${JSON.stringify(render)});
    await Bun.write(Bun.stdout, await renderSlideToPng(null));
  `;
  const child = Bun.spawn([process.execPath, "-e", script], { cwd: tmpdir(), stderr: "pipe" });
  const [stdout, stderr] = await Promise.all([
    new Response(child.stdout).arrayBuffer(),
    new Response(child.stderr).text(),
  ]);

  expect(stderr).toBe("");
  expect(pngSize(Buffer.from(stdout))).toEqual({ width: 1080, height: 1080 });
});
