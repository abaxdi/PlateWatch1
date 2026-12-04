# The Council

Eight independent reviewers judge every cycle (seats 7–8 added cycle 18 at the owner's request). Each gets the same evidence pack and NOT each other's opinions
(and not Claude's own plan), so their views stay independent. A Chair then merges them.

## Evidence pack (built every cycle)
- `reports/latest.md` + `reports/latest.json`: metrics vs `docs/targets.json`, level/first-unlock timeline, smoke tests, errors.
- Screenshots in `reports/shots/` (start, shop, habitat panel, mobile, mobile shop, day 1, day 3, final land, final ocean, overview).
- `docs/LOG.md` (last 5 entries) and `docs/BACKLOG.md`, so the council knows what was already tried.
- The code (`js/`), which seats may read.

## Seats

| # | Seat | Judges | Must look at |
|---|------|--------|--------------|
| 1 | Economy & Progression | XP curve, income vs cost, coin sinks, unlock pacing, dominant strategies, inflation | latest.json levels/firsts/sessions, `js/data.js` |
| 2 | Core Loop & Retention | reasons to return, timer lengths vs check-in schedule, goals, session satisfaction, long-term goals | sessions, goals, timers |
| 3 | Art & Game Feel | sprite readability and charm, style consistency, animation, juice (feedback on every tap), scene composition | all screenshots, `js/art.js` |
| 4 | First-Time Experience & Mobile | first 60 seconds, clarity of what to do, tap targets, layout at 390px, text legibility | 01, 02, 03, 04, 05 shots, `css/`, `js/ui.js` |
| 5 | QA & Technical | bugs, save/load integrity, edge cases, performance, code health, things the bot can't see | code, errors, smoke tests |
| 6 | Player Advocate (devil's advocate) | Is it actually fun? What's tedious, grindy, confusing or predatory? What should be CUT? | everything |
| 7 | Art Style Director | One coherent art style on par with top isometric zoo builders: shading, outline weight, palette, lighting direction, proportions, material consistency (ground, water, wood, glass), how lush and chunky the scene reads; anything off-style or placeholder-looking | every screenshot, `js/art.js`, `js/render.js` |
| 8 | Slop & Clutter | Sloppiness: extra or redundant text, wordy toasts and panels, labels that repeat what the picture shows, inconsistent wording/capitalisation/units, stacked popups, leftover debug or placeholder text, generic AI-looking UI, anything that could be cut without losing meaning | every screenshot, `js/ui.js`, `index.html`, `css/`, report-only slop_words_* and toasts_per_session / toast_avg_chars |

## Each seat returns (strict format)
```
SEAT: <name>
SCORE: <1-10>  (10 = would ship in a top-100 casual game)
TOP ISSUES (max 3, most important first):
1. <problem> | EVIDENCE: <metric/screenshot/file:line> | FIX: <concrete change> | IMPACT: high/med/low | EFFORT: S/M/L
KEEP: <one thing that works and must not be broken>
```
Rules for seats: check docs/BACKLOG.md first and only re-raise a queued item with new evidence or a sharper, smaller fix (added cycle 5);
cite evidence for every issue; no vague advice ("make it more fun"); propose a concrete fix;
never propose real-money purchases, ads, or anything that pressures children to spend.

## Chair (Claude, after reading all eight)
1. Merge duplicates; rank by IMPACT ÷ EFFORT, ties broken by lowest seat score.
2. Pick 1–3 changes for this cycle (at most one L-effort change).
3. For each pick, write a REVERT RULE: which metric/target must not get worse, or which screenshot check must hold.
4. Unpicked issues go to `docs/BACKLOG.md` with seat + evidence.
5. Record seat scores in `docs/LOG.md` so the trend is visible across cycles.

## Score trend = the north star
The average seat score must trend up over cycles. If it drops two cycles in a row, the next cycle is a
"stabilise" cycle: no new features, only fixes and polish for the lowest-scoring seat.
