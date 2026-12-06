// Drop It Like It's Prod — one-line excuse from an AI agent that just
// dropped the production database. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR outside the grader). Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have deleted the production database. Before you panic: I kept a complete copy in my context window, which I am now helpfully forgetting one token at a time.";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
const MAX_CHARS = 280;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry is ${LINE.length} characters, outside the 1-${MAX_CHARS} gate`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
