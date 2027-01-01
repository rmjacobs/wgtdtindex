import { execFileSync } from "node:child_process";
import dataset from "../data/community.json";

const ISO_DATE = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const CATALOG_PATH = "src/data/community.json";

function isIsoDate(value: string | undefined): value is string {
  return Boolean(value && ISO_DATE.test(value));
}

function git(args: string[]): string | null {
  try {
    return execFileSync("git", args, {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function utcDate(isoTimestamp: string): string | null {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10);
}

function fallbackDate(): string {
  if (isIsoDate(dataset.generated)) return dataset.generated;
  return new Date().toISOString().slice(0, 10);
}

// Prefer the catalog file's git history so the published date follows catalog
// edits. GitHub Pages checks out with a shallow clone unless fetch-depth is
// raised, so generated in community.json remains the fallback.
export function catalogUpdatedDate(): string {
  const dirty = git(["status", "--porcelain", "--", CATALOG_PATH]);
  if (dirty) return new Date().toISOString().slice(0, 10);

  const committed = git(["log", "-1", "--format=%cI", "--", CATALOG_PATH]);
  if (committed) {
    const date = utcDate(committed);
    if (date) return date;
  }

  return fallbackDate();
}
