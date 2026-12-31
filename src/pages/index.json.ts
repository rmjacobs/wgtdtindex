import type { APIRoute } from "astro";
import dataset from "../data/community.json";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
  const body = {
    schema: `${SITE.url}/community.schema.json`,
    documentation: `${SITE.url}/about/`,
    ...dataset,
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
