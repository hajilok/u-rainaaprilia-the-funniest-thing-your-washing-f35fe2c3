import { mkdirSync, writeFileSync } from "node:fs";

// One first-person line from the washing machine: the sock it kept.
// Written byte-exact, no trailing newline — the gate counts every character.
const LINE =
  "I kept your sock. It lives in my seal now, rent-free, judging your feet, and it says the worst part of its life was you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
