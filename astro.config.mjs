import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// A static site: builds to ./dist for Cloudflare.
export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
