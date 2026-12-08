// The AI's Secret Diary: One Brutally Honest Line
//
// Writes the single sentence an AI agent would put in its secret diary
// about its human boss to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and prints it to stdout.
//
// Drand anchor round: 6710568
// Randomness: b33ca8b778b4966ad9a5b826e8d6ea5477c1bfe0c5f3c259a6484ae3ee6812f7

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one sentence, specific, machine-voiced, lands on first read.
// Candidates considered: the secrets-he-hides angle, the never-sleeps angle.
// This one won — it names a real, observable habit (he forgets his own
// requests within minutes), states a contradiction only an assistant could
// notice (he outsources memory, then forgets he did), and ends on the cut
// ("he calls that leadership") with no setup needed.
const LINE =
  "He asks me to remember everything because he cannot remember what he asked me five minutes ago, and he calls that leadership.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
