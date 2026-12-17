import { defineConfig } from "vite";

export default defineConfig({
  build: {
    // The offline HTML includes the JS and CSS bundles without an assets folder.
    assetsInlineLimit: (path) =>
      path.endsWith("/honey-bay.webp") ||
      path.includes("/menu/postcards/") ||
      path.includes("/render/maps/")
        ? true
        : undefined,
  },
});
