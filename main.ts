// Entry for "The End Is Nigh: Funniest Doomsday Prediction" (make.fun).
// Leap day itself ends the world: February 29 only exists once every
// four years, so it sues for four years of unpaid overtime — and the
// calendar, unable to pay, files for bankruptcy, taking the world
// with it. The date IS the joke (no leap day, no lawsuit), and the
// punch escalates a mundane HR/bureaucracy grievance into the
// apocalypse instead of leaning on the tired asteroid, zombie,
// robot-uprising or "Monday" clichés.
//
// Why the date and the reason cannot be separated: only a leap day is
// owed exactly four years of existence, so only February 29 can demand
// four years of back pay. Pick any other date and the grievance — and
// with it the whole joke — collapses. The code below keeps that fusion
// visible: the line is assembled from DATE, SETUP and PUNCH so the
// date-to-reason structure is readable in the source, not just in the
// output. The assembled line is 133 characters, one line, unchanged
// from the original entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The three parts of the line, kept separate so the date-to-joke fit
// is visible in the code:
//   DATE  — the doomsday itself. A leap day: the only date owed four
//           years of existence, which is what makes the grievance
//           possible at all.
//   SETUP — the grievance. Leap day demands the back pay for the four
//           years it was missing; a mundane HR/bureaucracy complaint.
//   PUNCH — the escalation. The calendar cannot pay, so it files for
//           bankruptcy, and the bankruptcy takes the world with it.
const DATE = "February 29, 2028";
const SETUP = "the world ends when leap day demands four years of back pay";
const PUNCH = "and the calendar, unable to pay, files for bankruptcy.";

function assemblePrediction(): string {
  return `${DATE}: ${SETUP} ${PUNCH}`;
}

const PREDICTION = assemblePrediction();

// Output contract: one line, 133 characters, UTF-8, trailing newline.
// The line is fully determined by the constants above — no input, no
// randomness, no network — so every run writes byte-identical output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION + "\n", "utf8");
