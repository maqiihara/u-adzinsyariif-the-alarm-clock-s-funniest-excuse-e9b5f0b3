// The Alarm Clock's Funniest Excuse — one line, spoken by the clock itself.
// Writes the excuse to /output/entry.txt. Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You hit snooze nine times. At some point, that's not an alarm \u2014 it's a suggestion.";

// Gate: /output/entry.txt must be UTF-8 text of 1-100 chars, not only whitespace.
// No trailing newline: the file holds exactly the line, nothing else.
if (line.length < 1 || line.length > 100) {
  throw new Error(`entry must be 1-100 chars, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
