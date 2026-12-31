import type { APIRoute } from "astro";
import { TYPES, items, prompts } from "../lib/catalog";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description} Made by a listener. Not affiliated with or run by We Get To Do This.`,
    "",
    "An item belongs if it is plugged in the show's donation or supporter section, or if Adam or Jimmy say a listener or producer built or shared it.",
    "",
    `Last updated: ${SITE.updated}. ${items.length} items, including ${prompts().length} prompts.`,
    `Listeners are encouraged to send in missing items at ${SITE.url}/submit/.`,
    "",
    "## Key pages",
    "",
    `- [Home](${SITE.url}/): Search, type filters, and the community card grid.`,
    `- [Prompts](${SITE.url}/prompts/): Shared prompts with full text.`,
    `- [Add an item](${SITE.url}/submit/): How to send in something you built or a missing item.`,
    `- [About](${SITE.url}/about/): Inclusion rule and disclaimer.`,
    "",
    "## Submissions",
    "",
    `Send a missing item or link from ${SITE.url}/submit/. Use the subject "WGTDT Index suggestion: <title>" and include the title, URL, creator, what it is, and the episode where it was mentioned, if known.`,
    `Suggestions can also be filed with the GitHub issue template: ${SITE.submitIssueUrl}`,
    "",
    "## Types",
    "",
    ...TYPES.map((entry) => {
      const count = items.filter((item) => item.type === entry.type).length;
      return `- ${entry.label}: ${count} items.`;
    }),
    "",
    "## Machine-readable",
    "",
    `- [index.json](${SITE.url}/index.json): All listed items.`,
    `- [llms-full.txt](${SITE.url}/llms-full.txt): All items and prompt text.`,
    `- [RSS](${SITE.url}/feed.xml): Items.`,
    `- [Sitemap](${SITE.url}/sitemap.xml): Pages.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
