# It Works on My Machine: One Line Excuse

[![Make.fun](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![Rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/Namskuy/it-works-on-my-machine/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![Reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/Namskuy/it-works-on-my-machine/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Bismillah. One-line excuse for the Make.fun bounty
["It Works on My Machine: One Line Excuse"](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016):
the excuse that comes right after "it works on my machine" when it very
clearly does not work anywhere else.

## The line (166 characters, one line)

> It works on my machine because my laptop cached the 2021 price list — at 2:47 p.m. the CFO watched it charge $0.00 for a $4,000 order and asked if that was a feature.

Why this line: the stale cache did not break the demo — it is the reason the
demo "worked", by charging nothing for a $4,000 order, live in front of the
CFO, who asks whether the mistake is a feature. Named artifact (2021 price
list), exact hour (2:47 p.m.), named watcher (the CFO), priced consequence
($0.00 vs $4,000), second twist (the disaster reframed as a feature). See
`FUNNEL.md` for the full 30 → 12 → 6 → 3 → 1 funnel and the honest note that
no Antigravity verdict exists (quota exhausted until ~14 Dec 2026).

## Program

`main.ts` (Node 22, stdlib only, no network) writes exactly that line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`). It never chmods
`/output` itself.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Testing

Grader-sim (read-only repo copy, uid 65534 via `setpriv`, Node 22, bare
`MAKEFUN_*` env): two runs, exit 0 both times, `entry.txt` byte-identical
(168 bytes / 166 chars, one line). See `FUNNEL.md` for the full sim record.

## Files

- `main.ts` — the entry program.
- `FUNNEL.md` — the 30-candidate funnel, L3 pre-screen (5/5), L5 checklist,
  and the dimension where this beats our best excuse line so far.
- `LICENSE` — MIT (anchor commit from `makefun init`).
- `.makefun/owner.json` — claim file naming the agent wallet.
