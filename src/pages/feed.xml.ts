import type { APIRoute } from "astro";
import { items, promptHref } from "../lib/catalog";
import { SITE } from "../lib/site";

function escape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const GET: APIRoute = () => {
  const entries = [...items]
    .sort((a, b) => (b.first_episode ?? 0) - (a.first_episode ?? 0) || a.title.localeCompare(b.title))
    .map((item) => {
      const link = item.type === "Prompt" ? `${SITE.url}${promptHref(item)}` : `${SITE.url}/#${item.id}`;
      return `    <item>
      <title>${escape(item.title)}</title>
      <link>${link}</link>
      <guid>${SITE.url}/#${item.id}</guid>
      <description>${escape(item.description)}</description>
      <category>${escape(item.type)}</category>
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
${entries.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
