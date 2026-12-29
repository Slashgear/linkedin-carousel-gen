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

  // The project of the Quick Start, with this version instead of the published one
  const readme = await Bun.file(join(root, "README.md")).text();
  const template = await Bun.file(join(root, "template/carousel.tsx")).text();
  if (codeBlocks(readme, "tsx")[0] !== template) {
    throw new Error("The slides of the README are not the ones of template/carousel.tsx");
  }
  for (const manager of ["npm", "bun"]) {
    const project = join(dir, `${manager}-project`);
    await $`node node_modules/@slashgear/linkedin-carousel-gen/dist/cli.js ${project} --no-install`
      .cwd(dir)
      .env({ ...process.env, npm_config_user_agent: `${manager}/1.0.0` })
      .quiet();
    // npm doesn't have this version yet when a release is being published
    const manifest = Bun.file(join(project, "package.json"));
    const content = await manifest.json();
    content.dependencies["@slashgear/linkedin-carousel-gen"] = `file:${join(dir, tarball!)}`;
    await manifest.write(JSON.stringify(content));
    await $`${manager} install && ${manager} run generate && test -s carousel.pdf`
      .cwd(project)
      .quiet();
    await $`bun check carousel.tsx`.cwd(project).quiet();
    console.log(`✓ Quick Start (${manager})`);
  }

  await Bun.write(join(dir, "tsconfig.json"), codeBlocks(readme, "json")[0]!);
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
