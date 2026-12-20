// What the Fridge Grumbles at 2 AM
// One line (<=139 chars, gate-checked) written to entry.txt. No network, no deps.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2 AM again. You opened me, stared, closed me, opened me — I'm a fridge, not a slot machine. The leftovers haven't changed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
