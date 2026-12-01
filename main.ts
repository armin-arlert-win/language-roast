import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line language roast: C++ template errors, 142 characters.
// The string is a constant, so every run writes byte-identical output.
const ENTRY =
  "C++ template errors are longer than the program that caused them, and the compiler delivers them like a ransom note written in angle brackets.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
