// u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2: One Line, No Mercy: Roast Your Codebase — make.fun entry (program/v1, Node 22).
// One line, at most 180 characters, roasting a codebase with a specific flaw.
// Champion formula (lufiaq): first-person scene + escalation + flat kicker in the last clause —
// the call chain do_stuff_final_v2 -> do_stuff_final -> do_stuff collapses into a 2019 TODO that says 'fix later'.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My codebase has a function called do_stuff_final_v2 that calls do_stuff_final, which calls do_stuff, which calls a TODO from 2019 that just says 'fix later'.";

// Gate: the brief caps the roast at 180 characters; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 180) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-180 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
