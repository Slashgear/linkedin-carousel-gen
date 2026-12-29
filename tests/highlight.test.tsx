import { describe, expect, test } from "bun:test";
import jpeg from "jpeg-js";
import type { ReactElement } from "react";
import { renderSlideToJpeg, renderSlideToPng } from "../src/lib/render";
import { Slide, Title } from "../src/slides/components";
import { CoverSlide } from "../src/slides/generic";
import { highlightText } from "../src/slides/highlight";

/** Write the colored passages between brackets */
function format(text: string, highlight?: string): string {
  const content = highlightText(text, "red", highlight);
  if (!Array.isArray(content)) return String(content);
  return content
    .map((part: string | ReactElement<{ children: string }>) =>
      typeof part === "string" ? part : `[${part.props.children}]`,
    )
    .join("");
}

describe("highlightText", () => {
  test.each([
    ["No passage", "No passage"],
    ["*One* and *two words*", "[One] and [two words]"],
    ["l’*éthique*, (*ici*) !", "l’[éthique], ([ici]) !"],
    ["*One* *two*", "[One] [two]"],
    ["5 * 3 * 2", "5 * 3 * 2"],
    ["2*3*4", "2*3*4"],
    ["**bold**", "**bold**"],
    ["One * alone", "One * alone"],
  ])("%s", (text, expected) => {
    expect(format(text)).toBe(expected);
  });

  test("colors only the first occurrence of `highlight`", () => {
    expect(format("a b *a*", "a")).toBe("[a] b *a*");
    expect(format("a *b*", "missing")).toBe("a *b*");
  });
});

test("a colored passage does not change the line breaks of the title", async () => {
  const text = "Boost your productivity with small daily habits";
  // In the color of the text, so that only the layout can differ
  const pixels = async (children: string, highlight?: string) => {
    const slide = (
      <Slide>
        <Title highlight={highlight} highlightColor="#ffffff">
          {children}
        </Title>
      </Slide>
    );
    return jpeg.decode(await renderSlideToJpeg(slide)).data;
  };
  const plain = await pixels(text);
  // Letters can move by less than a pixel, which only changes their edges
  const differences = (image: Buffer) =>
    image.filter((value, index) => Math.abs(value - plain[index]!) > 128).length / image.length;

  expect(differences(await pixels(text, "productivity"))).toBeLessThan(0.001);
  expect(
    differences(await pixels("Boost your *productivity* with *small* daily habits")),
  ).toBeLessThan(0.001);
  // The threshold does detect another line break
  expect(
    differences(await pixels("Boost your *productivity*\nwith small daily habits")),
  ).toBeGreaterThan(0.005);
});

test("slide titles accept passages between asterisks", async () => {
  const marked = await renderSlideToPng(<CoverSlide title="A great title" highlight="great" />);
  const highlighted = await renderSlideToPng(<CoverSlide title="A *great* title" />);

  expect(marked.equals(highlighted)).toBe(true);
});
