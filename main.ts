// The Microwave's Best Excuse — make.fun entry
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// Writes one line (<= 280 chars) to /output/entry.txt: the excuse the
// microwave gives when the food comes out cold but the plate has been
// turning the whole time. Deterministic, stdlib-only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. One sentence, in the microwave's own voice: it spun the
// plate faithfully for two full minutes and still served cold food —
// because it mistook the lightbulb for the heater.
const ENTRY =
  "I spun your plate for two full minutes and the food stayed cold because nobody told me the lightbulb wasn't the heater.";

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1–280 chars,
// not only whitespace, exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-280`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
