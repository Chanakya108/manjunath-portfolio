import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

const env = loadEnv("", process.cwd(), "");
const site = (process.env.SITE_URL || env.SITE_URL || "").replace(/\/$/, "");

if (!site && process.argv.includes("build")) {
  console.warn(
    "\n  SITE_URL is not set. Canonical URLs, the sitemap and robots.txt will point at a placeholder domain.\n  Set it in .env before publishing.\n",
  );
}

export default defineConfig({
  site: site || "https://manjunathp.example",
  // One URL form per page: links, canonicals and the sitemap all end in a slash.
  trailingSlash: "always",
  output: "static",
  build: { inlineStylesheets: "always" },
  vite: { ssr: { external: ["@resvg/resvg-js", "satori"] } },
});
