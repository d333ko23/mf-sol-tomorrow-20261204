// Entry point: carries the finished entry text to the place the
// grading sandbox expects: <output directory>/entry.txt.
//
// Revision after local run: the copy is now verified byte-for-byte
// and the character count is logged, so a truncated or mis-encoded
// entry would show up in the run log instead of failing silently.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoRoot, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const targetFile = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceFile, targetFile);

const written = readFileSync(targetFile, "utf8");
const source = readFileSync(sourceFile, "utf8");
if (written !== source) {
  throw new Error("entry.txt copy mismatch: output differs from source");
}
console.log(
  `Wrote ${targetFile} (${statSync(targetFile).size} bytes, ${[...written].length} characters, verified identical).`,
);
