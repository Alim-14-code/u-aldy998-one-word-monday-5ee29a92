// One Word Monday — entry: "Yawnday"
// Yawn + day: the sleepy Monday-morning feeling, in day-name form.
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// No trailing newline — the file is the word, and only the word.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one invented word that sums up Monday.
const WORD = "Yawnday";

// Gate the entry ourselves before writing anything:
// the sealed scorer accepts UTF-8 text of 1 to 16 characters,
// not only whitespace — so the word must be 1–16 chars, with
// no whitespace at all and at least one non-whitespace character.
const isValid =
  WORD.length >= 1 &&
  WORD.length <= 16 &&
  !/\s/.test(WORD) &&
  WORD.trim().length > 0;

if (!isValid) {
  console.error(
    `Invalid entry word ${JSON.stringify(WORD)}: must be 1-16 characters, ` +
      "not blank, and contain no whitespace",
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`Wrote entry: ${WORD}`);
