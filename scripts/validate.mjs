import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const schema = JSON.parse(readFileSync(join(root, "src/data/community.schema.json"), "utf8"));
const data = JSON.parse(readFileSync(join(root, "src/data/community.json"), "utf8"));

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

if (!validate(data)) {
  console.error("community.json failed schema validation:");
  for (const err of validate.errors ?? []) {
    console.error(`- ${err.instancePath || "/"} ${err.message}`);
  }
  process.exit(1);
}

const ids = new Set();
const mentions = data.unlinked_mentions ?? [];
for (const entry of [...data.items, ...mentions]) {
  if (ids.has(entry.id)) {
    console.error(`Duplicate id: ${entry.id}`);
    process.exit(1);
  }
  ids.add(entry.id);
}

if (data.total_items !== data.items.length) {
  console.error(`total_items is ${data.total_items}, but items has ${data.items.length} entries`);
  process.exit(1);
}

const prompts = data.items.filter((item) => item.type === "Prompt");
for (const prompt of prompts) {
  if (!prompt.prompt_text?.trim()) {
    console.error(`Missing prompt text for ${prompt.id}`);
    process.exit(1);
  }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mailtoAddress(url) {
  if (typeof url !== "string" || !url.trim().toLowerCase().startsWith("mailto:")) return null;
  const raw = url.trim().slice("mailto:".length).split("?")[0];
  if (!raw) return null;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

for (const item of data.items) {
  const mailto = mailtoAddress(item.url);
  if (mailto !== null) {
    if (!EMAIL.test(mailto)) {
      console.error(`Item ${item.id} has an invalid mailto URL: ${item.url}`);
      process.exit(1);
    }
    // mailto links are contact addresses, not HTTP pages. Do not treat them as
    // fetch failures or 404s; a stored error check would hide a working email.
    if (item.url_check?.result === "error") {
      console.error(`Item ${item.id} has a mailto URL marked as a link-check error`);
      process.exit(1);
    }
    continue;
  }

  let parsed;
  try {
    parsed = new URL(item.url);
  } catch {
    console.error(`Item ${item.id} has an invalid URL: ${item.url}`);
    process.exit(1);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    console.error(`Item ${item.id} URL must be http(s) or mailto: ${item.url}`);
    process.exit(1);
  }
}

for (const mention of mentions) {
  if (mention.url) {
    console.error(`Unlinked mention ${mention.id} should not have a url`);
    process.exit(1);
  }
}

const hidden = mentions.length + data.items.filter((item) => item.url_check?.result === "error").length;
console.log(`Schema OK: ${data.items.length} items, ${prompts.length} prompts. ${hidden} entries without a working link will be hidden.`);
