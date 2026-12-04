# Loop log

Artifact: Wildtide Zoo — slug `a7955879-2bb0-406a-8d09-3d72ce9cd743` — https://claude.ai/artifact/MhFKEqqLwsEtiwGsfioyyt
Branch: `claude/brave-meitner-3vvsnb`

Newest entry first. Each entry: date, picks, metrics before→after, seat scores (Econ/Loop/Art/FTUE/QA/Advocate, avg), reverts.

## Cycle 0 — 2026-12-04 — v1 built
- Built the game: 18 species (12 land, 6 ocean) + 3 crossbreeds, nursery, decor/appeal, expansions, Coral Bay ocean zone, goals, litter, gems, save.
- Built the loop: playtest harness (smoke + 14-day bot + screenshots), econ sweep tool, targets, council spec.
- Economy rebuilt from playtests: v0 bot only ever bought bunnies (small animals had the best ROI and land was nearly free).
  Now income comes from a daily-ROI curve (falls with level) while income per tile rises with level; land price grows with land owned.
- XP tuned by sweep: xpBase 150, xpGrowth 1.55.
- Metrics: 13/16 targets pass. FAIL: late_unspent_coins 14.1M (max 2M), stuck_no_space 84 sessions (max 5),
  sessions_with_no_level_gain_after_day3 92% (max 60%).
- Seat scores: not yet run (cycle 1 runs the first council).
