// The Honest Excuse — one line, written to /output/entry.txt.
// The comedy is in the arithmetic: three starts, three interruptions,
// and a document that is all opening and no close. Anyone who has had
// a week eaten by "quick calls" has lived some version of this.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after a first read-aloud: "pulled into calls" was too vague to
// be honest, and "yet" let the punchline off the hook. The quoted
// 'five-minute' call is the specific lie everyone recognises, and
// "confident" against "absolutely no ending" is where the laugh sits.
const excuse =
  "Sorry, I started it three times, got dragged into a 'five-minute' call each time, and now I have three confident introductions and absolutely no ending.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate: UTF-8 text, 1 to 280 characters, not only white space. Count
// code points rather than UTF-16 units so the check matches the gate
// even if the line ever gains an astral character.
const charCount = [...excuse].length;
if (excuse.trim().length === 0) {
  throw new Error("excuse is empty");
}
if (charCount < 1 || charCount > 280) {
  throw new Error(`excuse is ${charCount} characters, outside 1-280`);
}
if (excuse !== excuse.trim() || /[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single line with no padding");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");

// Read it back and make sure what landed is exactly the line we meant.
const written = readFileSync(outputPath, "utf8");
if (written !== excuse) {
  throw new Error("read-back does not match the excuse we wrote");
}

console.log(`wrote ${[...written].length} characters to ${outputPath}`);
console.log(written);
