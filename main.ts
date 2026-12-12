// Funniest Loading Screen Tip for Real Life Wins — one-line entry for make.fun.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Tip: Adult life is just loading laundry, rent, and emails forever — press nothing, breathe, and pretend the progress bar is moving.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry); // loading screen tip
