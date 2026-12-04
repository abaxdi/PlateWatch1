# Playtest report

Simulated 14 days. Final level 23, 807953 coins, 35 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 0.5 | 0.5–3 | PASS |
| level5_min | 18.75 | 8–25 | PASS |
| level10_h | 27 | 6–36 | PASS |
| ocean_open_h | 30 | 6–40 | PASS |
| whale_h | 171 | 150–336 | PASS |
| nursery_h | 0.28 | –4 | PASS |
| final_level | 23 | 19–24 | PASS |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 3.88 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 38 | –60 | PASS |
| stuck_no_space | 0 | –5 | PASS |
| late_unspent_coins | 996255 | –2000000 | PASS |
| fps | 15 | 30– | FAIL |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |
| zero_buy_sessions_d10_14_pct | 20 | –40 | PASS |
| late_buys_avg_d10_14 | 1.8 | 1– | PASS |
| album_pct | 100 | 90– | PASS |
| fps_z1 | 9 | 30– | FAIL |

Report-only: stuck_no_buy_strict 12 · zero_spend_d10_14_pct 0 · jobs_done 62 · later_sessions_busy_pct 18 · album 21 · rares 2 · fixed_goals_out_h null

## Level reached at (hours)
L1: 0.00h · L2: 0.01h · L3: 0.11h · L4: 0.22h · L5: 0.31h · L6: 2.03h · L7: 7.00h · L8: 10.00h · L9: 24.00h · L10: 27.00h · L11: 33.00h · L12: 36.00h · L13: 48.00h · L14: 54.00h · L15: 60.00h · L16: 75.00h · L17: 87.00h · L18: 108.00h · L19: 132.00h · L20: 168.00h · L21: 207.00h · L22: 264.00h · L23: 327.00h

## Firsts (hours)
goal:g1: 0.00h · hab:bunny: 0.00h · goal:g2: 0.01h · goal:g5: 0.03h · goal:g6: 0.03h · goal:g4: 0.03h · hab:duck: 0.03h · goal:g3: 0.03h · goal:g7: 0.11h · hab:donkey: 0.11h · goal:g9: 0.25h · chunk:1,0: 0.25h · goal:g10: 0.28h · nursery: 0.28h · goal:g8: 0.28h · hab:penguin: 0.28h · goal:g13: 0.28h · breed:bunny+bunny: 0.28h · hab:kangaroo: 0.31h · rare:bunny: 0.31h · goal:g11: 0.31h · breed:duck+duck: 0.31h · breed:donkey+donkey: 2.00h · chunk:0,0: 2.00h · rare:donkey: 2.03h · breed:kangaroo+kangaroo: 2.03h · place:kangaroo: 4.00h · goal:g12: 4.00h · hab:zebra: 4.00h · chunk:2,0: 4.00h · breed:zebra+donkey: 7.00h · chunk:3,0: 7.00h · hab:panda: 7.00h · goal:g14: 10.00h · sold:kangaroo: 10.00h · hab:tiger: 10.00h · chunk:0,1: 10.00h · place:zonkey: 10.00h · sold:zebra: 13.00h · goal:g15: 13.00h · hab:lion: 13.00h · breed:lion+tiger: 24.00h · chunk:3,1: 24.00h · hab:giraffe: 24.00h · goal:g16: 30.00h · chunk:4,0: 30.00h · goal:g17: 30.00h · hab:seal: 30.00h · goal:g20: 30.00h · goal:g23: 30.00h · goal:g24: 30.00h · goal:g25: 30.00h · goal:g35: 30.00h · chunk:0,2: 33.00h · goal:g18: 33.00h · hab:elephant: 33.00h · goal:g27: 33.00h · sold:panda: 36.00h · chunk:3,2: 36.00h · chunk:0,3: 36.00h · chunk:5,0: 36.05h · hab:turtle: 39.00h · chunk:1,3: 39.00h · sold:lion: 48.00h · goal:g26: 48.00h · hab:polarbear: 48.00h · goal:g31: 48.00h · chunk:2,3: 48.00h · chunk:4,1: 51.00h · chunk:5,1: 54.00h · goal:g19: 54.00h · hab:dolphin: 54.00h · sold:seal: 54.00h · chunk:3,3: 57.00h · sold:tiger: 57.00h · chunk:4,2: 63.00h · sold:giraffe: 63.00h · chunk:5,2: 72.00h · sold:turtle: 75.00h · goal:g28: 75.00h · hab:shark: 75.00h · chunk:0,4: 78.00h · chunk:4,3: 96.00h · chunk:1,4: 108.00h · sold:shark: 108.00h · goal:g21: 108.00h · hab:orca: 108.00h · breed:dolphin+orca: 111.00h · sold:dolphin: 111.00h · goal:g29: 120.00h · chunk:2,4: 150.00h · chunk:5,3: 156.00h · sold:orca: 171.00h · goal:g22: 171.00h · goal:g30: 171.00h · hab:whale: 171.00h · goal:g33: 171.00h · goal:g34: 183.00h · chunk:3,4: 228.00h · chunk:4,4: 240.00h · goal:g32: 252.00h

## Smoke tests
- PASS shop opens
- PASS placement bar shows
- PASS bunny habitat built via UI
- PASS tap habitat collects coins
- PASS tap habitat (not ready) opens panel
- PASS mobile: touch-tap habitat keeps its panel open
- PASS mobile: no horizontal overflow
- PASS save: unknown content dropped and refunded, no errors
- PASS save: unreadable save is never overwritten
- PASS save: malformed fields load cleanly and the world draws

## Errors
none