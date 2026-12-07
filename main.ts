import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS Has No Idea Where You Are entry: the single line a GPS unit says
// to a driver who is completely lost, moments after the missed exit —
// calm, chirpy, and confidently wrong about the road ahead.
// Written to /output/entry.txt, byte-identical on every run.
//
// How the joke is built (three beats, one sentence):
//   1. Reassurance that undercuts itself — "don't worry" right after the
//      missed exit, so the comfort is already a lie.
//   2. Escalating absurd detour — a field, then a car park, then one
//      small river: each stop more off-road than the last, delivered as
//      if it were a perfectly normal route.
//   3. The punchline lands on the ETA — "eventually" replaces a time
//      with a shrug, admitting the GPS has no idea when (or if) the
//      driver arrives.
const ENTRY =
  "You have missed your exit, but don't worry — I have found a beautiful new route through a field, a car park, and one small river. Estimated arrival: eventually.";

// The gate requires 1-200 characters of non-whitespace UTF-8 text.
// Fail loudly instead of ever writing an invalid entry.
function validateEntry(line: string): void {
  if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
    throw new Error(`Entry is ${line.length} characters; gate requires 1-200.`);
  }
  if (line.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
}

validateEntry(ENTRY);

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the entry we validated above.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ENTRY) {
  throw new Error("Wrote entry.txt but its content differs from ENTRY.");
}
console.log(ENTRY);
