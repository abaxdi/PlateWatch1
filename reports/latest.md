# Playtest report

Simulated 14 days. Final level 23, 952020 coins, 34 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 0.5 | 0.5–3 | PASS |
| level5_min | 19.5 | 8–25 | PASS |
| level10_h | 27 | 6–36 | PASS |
| ocean_open_h | 27 | 6–40 | PASS |
| whale_h | 168 | 150–336 | PASS |
| nursery_h | 0.26 | –4 | PASS |
| final_level | 23 | 19–24 | PASS |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 3.77 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 35 | –60 | PASS |
| stuck_no_space | 0 | –5 | PASS |
| late_unspent_coins | 1414958 | –2000000 | PASS |
| fps | 36 | 30– | PASS |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |
| zero_buy_sessions_d10_14_pct | 23 | –40 | PASS |
| late_buys_avg_d10_14 | 1.13 | 1– | PASS |
| album_pct | 100 | 90– | PASS |
| fps_z1 | 31 | 30– | PASS |

Report-only: stuck_no_buy_strict 10 · zero_spend_d10_14_pct 0 · jobs_done 144 · later_sessions_busy_pct 18 · album 21

## Level reached at (hours)
L1: 0.00h · L2: 0.01h · L3: 0.10h · L4: 0.23h · L5: 0.33h · L6: 2.06h · L7: 7.00h · L8: 10.00h · L9: 24.00h · L10: 27.00h · L11: 30.00h · L12: 36.00h · L13: 48.00h · L14: 54.00h · L15: 60.00h · L16: 75.00h · L17: 87.00h · L18: 108.00h · L19: 132.00h · L20: 159.00h · L21: 201.00h · L22: 249.00h · L23: 297.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.03h · hab:donkey: 0.16h · chunk:1,0: 0.23h · nursery: 0.26h · breed:donkey+donkey: 0.26h · hab:penguin: 0.28h · place:donkey: 0.29h · hab:kangaroo: 0.29h · chunk:0,0: 2.00h · breed:kangaroo+kangaroo: 2.02h · hab:zebra: 2.07h · chunk:2,0: 2.07h · breed:zebra+donkey: 4.00h · hab:panda: 4.02h · chunk:3,0: 7.00h · place:zonkey: 7.00h · hab:tiger: 10.00h · chunk:0,1: 13.00h · hab:lion: 13.00h · breed:lion+tiger: 24.00h · chunk:3,1: 24.00h · hab:giraffe: 24.00h · chunk:4,0: 27.00h · hab:seal: 27.00h · sold:kangaroo: 27.00h · sold:zebra: 30.00h · sold:panda: 30.00h · chunk:0,2: 33.00h · hab:elephant: 33.00h · chunk:5,0: 36.00h · chunk:3,2: 36.00h · chunk:0,3: 36.00h · place:liger: 39.00h · chunk:1,3: 39.00h · hab:turtle: 39.00h · sold:lion: 48.00h · hab:polarbear: 48.00h · chunk:2,3: 48.00h · chunk:4,1: 48.00h · chunk:5,1: 51.00h · hab:dolphin: 54.00h · chunk:4,2: 54.00h · sold:tiger: 57.00h · sold:penguin: 57.00h · sold:donkey: 57.00h · chunk:3,3: 60.00h · chunk:5,2: 72.00h · sold:seal: 75.00h · hab:shark: 75.00h · chunk:0,4: 78.00h · sold:turtle: 81.00h · chunk:4,3: 96.00h · chunk:1,4: 102.00h · sold:shark: 108.00h · hab:orca: 108.00h · sold:dolphin: 108.00h · breed:dolphin+orca: 111.00h · chunk:5,3: 147.00h · place:wholphin: 147.07h · chunk:2,4: 156.00h · hab:whale: 168.00h · chunk:3,4: 198.00h · chunk:4,4: 228.00h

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