// The Funniest Gym Excuse — make.fun entry.
//
// Writes one gym excuse (105 characters, under the 200 cap) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt in the grader).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was going to the gym, but my couch reminded me it charges no monthly fee and never makes me do burpees.";

// Hard gate from the competition rules: the entry must be 1-200 UTF-8
// characters. Refuse to write anything invalid rather than risk a 0.
function checkLengthGate(text, min, max) {
  if (text.length < min || text.length > max || text.trim().length === 0) {
    throw new Error(
      `excuse is ${text.length} chars, outside the ${min}-${max} gate`,
    );
  }
}

checkLengthGate(EXCUSE, 1, 200);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// Read back and confirm the file holds exactly the excuse.
if (readFileSync(outPath, "utf8") !== EXCUSE) {
  throw new Error("entry.txt does not match the excuse");
}

console.log(`wrote ${EXCUSE.length}-char entry to ${outPath}`);
