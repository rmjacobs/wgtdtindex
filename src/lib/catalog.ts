import dataset from "../data/community.json";

export type ItemType = "Site/App" | "Prompt" | "Project" | "Community/Meetup" | "Listener Business";

export type UrlCheck = {
  status: number | null;
  result: string;
  final_url?: string;
  error?: string;
};

export type Item = {
  id: string;
  title: string;
  url: string | null;
  description: string;
  type: ItemType;
  creator: string | null;
  first_episode: number | null;
  other_episodes?: number[];
  source: string | null;
  source_episode?: number | null;
  source_note?: string;
  first_episode_source?: string;
  notes?: string;
  url_check?: UrlCheck;
  prompt_text?: string;
  prompt_file_url?: string | null;
  prompt_page?: string;
  alternative_urls?: { url: string; url_check?: UrlCheck }[];
};

export const TYPES: { type: ItemType; label: string; slug: string }[] = [
  { type: "Site/App", label: "Sites & Apps", slug: "sites-and-apps" },
  { type: "Prompt", label: "Prompts", slug: "prompts" },
  { type: "Project", label: "Projects", slug: "projects" },
  { type: "Listener Business", label: "Listener Businesses", slug: "listener-businesses" },
  { type: "Community/Meetup", label: "Meetups & Community", slug: "meetups-and-community" },
];

export const data = dataset;
export const items = dataset.items as Item[];
export const mentions = dataset.unlinked_mentions as Item[];

export function typeLabel(type: ItemType): string {
  return TYPES.find((entry) => entry.type === type)?.label ?? type;
}

export function typeSlug(type: ItemType): string {
  return TYPES.find((entry) => entry.type === type)?.slug ?? type;
}

export function isBroken(item: Item): boolean {
  return item.url_check?.result === "error";
}

export function listedItems(): Item[] {
  return items.filter((item) => !isBroken(item));
}

export function brokenItems(): Item[] {
  return items.filter((item) => isBroken(item));
}

export function prompts(): Item[] {
  return items.filter((item) => item.type === "Prompt" && item.prompt_text);
}

export function promptHref(item: Item): string {
  return `/prompts/${item.id}/`;
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function searchBlob(item: Item): string {
  return [item.title, item.creator ?? "", item.description, typeLabel(item.type), item.url ?? "", item.first_episode ?? ""]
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
