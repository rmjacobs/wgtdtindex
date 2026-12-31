export const SITE = {
  name: "WGTDT Index",
  url: "https://wgtdtindex.com",
  tagline: "What the WGTDT community builds and shares",
  description:
    "A listener-made hub for sites, apps, prompts, projects, businesses, and meetups built or shared by the We Get To Do This community.",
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
