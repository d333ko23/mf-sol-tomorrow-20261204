// Entry point: carries the finished entry text to the place the
// grading sandbox expects: <output directory>/entry.txt.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoRoot, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const targetFile = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceFile, targetFile);
console.log(`Wrote ${targetFile} (${statSync(targetFile).size} bytes).`);
