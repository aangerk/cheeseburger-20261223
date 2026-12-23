// One-Line Cheeseburger Recipe — one line of at most 160 characters:
// a recipe for a McDonald's-style cheeseburger.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Toast soft plain bun; smash 45g 80/20 beef thin on 220°C griddle, salt+pepper, 60s, flip, melt American cheese 30s; 2 pickles, diced onion, ketchup, mustard.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-160 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Classic components and concrete specifics the recipe is built on.
  for (const term of ["soft plain bun", "45g 80/20 beef thin", "220°C griddle", "salt+pepper", "melt American cheese", "2 pickles", "diced onion", "ketchup, mustard"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
