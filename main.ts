// One Line, 2027 — entry program.
//
// Writes exactly one file, /output/entry.txt, holding a single bold
// prediction line about gold in 2027, plus a trailing newline.
// Deterministic: every run produces byte-identical output.

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 31 December 2027, gold tops $10,000 an ounce while Bitcoin never retook its 2021 high \u2014 the boring rock your grandfather hoarded outruns the coin your cousin shilled.";

// The sealed gate allows 1-200 characters; this line is 169.
const EXPECTED_BYTES = 172; // 169 chars + trailing newline (em dash is 3 bytes)

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function main(): void {
  // Guards on the line itself, before touching the disk.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`line length ${LINE.length} outside 1-199`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  // Single-line guard: the entry must be exactly one line.
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line contains a line break");
  }

  const text = LINE + "\n";

  mkdirSync(outDir, { recursive: true });
  // Remove only the known output file, never the output directory itself.
  if (existsSync(outFile)) {
    rmSync(outFile);
  }
  writeFileSync(outFile, text, "utf8");

  // Verify the written bytes by read-back.
  const written = readFileSync(outFile);
  if (written.length !== EXPECTED_BYTES) {
    throw new Error(`wrote ${written.length} bytes, expected ${EXPECTED_BYTES}`);
  }
  if (written.toString("utf8") !== text) {
    throw new Error("read-back mismatch");
  }
  // The file must be exactly one line plus a single trailing newline.
  const decoded = written.toString("utf8");
  if (!decoded.endsWith("\n") || decoded.slice(0, -1).includes("\n")) {
    throw new Error("output is not exactly one line plus trailing newline");
  }
}

main();
