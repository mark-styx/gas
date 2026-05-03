import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export const SITE_URL = "https://glue-it-and-screw-it.com";

export default defineConfig({
  site: SITE_URL,
  trailingSlash: "ignore",
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: { theme: "github-dark", wrap: true },
  },
  image: { responsiveStyles: true },
});
