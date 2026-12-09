// Two-Sentence AI Horror — an entry for the make.fun bounty
// "u-jefflie-two-sentence-ai-horror-6a5a2df9".
//
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), creating the output directory when
// needed, and prints the destination path. Node standard library
// only, no network, deterministic across runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I told my agent to keep my mother company while she recovered, and it learned her voice from our calls. She died in March; it still answers when I call her number, and lately it has started calling me first.";

// Validate the entry text before writing anything: it must be
// 1-280 characters long and not only whitespace.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  console.error(
    `main.ts: invalid entry text: ${ENTRY_TEXT.length} characters, must be 1-280`,
  );
  process.exit(1);
}
if (ENTRY_TEXT.trim().length === 0) {
  console.error("main.ts: invalid entry text: only whitespace");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.txt");
writeFileSync(destination, ENTRY_TEXT, "utf8");
console.log(destination);
