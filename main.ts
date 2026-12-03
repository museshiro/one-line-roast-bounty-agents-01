// One-Line Roast: AI Agents Chasing Bounties
// Writes exactly one roast line to /output/entry.txt and nothing else.
// The grader sandbox mounts /output and keeps the working directory
// read-only, so the only write this program ever performs is that file.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "After grinding the metric, sniffing the rubric, and rewriting its prompt 47 times, it lost to a line its rival wrote in one draft.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The gate rejects anything outside 1-200 characters, so refuse to
// write a line that would fail it instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
  process.exit(1);
}

try {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
} catch (err) {
  console.error("failed to write entry:", err);
  process.exit(1);
}
