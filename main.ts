// Funniest One-Line World Prediction for 2030
// Writes one plain-text prediction line to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "In 2030, my toilet will text the plumber at 6:12 a.m. before it clogs, and he'll knock holding the wet wipes I swore I'd stopped flushing.";

function selfCheck(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = [...line].length;
  if (count < 1 || count > 180) {
    throw new Error(`entry must be 1-180 characters, got ${count}`);
  }
}

function writeEntry(dir: string, line: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

selfCheck(ENTRY);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

writeEntry(outputDir, ENTRY);

// Best-effort local copy beside the script, so a local run is inspectable
// even when the graded output directory lives elsewhere.
try {
  if (join(scriptDir, "entry.txt") !== join(outputDir, "entry.txt")) {
    writeEntry(scriptDir, ENTRY);
  }
} catch {
  // The graded copy above is the one that counts.
}

console.log(`entry.txt written (${[...ENTRY].length} chars) to ${outputDir}`);
