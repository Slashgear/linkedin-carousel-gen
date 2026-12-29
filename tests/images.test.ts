import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  getPlaceholder,
  getPlaceholderSync,
  loadImageAsDataUrl,
  loadImageAsDataUrlSync,
  loadImageFromUrl,
  placeholders,
} from "../src/lib/images";

const logoPath = resolve(import.meta.dir, "../assets/placeholders/logo.svg");
const logoDataUrl = `data:image/svg+xml;base64,${readFileSync(logoPath, "base64")}`;

// The async and sync loaders must behave the same way
const loaders = {
  loadImageAsDataUrl,
  loadImageAsDataUrlSync: async (path: string) => loadImageAsDataUrlSync(path),
};

for (const [name, load] of Object.entries(loaders)) {
  describe(name, () => {
    let dir: string;

    beforeAll(() => {
      dir = mkdtempSync(join(tmpdir(), "carousel-images-"));
    });

    afterAll(() => {
      rmSync(dir, { recursive: true });
    });

    test("loads a path relative to assets/", async () => {
      expect(await load("placeholders/logo.svg")).toBe(logoDataUrl);
    });

    test("loads a path relative to the current directory first", async () => {
      const cwd = process.cwd();
      mkdirSync(join(dir, "placeholders"), { recursive: true });
      writeFileSync(join(dir, "placeholders/logo.svg"), "data");
      try {
        process.chdir(dir);
        const image = "data:image/svg+xml;base64,ZGF0YQ==";

        expect(await load("placeholders/logo.svg")).toBe(image);
        expect(await load("./placeholders/logo.svg")).toBe(image);
        // The placeholders always come from the package
        expect(getPlaceholderSync("logo")).toBe(logoDataUrl);
        expect(await getPlaceholder("logo")).toBe(logoDataUrl);
      } finally {
        process.chdir(cwd);
      }
    });

    test("loads an absolute path", async () => {
      expect(await load(logoPath)).toBe(logoDataUrl);
    });

    test.each([
      ["a.png", "image/png"],
      ["a.jpg", "image/jpeg"],
      ["a.jpeg", "image/jpeg"],
      ["a.gif", "image/gif"],
      ["a.webp", "image/webp"],
      ["a.PNG", "image/png"],
      ["a.bin", "application/octet-stream"],
    ])("detects the type of %s", async (file, mimeType) => {
      const path = join(dir, file);
      writeFileSync(path, "data");

      expect(await load(path)).toBe(`data:${mimeType};base64,ZGF0YQ==`);
    });

    test("detects the type from the content before the extension", async () => {
      const path = join(dir, "photo.jpg");
      writeFileSync(path, Buffer.from("RIFF\0\0\0\0WEBPVP8 ", "latin1"));

      expect(await load(path)).toStartWith("data:image/webp;base64,");
    });

    test("names the missing file in the error", async () => {
      await expect(load("missing.png")).rejects.toThrow(/Image not found: .*missing\.png/);
    });
  });
}

test("placeholders all load", async () => {
  for (const name of Object.keys(placeholders) as (keyof typeof placeholders)[]) {
    const image = getPlaceholderSync(name);

    expect(image).toStartWith("data:image/svg+xml;base64,");
    expect(await getPlaceholder(name)).toBe(image);
  }
});

describe("loadImageFromUrl", () => {
  const withType = (type: string, body: string) => () =>
    new Response(body, { headers: { "content-type": type } });
  const svg = '<?xml version="1.0"?>\n<!-- A logo -->\n<svg xmlns="http://www.w3.org/2000/svg"/>';
  const responses: Record<string, () => Response> = {
    "/photo.webp": withType("image/webp", "data"),
    "/logo": withType("application/octet-stream", svg),
    "/login": withType("text/html; charset=utf-8", "<!doctype html><html><svg></svg></html>"),
  };
  let server: ReturnType<typeof Bun.serve>;

  beforeAll(() => {
    server = Bun.serve({
      port: 0,
      hostname: "127.0.0.1",
      fetch: (request) =>
        responses[new URL(request.url).pathname]?.() ?? new Response("Not found", { status: 404 }),
    });
  });

  afterAll(async () => {
    await server.stop(true);
  });

  test("uses the content type of the response", async () => {
    const url = new URL("/photo.webp", server.url).href;

    expect(await loadImageFromUrl(url)).toBe("data:image/webp;base64,ZGF0YQ==");
  });

  test("detects an image that has another content type", async () => {
    const url = new URL("/logo", server.url).href;

    expect(await loadImageFromUrl(url)).toStartWith("data:image/svg+xml;base64,");
  });

  test("rejects a web page", async () => {
    const url = new URL("/login", server.url).href;

    await expect(loadImageFromUrl(url)).rejects.toThrow(`Not an image: ${url} (text/html)`);
  });

  test("names the URL in the error when the request fails", async () => {
    const url = new URL("/missing.png", server.url).href;

    await expect(loadImageFromUrl(url)).rejects.toThrow(`Failed to fetch image: ${url}`);
  });
});
