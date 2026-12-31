export const SITE = {
  name: "WGTDT Index",
  url: "https://wgtdtindex.com",
  tagline: "A listener-made index of We Get To Do This",
  description:
    "A listener-made index of links, books, tools, community projects, and AI prompts mentioned on We Get To Do This with Adam Curry and Pastor Jimmy Pruitt.",
  showUrl: "https://www.wgtdt.com/",
  shelfUrl: "https://gettonation.com/shelf/",
  owner: "Ryan Jacobs",
  updated: "2026-12-30",
  locale: "en_US",
} as const;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
}
