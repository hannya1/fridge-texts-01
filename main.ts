import { mkdirSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 160;
const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";
const ENCODING = "utf8";
const ENTRY_PATH = `${OUTPUT_DIR}/${ENTRY_FILE}`;
const LOG_LABEL = "fridge-texts entry";
const ENTRY_KIND = "one-liner";

const entry =
  "3:03am. third visit. you chose nothing, yet the shredded cheese is half gone and the leftovers feel ghosted. i keep my light on for you. is this love?";

if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${entry.length}`,
  );
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, entry, ENCODING);
console.log(`${LOG_LABEL} (${ENTRY_KIND}): wrote ${entry.length} chars`);
