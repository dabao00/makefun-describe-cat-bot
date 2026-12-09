// Describe Your Cat in One Line — entry for make.fun
// The joke: the cat is unmistakable through exact details — tortoiseshell
// black-and-rust patches, golden eyes — plus one concrete crime: she claimed
// the good chair, my side of the bed, and the 4 a.m. right to walk across
// my face. No other cat could wear this line.
// Entry length: 150 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My tortoiseshell cat, black-and-rust patches and golden eyes, claimed the good chair, my side of the bed, and the 4 a.m. right to walk across my face.";

const MAX_CHARS = 200;
if (!ENTRY) {
  console.error("Entry must not be blank.");
  process.exit(1);
}
if (ENTRY.length > MAX_CHARS) {
  console.error(`Entry is ${ENTRY.length} chars, over the ${MAX_CHARS}-char limit.`);
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\t")) {
  console.error("Entry must be a single line with no newline or tab.");
  process.exit(1);
}
if (ENTRY !== ENTRY.trim()) {
  console.error("Entry must not have leading or trailing whitespace.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
