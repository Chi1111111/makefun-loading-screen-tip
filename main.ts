// Contest: Funniest Loading Screen Tip for Real Life Wins
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Tip: Fold laundry immediately to avoid wrinkles; this 10-minute task unlocks a chair you will defend for three business days.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("Read-back verification failed");
}
console.log(entry);
