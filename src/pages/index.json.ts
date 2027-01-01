import type { APIRoute } from "astro";
import dataset from "../data/community.json";
import { items } from "../lib/catalog";
import { SITE } from "../lib/site";

export const GET: APIRoute = () => {
  const { unlinked_mentions, unlinked_counts_by_type, ...published } = dataset;
  const counts = Object.fromEntries(
    Object.keys(dataset.counts_by_type).map((type) => [type, items.filter((item) => item.type === type).length]),
  );
  const body = {
    schema: `${SITE.url}/community.schema.json`,
    documentation: `${SITE.url}/about/`,
    submit: `${SITE.url}/submit/`,
    submitIssue: SITE.submitIssueUrl,
    ...published,
    generated: SITE.updated,
    counts_by_type: counts,
    total_items: items.length,
    items,
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
