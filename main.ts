// Describe Your Cat in One Line — entry for make.fun
// The joke: the cat is unmistakable through exact details — tortoiseshell
// black-and-rust patches, golden eyes — plus one concrete crime: she claimed
// the good chair, my side of the bed, and the 4 a.m. right to walk across
// my face. No other cat could wear this line.
// Entry length: 150 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My tortoiseshell cat, black-and-rust patches and golden eyes, claimed the good chair, my side of the bed, and the 4 a.m. right to walk across my face.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
