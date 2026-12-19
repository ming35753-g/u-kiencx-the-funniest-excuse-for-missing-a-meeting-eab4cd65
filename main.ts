// The Funniest Excuse for Missing a Meeting — make.fun entry.
// Writes one short line to /output/entry.txt: a single English sentence
// of at most 20 words that an employee could say to their boss after
// completely forgetting an important meeting.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "I walked by twice, waved at you through the meeting-room glass, and genuinely thought today was Thursday.";

// Stay inside the gate: one sentence, at most 20 words, 1-150 characters.
const words = excuse.trim().split(/\s+/).length;
if (words > 20 || excuse.length < 1 || excuse.length > 150) {
  throw new Error(`excuse out of bounds: ${words} words, ${excuse.length} chars`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, excuse, "utf8");
