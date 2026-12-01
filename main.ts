// Entry 2 — "Release Notes From Real Life" (make.fun).
// Writes one brutally honest changelog line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v4.1.0 — The 'misc' drawer now holds 37 cables, 0 of which fit anything I own. Deprecated: throwing any of them away.";

// The bounty caps the line at 160 characters: fail loudly instead of
// silently writing a line the gate would reject.
if ([...LINE].length > 160 || LINE.includes("\n")) {
  throw new Error(
    `entry line must be a single line of at most 160 characters, got ${[...LINE].length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
