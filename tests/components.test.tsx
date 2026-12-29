import { describe, expect, test } from "bun:test";
import jpeg from "jpeg-js";
import type { ReactElement } from "react";
import { renderSlideToJpeg } from "../src/lib/render";
import {
  FadedImage,
  Footer,
  IconRow,
  KeyValueRow,
  Pagination,
  Slide,
} from "../src/slides/components";
import { darkTheme } from "../src/theme";

const theme = {
  ...darkTheme,
  colors: { ...darkTheme.colors, background: "#000000", accent: "#ff0000", border: "#0000ff" },
};
const { slidePadding } = theme.spacing;

type Rgb = [number, number, number];
const isRed = ([r, g, b]: Rgb) => r > 200 && g < 60 && b < 60;
const isBlue = ([r, g, b]: Rgb) => b > 200 && r < 60 && g < 60;
const isLit = ([r, g, b]: Rgb) => r + g + b > 60;

const svg = (content: string) =>
  `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">${content}</svg>`)}`;
const redImage = svg('<rect width="100" height="100" fill="#ff0000"/>');

/** Render an element in a black slide, and read its pixels */
async function render(element: ReactElement | ReactElement[]) {
  const image = jpeg.decode(
    await renderSlideToJpeg(<Slide theme={theme}>{element}</Slide>, { quality: 100 }),
  );
  const at = (x: number, y: number): Rgb => {
    const index = (y * image.width + x) * 4;
    return [image.data[index]!, image.data[index + 1]!, image.data[index + 2]!];
  };
  /** Smallest box around the pixels that match */
  const box = (matches: (color: Rgb) => boolean) => {
    const found = { left: Infinity, right: -1, top: Infinity, bottom: -1 };
    for (let y = 0; y < image.height; y++) {
      for (let x = 0; x < image.width; x++) {
        if (!matches(at(x, y))) continue;
        found.left = Math.min(found.left, x);
        found.right = Math.max(found.right, x);
        found.top = Math.min(found.top, y);
        found.bottom = Math.max(found.bottom, y);
      }
    }
    return found;
  };
  return { at, box };
}

describe("Pagination", () => {
  test.each([1, 3])("the long dot is at position %i", async (current) => {
    const { box } = await render(<Pagination theme={theme} current={current} total={3} />);
    const left = slidePadding + (current - 1) * 22;

    expect(box(isRed).left).toBeWithin(left - 1, left + 2);
    expect(box(isRed).right).toBeWithin(left + 34, left + 37);
    // 2 dots of 12px, one of 36px and 2 gaps of 10px
    expect(box(isLit).right).toBeWithin(slidePadding + 78, slidePadding + 82);
  });
});

describe("Footer", () => {
  test("is at the bottom, with the logo on the left and the pagination on the right", async () => {
    const { box } = await render([
      <div key="content">Content</div>,
      <Footer key="footer" theme={theme} logoUrl={redImage} current={1} total={1} />,
    ]);
    const { left, right, bottom } = box(isRed);

    expect(left).toBeWithin(slidePadding - 1, slidePadding + 2);
    expect(right).toBeWithin(1080 - slidePadding - 3, 1080 - slidePadding + 1);
    expect(bottom).toBeWithin(1080 - slidePadding - 3, 1080 - slidePadding + 1);
  });

  test("the pagination stays on the right without a logo", async () => {
    const { box } = await render(<Footer theme={theme} current={1} total={1} />);

    expect(box(isRed).left).toBeGreaterThan(900);
  });

  test("the pagination is at the same height with and without a logo", async () => {
    const top = async (logoUrl?: string) =>
      (await render(<Footer theme={theme} logoUrl={logoUrl} current={1} total={1} />)).box(isRed)
        .top;

    expect(await top()).toBe(await top(svg("")));
  });

  test("has no pagination without a position", async () => {
    const { box } = await render(<Footer theme={theme}>example.com</Footer>);

    expect(box(isRed).right).toBe(-1);
    expect(box(isLit).right).toBeGreaterThan(slidePadding);
  });
});

describe("IconRow", () => {
  test("shows the image at the requested size", async () => {
    const { box } = await render(
      <IconRow theme={theme} iconUrl={redImage} iconSize={100} title="Title" />,
    );
    const { left, right, top, bottom } = box(isRed);

    expect(right - left).toBeWithin(97, 101);
    expect(bottom - top).toBeWithin(97, 101);
  });

  test("shows the character in the accent color", async () => {
    const { box } = await render(<IconRow theme={theme} icon="★" title="Title" />);

    expect(box(isRed).right).toBeWithin(slidePadding, slidePadding + 72);
  });
});

describe("KeyValueRow", () => {
  test("aligns the labels, whatever the length of the values", async () => {
    // The accent is black, so that only the labels are visible
    const hidden = { ...theme, colors: { ...theme.colors, accent: "#000000" } };
    const labelStart = async (value: string) =>
      (
        await render(<KeyValueRow theme={hidden} value={value} label="Label" divider={false} />)
      ).box(isLit).left;

    expect(await labelStart("1")).toBe(await labelStart("May 12"));
  });
});

test.each([
  ["IconRow", (divider?: boolean) => <IconRow theme={theme} title="Title" divider={divider} />],
  [
    "KeyValueRow",
    (divider?: boolean) => <KeyValueRow theme={theme} value="1" label="Label" divider={divider} />,
  ],
])("%s has a line below it, unless divider is false", async (_, row) => {
  expect((await render(row())).box(isBlue).right).toBeGreaterThan(1000);
  expect((await render(row(false))).box(isBlue).right).toBe(-1);
});

describe("FadedImage", () => {
  test("fades from the top of the slide, behind the content", async () => {
    const { at } = await render([
      // Before the image in one case and after in the other
      <div key="before" style={{ width: 100, height: 100, backgroundColor: "#0000ff" }} />,
      <FadedImage key="image" imageUrl={redImage} height="50%" />,
      <div key="after" style={{ width: 100, height: 100, backgroundColor: "#0000ff" }} />,
    ]);

    expect(isRed(at(5, 5))).toBe(true);
    expect(isBlue(at(110, 110))).toBe(true);
    expect(isBlue(at(110, 210))).toBe(true);
    // 40% of 540px is 216px, so the middle of the fade is at 378px
    expect(isRed(at(1000, 200))).toBe(true);
    expect(at(1000, 378)[0]).toBeWithin(100, 156);
    expect(isLit(at(1000, 560))).toBe(false);
  });

  test("does not fade with fadeStart={100}", async () => {
    const { at } = await render(<FadedImage imageUrl={redImage} height="50%" fadeStart={100} />);

    expect(isRed(at(1000, 530))).toBe(true);
    expect(isLit(at(1000, 545))).toBe(false);
  });
});
