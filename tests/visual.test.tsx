import { expect, mock, test } from "bun:test";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { createElement, type ComponentType, type ReactElement } from "react";
import { getPlaceholderSync, placeholders } from "../src/lib/images";
import { renderSlideToPng } from "../src/lib/render";
import { darkTheme } from "../src/theme";

/*
 * Compare the slides of the stories with the images in `snapshots/`.
 * When a change is wanted, update them with `bun run test:update`.
 */
const SNAPSHOTS = join(import.meta.dir, "snapshots");
const DIFFS = join(import.meta.dir, "../out/visual-diffs");
const UPDATE = Boolean(process.env.UPDATE_SNAPSHOTS);
// Enough to see a change, with files of a few KB
const SCALE = 0.5;
// Anti-aliasing can change a little between systems
const MAX_DIFFERENT_PIXELS = 20;

type Args = Record<string, unknown>;

interface Annotations {
  component?: ComponentType<Args>;
  args?: Args;
  render?: (args: Args) => ReactElement;
  decorators?: ((Story: ComponentType, context: { args: Args }) => ReactElement)[];
}

interface Story {
  meta: Annotations;
  story: Annotations;
}

// The preview of Storybook only works in a browser
const preview = {
  type: () => preview,
  meta: (meta: Annotations) => ({ story: (story: Annotations = {}): Story => ({ meta, story }) }),
};
await mock.module("../.storybook/preview", () => ({ default: preview }));

/** Replace the names of the placeholders, which Storybook serves as files */
function useDataUrls(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(useDataUrls);
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, content]) => [key, useDataUrls(content)]),
    );
  }
  const name = typeof value === "string" && value.match(/^(\w+)\.svg$/)?.[1];
  return name && name in placeholders
    ? getPlaceholderSync(name as keyof typeof placeholders)
    : value;
}

function toSlide({ meta, story }: Story): ReactElement {
  const args: Args = { theme: darkTheme, ...meta.args, ...story.args };
  const render = story.render ?? meta.render ?? ((props) => createElement(meta.component!, props));

  return [...(story.decorators ?? []), ...(meta.decorators ?? [])].reduce(
    (slide, decorate) => decorate(() => slide, { args }),
    useDataUrls(render(args)) as ReactElement,
  );
}

const slides = new Map<string, ReactElement>();
const files = new Bun.Glob("{slides,components}/*.stories.tsx");
const stories = join(import.meta.dir, "../src/stories");

for (const file of [...files.scanSync(stories)].sort()) {
  const exports = (await import(join(stories, file))) as Record<string, Story>;
  for (const [name, story] of Object.entries(exports)) {
    slides.set(`${basename(file, ".stories.tsx")}-${name}.png`, toSlide(story));
  }
}

rmSync(DIFFS, { recursive: true, force: true });

test.each([...slides])("%s", async (file, slide) => {
  const image = await renderSlideToPng(slide, { scale: SCALE });
  const path = join(SNAPSHOTS, file);

  if (UPDATE) {
    mkdirSync(SNAPSHOTS, { recursive: true });
    writeFileSync(path, image);
    return;
  }
  if (!existsSync(path)) {
    throw new Error(`No image for ${file}. Create it with "bun run test:update"`);
  }

  const actual = PNG.sync.read(image);
  const expected = PNG.sync.read(readFileSync(path));
  const { width, height } = actual;
  expect({ width, height }).toEqual({ width: expected.width, height: expected.height });

  const diff = new PNG({ width, height });
  const count = pixelmatch(expected.data, actual.data, diff.data, width, height);
  if (count > MAX_DIFFERENT_PIXELS) {
    mkdirSync(DIFFS, { recursive: true });
    writeFileSync(join(DIFFS, file), image);
    writeFileSync(join(DIFFS, file.replace(".png", ".diff.png")), PNG.sync.write(diff));
    throw new Error(
      `${count} pixels of ${file} changed. See out/visual-diffs/, and run "bun run test:update" if it is wanted`,
    );
  }
});

test("every image has a story", () => {
  const images = existsSync(SNAPSHOTS) ? readdirSync(SNAPSHOTS) : [];
  const unused = images.filter((file) => !slides.has(file));
  if (UPDATE) {
    for (const file of unused) rmSync(join(SNAPSHOTS, file));
    return;
  }
  expect(unused).toEqual([]);
});
