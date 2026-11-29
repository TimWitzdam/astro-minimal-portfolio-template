import { defineConfig } from "astro/config";
import icon from "astro-icon";
import { unified } from "@astrojs/markdown-remark";
import { remarkReadingTime } from "./remark-reading-time.mjs";
import cloudflare from "@astrojs/cloudflare";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [icon()],
  output: "server",

  adapter: cloudflare({
    // All images in this template are plain URLs (public/ or remote),
    // so no image transformation is needed on the Worker.
    imageService: "passthrough",
  }),

  // No sessions are used, so skip the automatic KV binding provisioning.
  session: false,

  markdown: {
    // Astro 7 defaults to the Sätteri processor, which does not support
    // remark plugins. Stay on the unified pipeline for the reading-time plugin.
    processor: unified({ remarkPlugins: [remarkReadingTime] }),
  },

  // Keep the previous whitespace handling from Astro 6 and earlier.
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },
});
