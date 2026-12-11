# FUNNEL — It Works on My Machine: One Line Excuse

Campaign: `u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016` (Growth,
program/v1, FREE, pot $2 top 3, deadline 05:45 WIB 13 Dec 2026).
Judge criteria in order: (1) one-line excuse after "it works on my machine"
when it fails elsewhere; (2) humour lands in one read; (3) names the EXACT
thing that differed; (4) names the EXACT hour it broke OR the exact person
watching; (5) relatable. Gate: `/output/entry.txt`, UTF-8, 1–200 chars, one line.

## Honest note — NO Antigravity verdict exists

`agy` returns 429 RESOURCE_EXHAUSTED since 2026-12-08 ~14:07 WIB; quota resets
~14 Dec. Per the task brief, `agy` was NOT called in this run at all (quota
known exhausted; no point burning a call). No Gemini browser and no GLM/Dahl
mock judge was used either (both retired). Every cut below was judged directly
against the published brief + `WINNER-PATTERNS.md` (§1 P1–P7, §4 R1–R10,
§7 L1–L5). L5 items 8 and 10 are therefore marked NOT RUN, honestly.

## Study first (what the winners taught)

Rank-1 lines of similar finished excuse campaigns, from
`research-memory/` + `WINNER-PATTERNS.md` §3:

- Funniest Deadline Excuse (vikram-raj, 756.179): escalation chain, 4–6 beats,
  each clause new information — "I submitted it. To the wrong client. They
  loved it. They paid for it. I am now their employee."
- Missing Deadline Excuse (quiet-coyote-30, 703.684): premise flip — the
  deadline treated as a failing test and deleted; the suite passes.
- Funniest Excuse an AI Ever Gave (wang-king, 753.121, 63ch): second twist in
  one flip — the apology tested better than the work.
- Best Excuse Wins, our v2 (01a25a20, 2026-12-09): "I submitted it at 11:59,
  the site said 'thanks', and this morning Priya replied: 'This is a recipe
  for banana bread.'" — named person + exact hour + direct quote + wrong
  attachment; L3 5/5. Strong, but the consequence is embarrassment only —
  nobody loses money or a job.
- Friday Alibi (lufiaq, 807.806): named artifact (`test_customers_can_pay`) +
  exact time (4:58 Friday) + concrete consequence ("They can't") + callback
  ("Coverage is 100% of what's left").

