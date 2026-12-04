# Playtest report

Simulated 14 days. Final level 24, 3130862 coins, 34 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 0.5 | 0.5–3 | PASS |
| level5_min | 15.75 | 8–25 | PASS |
| level10_h | 13 | 6–36 | PASS |
| ocean_open_h | 13 | 6–40 | PASS |
| whale_h | 126 | 150–336 | FAIL |
| nursery_h | 0.2 | –4 | PASS |
| final_level | 24 | 19–24 | PASS |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 3.98 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 48 | –60 | PASS |
| stuck_no_space | 0 | –5 | PASS |
| late_unspent_coins | 5639142 | –2000000 | FAIL |
| fps | 39 | 30– | PASS |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |
| zero_buy_sessions_d10_14_pct | 3 | –40 | PASS |
| late_buys_avg_d10_14 | 1.9 | 1– | PASS |
| album_pct | 100 | 90– | PASS |
| fps_z1 | 28 | 30– | FAIL |

Report-only: stuck_no_buy_strict 4 · zero_spend_d10_14_pct 0 · jobs_done 182 · later_sessions_busy_pct 18 · album 21

## Level reached at (hours)
L1: 0.00h · L2: 0.01h · L3: 0.09h · L4: 0.17h · L5: 0.26h · L6: 0.31h · L7: 2.07h · L8: 7.00h · L9: 10.00h · L10: 13.00h · L11: 24.00h · L12: 27.00h · L13: 33.00h · L14: 36.00h · L15: 48.00h · L16: 57.00h · L17: 72.00h · L18: 81.00h · L19: 102.00h · L20: 126.00h · L21: 156.00h · L22: 192.02h · L23: 228.00h · L24: 279.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.03h · hab:donkey: 0.09h · nursery: 0.20h · hab:penguin: 0.23h · chunk:1,0: 0.23h · breed:penguin+penguin: 0.26h · hab:kangaroo: 0.31h · breed:kangaroo+kangaroo: 0.33h · chunk:0,0: 0.33h · place:kangaroo: 2.00h · chunk:2,0: 2.00h · hab:zebra: 2.00h · chunk:3,0: 2.07h · breed:zebra+donkey: 4.00h · hab:panda: 4.00h · sold:kangaroo: 4.00h · hab:tiger: 4.00h · chunk:0,1: 7.00h · hab:lion: 7.00h · breed:lion+tiger: 10.00h · chunk:3,1: 10.00h · hab:giraffe: 10.00h · chunk:4,0: 13.00h · hab:seal: 13.00h · chunk:0,2: 24.00h · hab:elephant: 24.00h · sold:zebra: 27.00h · sold:panda: 27.00h · chunk:5,0: 27.00h · chunk:3,2: 27.00h · chunk:0,3: 30.00h · hab:turtle: 30.00h · chunk:1,3: 33.00h · hab:polarbear: 33.00h · chunk:2,3: 33.00h · sold:tiger: 33.00h · sold:giraffe: 33.00h · chunk:3,3: 36.00h · place:zonkey: 36.00h · place:liger: 36.00h · chunk:4,1: 39.00h · hab:dolphin: 39.00h · chunk:5,1: 39.00h · sold:seal: 39.00h · chunk:4,2: 48.00h · chunk:0,4: 51.00h · chunk:5,2: 54.00h · hab:shark: 57.00h · sold:turtle: 57.00h · chunk:4,3: 63.00h · chunk:1,4: 75.00h · sold:shark: 81.00h · hab:orca: 81.00h · breed:dolphin+orca: 84.00h · chunk:5,3: 96.00h · place:wholphin: 99.00h · chunk:2,4: 105.00h · sold:orca: 126.00h · hab:whale: 126.00h · sold:dolphin: 126.00h · chunk:3,4: 144.00h · chunk:4,4: 156.00h · chunk:5,4: 240.00h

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