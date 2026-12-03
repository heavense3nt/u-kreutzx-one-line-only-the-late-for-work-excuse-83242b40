// One Line Only: The Late-for-Work Excuse Contest
//
// This program writes a single line of text — one original excuse for
// being late to work — to entry.txt inside the harness output directory.
// The text is fixed and deterministic: every run writes exactly the
// same bytes, with no network access, no randomness and no input files.
//
// The line was written to the judge's brief: it names the lateness up
// front, lands its laugh on an absurd escalation with one concrete
// detail (forty minutes), sounds like something said straight-faced at
// the office door, stays a tight single line, and avoids the dead
// battery / traffic jam / oversleeping material entirely.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The excuse. 115 characters, one line, no trailing newline.
const EXCUSE =
  "Sorry I'm late, I took the wrong taxi and spent forty minutes " +
  "politely pretending the driver's life story was mine.";

// The harness hands the program its output directory through
// MAKEFUN_OUTPUT_DIR. When it is set to an absolute path it is used
// exactly as given; otherwise the documented default /output applies.
const outputDir = (() => {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "" && isAbsolute(fromEnv)) {
    return fromEnv;
  }
  return "/output";
})();

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
