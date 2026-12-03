// Entry for "The End Is Nigh: Funniest Doomsday Prediction" (make.fun).
// Leap day itself ends the world: February 29 only exists once every
// four years, so it sues for four years of unpaid overtime — and the
// calendar, unable to pay, files for bankruptcy, taking the world
// with it. The date IS the joke (no leap day, no lawsuit), and the
// punch escalates a mundane HR/bureaucracy grievance into the
// apocalypse instead of leaning on the tired asteroid, zombie,
// robot-uprising or "Monday" clichés.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "February 29, 2028: the world ends when leap day demands four years of back pay and the calendar, unable to pay, files for bankruptcy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION + "\n", "utf8");
