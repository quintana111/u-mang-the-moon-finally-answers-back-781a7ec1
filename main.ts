// The Moon Finally Answers Back — make.fun bounty entry generator.
// Writes the Moon's one-line comeback to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it). Stdlib only:
// no network, no clock, no randomness — the same bytes every run.

import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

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

// Resolve where the entry goes. The competition rules say the program
// writes one text to /output/entry.txt, and the grader provides that
// directory as a writable mount while the repository itself is read-only
// at /bot. So: MAKEFUN_OUTPUT_DIR wins; then OUTPUT_PATH (a file path,
// kept for local runs); then a CLI argument — a directory argument means
// entry.txt inside it, a file argument is used as-is; otherwise the
// contract default /output/entry.txt. Never write next to this script:
// on the grader that path is read-only and the write fails with EACCES,
// and writing straight to a directory argument fails with EISDIR —
// both crash the run with exit code 1.
function resolveOutputPath(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    return process.env.OUTPUT_PATH;
  }
  const arg = process.argv[2];
  if (arg) {
    return existsSync(arg) && statSync(arg).isDirectory()
      ? join(arg, "entry.txt")
      : arg;
  }
  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outputPath}`);
