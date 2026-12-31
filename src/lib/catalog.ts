import { readFileSync } from "node:fs";
import { join } from "node:path";
import dataset from "../data/resources.json";

export type EpisodeRef = {
  episode: number | null;
  post: string;
  date: string;
  episode_note?: string;
};

export type Entry = {
  title: string;
  url: string | null;
  category: string;
  description: string;
  mentioned_or_created_by: string | null;
  episodes: EpisodeRef[];
  sources: string[];
  note_labels?: string[];
  http_status?: string | null;
  url_check?: string;
  prompt_file?: string | null;
  slug: string;
  display_category: string;
  category_slug: string;
  updated: string;
  kind: "resource" | "unlinked";
  prompt_slug?: string;
  prompt_local?: string;
  prompt_text?: string;
  prompt_summary?: string;
  prompt_pages?: string[];
  related_url?: string;
  passage_urls?: string[];
  alternate_urls?: string[];
  url_as_linked?: string;
};

export type Category = {
  name: string;
  slug: string;
  priority: "primary" | "archive";
};

export const data = dataset;
export const categories = dataset.display_categories as Category[];
export const resources = dataset.resources as Entry[];
export const unlinked = dataset.unlinked_mentions as Entry[];
export const allEntries: Entry[] = [...resources, ...unlinked];

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function entryHref(entry: Entry): string {
  if (entry.prompt_slug) return `/prompts/${entry.prompt_slug}/`;
  return `/entries/${entry.slug}/`;
}

export function heading(entry: Entry): string {
  const label = entry.note_labels?.[0];
  if (label && (entry.title === "The Briefing (Adam Curry on Substack)" || entry.title === "WGTDT newsletter post")) {
    return label;
  }
  return entry.title;
}

export function latestDate(entry: Entry): string {
  const dates = entry.episodes.map((e) => e.date).filter(Boolean);
  return dates.sort().at(-1) ?? entry.updated;
}

export function entriesByCategory(slug: string): Entry[] {
  return allEntries
    .filter((e) => e.category_slug === slug)
    .sort((a, b) => latestDate(b).localeCompare(latestDate(a)) || heading(a).localeCompare(heading(b)));
}

export function categoryCount(slug: string): number {
  return resources.filter((e) => e.category_slug === slug).length;
}

export function promptText(entry: Entry): string | null {
  if (entry.prompt_text) return entry.prompt_text;
  if (!entry.prompt_local) return null;
  return readFileSync(join(process.cwd(), "src/data/prompts", entry.prompt_local), "utf8");
}

export type EpisodePage = {
  number: number;
  title: string;
  date: string;
  postUrl: string | null;
  entries: Entry[];
};

export type NotePage = {
  slug: string;
  title: string;
  date: string;
  postUrl: string | null;
  entries: Entry[];
};

function wgtdtSources(entry: Entry): string[] {
  return entry.sources.filter((s) => s.includes("wgtdt.com"));
}

function pickEpisodeUrl(number: number): string | null {
  const only = new Map<string, number>();
  const any = new Map<string, number>();
  for (const entry of resources) {
    const nums = entry.episodes.map((e) => e.episode);
    if (!nums.includes(number)) continue;
    const numbered = nums.filter((n): n is number => n !== null);
    const exclusive = numbered.length > 0 && numbered.every((n) => n === number) && nums.every((n) => n !== null);
    for (const source of wgtdtSources(entry)) {
      any.set(source, (any.get(source) ?? 0) + 1);
      if (exclusive) only.set(source, (only.get(source) ?? 0) + 1);
    }
  }
  const ranked = (map: Map<string, number>) =>
    [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const preferred = ranked(only)[0]?.[0] ?? ranked(any).find(([url]) => url.includes(`episode-${number}`) || url.includes(`episode-${number}`))?.[0];
  if (preferred) return preferred;
  const withNumber = ranked(any).find(([url]) => url.includes(String(number)));
  return withNumber?.[0] ?? ranked(any)[0]?.[0] ?? null;
}

function pickNoteUrl(title: string): string | null {
  const needle = slugify(title);
  const urls = new Set<string>();
  for (const entry of resources) {
    for (const source of wgtdtSources(entry)) urls.add(source);
  }
  const match = [...urls].find((url) => slugify(url.split("/").pop() ?? "") === needle);
  return match ?? null;
}

export function episodePages(): EpisodePage[] {
  const map = new Map<number, EpisodePage>();
  for (const entry of allEntries) {
    for (const ref of entry.episodes) {
      if (ref.episode === null) continue;
      const current = map.get(ref.episode);
      if (!current) {
        map.set(ref.episode, {
          number: ref.episode,
          title: ref.post,
          date: ref.date,
          postUrl: null,
          entries: [entry],
        });
      } else {
        if (!current.entries.includes(entry)) current.entries.push(entry);
        if (ref.date > current.date) current.date = ref.date;
      }
    }
  }
  return [...map.values()]
    .map((page) => ({
      ...page,
      postUrl: pickEpisodeUrl(page.number),
      entries: page.entries.sort((a, b) => heading(a).localeCompare(heading(b))),
    }))
    .sort((a, b) => b.number - a.number);
}

export function notePages(): NotePage[] {
  const map = new Map<string, NotePage>();
  for (const entry of allEntries) {
    for (const ref of entry.episodes) {
      if (ref.episode !== null) continue;
      const slug = slugify(ref.post);
      const current = map.get(slug);
      if (!current) {
        map.set(slug, {
          slug,
          title: ref.post,
          date: ref.date,
          postUrl: pickNoteUrl(ref.post),
          entries: [entry],
        });
      } else if (!current.entries.includes(entry)) {
        current.entries.push(entry);
      }
    }
  }
  return [...map.values()].sort((a, b) => b.date.localeCompare(a.date));
}

export type PersonPage = {
  slug: string;
  name: string;
  entries: Entry[];
};

export function peoplePages(): PersonPage[] {
  const map = new Map<string, PersonPage>();
  for (const entry of allEntries) {
    const name = entry.mentioned_or_created_by;
    if (!name) continue;
    const slug = slugify(name);
    const current = map.get(slug);
    if (!current) map.set(slug, { slug, name, entries: [entry] });
    else current.entries.push(entry);
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function latestEntries(limit = 8): Entry[] {
  return [...resources].sort((a, b) => latestDate(b).localeCompare(latestDate(a)) || heading(a).localeCompare(heading(b))).slice(0, limit);
}

export function searchBlob(entry: Entry): string {
  return [
    entry.title,
    heading(entry),
    entry.description,
    entry.display_category,
    entry.mentioned_or_created_by ?? "",
    entry.url ?? "",
    ...(entry.note_labels ?? []),
    ...entry.episodes.map((e) => `${e.episode ?? ""} ${e.post}`),
  ]
    .join(" ")
    .toLowerCase();
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
