import { macPad } from "./tools/macPad";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [macPad()],
  build: {
    // The offline HTML includes the JS and CSS bundles without an assets folder.
    assetsInlineLimit: (path) =>
      path.endsWith("/vignettes.png") ||
      path.includes("/menu/postcards/") ||
      path.includes("/render/maps/")
        ? true
        : undefined,
  },
});
