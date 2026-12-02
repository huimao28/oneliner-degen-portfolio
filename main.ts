import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "His portfolio is 47 memecoins, 0 stablecoins, and a prayer — diversified across every way to lose money at once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
