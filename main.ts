import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
// The Moon's comeback: four billion years of listening, zero goodnights back.
const ENTRY =
  "Yes, I heard your wish. No, I'm not granting it — I've hung here four billion years and not one of you has ever wished me goodnight back.";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`Entry must be 1-240 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

const outputPath =
  process.env.OUTPUT_PATH || process.argv[2] || resolve(scriptDir, "entry.txt");

mkdirSync(dirname(resolve(outputPath)), { recursive: true });
writeFileSync(resolve(outputPath), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${resolve(outputPath)}`);
