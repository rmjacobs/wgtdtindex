export const SITE = {
  name: "WGTDT Index",
  url: "https://wgtdtindex.com",
  tagline: "What the WGTDT community builds and shares",
  description:
    "A listener-made hub for sites, apps, prompts, projects, businesses, and meetups built or shared by the We Get To Do This community.",
  showUrl: "https://www.wgtdt.com/",
  shelfUrl: "https://gettonation.com/shelf/",
  owner: "Ryan Jacobs",
  submitEmail: "additions@wgtdtindex.com",
  submitIssueUrl: "https://github.com/rmjacobs/wgtdtindex/issues/new?template=suggest-a-link.yml",
  updated: "2026-12-30",
  locale: "en_US",
} as const;

export function suggestionMailto(options: {
  title?: string;
  url?: string | null;
  creator?: string | null;
  what?: string;
  episode?: number | null;
} = {}): string {
  const title = options.title?.trim() || "<title>";
  const subject = `WGTDT Index suggestion: ${title}`;
  const body = [
    `Title: ${options.title?.trim() ?? ""}`,
    `URL: ${options.url ?? ""}`,
    `Creator: ${options.creator ?? ""}`,
    `What it is: ${options.what ?? ""}`,
    `Episode where it was mentioned, if known: ${options.episode ?? ""}`,
  ].join("\n");
  return `mailto:${SITE.submitEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
}
