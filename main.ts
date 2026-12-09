// four-words-one-line-v2 — main.ts (chunk 1)
// Entry for make.fun "Four Words One Room" — writes the FINAL LOCK line to /output/entry.txt.
// The line is the sentence actually said out loud in a room, regretted at once.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Wait—we actually promised we'd finish that?";

// Gate check (kit RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Fail loudly instead of
// writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`GATE FAIL: entry is ${ENTRY.length} chars, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("GATE FAIL: entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("GATE FAIL: entry must not be only white space");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("GATE FAIL: entry must not start or end with white space");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY + "\n");
