import type { APIRoute } from "astro";
import { categories, categoryCount, resources } from "../lib/catalog";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description} Made by a listener. Not affiliated with or run by We Get To Do This.`,
    "",
    `Last updated: ${SITE.updated}. ${resources.length} linked entries.`,
    "",
    "## Key pages",
    "",
    `- [Home](${SITE.url}/): Search, categories, latest additions, prompts, and community projects.`,
    `- [Full index](${SITE.url}/search/): Every entry, with filters for category, episode, and person.`,
    `- [Episodes](${SITE.url}/episodes/): Browse by episode and open the show notes.`,
    `- [Prompts](${SITE.url}/prompts/): Shared AI prompts, with full text and plain-text files.`,
    `- [About](${SITE.url}/about/): Who keeps the index, and the listener sites it credits.`,
    `- [Suggest a link](${SITE.url}/submit/): How to send a missing mention.`,
    "",
    "## Categories",
    "",
    ...categories.map((c) => `- [${c.name}](${SITE.url}/categories/${c.slug}/): ${categoryCount(c.slug)} linked entries.`),
    "",
    "## Machine-readable",
    "",
    `- [index.json](${SITE.url}/index.json): Full dataset.`,
    `- [llms-full.txt](${SITE.url}/llms-full.txt): All entries and prompt text.`,
    `- [RSS](${SITE.url}/feed.xml): Recent entries.`,
    `- [Sitemap](${SITE.url}/sitemap.xml): All pages.`,
    "",
    "## Companion",
    "",
    `- [GetToNation shelf](${SITE.shelfUrl}): A listener companion shelf. Overlap is expected.`,
    `- [We Get To Do This](${SITE.showUrl}): The show.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
