import { describe, expect, spyOn, test } from "bun:test";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import jpeg from "jpeg-js";
import { PDFDocument } from "pdf-lib";
import {
  renderSlidesToPdf,
  renderSlideToJpeg,
  renderSlideToPng,
  renderSlideToSvg,
} from "../src/lib/render";
import { Slide, Title } from "../src/slides/components";
import { CTASlide, CoverSlide, ListSlide } from "../src/slides/generic";
import { darkTheme, type ThemeTypography } from "../src/theme";
import { readTags } from "./pdf";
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

describe("size", () => {
  const slide = <CoverSlide title="Cover" subtitle="At the bottom" />;

  test("portrait slides are 1080x1350", async () => {
    const pdf = await PDFDocument.load(await renderSlidesToPdf([slide], { size: "portrait" }));

    expect(pdf.getPage(0).getSize()).toEqual({ width: 1080, height: 1350 });
    expect(pngSize(await renderSlideToPng(slide, { size: "portrait" }))).toEqual({
      width: 1080,
      height: 1350,
    });
    expect(pngSize(await renderSlideToPng(slide, { size: "portrait", scale: 2 }))).toEqual({
      width: 2160,
      height: 2700,
    });
  });

  test("the text of the PDF doesn't depend on the size", async () => {
    const [square, portrait] = await Promise.all(
      (["square", "portrait"] as const).map(async (size) =>
        readTags(await PDFDocument.load(await renderSlidesToPdf([slide], { size }))),
      ),
    );

    expect(portrait).toEqual(square!);
  });

  test("rejects another size", async () => {
    // @ts-expect-error
    await expect(renderSlideToPng(slide, { size: "landscape" })).rejects.toThrow('got "landscape"');
  });
});

describe("scale", () => {
  test("multiplies the size of the image", async () => {
    const png = await renderSlideToPng(<CoverSlide title="Cover" />, { scale: 2 });

    expect(pngSize(png)).toEqual({ width: 2160, height: 2160 });
  });

  test("does not change the size of the PDF pages", async () => {
    const slides = [<CoverSlide title="Cover" />];
    const pdf = await PDFDocument.load(await renderSlidesToPdf(slides, { scale: 2 }));

    expect(pdf.getPage(0).getSize()).toEqual({ width: 1080, height: 1080 });
  });

  test("must be greater than 0", async () => {
    await expect(renderSlideToPng(null, { scale: 0 })).rejects.toThrow('"scale"');
  });
});

describe("JPEG", () => {
  test("renders at the requested scale, on white if the slide is transparent", async () => {
    const image = jpeg.decode(await renderSlideToJpeg(null, { scale: 0.5 }));

    expect([image.width, image.height]).toEqual([540, 540]);
    expect([...image.data.subarray(0, 3)]).toEqual([255, 255, 255]);
  });

  test("a lower quality gives a smaller PDF", async () => {
    const slides = [<CoverSlide title="Cover" />];
    const high = await renderSlidesToPdf(slides, { format: "jpeg" });
    const low = await renderSlidesToPdf(slides, { format: "jpeg", quality: 40 });

    expect(Buffer.from(high).includes("DCTDecode")).toBe(true);
    expect(low.length).toBeLessThan(high.length);
  });

  test("quality must be from 1 to 100", async () => {
    await expect(renderSlideToJpeg(null, { quality: 0 })).rejects.toThrow('"quality"');
  });
});

describe("fonts", () => {
  const slide = (fontFamily: string) => (
    <Slide
      theme={{ ...darkTheme, typography: { ...darkTheme.typography, fontFamily } }}
      style={{ fontWeight: 400 }}
    >
      <Title style={{ fontWeight: 400 }}>Title</Title>
    </Slide>
  );
  // Inter Bold stands in for another font
  const data = readFileSync(resolve(import.meta.dir, "../assets/fonts/Inter-Bold.ttf"));

  test("uses the fonts passed in the options, without a warning", async () => {
    const warn = spyOn(console, "warn").mockImplementation(() => {});
    const inter = await renderSlideToPng(slide("Inter"));
    const custom = await renderSlideToPng(slide("Custom, sans-serif"), {
      fonts: [{ name: "Custom", data, weight: 400 }],
    });

    expect(custom.equals(inter)).toBe(false);
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  test("titles use the heading font of the theme", async () => {
    const png = (typography: Partial<ThemeTypography>) =>
      renderSlideToPng(
        <CoverSlide
          theme={{ ...darkTheme, typography: { ...darkTheme.typography, ...typography } }}
          title="Title"
        />,
        { fonts: [{ name: "Custom", data, weight: 400 }] },
      );
    const inter = await png({});

    // The title is the only text of the slide
    expect((await png({ headingFontFamily: "Inter" })).equals(inter)).toBe(true);
    expect(
      (await png({ headingFontFamily: "Custom" })).equals(await png({ fontFamily: "Custom" })),
    ).toBe(true);
  });

  test("warns once when a font is not loaded", async () => {
    const warn = spyOn(console, "warn").mockImplementation(() => {});
    await renderSlideToPng(slide("Missing Font"));
    await renderSlideToPng(slide("Missing Font"));

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]![0]).toContain("Missing Font");
    warn.mockRestore();
  });
});

describe("characters that Inter does not have", () => {
  test.each(["🚀", "❤️", "1️⃣", "👨‍💻", "🇫🇷", "🏳️‍🌈", "👁️‍🗨️"])(
    "%s is displayed as an image",
    async (emoji) => {
      const warn = spyOn(console, "warn").mockImplementation(() => {});
      const svg = await renderSlideToSvg(<Slide>{emoji}</Slide>);

      expect(svg).toContain("data:image/svg+xml;base64,");
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    },
  );

  test("warns once about the other ones", async () => {
    const warn = spyOn(console, "warn").mockImplementation(() => {});
    await renderSlideToSvg(<Slide>骨</Slide>);
    await renderSlideToSvg(<Slide>骨</Slide>);

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]![0]).toContain("骨");
    warn.mockRestore();
  });
});

test("content far outside of the slide doesn't stop the process", async () => {
  const items = Array.from({ length: 60 }, (_, index) => ({ text: `Point ${index + 1} 🚀` }));
  // In another process, because the error of resvg can't be caught
  const script = `
    import { createElement } from "react";
    import { renderSlidesToPdf } from ${JSON.stringify(resolve(import.meta.dir, "../src/lib/render.tsx"))};
    import { ListSlide } from ${JSON.stringify(resolve(import.meta.dir, "../src/slides/generic"))};
    for (const size of ["square", "portrait"]) {
      await renderSlidesToPdf([createElement(ListSlide, { title: "Long", items: ${JSON.stringify(items)} })], { size });
    }
  `;
  const child = Bun.spawn([process.execPath, "-e", script], {
    cwd: resolve(import.meta.dir, ".."),
    stderr: "pipe",
  });
  const stderr = await new Response(child.stderr).text();

  expect(await child.exited).toBe(0);
  expect(stderr).toContain("Slide 1 is too small for its content");
});
