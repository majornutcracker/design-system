import { writeFile } from "node:fs/promises";
import { defineConfig } from "tsup";
import { tokensCss } from "./src/css/tokensCss";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  onSuccess: async () => {
    await writeFile("dist/tokens.css", tokensCss());
  },
});
