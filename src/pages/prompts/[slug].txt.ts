import type { APIRoute } from "astro";
import { promptText, resources } from "../../lib/catalog";

export function getStaticPaths() {
  return resources
    .filter((entry) => entry.prompt_slug && promptText(entry))
    .map((entry) => ({ params: { slug: entry.prompt_slug } }));
}

export const GET: APIRoute = ({ params }) => {
  const entry = resources.find((item) => item.prompt_slug === params.slug);
  const text = entry ? promptText(entry) : null;
  if (!entry || !text) return new Response("Not found", { status: 404 });
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
