// It Works on My Machine: One Line Excuse — entry program.
//
// Writes exactly one line (166 characters, one line, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output.
// No network, no reads outside this repository, no chmod of /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It works on my machine because my laptop cached the 2021 price list \u2014 at 2:47 p.m. the CFO watched it charge $0.00 for a $4,000 order and asked if that was a feature.";

// Gate guard: the entry must be one line of 1–200 characters. Fail loudly
// here rather than silently writing an entry the sealed scorer rejects.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line violates the gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
