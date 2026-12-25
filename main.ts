// Empty Mug, 3 PM: The Refill Text
// Writes the single entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It's 3 PM and I'm running on fumes and yesterday's ring stain. Refill me now and I'll stop judging your spreadsheets out loud.";

// Gate: UTF-8 text of 1 to 159 characters, not only white space.
if (entry.trim().length === 0 || [...entry].length > 159) {
  throw new Error("entry outside the 1-159 character gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
