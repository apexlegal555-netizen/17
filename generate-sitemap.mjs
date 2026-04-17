/**
 * generate-sitemap.mjs
 *
 * Generates public/sitemap.xml at build time from the known route list.
 * Reads VITE_BASE_URL from the environment so the sitemap is correct
 * for development, staging, and production.
 *
 * Usage:  node generate-sitemap.mjs
 *         (typically invoked via `npm run sitemap` before or after build)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseUrl = process.env.VITE_BASE_URL || "https://valustrat.com";

// All public routes — add new routes here when pages are created.
const routes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/expertise", priority: "0.8", changefreq: "monthly" },
  { path: "/services", priority: "0.8", changefreq: "monthly" },
  { path: "/team", priority: "0.7", changefreq: "monthly" },
  { path: "/about", priority: "0.7", changefreq: "monthly" },
  { path: "/contact", priority: "0.9", changefreq: "monthly" },
];

function generateXml() {
  const urls = routes
    .map(
      (r) => `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <priority>${r.priority}</priority>
    <changefreq>${r.changefreq}</changefreq>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const output = path.resolve(__dirname, "public", "sitemap.xml");
fs.writeFileSync(output, generateXml(), "utf-8");
console.log(`[sitemap] Generated ${output} for ${baseUrl}`);
