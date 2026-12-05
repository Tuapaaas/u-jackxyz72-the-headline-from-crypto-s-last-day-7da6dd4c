// The Headline From Crypto's Last Day — make.fun entry.
// Writes one line, a newspaper obituary headline for crypto's final day,
// to entry.txt. The program is stdlib-only: it holds a fixed headline and
// checks the gate (UTF-8, 1-200 characters, a single non-blank line)
// before writing it out.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Crypto, 17, Dies After Long Illness; Family Asks That in Lieu of Flowers, You Send Cash";

function main(): void {
  // Gate: exactly one line, 1-200 characters, not only whitespace.
  // The headline is fixed at authoring time; this check only guards
  // against accidental edits that would break the bounty gate.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
