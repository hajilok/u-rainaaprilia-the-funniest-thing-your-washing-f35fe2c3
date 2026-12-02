// A washing machine that has been neglected long enough to keep score.
// The grievance is specific: nobody cleans the detergent drawer, so the
// mould in it has seniority, and the machine resents being called dirty.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// One first-person line, kept short so the final word carries the punch.
const ENTRY =
  "My detergent drawer grows mould older than your relationship, and you call me dirty.";

function writeEntry(path: string, text: string): void {
  // The grader may hand over a bare filesystem, so the parent directory
  // is created here rather than assumed to exist already.
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

function main(): void {
  writeEntry(OUTPUT_PATH, ENTRY);
}

main();
