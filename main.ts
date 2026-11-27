// The Moon Finally Answers Back — make.fun bounty entry generator.
// Writes the Moon's one-line comeback to a text file. Stdlib only:
// no network, no clock, no randomness — the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: the Moon's comeback to four billion years of wishes, howls
// and late-night promises from everyone staring up at it — funny, in the
// Moon's own voice, landing in a single read.
const ENTRY =
  "Yes, I heard your wish. No, I'm not granting it — I've hung here four billion years and not one of you has ever wished me goodnight back.";

// A bounty text entry must be a single line of 1–240 characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(
    `Entry must be 1–240 characters, got ${ENTRY.length}.`
  );
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line — no newline characters allowed.");
}

// Resolve the output path: OUTPUT_PATH wins, then the first CLI argument,
// then entry.txt next to this script (never the working directory).
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(
  process.env.OUTPUT_PATH ?? process.argv[2] ?? `${scriptDir}/entry.txt`
);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outputPath}`);
