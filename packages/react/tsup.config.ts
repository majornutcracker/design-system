import { readdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { defineConfig } from "tsup";

/**
 * One stylesheet for consumers: the tokens of core plus the CSS that lives
 * next to each component. Everything sits in cascade layers, so any rule of
 * the consumer outside a layer wins without fighting specificity.
 */
async function buildStylesheet() {
  const { resolve } = createRequire(import.meta.url);
  const componentFiles = (
    await readdir("src/components", { recursive: true })
  ).filter((file) => file.endsWith(".css"));
  const [tokens, ...sources] = await Promise.all(
    [
      resolve("@majornutcracker/design-system-core/tokens.css"),
      "src/styles/base.css",
      ...componentFiles.sort().map((file) => join("src/components", file)),
    ].map((file) => readFile(file, "utf8")),
  );

  await writeFile(
    "dist/styles.css",
    [
      "@layer mn.tokens, mn.components;",
      tokens,
      "@layer mn.components {",
      sources.join("\n"),
      "}",
      "",
    ].join("\n"),
  );
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  // Off: the Rollup pass behind it drops the "use client" directive. Bundlers
  // still tree-shake the package through `sideEffects`.
  treeshake: false,
  banner: { js: '"use client";' },
  external: ["react", "react-dom", "@majornutcracker/design-system-core"],
  onSuccess: buildStylesheet,
});
