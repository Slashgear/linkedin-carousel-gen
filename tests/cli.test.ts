import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import * as slides from "../src/slides/generic";
import * as themes from "../src/theme/presets";

const cli = resolve(import.meta.dir, "../src/cli.ts");
let dir: string;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "carousel-cli-"));
});

afterAll(() => {
  rmSync(dir, { recursive: true });
});

function run(args: string[], manager = "npm") {
  const { exitCode, stdout, stderr } = Bun.spawnSync([process.execPath, cli, ...args], {
    cwd: dir,
    env: { ...process.env, npm_config_user_agent: `${manager}/1.0.0 node/v26.0.0` },
  });
  return { exitCode, stdout: stdout.toString(), stderr: stderr.toString() };
}

test("creates a project", async () => {
  const { exitCode, stdout } = run(["My Carousel", "--no-install"]);

  expect(exitCode).toBe(0);
  expect(stdout).toContain('cd "My Carousel"\n  npm install\n  npm run generate');
  expect(readdirSync(join(dir, "My Carousel")).sort()).toEqual([
    ".gitignore",
    "AGENTS.md",
    "carousel.tsx",
    "package.json",
    "tsconfig.json",
  ]);
  expect(await Bun.file(join(dir, "My Carousel/package.json")).json()).toMatchObject({
    name: "my-carousel",
    type: "module",
    scripts: { generate: "tsx carousel.tsx" },
    devDependencies: { tsx: expect.any(String) },
  });
});

test("uses the package manager that runs it", async () => {
  const { stdout } = run(["with-bun", "--no-install"], "bun");
  const { scripts, devDependencies } = await Bun.file(join(dir, "with-bun/package.json")).json();

  expect(stdout).toContain("bun install\n  bun run generate");
  expect(scripts.generate).toBe("bun carousel.tsx");
  expect(devDependencies.tsx).toBeUndefined();
  expect(await Bun.file(join(dir, "with-bun/AGENTS.md")).text()).toContain("`bun run generate`");
});

test("the instructions for agents are up to date", async () => {
  const text = await Bun.file(resolve(import.meta.dir, "../template/AGENTS.md")).text();
  const rows = Array.from(text.matchAll(/^\| `(\w+)`/gm), ([, name]) => name!);

  expect(rows.sort()).toEqual(Object.keys(slides).sort());
  for (const name of Object.keys(themes)) expect(text).toContain(`\`${name}\``);
});

test("doesn't write in a folder with files", async () => {
  await Bun.write(join(dir, "used/notes.txt"), "Notes");
  const { exitCode, stderr } = run(["used", "--no-install"]);

  expect(exitCode).toBe(1);
  expect(stderr).toContain("The folder is not empty");
  expect(readdirSync(join(dir, "used"))).toEqual(["notes.txt"]);
});

test("explains its usage", () => {
  expect(run([])).toMatchObject({ exitCode: 1, stderr: expect.stringContaining("Usage: npx") });
  expect(run(["a", "--unknown"])).toMatchObject({ exitCode: 1 });
  expect(run(["--help"])).toMatchObject({
    exitCode: 0,
    stdout: expect.stringContaining("Usage: npx"),
  });
});
