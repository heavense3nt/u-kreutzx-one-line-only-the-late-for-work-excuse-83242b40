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

// Contest gate: the entry must be exactly one line of 1–120 characters,
// with no trailing newline.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

// The excuse. 115 characters, one line, no trailing newline.
const EXCUSE =
  "Sorry I'm late, I took the wrong taxi and spent forty minutes " +
  "politely pretending the driver's life story was mine.";

// Fail loudly if the text ever stops satisfying the contest gate, so a
// bad edit can never silently ship a disqualified entry.
function assertSingleLine(text: string): void {
  if (text.includes("\n")) {
    throw new Error("entry must be a single line with no trailing newline");
  }
}

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  assertSingleLine(text);
}

// The harness hands the program its output directory through
// MAKEFUN_OUTPUT_DIR. When it is set to an absolute path it is used
// exactly as given; otherwise the documented default /output applies.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "" && isAbsolute(fromEnv)) {
    return fromEnv;
  }
  return "/output";
}

function writeEntry(outputDir: string, text: string): void {
  validateEntry(text);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

writeEntry(resolveOutputDir(), EXCUSE);
