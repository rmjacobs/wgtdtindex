import type { APIRoute } from "astro";
import { prompts } from "../../lib/catalog";

export function getStaticPaths() {
  return prompts().map((item) => ({ params: { slug: item.id } }));
}

export const GET: APIRoute = ({ params }) => {
  const item = prompts().find((entry) => entry.id === params.slug);
  if (!item?.prompt_text) return new Response("Not found", { status: 404 });
  return new Response(item.prompt_text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
