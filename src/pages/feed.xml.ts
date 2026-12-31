import type { APIRoute } from "astro";
import { heading, latestDate, resources } from "../lib/catalog";
import { SITE } from "../lib/site";

function escape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const GET: APIRoute = () => {
  const items = [...resources]
    .sort((a, b) => latestDate(b).localeCompare(latestDate(a)) || heading(a).localeCompare(heading(b)))
    .slice(0, 40)
    .map((entry) => {
      const link = `${SITE.url}${entry.prompt_slug ? `/prompts/${entry.prompt_slug}/` : `/entries/${entry.slug}/`}`;
      return `    <item>
      <title>${escape(heading(entry))}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(`${latestDate(entry)}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(entry.description)}</description>
      <category>${escape(entry.display_category)}</category>
    </item>`;
    });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(SITE.name)}</title>
    <link>${SITE.url}/</link>
    <description>${escape(SITE.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date(`${SITE.updated}T00:00:00Z`).toUTCString()}</lastBuildDate>
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