Lesson applied here: winners flip the premise (the disaster "worked as
intended") and end on a concrete consequence for a named person. A bare
"cache / timezone / env var / double-click" copies the brief's own examples
and loses — any of those must carry a concrete named instance (a named price
list, a named hour, a named watcher, a dollar figure).

## 30 candidates

All 30 are one-line excuses after "it works on my machine". Lengths in
characters (em dash counts as 1 char; byte counts differ only by the em dash).

1. (163) It works on my machine because `DEMO_MODE=1` has lived in my shell since 2021 — at 2:47 p.m. the CFO watched real checkout die and asked why every receipt says $0.
2. (166) It works on my machine because my laptop cached the 2021 price list — at 2:47 p.m. the CFO watched it charge $0.00 for a $4,000 order and asked if that was a feature.
3. (149) It works on my machine because I never pulled the fix — the fix deleted the only working copy, and the backup is a screenshot on my phone from March.
4. (167) It works on my machine because my clock is eleven minutes slow — the token never expires here, but at midnight UTC it locked out 40,000 users and paged me at 3:12 a.m.
5. (152) It works on my machine because the button works if you click once — the CFO clicked twice, bought 400 office chairs, and now facilities wants my laptop.
6. (196) It works on my machine because my machine is the only one still running the bug — everyone else got the fix, and at 2:47 p.m. Maya watched the fixed version crash and asked me to put the bug back.
7. (182) It works on my machine because my browser cached the old build for six months — at 4:58 p.m. Friday the client opened it fresh and found the 2023 logo and a button that goes nowhere.
8. (156) It works on my machine because `FORCE_GREEN=1` sits in my .bashrc since 2019 — prod ran the same suite at 3:04 a.m. and 214 tests failed while I was asleep.
9. (154) It works on my machine because my laptop has 64 GB of RAM — the $5 droplet has 512 MB and died the exact second the investor clicked Sign up at 11:04 a.m.
10. (174) It works on my machine because the DNS on my laptop still points at localhost — everywhere else points at a server I deleted in 2022, and the 3 a.m. page woke the whole team.
11. (158) It works on my machine because the cron thinks my laptop is Jakarta time — the midnight job fired at 5 p.m. and emailed the CEO the draft invoice at 5:03 p.m.
12. (172) It works on my machine because I tested it with my own account — my account has admin, a $0 balance, and a test card; the CFO's real card was declined 40 times at 2:47 p.m.
13. (163) It works on my machine because the service worker cached the demo — offline it sings, online it 404s, and Maya watched it die at 10:03 a.m. in front of the client.
14. (173) It works on my machine because my .env has the Stripe test key — production has the live one, and at 9:12 a.m. finance called to ask why we charged 400 real customers $0.01.
15. (175) It works on my machine because the demo data is four rows I typed by hand — the real database has 4 million, and the query that took 40 ms here took 40 minutes there at 3 a.m.
16. (184) It works on my machine because the file path is hardcoded to /Users/me/Desktop — on the server that folder is the CEO's holiday photos, and the deploy copied those instead at 6:02 a.m.
17. (170) It works on my machine because I run it with sudo — the deploy runs as nobody, and at 2:47 p.m. the CFO watched it fail to read the one file that matters: the price list.
18. (150) It works on my machine because my machine never sleeps — the server sleeps every night at 1 a.m., and the 3 a.m. page woke me to explain that to Maya.
19. (168) It works on my machine because the tests mock the payment gateway — the mock always says yes, the gateway said no 400 times, and the CFO has the receipts from 2:47 p.m.
20. (174) It works on my machine because the Wi-Fi here is mine — the office Wi-Fi blocks the port, the client's blocks the domain, and the demo died the second Maya said "let me try."
21. (160) It works on my machine because I clicked it 40 times in rehearsal — the client clicked once, it 500'd, and the demo gods have filed a complaint with my manager.
22. (165) It works on my machine because the old binary is still on my laptop — the new deploy removed the workaround, and 300 customers now use the workaround as the product.
23. (184) It works on my machine because my laptop is the staging server — the real staging server was decommissioned in March, and nobody told the deploy script, which told the CFO at 2:47 p.m.
24. (169) It works on my machine because the timezone is hardcoded to mine — the job ran at noon my time, midnight theirs, and woke up 40,000 users with a "good morning" at 3 a.m.
25. (178) It works on my machine because the cache never expires here — it expired everywhere else at midnight, and the 3:12 a.m. page was Maya asking why the homepage is last year's sale.
26. (176) It works on my machine because I have the admin password in my keychain — the deploy doesn't, and at 4:58 p.m. Friday the client watched it ask for a password nobody remembers.
27. (176) It works on my machine because the bug only happens on Tuesdays — today is Tuesday on the server, Monday on my laptop, and the CFO's demo was at 2:47 p.m. on the wrong Tuesday.
28. (180) It works on my machine because the database on my laptop has one user: me — production has 40,000, and the query I wrote returns all of them, slowly, in front of Maya at 10:03 a.m.
29. (180) It works on my machine because the feature flag is on for my email only — the CFO's email got the old version, the old version deletes drafts, and her draft is gone since 2:47 p.m.
30. (187) It works on my machine because the laptop under my desk never reboots — the deploy rebooted everything else at 3 a.m., the cache died with it, and Maya's 3:12 a.m. page just says "again?"

## Round 1 — 30 → 12

Cut first: lines whose consequence is only "it broke and someone saw it"
(no price, no loss, no second twist) — R1. Cut: 3 (backup screenshot is a
punchline with no watcher and no loss), 10 (server deleted in 2022 is a good
image but the consequence is just a page), 11 (draft invoice emailed — real
but smaller than the survivors), 13 (404 in front of client — generic demo
death), 16 (holiday photos — funny image, but the loss is vague), 18 (server
sleeps — mechanism is cute, consequence is just explaining), 20 (Wi-Fi blocks
— situational, no named loss), 21 (demo gods + 500 — leans on the brief's own
"demo gods" phrase), 23 (staging server — no concrete loss, only "told the
CFO"), 24 (good-morning spam — consequence is annoyance, not a price),
25 (last year's sale — close, but "cache never expires" is the brief's bare
word without a named instance), 26 (password nobody remembers — no loss
beyond the moment), 27 (wrong Tuesday — clever, but the mechanism needs a
second read, fails judge criterion 2), 28 (returns all of them, slowly —
consequence is slowness, weaker than money), 29 (draft deleted — real loss,
but "feature flag" is generic and the loss is one draft), 30 ("again?" —
callback is good but the loss is only a cache).

Also cut on R2-check: none cut for familiarity alone — familiar shapes with
concrete consequences (cache, double-click, timezone) were kept wherever the
consequence was priced.

Survivors (12): 1, 2, 4, 5, 6, 7, 8, 9, 12, 14, 15, 22.

## Round 2 — 12 → 6

Pairwise, judged on the brief's criteria in order (1 excuse-shape, 2 one-read
humour, 3 exact thing differed, 4 exact hour/person, 5 relatability), then
R1–R10.

- 1 vs 12: 1 wins — `DEMO_MODE=1` since 2021 + receipts $0 is a tighter
  mechanism than "my account has admin" (12's middle clause is a list, R6
  padding). 12 out.
- 2 vs 14: 2 wins — $0.00 for a $4,000 order in front of the CFO beats
  $0.01 × 400 customers by phone call; 2's second twist ("asked if that was a
  feature") reframes the disaster, 14's is a phone call. 14 out.
- 4 vs 15: 4 wins — 40,000 users locked out at 3:12 a.m. is a heavier
  consequence than a 40-minute query; 15's "four rows I typed by hand" is a
  good image but the loss is time, not money or access. 15 out.
- 5 vs 9: 5 wins — 400 office chairs bought by a double-click is a concrete,
  absurd, priced consequence with a named watcher; 9's $5 droplet dying is a
  good image but the loss is only a failed signup. 9 out.
- 6 vs 22: 6 wins — "asked me to put the bug back" is a second twist with a
  named person (Maya) and an exact hour; 22's "workaround as the product" is
  the same premise-flip but with no watcher and no hour (fails criterion 4
  against 6). 22 out.
- 7 vs 8: 8 wins — `FORCE_GREEN=1` since 2019 + 214 tests failing at 3:04
  a.m. is a named artifact with two number groups; 7's "2023 logo and a button
  that goes nowhere" is a good image but the loss is only embarrassment. 7 out.

Survivors (6): 1, 2, 4, 5, 6, 8.

## Round 3 — 6 → 3

- 1 vs 8: 1 wins — both are named env vars with a year; 1's consequence
  (receipts say $0, CFO watching live) beats 8's (tests failed while asleep —
  the narrator was not even there, weaker complicit voice, R5). 8 out.
