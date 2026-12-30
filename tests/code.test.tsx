import { expect, spyOn, test } from "bun:test";
import { renderSlidesToPdf, renderSlidesToText, renderSlideToPng } from "../src/lib/render";
import { readCode } from "../src/slides/code";
import { BeforeAfterSlide, ChartSlide, CodeSlide } from "../src/slides/generic";

/** Write the type of the parts that have a color: "keyword:const" */
const typesOf = (code: string) =>
  readCode(code)
    .flat()
    .filter(({ type }) => type !== "text")
    .map(({ type, text }) => `${type}:${text}`);

test.each([
  ["const a = 12;", ["keyword:const", "number:12"]],
  ['a("if // b") // c', ['string:"if // b"', "comment:// c"]],
  ["# Read\nreturn x", ["comment:# Read", "keyword:return"]],
  ["color: #fff; a.#for", []],
  ['url("a") + https://b.c', ['string:"a"']],
  ["it's not an error, isn't it", ["keyword:not"]],
  ["object.default", []],
  ["`a\nb`", ["string:`a", "string:b`"]],
  ["/* a\nb */ c", ["comment:/* a", "comment:b */"]],
])("the colors of %j", (code, expected) => {
  expect(typesOf(code)).toEqual(expected);
});

test("the code keeps its lines and its spaces", () => {
  const lines = readCode("\nif (a) {\r\n\n\tb();\n  }\n\n");

  expect(lines.map((line) => line.map(({ text }) => text).join(""))).toEqual([
    "if (a) {",
    "",
    "  b();",
    "  }",
  ]);
});

test("the font of the code is loaded, and the longest line fits", async () => {
  const warn = spyOn(console, "warn").mockImplementation(() => {});
  await renderSlideToPng(<CodeSlide code={"x".repeat(70)} fileName="→ a.ts" lineNumbers />);

  expect(warn).not.toHaveBeenCalled();
  warn.mockRestore();
});

test("the new slides can be read as text", async () => {
  const text = await renderSlidesToText([
    <CodeSlide title="Code" fileName="a.py" code={"if a:\n    b()"} lineNumbers />,
    <ChartSlide title="Chart" items={[{ label: "One", value: 1.5 }]} unit=" s" source="Us" />,
    <BeforeAfterSlide beforeUrl="a" afterUrl="b" beforeAlt="Old" afterAlt="New" />,
  ]);

  expect(text).toBe(
    "1/3\nCode\na.py\nif a:\nb()\n\n2/3\nChart\n- One\n  1.5 s\nUs\n\n" +
      "3/3\nBefore\n[Old]\nAfter\n[New]\n",
  );
});

test("a chart refuses the values that it can't draw", async () => {
  for (const value of [-1, Number.NaN, Infinity]) {
    const slide = <ChartSlide title="Chart" items={[{ label: "One", value }]} />;
    await expect(renderSlidesToPdf([slide])).rejects.toThrow('The value of "One"');
  }
});
