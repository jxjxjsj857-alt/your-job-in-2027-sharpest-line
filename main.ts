// Your Job in 2027: The Sharpest Line
// make.fun bounty: u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287
//
// Writes one single-sentence prediction about what AI does to a
// radiologist's job by 2027 to /output/entry.txt.
//
// Why a radiologist: the job has a detail only someone who does it would
// reach for — the radiologist opens a scan, reads it, and then has to tell
// a real patient what it means. The line turns that order around: the
// machine spots the tumor first, and the human is left delivering the
// machine's verdict. Funny and chilling in one beat, no setup, no second
// sentence, no explainer.
//
// Deterministic: no input, no network, no randomness. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027, AI will spot the tumor before the radiologist opens the scan, leaving the radiologist to tell the patient it was right.";

// The gate allows 1 to 140 characters; this line is 128.
//
// The gate refuses anything outside 1-140 characters, blank, or more than
// one line, so validate here and fail loudly instead of shipping a bad file.
if (
  [...LINE].length < 1 ||
  [...LINE].length > 140 ||
  !LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry line fails the gate: ${[...LINE].length} characters`);
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");
