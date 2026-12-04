# Playtest report

Simulated 14 days. Final level 25, 1112891 coins, 34 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 0.5 | 0.5–3 | PASS |
| level5_min | 16.5 | 8–25 | PASS |
| level10_h | 27 | 6–36 | PASS |
| ocean_open_h | 27 | 6–40 | PASS |
| whale_h | 150 | 150–336 | PASS |
| nursery_h | 0.28 | –4 | PASS |
| final_level | 25 | 19–24 | FAIL |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 5.46 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 34 | –60 | PASS |
| stuck_no_space | 0 | –5 | PASS |
| late_unspent_coins | 1783049 | –2000000 | PASS |
| fps | 33 | 30– | PASS |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |
| zero_buy_sessions_d10_14_pct | 17 | –40 | PASS |
| late_buys_avg_d10_14 | 1.4 | 1– | PASS |
| album_pct | 100 | 90– | PASS |
| fps_z1 | 20 | 30– | FAIL |

Report-only: stuck_no_buy_strict 8 · zero_spend_d10_14_pct 0 · jobs_done 183 · later_sessions_busy_pct 19 · album 21

## Level reached at (hours)
L1: 0.00h · L2: 0.01h · L3: 0.09h · L4: 0.17h · L5: 0.28h · L6: 2.00h · L7: 4.04h · L8: 10.00h · L9: 13.05h · L10: 27.00h · L11: 30.04h · L12: 36.00h · L13: 48.00h · L14: 51.00h · L15: 57.00h · L16: 72.00h · L17: 81.00h · L18: 99.00h · L19: 120.00h · L20: 147.00h · L21: 180.00h · L22: 216.00h · L23: 249.00h · L24: 288.00h · L25: 324.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.03h · chunk:1,0: 0.19h · nursery: 0.28h · sold:bunny: 0.28h · hab:donkey: 0.28h · breed:donkey+donkey: 0.30h · chunk:0,0: 0.32h · place:donkey: 2.00h · hab:penguin: 2.00h · breed:penguin+penguin: 2.03h · chunk:2,0: 2.07h · place:penguin: 4.00h · sold:penguin: 4.00h · hab:kangaroo: 4.00h · chunk:3,0: 4.05h · breed:duck+duck: 7.00h · sold:duck: 7.00h · hab:zebra: 7.00h · breed:zebra+donkey: 7.03h · chunk:0,1: 10.00h · place:duck: 10.00h · place:zonkey: 10.00h · sold:kangaroo: 13.00h · hab:lion: 13.00h · sold:donkey: 13.00h · hab:panda: 13.00h · chunk:3,1: 24.00h · hab:tiger: 24.00h · breed:lion+tiger: 27.00h · sold:zebra: 27.00h · hab:giraffe: 27.00h · chunk:4,0: 27.00h · hab:seal: 27.00h · chunk:0,2: 33.00h · hab:elephant: 33.00h · chunk:3,2: 36.00h · chunk:0,3: 36.00h · chunk:5,0: 36.00h · hab:turtle: 36.06h · chunk:1,3: 39.00h · sold:lion: 48.00h · hab:polarbear: 48.00h · chunk:2,3: 48.00h · chunk:4,1: 51.00h · hab:dolphin: 51.00h · sold:seal: 51.00h · chunk:3,3: 54.00h · sold:panda: 54.03h · chunk:5,1: 57.00h · chunk:4,2: 60.00h · chunk:5,2: 63.00h · sold:dolphin: 72.00h · hab:shark: 72.00h · sold:turtle: 72.00h · chunk:0,4: 75.00h · chunk:4,3: 87.00h · sold:shark: 99.00h · hab:orca: 99.00h · chunk:1,4: 99.00h · breed:dolphin+orca: 102.00h · chunk:5,3: 126.00h · place:wholphin: 129.00h · chunk:2,4: 144.00h · sold:tiger: 147.00h · sold:orca: 150.00h · hab:whale: 150.00h · chunk:3,4: 198.00h · chunk:4,4: 204.00h · chunk:5,4: 300.00h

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