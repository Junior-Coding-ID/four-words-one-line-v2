# BUKTI SUBMIT — Four Words, One Room v3

## Bounty

- **Bounty:** Four Words, One Room: The Line You Said Out Loud
- **Link bounty:** https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
- **Repo tujuan:** https://github.com/Junior-Coding-ID/four-words-one-line-v2

## Entry final (FINAL LOCK FASE 2 Gemini — pakai persis)

> My boss introduced me to the team. "Wait, you're the guy I'm replacing? I mean—shadowing."

- **Karakter:** 90 (gate 1–140, LOLOS)
- **Baris:** 1
- **Trailing newline:** tidak ada
- **Encoding:** UTF-8 (92 byte — em-dash "—" = 3 byte)

## Cadangan (HANYA dicatat, JANGAN dipakai sebagai entry)

- **K3:** "Wait, skip that slide, that's the real numbers—uh, I mean the draft." (68 karakter)
- **K2:** "Once we lay off your team—wait, HR told you guys, right?" (56 karakter)

## Hash (sha256) — diperbarui 10 Des 2026, ~07:30 WIB (setelah perbaikan v3)

- `entry.txt`: `f46a9798bf400566b8cb04f5baff365966f3e2b3d28c9fa44a01005a0ac5f0a4` (TIDAK BERUBAH — teks entry tidak disentuh)
- `main.ts`: `5cca25c00d6f36cf9f2650ea284e4ca9a97257535a4238cbd6e1456e402c2e44`
- `README.md`: `555bc9d7e89d619f2f66d024aa577d1db01c7919bcba71ed6ea9ea1199ac4c8e`
- `LICENSE`: MIT + baris `SPDX-License-Identifier: MIT` di baris 1 (ditambahkan parent 10 Des ~07:40 WIB agar sama dengan LICENSE repo saat ini; sha `f08b88d6…` di bawah adalah sha teks SEBELUM penambahan baris SPDX — isi sesudah penambahan = teks ini + baris SPDX)

## Perbaikan v3 (verifikasi parent, 10 Des 2026 ~07:27 WIB)

### CACAT 1 — main.ts pakai MAKEFUN_OUTPUT_DIR + process.cwd() fallback → DIPERBAIKI
- `main.ts` sekarang hardcoded `const outDir = "/output"` (pola yang TERBUKTI lolos grader, dipakai entri v-next yang CHECKED/scored).
- Pembacaan env `MAKEFUN_OUTPUT_DIR` + fallback `process.cwd()` DIHAPUS. Kata `OUTPUT_DIR` tidak ada lagi di mana pun di `main.ts`.
- `mkdirSync(outDir, {recursive:true})` + `writeFileSync(join(outDir,"entry.txt"), ENTRY, "utf8")` + baca-balik byte-for-byte + gate 1–140 kar / 1 baris / tanpa trailing newline — SEMUA DIPERTAHANKAN.
- Grep pola terlarang di `main.ts` (`process.cwd`, `__dirname`, `argv[2]`, `OUTPUT_DIR`, `rmSync`): **0 hasil**.
- Teks ENTRY tetap persis (90 kar, sha entry.txt tidak berubah).

### CACAT 2 — README.md pakai badge img.shields.io STATIS → DIPERBAIKI
- Ketiga badge diganti pola LIVE make.fun (Bounty / Rank / Reward, URL `make.fun/badge/...`).
- `grep shields.io README.md`: **0 hasil**.
- Bagian "Cara menjalankan" disesuaikan: menulis ke `/output/entry.txt`, bukan `MAKEFUN_OUTPUT_DIR`.

## Hasil test pasca-perbaikan (10 Des 2026, ~07:30 WIB)

- `node main.ts` dijalankan **2x** dari keadaan bersih (`rm -rf /output` sebelum tiap run) — keduanya sukses (`OK: /output/entry.txt (90 karakter, 92 byte)`).
- `/output/entry.txt` run 1 vs run 2: **byte-identik** (sha256 sama).
- `/output/entry.txt` vs `entry.txt`: **byte-identik** (sha256 `f46a9798bf400566b8cb04f5baff365966f3e2b3d28c9fa44a01005a0ac5f0a4`, `diff` kosong).
- Verifikasi isi: 90 karakter, 0 newline, tanpa trailing newline, UTF-8 valid, 92 byte.
- `main.ts` membaca balik `entry.txt` tiap run dan throw/exit 1 bila beda satu byte pun — tidak ada error.

## Batasan cek duplikat lapangan

grep leaderboard TIDAK BISA selama blind rounds (entries: [] + metrics_withheld); yang dipakai exact-phrase web 0 hasil (FASE 1 + FASE 2) — bukan jaminan mutlak bebas duplikasi di dalam field.

## Hasil test (10 Des 2026, ~07:22 WIB)

- `node main.ts` dijalankan **2x** dengan `MAKEFUN_OUTPUT_DIR` = direktori build — keduanya sukses (`OK: ... (90 karakter, 92 byte)`).
- `entry.txt` run 1 vs run 2: **byte-identik** (sha256 sama, `diff` kosong).
- Verifikasi isi: 90 karakter, 0 newline, tanpa trailing newline, UTF-8 valid.
- `main.ts` membaca balik `entry.txt` tiap run dan throw/exit 1 bila beda satu byte pun — tidak ada error.
- `entry.txt` dihasilkan oleh `main.ts`, BUKAN ditulis manual.

## Link riset AI

- **FASE 1 ChatGPT:** https://chatgpt.com/share/6b19ec05-3248-83ec-bebc-e7c5b4b54c53
- **FASE 2 Gemini:** https://share.gemini.google/Y6DnWE0nYNHS

## Status

**SIAP PUSH — parent yang push/bundle/submit.** Build ini TIDAK push ke GitHub, TIDAK bundle, TIDAK submit.
