import type { APIRoute } from "astro";
import { allEntries, categories, episodePages, notePages, peoplePages } from "../lib/catalog";
import { SITE } from "../lib/site";

function url(path: string, updated = SITE.updated) {
  return `  <url><loc>${SITE.url}${path}</loc><lastmod>${updated}</lastmod></url>`;
}

export const GET: APIRoute = () => {
  const paths = [
    url("/"),
    url("/search/"),
    url("/categories/"),
    url("/episodes/"),
    url("/prompts/"),
    url("/people/"),
    url("/about/"),
    url("/submit/"),
    ...categories.map((c) => url(`/categories/${c.slug}/`)),
    ...episodePages().map((e) => url(`/episodes/${e.number}/`, e.date)),
    ...notePages().map((n) => url(`/notes/${n.slug}/`, n.date)),
    ...peoplePages().map((p) => url(`/people/${p.slug}/`)),
    ...allEntries.map((entry) =>
      url(entry.prompt_slug ? `/prompts/${entry.prompt_slug}/` : `/entries/${entry.slug}/`, entry.updated),
    ),
    ...allEntries
      .filter((entry) => entry.prompt_slug && (entry.prompt_local || entry.prompt_text))
      .map((entry) => url(`/prompts/${entry.prompt_slug}.txt`, entry.updated)),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