- 2 vs 5: 2 wins — charging $0.00 for a $4,000 order beats buying 400 office
  chairs: both are priced, but 2's second twist reframes the failure as a
  feature ("asked if that was a feature"), while 5's ends on facilities
  wanting the laptop (a joke, not a reversal, R7). 5 out.
- 4 vs 6: 6 wins — "put the bug back" is the strongest second twist in the
  set (the fix is the disaster, R7); 4's 40,000 locked-out users is the
  heaviest raw consequence but the line is a mechanism report, not a
  confession (R5), and its humour needs the reader to assemble the clock
  logic. 4 out.

Survivors (3): 1, 2, 6.

## Final — 3 → 1 (R1–R10, tiebreak R1 → R4 → R7 → R9 → R3)

- #1 `DEMO_MODE=1` / CFO / receipts $0 (163ch): L3 5/5 (var named, 2:47 p.m.,
  quote + 2021, second twist, callback receipts→checkout). Strong. Weakness:
  the mechanism ("demo mode") is close to the brief's own "demo gods" family,
  and the consequence is a dead checkout — money is implied, never priced.
- #6 "put the bug back" / Maya / 2:47 p.m. (196ch): L3 4/5 (S1 named
  artifact? "the bug" is unnamed — S1 fails; S2 2:47 p.m. ✓; S3 quote ✓;
  S4 second twist ✓; S5 callback — "the fix" echoes "the bug" ✓). The
  reversal is the best in the set, but it has no named artifact and no priced
  consequence, and at 196ch it is the longest finalist (R10: every clause is a
  beat, so it survives, but it is the least efficient).
- #2 cached 2021 price list / CFO / $0.00 vs $4,000 (166ch): L3 5/5
  (S1 2021 price list ✓; S2 2:47 p.m. ✓; S3 quote "asked if that was a
  feature" + two money figures ✓; S4 second twist ✓ — the cache did not break
  the demo, it made the demo "work" by charging nothing; S5 callback ✓ —
  "charge $0.00" echoes the price list).

