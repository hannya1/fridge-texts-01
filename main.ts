import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "3:03am. third visit. you chose nothing, yet the shredded cheese is half gone and the leftovers feel ghosted. i keep my light on for you. is this love?";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${entry.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars`);
