import type { APIRoute } from "astro";
import { TYPES, items, mentions, prompts } from "../lib/catalog";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description} Made by a listener. Not affiliated with or run by We Get To Do This.`,
    "",
    "An item belongs if it is plugged in the show's donation or supporter section, or if Adam or Jimmy say a listener or producer built or shared it.",
    "",
    `Last updated: ${SITE.updated}. ${items.length} items, ${prompts().length} prompts, ${mentions.length} mentions without a confirmed link.`,
    "One listed address, freestatefp.com, currently returns 404 and is shown without a link.",
    "",
    "## Key pages",
    "",
    `- [Home](${SITE.url}/): Search, type filters, and the community card grid.`,
    `- [Prompts](${SITE.url}/prompts/): Shared prompts with full text.`,
    `- [Know the link?](${SITE.url}/#know-the-link): Mentions and broken addresses.`,
    `- [About](${SITE.url}/about/): Inclusion rule and disclaimer.`,
    `- [Suggest an item](${SITE.url}/submit/): How to send a missing item or link.`,
    "",
    "## Submissions",
    "",
    `Send a missing item or link to ${SITE.submitEmail}. Use the subject "WGTDT Index suggestion: <title>" and include the title, URL, creator, what it is, and the episode where it was mentioned, if known.`,
    "Suggestions can also be filed with the GitHub issue template suggest-a-link.yml.",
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
    `- [index.json](${SITE.url}/index.json): Full dataset.`,
    `- [llms-full.txt](${SITE.url}/llms-full.txt): All items and prompt text.`,
    `- [RSS](${SITE.url}/feed.xml): Items.`,
    `- [Sitemap](${SITE.url}/sitemap.xml): Pages.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
