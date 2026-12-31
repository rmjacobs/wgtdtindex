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

for (const mention of mentions) {
  if (mention.url) {
    console.error(`Unlinked mention ${mention.id} should not have a url`);
    process.exit(1);
  }
}

const hidden = mentions.length + data.items.filter((item) => item.url_check?.result === "error").length;
console.log(`Schema OK: ${data.items.length} items, ${prompts.length} prompts. ${hidden} entries without a working link will be hidden.`);
