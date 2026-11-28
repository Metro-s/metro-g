// Metro's site: a static build for GitHub Pages at https://metro-s.github.io (the root, no base path).
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://metro-s.github.io",
  base: "/",
  output: "static",
  build: { format: "file", inlineStylesheets: "never" },
  compressHTML: false,
});
