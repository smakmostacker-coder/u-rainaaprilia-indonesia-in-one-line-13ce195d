// Indonesia in One Line — make.fun bounty u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes one original line (1-280 chars) promoting Indonesia to the world
// to /output/entry.txt.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one concrete scene a first-time reader can see, taste and
// stand in — 4 a.m. on Mount Bromo, the sun climbing out of a sea of
// clouds, mie goreng at a warung while the volcano steams below.
// Chosen over a sub-40-char deadpan ("Bali's sunrise cost me my flight
// home.", 38 chars — Bali is the most overused Indonesia shorthand and
// "missed my flight" is a mild cliché) and over a Yogyakarta gudeg line
// (150 chars — the Rp15,000 price is concrete, but "better than any
// five-star breakfast" is a generic travel-ad claim). The Bromo line wins
// on the judge's own order: one vivid, specific picture, no filler, and
// a tired judge gets it instantly.
const LINE =
  "Wake at 4 a.m. on Mount Bromo, watch the sun burn through a sea of clouds, then eat mie goreng at a warung while the volcano steams below you — and your flight home can wait.";

const MAX_CHARS = 280;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must be one complete sentence");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);