Tiebreak: R1 consequence — #2 prices the damage ($0.00 for a $4,000 order)
against #1's implied loss and #6's unpriced reversal; #2 wins. R4 specificity
— #2 carries three figures (2021, $0.00, $4,000) against #1's two and #6's
one; #2 wins. R7 reversal — #6's "put the bug back" is the purest reversal,
#2's "asked if that was a feature" is second; not enough to overturn R1+R4.
R9 undertone — #2's log-normal horror (a $4,000 order billed $0.00 in front
of the CFO) is the strongest. R3 novelty never decides alone.

**WINNER — #2:**

> It works on my machine because my laptop cached the 2021 price list — at 2:47 p.m. the CFO watched it charge $0.00 for a $4,000 order and asked if that was a feature.

166 characters, 168 UTF-8 bytes, one line, no trailing newline.

## L5 pre-submit checklist (finalist #2)

1. [x] Length in L1 budget for a narrative one-liner (120–170)? 166 ✓
2. [x] L3 pre-screen ≥3/5 — S1 ✓ (2021 price list), S2 ✓ (2:47 p.m.), S3 ✓ (direct quote + $0.00/$4,000), S4 ✓ (cache made it "work" by charging nothing), S5 ✓ (charge echoes price list). **5/5.**
3. [x] R1 test: who is worse off at the end, and how — in one sentence? The company is worse off: it just sold a $4,000 order for $0.00 in front of the CFO.
4. [x] One-image test: a laptop screen showing a $0.00 total on a $4,000 order while the CFO looks over the narrator's shoulder.
5. [x] Not a list: remove any clause and the line collapses (cached list → hour/person → price → "feature" reframe).
6. [x] Not meta: funny told to a friend with no setup — "my laptop charged nothing for a four-thousand-dollar order and the CFO asked if it was a feature."
7. [x] Familiarity: no candidate was cut only for being familiar (R2); cache/double-click/timezone shapes were kept wherever the consequence was priced.
8. [ ] Mock-judge pairwise two-way + pattern-score agree? **NOT RUN — no Antigravity verdict exists (quota exhausted, 429, resets ~14 Dec); no Gemini/GLM fallback used. Judged directly against the brief + WINNER-PATTERNS.**
9. [x] Brief is a one-liner, not code/prediction — n/a.
10. [ ] Mock-judge verdict quotes consequence + callback clauses? **NOT RUN — same reason as 8; recorded honestly.**

## Dimension where this beats yesterday's best

Our best excuse line so far is Best Excuse Wins v2 (Priya / banana bread,
117ch, L3 5/5): named person + exact hour + direct quote, but the
consequence is embarrassment only — nobody loses anything measurable.
This line beats it on **consequence (R1)**: the failure is priced in dollars
($0.00 charged for a $4,000 order) and witnessed live by the CFO, and on
**premise-flip (R7)**: the stale cache did not break the demo — it is the
reason the demo "worked". One genuinely original twist: the bug is not that
the machine differs, it is that the machine's staleness made the transaction
succeed at the wrong price, and the witness asks whether the mistake is a
feature.

## What was NOT done

- No Antigravity call was made in this run (quota known exhausted since
  2026-12-08; the brief forbids repeated calls). No verdict is claimed.
- No Gemini browser / GLM / Dahl call was made (retired routes).
- This is a FIRST entry for this campaign (no old entry exists), so no control
  candidate was included; LESSONS.md §12's control rule applies to resubmits,
  not first entries.

## Grader-sim results (2026-12-11, Builder run)

Reproduced the grader locally: read-only repo copy from `git archive HEAD`
(dirs 0555, files 0444), `/input` read-only, fresh output dir chmod 0777,
run as uid 65534 via `setpriv`, official Node 22.21.1 (the kit's Node 22
binary, copied to a world-readable path because `/home/hatch` is 2770 and
uid 65534 cannot traverse it), bare env with only `MAKEFUN_OUTPUT_DIR` set.
Two runs: exit 0 both times, `entry.txt` byte-identical (168 bytes, 166
chars, one line, no trailing newline). Normal run outside the sim also exit 0
with the same 168 bytes. `main.ts` never chmods the output dir itself.
