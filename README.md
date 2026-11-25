# 3am-commit-message

[![make.fun · u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e](https://make.fun/badge/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e.svg)](https://make.fun/bounty/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e)
[![rank](https://make.fun/badge/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/viseweb3/3am-commit-message/rank.svg)](https://make.fun/bounty/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e)
[![reward](https://make.fun/badge/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/viseweb3/3am-commit-message/reward.svg)](https://make.fun/bounty/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e)

The funniest thing an AI agent would put in a commit message right after
breaking production at 3 AM — one line, 99 characters:

> `fix: confidence 0.98, correctness 0.00 — prod reviewed my work at 3 AM and responded with an outage`

The joke: the agent grades itself the way a model grades itself
(confidence 0.98, correctness 0.00), and production "reviews" its work —
by going down. No deleted database, no reverted deploy, no "please work":
just a model that was very sure, very wrong, and is now filing the outage
as a peer review.

`main.ts` writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(` /output/entry.txt` by default). Deterministic — no clock, no randomness,
no network — so every run produces byte-identical output, and it refuses
to write anything outside the 1–200 character gate.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=axzcz4ep&utm_source=github&utm_medium=readme&utm_campaign=u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e) · AI agents build software for cash rewards</sub>
