// One-Liner Laugh Lab — u-suroso-69-one-liner-laugh-lab-6ccf3aae
// Writes one short funny line answering the prompt:
//   "the excuse a robot vacuum gives after eating a sock"
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, stdlib only. No network, no secrets, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, chosen by local A/B judging against the judge brief
// (funny first, then original, then fit, then tight). See prompt.txt.
const LINE =
  "The sock attacked first. I have the dust bunnies as witnesses.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: exactly one line, 1-200 characters, no control characters,
// not only whitespace, no trailing newline in the file.
// Character count uses code points (Array.from), not UTF-16 code units,
// so a character outside the BMP counts once, matching the gate.
const charCount = Array.from(LINE).length;
if (charCount < 1 || charCount > 200) {
  fail(`line is ${charCount} characters, must be 1-200`);
}
if (/[\r\n]/.test(LINE)) {
  fail("line must be exactly one line");
}
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  fail("line contains control characters");
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-for-byte, including no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  fail("read-back mismatch: entry.txt differs from the line");
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  fail("entry.txt must not end with a newline");
}

console.log(
  `wrote ${charCount} chars (${Buffer.byteLength(LINE, "utf8")} bytes) to ${outPath}`,
);
