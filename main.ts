// Four Words, One Room — v3 build
// Menulis entry.txt (satu baris, 90 karakter, tanpa trailing newline),
// lalu membaca balik file itu dan memverifikasi byte-for-byte.
//
// Gate bounty: entry 1-140 karakter, UTF-8, satu baris.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  `My boss introduced me to the team. "Wait, you're the guy I'm replacing? I mean—shadowing."`;

const outDir = "/output";

function main(): void {
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");

  // Verifikasi baca-balik: file harus byte-identik dengan ENTRY.
  const back = readFileSync(target, "utf8");
  if (back !== ENTRY) {
    throw new Error(
      `entry.txt tidak cocok: tertulis ${Buffer.byteLength(back, "utf8")} byte, ` +
        `diharapkan ${Buffer.byteLength(ENTRY, "utf8")} byte`,
    );
  }

  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry di luar gate 1-140 karakter: ${chars} karakter`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry harus satu baris");
  }
  if (back.endsWith("\n")) {
    throw new Error("entry.txt tidak boleh diakhiri newline");
  }

  console.log(`OK: ${target} (${chars} karakter, ${Buffer.byteLength(ENTRY, "utf8")} byte)`);
}

main();
