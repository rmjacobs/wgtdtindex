import type { APIRoute } from "astro";
import { prompts } from "../lib/catalog";
import { SITE } from "../lib/site";

function url(path: string) {
  return `  <url><loc>${SITE.url}${path}</loc><lastmod>${SITE.updated}</lastmod></url>`;
}

export const GET: APIRoute = () => {
  const paths = [
    url("/"),
    url("/prompts/"),
    url("/about/"),
    url("/submit/"),
    ...prompts().map((item) => url(`/prompts/${item.id}/`)),
    ...prompts().map((item) => url(`/prompts/${item.id}.txt`)),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
