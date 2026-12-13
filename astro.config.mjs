// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://smart-ace-designs.github.io",
  base: "/astro-product-preview-card",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "astro/virtual-modules/transitions-router.js",
        "astro/virtual-modules/transitions-types.js",
        "astro/virtual-modules/transitions-events.js",
        "astro/virtual-modules/transitions-swap-functions.js",
      ],
    },
  },
  fonts: [
    {
      name: "Fraunces",
      provider: fontProviders.google(),
      cssVariable: "--font-fraunces",
      weights: [400, 600],
      styles: ["normal"],
    },
    {
      name: "Montserrat",
      provider: fontProviders.google(),
      cssVariable: "--font-montserrat",
      weights: [400],
      styles: ["normal"],
    },
  ],
});
