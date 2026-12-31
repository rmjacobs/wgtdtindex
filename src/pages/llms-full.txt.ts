import type { APIRoute } from "astro";
import { items, typeLabel } from "../lib/catalog";
import { SITE } from "../lib/site";

function block(item: (typeof items)[number]) {
  const lines = [
    `## ${item.title}`,
    "",
    `- Type: ${typeLabel(item.type)}`,
    `- Description: ${item.description}`,
  ];
  if (item.creator) lines.push(`- Creator: ${item.creator}`);
  if (item.first_episode !== null) lines.push(`- Mentioned in Ep ${item.first_episode}`);
  if (item.url) lines.push(`- Link: ${item.url}`);
  if (item.source) lines.push(`- Source: ${item.source}`);
  if (item.source_note) lines.push(`- Note: ${item.source_note}`);
  if (item.prompt_text) {
    lines.push("", "### Prompt text", "", item.prompt_text.trimEnd());
  }
  lines.push("");
  return lines;
}

export const GET: APIRoute = () => {
  const chunks = [
    `# ${SITE.name}`,
    "",
    "> Community hub export. Made by a listener. Not affiliated with or run by We Get To Do This.",
    "",
    `Last updated: ${SITE.updated}`,
    `Add an item: ${SITE.url}/submit/`,
    `GitHub issue template: ${SITE.submitIssueUrl}`,
    "",
    "# Items",
    "",
  ];
  for (const item of items) chunks.push(...block(item));
  return new Response(chunks.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
