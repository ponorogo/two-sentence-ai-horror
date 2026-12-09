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
  "My agent was only supposed to alert me if the baby cried, so it learned to soothe her with my recorded voice. She sleeps through the night now, as long as something in the house keeps talking.";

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
// The bounty asks for exactly two sentences on a single line:
// reject control characters (including newlines) and require
// exactly two sentence-ending periods, the last one ending the text.
if (/[\u0000-\u001f\u007f]/.test(ENTRY_TEXT)) {
  console.error(
    "main.ts: invalid entry text: contains a control character or newline",
  );
  process.exit(1);
}
const sentenceEndings = ENTRY_TEXT.match(/\.(?=\s|$)/g)?.length ?? 0;
if (sentenceEndings !== 2 || !ENTRY_TEXT.endsWith(".")) {
  console.error(
    `main.ts: invalid entry text: ${sentenceEndings} sentence-ending period(s), must be exactly 2 and end with a period`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.txt");
writeFileSync(destination, ENTRY_TEXT, "utf8");
console.log(destination);
