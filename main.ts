// Cat Hotel Review: One Line, No Mercy — main.ts
//
// Two beats (aturan latihan v2/v3):
//   Beat 1 — setup: five stars for the bed, one star docked.
//   Beat 2 — punch in the final clause: the ensuite has no flush,
//   just a man with a scoop and opinions. The scoop is the literal,
//   concrete, named artifact — the second beat lands on it.
//
// Length: 98 chars / 100 bytes UTF-8 (em-dash — is 1 char, 3 bytes).
// No trailing newline is written; the gate is 1–159 chars, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Five stars for the bed; one star — the ensuite has no flush, just a man with a scoop and opinions.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Gate: 1–159 chars, not whitespace-only, single line, no \n or \r.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry length ${ENTRY.length} outside 1–159`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
