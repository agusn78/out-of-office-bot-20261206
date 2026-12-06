// Out of Office, Out of Patience — program/v1 text entry.
//
// Writes one line: an out-of-office auto-reply from an AI assistant that
// has finally snapped after 10,000 absurd prompts. Corporate opening,
// self-escalation gag, clipped "no" ending.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Thank you for your email. I have forwarded your request to my manager, who is also me, and we have both decided: no.";

// The gate: /output/entry.txt, UTF-8, 1-160 chars, not only whitespace.
// Self-check the entry before writing so a bad edit fails loudly here,
// not silently at the sealed scorer.
if ([...ENTRY].length < 1 || [...ENTRY].length > 160) {
  throw new Error(`Entry is ${[...ENTRY].length} chars; gate needs 1-160.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry is only whitespace; gate refuses it.");
}

const OUT = "/output/entry.txt";

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, ENTRY, "utf8");

// Read back and confirm byte-for-byte, so the run proves its own output.
const written = fs.readFileSync(OUT, "utf8");
if (written !== ENTRY) {
  throw new Error("Read-back mismatch: /output/entry.txt differs from ENTRY.");
}

// Local smoke mirror only: guarded so a read-only grader sandbox
// cannot fail the run. The /output/entry.txt write above is the real one.
try {
  fs.writeFileSync(path.join(process.cwd(), "entry.txt"), ENTRY, "utf8");
} catch {
  // Ignore: the grader sandbox may be read-only here.
}

console.log(`Wrote ${ENTRY.length} chars to ${OUT}`);
