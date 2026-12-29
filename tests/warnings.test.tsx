import { afterEach, beforeEach, expect, spyOn, test } from "bun:test";
import { renderSlidesToPdf, renderSlideToPng } from "../src/lib/render";
import { Slide, Title } from "../src/slides/components";
import { ListSlide } from "../src/slides/generic";

let warn: ReturnType<typeof spyOn<Console, "warn">>;

beforeEach(() => {
  warn = spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  warn.mockRestore();
});

const points = (count: number) =>
  Array.from({ length: count }, (_, index) => ({ text: `Point ${index + 1}` }));

test("warns when items don't fit in the slide", async () => {
  await renderSlidesToPdf([
    <ListSlide title="Short" items={points(3)} />,
    <ListSlide title="Long" items={points(12)} />,
  ]);

  expect(warn.mock.calls).toEqual([
    [
      'Slide 2 is too small for its content. Not entirely visible: "Point 9", "Point 10", "Point 11" and 1 more.',
    ],
  ]);
});

test("warns when a text is wider than the slide", async () => {
  await renderSlideToPng(
    <Slide>
      <Title style={{ whiteSpace: "nowrap" }}>
        A title on one line that is much wider than the slide
      </Title>
    </Slide>,
  );

  expect(warn.mock.calls).toEqual([
    [
      'The slide is too small for its content. Not entirely visible: "A title on one line that is much wider t…".',
    ],
  ]);
});

test("doesn't warn about decorations and shortened texts", async () => {
  await renderSlideToPng(
    <Slide>
      <div aria-hidden style={{ position: "absolute", top: -100, right: -100, fontSize: 600 }}>
        42
      </div>
      <div style={{ display: "block", lineClamp: 1 }}>{"A long text. ".repeat(20)}</div>
    </Slide>,
  );

  expect(warn).not.toHaveBeenCalled();
});

test("warns about the images that can't be displayed", async () => {
  // 1x1 image
  const image = "data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==";
  await renderSlidesToPdf([<img src={image} width={100} height={100} />]);

  expect(warn.mock.calls).toEqual([
    [`The "webp" images can't be displayed: their place stays empty. Convert them to PNG or JPEG.`],
  ]);
});
