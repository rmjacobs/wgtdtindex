import type { APIRoute } from "astro";
import { allEntries, heading, latestDate, promptText } from "../lib/catalog";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
  const chunks = [
    `# ${SITE.name}`,
    "",
    `> Full index export. Made by a listener. Not affiliated with or run by We Get To Do This.`,
    "",
    `Last updated: ${SITE.updated}`,
    "",
  ];
  for (const entry of allEntries) {
    const path = entry.prompt_slug ? `/prompts/${entry.prompt_slug}/` : `/entries/${entry.slug}/`;
    chunks.push(`## ${heading(entry)}`);
    chunks.push("");
    chunks.push(`- URL on this site: ${SITE.url}${path}`);
    chunks.push(`- Category: ${entry.display_category}`);
    chunks.push(`- Description: ${entry.description}`);
    if (entry.url) chunks.push(`- Link: ${entry.url}`);
    if (entry.mentioned_or_created_by) chunks.push(`- Person: ${entry.mentioned_or_created_by}`);
    chunks.push(`- Last updated: ${latestDate(entry)}`);
    chunks.push(`- Episodes: ${entry.episodes.map((e) => (e.episode === null ? e.post : `Episode ${e.episode}`)).join("; ")}`);
    chunks.push(`- Sources: ${entry.sources.join("; ")}`);
    const text = promptText(entry);
    if (text) {
      chunks.push("");
      chunks.push("### Prompt text");
      chunks.push("");
      chunks.push(text.trimEnd());
    }
    chunks.push("");
  }
  return new Response(chunks.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
