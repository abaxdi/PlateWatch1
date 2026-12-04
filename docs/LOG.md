# Loop log

Artifact: Wildtide Zoo — slug `a7955879-2bb0-406a-8d09-3d72ce9cd743` — https://claude.ai/artifact/MhFKEqqLwsEtiwGsfioyyt
Branch: `claude/brave-meitner-3vvsnb`

Newest entry first. Each entry: date, picks, metrics before→after, seat scores (Econ/Loop/Art/FTUE/QA/Advocate, avg), reverts.

## Cycle 1 — 2026-12-04 — council #1
- Seat scores: Econ 5 · Loop 5 · Art 5 · FTUE 6 · QA 6 · Advocate 5 → avg 5.33
- Picks:
  1. [Econ/Loop/Advocate] Late game: 5-star habitat upgrades (cost habCost×2^k, +20% income/star, +1 cap at ★2 and ★4) as coin sink;
     penguin & duck cap 4→2; Collect-all button (≥6 habitats); ocean gate 10+n; land gate capped at L12; new goals g23–g32;
     bot: upgrades, hybrid rotation, blocked only when nothing bought; metric "no progress" = no level/goal/new species/star.
  2. [QA] sell refunds only what was paid (breed→place→sell exploit); free placement gives no XP; sheet no longer rebuilt every second
     (live timer updates only); level-up queued so it isn't lost; buyChunk validates keys; clocks clamped; multi-tab save sync.
  3. [FTUE] first habitat pays in 5s; g2 = collect twice; goals are tappable and open the right shop tab; 1 goal on mobile;
     Shop button pulses until first build; toasts at bottom; gold "Built!"; 44px tap targets; short tab labels on mobile.
- Revert rules: level2_min, level5_min, nursery_h, first_session_max_idle_s must still PASS; js_errors 0; smoke 0.
- Result: 13/16 → 15/16 targets. late_unspent_coins 14.1M → 1.0M; sessions_without_progress_after_day3 92% → 8%;
  species_owned 17 → 18; whale 183h → 174h; first-day pacing unchanged (L2 2.5m, L5 14m). No reverts needed.
- Tuning (sweeps): roiDecay 0.9 → 0.875, xpGrowth 1.55 → 1.65 (stars add +100% income at 5★, so the curve had to stretch).
- Measurement fixes: bot is now deterministic (seeded RNG + frozen clock; runs were drifting by real wall-time);
  bot saves for unowned animals, clears a full window for big habitats, rotates crossbreeds; "stuck" counts only sessions that bought nothing.
- Still failing: stuck_no_space 22 (max 5).
- New issue seen in screenshots: monoculture moved up a tier — elephants fill the land, blue whales fill the sea.
- Backlog'd: species redraws (whale/dolphin/shark/seal/donkey), collect juice (coin fly, bounce), ground/paths art, Keeper's Day daily tasks, second bot profile (3 check-ins/day).

## Cycle 0 — 2026-12-04 — v1 built
- Built the game: 18 species (12 land, 6 ocean) + 3 crossbreeds, nursery, decor/appeal, expansions, Coral Bay ocean zone, goals, litter, gems, save.
- Built the loop: playtest harness (smoke + 14-day bot + screenshots), econ sweep tool, targets, council spec.
- Economy rebuilt from playtests: v0 bot only ever bought bunnies (small animals had the best ROI and land was nearly free).
  Now income comes from a daily-ROI curve (falls with level) while income per tile rises with level; land price grows with land owned.
- XP tuned by sweep: xpBase 150, xpGrowth 1.55.
- Metrics: 13/16 targets pass. FAIL: late_unspent_coins 14.1M (max 2M), stuck_no_space 84 sessions (max 5),
  sessions_with_no_level_gain_after_day3 92% (max 60%).
- Seat scores: not yet run (cycle 1 runs the first council).
