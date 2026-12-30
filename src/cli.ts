#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { parseArgs } from "node:util";

const PACKAGE_DIR = resolve(import.meta.dirname, "..");
const HELP = `Create a carousel project

Usage: npx @slashgear/linkedin-carousel-gen@latest <folder>

Options:
  --no-install  Only create the files
  --help        Show this message`;

interface PackageJson {
  name: string;
  version: string;
  dependencies: Record<string, string>;
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function readArguments() {
  try {
    return parseArgs({
      allowPositionals: true,
      options: { "no-install": { type: "boolean" }, help: { type: "boolean", short: "h" } },
    });
  } catch (error) {
    return fail(`${(error as Error).message}\n\n${HELP}`);
  }
}

function createFiles(dir: string, isBun: boolean, generate: string) {
  const { name, version, dependencies } = JSON.parse(
    readFileSync(resolve(PACKAGE_DIR, "package.json"), "utf8"),
  ) as PackageJson;
  // The rules of npm: lowercase, without spaces
  const projectName = basename(dir)
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^[._-]+/, "");

  mkdirSync(dir, { recursive: true });
  cpSync(resolve(PACKAGE_DIR, "template"), dir, { recursive: true });
  const agents = resolve(dir, "AGENTS.md");
  writeFileSync(agents, readFileSync(agents, "utf8").replaceAll("npm run generate", generate));
  // npm doesn't publish the files with this name
  writeFileSync(resolve(dir, ".gitignore"), "node_modules\n");
  writeFileSync(
    resolve(dir, "package.json"),
    `${JSON.stringify(
      {
        name: projectName || "carousel",
        private: true,
        type: "module",
        scripts: { generate: `${isBun ? "bun" : "tsx"} carousel.tsx` },
        dependencies: { [name]: `^${version}`, react: dependencies.react },
        devDependencies: { "@types/node": "^24.0.0", ...(!isBun && { tsx: "^4.0.0" }) },
      },
      null,
      2,
    )}\n`,
  );
}

const { values, positionals } = readArguments();
const [folder] = positionals;

if (values.help) {
  console.log(HELP);
  process.exit();
}
if (!folder || positionals.length > 1) fail(HELP);

const dir = resolve(folder);
if (existsSync(dir) && readdirSync(dir).length > 0) fail(`The folder is not empty: ${dir}`);

// Set by the command that runs this file, such as "pnpm/10.0.0 npm/? node/v26.0.0"
const manager = process.env.npm_config_user_agent?.match(/^(npm|pnpm|yarn|bun)\//)?.[1] ?? "npm";
const install = `${manager} install`;
const generate = `${manager} run generate`;

createFiles(dir, manager === "bun", generate);
console.log(`Project created in ${dir}`);

const commands = [install, generate];
if (!values["no-install"]) {
  while (commands.length > 0) {
    console.log(`\n> ${commands[0]}`);
    // On Windows, the package managers are scripts that need a shell
    const { status } = spawnSync(commands[0]!, { cwd: dir, stdio: "inherit", shell: true });
    if (status !== 0) break;
    commands.shift();
  }
}

if (commands.length === 0) {
  console.log(`
Your first carousel is in ${resolve(dir, "carousel.pdf")}
Change the slides in carousel.tsx, then run "${generate}" in this folder.`);
} else {
  const isFailure = !values["no-install"];
  console.log(`\n${isFailure ? "This command failed. To continue, run" : "Next, run"}:

  cd ${JSON.stringify(folder)}
${commands.map((command) => `  ${command}`).join("\n")}`);
  if (isFailure) process.exitCode = 1;
}
