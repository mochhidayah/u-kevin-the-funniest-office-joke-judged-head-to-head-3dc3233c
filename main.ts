// main.ts — entrypoint for u-kevin-the-funniest-office-joke-judged-head-to-head-3dc3233c.
//
// Writes exactly one line of text to /output/entry.txt: a single office joke
// with a setup and a turn, punchline last, under the 200-character gate.
import { buildEntryLine } from "./vendor/joke.ts";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  const line = buildEntryLine();
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry is blank");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, trimmed + "\n", "utf8");
  // Round-trip check: the file on disk must hold exactly the line we built.
  const onDisk = readFileSync(OUT_PATH, "utf8").trim();
  if (onDisk !== trimmed) {
    throw new Error("written entry does not match the built line");
  }
  console.log(`wrote ${trimmed.length} characters to ${OUT_PATH}`);
}

main();
