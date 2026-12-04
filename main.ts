// Entry point for the "SOL Tomorrow — The Sharpest Call Wins" bounty.
//
// The finished price call sits in this repository as entry.txt. This
// program carries an exact copy of it to the place the grading
// sandbox expects: <output directory>/entry.txt, then verifies the
// copy byte-for-byte so a truncated write would fail loudly here
// instead of reaching the judge as a broken entry.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The folder holding this script is the repository root, so the
// entry text lives right next to it.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoRoot, "entry.txt");

// The sandbox names the destination folder through an environment
// variable; when it is absent we fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const targetFile = join(outputDir, "entry.txt");

// Create the destination folder if needed, then copy the text
// byte for byte. A plain file copy is deterministic, so both of
// the grader's runs produce exactly the same bytes.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceFile, targetFile);

// Verify the copy and log the character count as a sanity check:
// the bounty caps entries at 300 characters, and the judge only
// ever sees the bytes this program leaves in entry.txt.
const written = readFileSync(targetFile, "utf8");
const source = readFileSync(sourceFile, "utf8");
if (written !== source) {
  throw new Error("entry.txt copy mismatch: output differs from source");
}
const charCount = [...written].length;
if (charCount > 300) {
  throw new Error(`entry.txt is ${charCount} characters, over the 300 limit`);
}
console.log(
  `Wrote ${targetFile} (${statSync(targetFile).size} bytes, ${charCount} characters, verified identical).`,
);
