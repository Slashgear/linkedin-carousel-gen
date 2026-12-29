/**
 * Extract the examples of the documentation, to check them against the installed package
 */
import { basename, join, resolve } from "node:path";
import { Glob } from "bun";
import * as components from "../src/slides/components";
import * as render from "../src/lib/render";
import * as slides from "../src/slides/generic";
import * as theme from "../src/theme";

const root = resolve(import.meta.dir, "..");
const modules = { components, render, slides, theme };

// What the examples use without defining it
const globals = `
import type { ReactElement } from "react";
import type { ListItem } from "@slashgear/linkedin-carousel-gen/slides";

declare global {
  type Page = (props: { current: number; total: number }) => ReactElement;
  const KeyPoints: Page;
  const Contact: Page;
  const icon: string;
  const items: ListItem[];
  const logo: string;
  const photo: string;
  const slide: ReactElement;
  const slides: ReactElement[];
}
`;

export function codeBlocks(markdown: string, language: string): string[] {
  const blocks = markdown.matchAll(new RegExp(`^\`\`\`${language}\\n(.*?)^\`\`\``, "gms"));
  return Array.from(blocks, ([, code]) => code!);
}

/** Import what the example uses from the package without showing it */
function addImports(code: string): string {
  return Object.entries(modules)
    .map(([name, exports]) => {
      const missing = Object.keys(exports).filter(
        (key) =>
          new RegExp(`\\b${key}\\b`).test(code) &&
          !new RegExp(`import [^;]*\\b${key}\\b[^;]*;|(const|function) ${key}\\b`).test(code),
      );
      return `import { ${missing.join(", ")} } from "@slashgear/linkedin-carousel-gen/${name}";\n`;
    })
    .join("");
}

/** Write each example in its own file, and return the names of the files */
export async function writeDocsExamples(dir: string): Promise<string[]> {
  const files = ["docs-globals.d.ts"];
  await Bun.write(join(dir, files[0]!), globals);

  for (const page of ["README.md", ...new Glob("docs/*.md").scanSync(root)]) {
    const markdown = await Bun.file(join(root, page)).text();

    for (const [index, block] of codeBlocks(markdown, "tsx").entries()) {
      const code = block.startsWith("<") ? `export const example = <>\n${block}\n</>;` : block;
      const file = `${basename(page, ".md")}-${index + 1}.tsx`;
      await Bun.write(join(dir, file), `${addImports(code)}${code}\nexport {};\n`);
      files.push(file);
    }
  }

  return files;
}
