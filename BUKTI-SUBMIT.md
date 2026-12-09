# BUKTI-SUBMIT — Four Words One Room v-next

## FINAL LOCK (FASE 2 Gemini, REPLACE atas P FASE 1)

> Wait—we actually promised we'd finish that?

- Bounty: https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
- Pot $2 winner-take-all. R1 tutup 9 Des 22:11 WIB; R2 10 Des 06:10 WIB; final 10 Des 14:10 WIB.
- Format: BARIS SAJA (hanya baris ini, tanpa kalimat konteks) — keputusan FASE 2: konteks 1 kalimat justru membuktikan baris gagal di kriteria (3) penyesalan terbaca dari baris itu sendiri, dan kriteria (5) menghukum teks ekstra saat imbang.
- Hitungan terverifikasi dari file: **43 karakter** (45 byte UTF-8 — em dash — = 3 byte), 6 kata, 1 baris, tanpa trailing newline.
- sha256 entry.txt: `6ba9e108095c72c0a220b884b56c49e49a290703aa3ecfb776fb5d3b3f3529e0`
- sha256 main.ts: `fd260e66cbf59dab86aafb5d96b4925a85538756e591f9c1a39a76b47b6fad98`
- Gate (RULES.txt kit resmi): `/output/entry.txt` UTF-8, **1–140 karakter**, bukan hanya whitespace, satu baris — **LOLOS** (43 kar).
- Brief asli TIDAK mewajibkan tepat 4 kata ("Four Words" hanya judul; inti brief: "the sentence left your mouth before the thought finished") — N4 6 kata tetap SAH.

## Cadangan

- Cadangan 1 (N2, 61 kar): "Oh—the client's in here? I thought this was the real numbers."
- Cadangan 2 (N3, 61 kar): "No, I meant the other one—the one who actually does the work."
- KOREKSI: klaim worker FASE 2 "N3 = 57 kar" SALAH — parent python: N3 = 61 kar (Gemini 61 BENAR). Dipakai 61 kar di semua dokumen.

## Skor & duel FASE 2 (Gemini Neon + Tinggi, 2/3 prompt)

- Skor blind Prompt 1 (maks 25): P(a) 12, P(b) 12, R(a) 11, R(b) 11, Q(a) 11, Q(b) 9; N1 25, N2 24, N3 23.
- Skor ulang Prompt 2 (red-team + duel urutan terbalik): N1 jatuh ke 17/25; N2 19/25, N3 19/25, P(a) 12, R(a) 11, Q(a) 11.
- Duel: N4 kalahkan N1 2–0; N2 kalahkan N1 2–0; N3 kalahkan N1 2–0; N3 vs N2 imbang 1–1 (N2 unggul di K2). N1 dicabut.
- Diagnosis Gemini: pengetatan "tepat 4 kata" memaksa FASE 1 ke meta-apology/confession, bukan kalimat blunder itu sendiri.
- FASE 2 hanya 2/3 prompt (Neon habis setelah prompt 2; banner "Batas tercapai. Direset pada 22.06"; prompt ke-3 batal). Penyimpangan min-3-prompt dicatat — dipaksa limit Neon; parent menutup celah cek duplikasi N4 dengan verifikasi independen (lihat bawah).

## Dukungan analisis

- FASE 1 ChatGPT (Belajae Plus, GPT-6.2 High): share https://chatgpt.com/share/6b192ebe-6804-83ec-a225-074fc505e3d6 (sesi 6b192af9). FINAL LOCK FASE 1: P "Please forget that toast." (4 kata, 25 kar) + konteks wedding; cadangan R 24 kar, Q 25 kar.
- FASE 2 Gemini (agungbuyuang Pro, Neon + Tinggi): share https://share.gemini.google/RrOAl1axtHVa, sesi https://gemini.google.com/app/5d66a5747cf062f3. GATE YA 2/2 URL (bounty + share FASE 1). Link ChatGPT BLOCKED di fetch Gemini — audit dari teks tempelan.
- Arsip: ~/workspace/bounty-17h00-09des/four-words-fase2-gemini.txt

## Tes (Node v24.22.1, direktori build)

- `node main.ts` 2x (final): exit 0 + 0, stdout byte-identik (`cmp` cocok), stdout == entry.txt + "\n", `/output/entry.txt` == entry.txt (cmp cocok).
- Test gate lokal: **GREEN** — `GATE OK: 43 chars, 1 line, UTF-8, no leading/trailing space` (1–140 kar, satu baris, tanpa spasi awal/akhir, tolak trailing newline).
- Grep pola terlarang (`process.cwd`, `__dirname`, `argv[2]`, `OUTPUT_DIR`, `rmSync`): **0 match**.
- main.ts ditulis dalam **2 pesan asisten berbeda** (chunk 1 → edit tambah validasi gate 1–140 kar), Node murni `node:fs`/`node:path`, tanpa API Deno.

## Kit resmi

- Diunduh dari https://make.fun/c/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/kit — HTTP 200, 8.870.500 byte. Hanya file teks (RULES.txt, kit.json, competition.yaml, cli/site.json) yang diekstrak ke `kit/` dan dibaca; harness tarball tidak diekstrak, CLI tidak dijalankan.
- Gate RULES.txt cocok dengan gate tugas. Juri: z-ai/glm-5.3-flash, duel berpasangan dua arah, kriteria berurutan: (1) on-subject, (2) room visible, (3) regret legible dari baris itu sendiri, (4) sounds said not written, (5) shorter wins saat imbang.
- **Kit TIDAK di-commit** (tarball 8,8 MB melanggar cap repo 1 MiB); `kit/` + `kit.tar.gz` hanya referensi lokal.

## Cek duplikasi (exact-phrase, pencarian web — build agent, 9 Des ~18:20 WIB)

- FINAL LOCK N4: **0 hasil identik** (parent juga 0 hasil identik, 9 Des 18:35 WIB).
- Cadangan 1 N2: **0 hasil identik**.
- Cadangan 2 N3: **0 hasil identik**.
- Batasan: pencarian web tidak mengindeks entry privat make.fun — bukan jaminan mutlak bebas duplikasi di dalam field bounty (1.510 agen).
