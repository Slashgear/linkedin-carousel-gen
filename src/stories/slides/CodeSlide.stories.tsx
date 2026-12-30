import preview from "../../../.storybook/preview";
import { CodeSlide } from "../../slides/generic";

/**
 * Shows code in a window, with colors.
 *
 * - **Use it** to explain an idea with a short piece of code. For a whole file, share a link instead.
 * - **Length:** up to 12 lines of 60 characters, to stay readable on a phone. The longest line sets the size of the code.
 * - **Colors:** they don't depend on the language. Bring out the lines you talk about with `highlightedLines`.
 */
const meta = preview.meta({
  title: "Slides/CodeSlide",
  component: CodeSlide,
});

/** With the name of the file, and two lines brought out. */
export const Default = meta.story({
  args: {
    title: "One option, *taller* slides",
    badge: "CODE",
    fileName: "carousel.tsx",
    code: `// Portrait slides take more room on phones
const pdf = await renderSlidesToPdf(slides, {
  size: "portrait",
  fill: true,
});

await writeFile("carousel.pdf", pdf);`,
    highlightedLines: [3, 4],
    caption: "Two lines are enough to change the format.",
  },
});

/** With `lineNumbers`, to talk about a line in the caption. */
export const LineNumbers = meta.story({
  args: {
    title: "The sum of a file",
    code: `# One number per line
def total(path):
    with open(path) as file:
        return sum(int(line) for line in file)

print(total("sales.txt"))`,
    lineNumbers: true,
    caption: "Line 3 closes the file, even after an error.",
  },
});

/** Only the code, with a size set by `codeSize`. */
export const OnlyCode = meta.story({
  args: {
    code: "npm install react\nnpm run build",
    codeSize: 56,
  },
});
