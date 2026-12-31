import type { APIRoute } from "astro";
import { brokenItems, items, mentions, typeLabel } from "../lib/catalog";
import { SITE } from "../lib/site";

function block(item: (typeof items)[number], extra: string[] = []) {
  const lines = [
    `## ${item.title}`,
    "",
    `- Type: ${typeLabel(item.type)}`,
    `- Description: ${item.description}`,
  ];
  if (item.creator) lines.push(`- Creator: ${item.creator}`);
  if (item.first_episode !== null) lines.push(`- Mentioned in Ep ${item.first_episode}`);
  if (item.url && item.url_check?.result !== "error") lines.push(`- Link: ${item.url}`);
  if (item.source) lines.push(`- Source: ${item.source}`);
  if (item.source_note) lines.push(`- Note: ${item.source_note}`);
  lines.push(...extra);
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
    "",
    "# Items",
    "",
  ];
  for (const item of items) {
    const extra = brokenItems().some((broken) => broken.id === item.id)
      ? ["- Link status: the address does not currently open a working page."]
      : [];
    chunks.push(...block(item, extra));
  }
  chunks.push("# Know the link?", "");
  for (const item of mentions) chunks.push(...block(item, ["- Link status: no confirmed link."]));
  return new Response(chunks.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
