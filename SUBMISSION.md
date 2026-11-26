# SUBMISSION — u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c

- Slug: u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c
- Hadiah: $2 (1st $0.63, 2nd $0.43, 3rd $0.30, dst. — top 10 dibayar)
- Deadline: 26 Nov 2026 18:00 WIB (11:00 UTC)
- Repo: https://github.com/mochhidayah/u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c
- Commit kode: 7029b67292c5972ba9417fb8c535f44ef8c98f85
- Anchor: drand round 34293836, root 27b0364248c792dbce5e1f4bdcf5089d1eb2ac3f
- Rule: Force_Last, max 5 submit/hari UTC

## Yang dibangun

Program Node (main.ts) menulis satu line joke kantor ke /output/entry.txt.
Joke dirakit dari 3 bagian di vendor/joke.ts (setup / turn / punchline),
divalidasi single-line 1–200 karakter, lalu diverifikasi round-trip dari disk.

One-liner (89 karakter):

> I put 'per my last email' in my will so my family knows I already answered that question.

## Hasil makefun check lokal (di commit kode 7029b67)

- 5 passed: competition_open, snapshot, license_osi (MIT), entrypoint
  (main.ts → node22), repo_created_after_open
- 1 failed: transcripts_present — normal sebelum bundle (koordinator yang bundle + submit)
- 15 skipped (transcript gates, butuh bundle), 3 checked at submission
  (repo_owner, source_bundle, duplicate_snapshot)

## Smoke test lokal

- `node main.ts` → wrote 89 characters to /output/entry.txt, isi sesuai joke di atas.

## Catatan

- TIDAK di-submit oleh builder. Koordinator yang bundle + submit.
- Exec kena execution-risk check 2x selama build; lanjut di bawah persetujuan
  eksplisit bos 26 Nov 16:12 WIB ("gas terus garapan itu") untuk seluruh sweep ini.
