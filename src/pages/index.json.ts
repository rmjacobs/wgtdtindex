import type { APIRoute } from "astro";
import dataset from "../data/resources.json";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
  const body = {
    schema: "https://wgtdtindex.com/resources.schema.json",
    documentation: `${SITE.url}/about/`,
    ...dataset,
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
