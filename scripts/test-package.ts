/**
 * Install the package as a user would, then use it from Node and Bun
 */
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { $, Glob } from "bun";
import { codeBlocks, writeDocsExamples } from "./docs-examples";

const root = resolve(import.meta.dir, "..");
const dir = mkdtempSync(join(tmpdir(), "carousel-package-"));

// Written without JSX, so that Node runs it as it is
const usage = `
import { createElement } from "react";
import { getPlaceholder } from "@slashgear/linkedin-carousel-gen/images";
import { Slide, Title } from "@slashgear/linkedin-carousel-gen/components";
import { renderSlidesToPdf } from "@slashgear/linkedin-carousel-gen/render";
import { CoverSlide } from "@slashgear/linkedin-carousel-gen/slides";
import { blueTheme, type Theme } from "@slashgear/linkedin-carousel-gen/theme";

const theme: Theme = blueTheme;
const pdf = await renderSlidesToPdf([
  createElement(CoverSlide, { theme, title: "Cover", logoUrl: await getPlaceholder("logo") }),
  createElement(Slide, { theme, children: createElement(Title, { theme, children: "A *title* 🚀" }) }),
], { format: "jpeg", lang: "en" });

if (new TextDecoder().decode(pdf.slice(0, 5)) !== "%PDF-") {
  throw new Error("The output is not a PDF");
}
`;

try {
  // npm runs the "prepack" script, as it does when the package is published
  await $`npm pack --pack-destination ${dir}`.cwd(root).quiet();
  const [tarball] = new Glob("*.tgz").scanSync(dir);

  await Bun.write(join(dir, "package.json"), JSON.stringify({ private: true, type: "module" }));
  await Bun.write(join(dir, "usage.ts"), usage);
  await $`npm install --no-audit --no-fund ./${tarball} @types/node tsx`.cwd(dir).quiet();

  const js = new Bun.Transpiler({ loader: "ts" }).transformSync(usage);
  await Bun.write(join(dir, "usage.js"), js);
  await $`node usage.js`.cwd(dir);
  console.log("✓ Node");
  await $`bun usage.js`.cwd(dir);
  console.log("✓ Bun");

  for (const [module, moduleResolution] of [
    ["nodenext", "nodenext"],
    ["esnext", "bundler"],
  ]) {
    await $`bun check usage.ts --strict --noEmit --types=node --target=esnext --module=${module} --moduleResolution=${moduleResolution}`
      .cwd(dir)
      .quiet();
    console.log(`✓ Types (${moduleResolution})`);
  }

  // The Quick Start, as it is written
  const readme = await Bun.file(join(root, "README.md")).text();
  await Bun.write(join(dir, "tsconfig.json"), codeBlocks(readme, "json")[0]!);
  await Bun.write(join(dir, "carousel.tsx"), codeBlocks(readme, "tsx")[0]!);
  for (const command of ["npx tsx", "bun"]) {
    await $`rm -f carousel.pdf && ${{ raw: command }} carousel.tsx && test -s carousel.pdf`
      .cwd(dir)
      .quiet();
    console.log(`✓ Quick Start (${command})`);
  }

  const examples = await writeDocsExamples(dir);
  // The brand guide splits its example into two files
  await Bun.write(join(dir, "brand.ts"), Bun.file(join(dir, "YOUR_BRAND-1.tsx")));
  await $`bun check ${examples} --strict --noEmit --types=node --target=esnext --module=nodenext --jsx=react-jsx`
    .cwd(dir)
    .quiet();
  console.log(`✓ Types of the ${examples.length - 1} examples in the docs`);
} catch (error) {
  if (error instanceof $.ShellError) {
    console.error(error.stdout.toString(), error.stderr.toString());
  }
  throw error;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
