import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const schema = JSON.parse(readFileSync(join(root, "src/data/resources.schema.json"), "utf8"));
const data = JSON.parse(readFileSync(join(root, "src/data/resources.json"), "utf8"));

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

if (!validate(data)) {
  console.error("resources.json failed schema validation:");
  for (const err of validate.errors ?? []) {
    console.error(`- ${err.instancePath || "/"} ${err.message}`);
  }
  process.exit(1);
}

const slugs = new Set();
for (const entry of [...data.resources, ...data.unlinked_mentions]) {
  if (slugs.has(entry.slug)) {
    console.error(`Duplicate slug: ${entry.slug}`);
    process.exit(1);
  }
  slugs.add(entry.slug);
}

if (data.resources.length !== 98 || data.total_resources !== 98) {
  console.error(`Expected 98 resources, found ${data.resources.length}`);
  process.exit(1);
}

const prompts = data.resources.filter((r) => r.category === "Prompts");
if (prompts.length !== 5) {
  console.error(`Expected 5 prompts, found ${prompts.length}`);
  process.exit(1);
}

for (const prompt of prompts) {
  if (prompt.prompt_local) {
    const text = readFileSync(join(root, "src/data/prompts", prompt.prompt_local), "utf8");
    if (!text.trim()) {
      console.error(`Empty prompt file for ${prompt.slug}`);
      process.exit(1);
    }
  }
}

console.log(`Schema OK: ${data.resources.length} resources, ${data.unlinked_mentions.length} unlinked mentions, ${slugs.size} slugs.`);
