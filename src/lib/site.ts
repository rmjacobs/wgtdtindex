import { catalogUpdatedDate } from "./catalog-date";

export const SITE = {
  name: "WGTDT Index",
  url: "https://wgtdtindex.com",
  tagline: "What the WGTDT community builds and shares",
  description:
    "A listener-made hub for sites, apps, prompts, projects, businesses, and meetups built or shared by the We Get To Do This community.",
  showUrl: "https://www.wgtdt.com/",
  owner: "Ryan Jacobs",
  submitIssueUrl: "https://github.com/rmjacobs/wgtdtindex/issues/new?template=suggest-a-link.yml",
  updated: catalogUpdatedDate(),
  locale: "en_US",
};

export function suggestionDraft(options: {
  title?: string;
  url?: string | null;
  creator?: string | null;
  what?: string;
  episode?: number | null;
} = {}): { subject: string; body: string } {
  const title = options.title?.trim() || "<title>";
  return {
    subject: `WGTDT Index suggestion: ${title}`,
    body: [
      `Title: ${options.title?.trim() ?? ""}`,
      `URL: ${options.url ?? ""}`,
      `Creator: ${options.creator ?? ""}`,
      `What it is: ${options.what ?? ""}`,
      `Episode where it was mentioned, if known: ${options.episode ?? ""}`,
    ].join("\n"),
  };
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
}
