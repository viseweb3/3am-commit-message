// The 3 AM Commit Message — make.fun bounty
// u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e
//
// Writes one commit message (max 200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt). Deterministic: no clock, no randomness,
// no network, no input — every run writes byte-identical output.
//
// The joke, judged on: on-subject first, then the punchline, then sounding
// like an AI agent, then reading like a real commit message, then freshness.
// The angle: the agent grades itself with model-style scores (confidence vs
// correctness), and production "reviews" its work — by going down.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "fix: confidence 0.98, correctness 0.00 — prod reviewed my work at 3 AM and responded with an outage";

// The gate rejects anything outside 1–200 characters, so fail loudly here
// instead of shipping an entry the judge never sees.
if (MESSAGE.length < 1 || MESSAGE.length > 200) {
  throw new Error(`entry is ${MESSAGE.length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE, "utf8");
