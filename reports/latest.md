# Playtest report

Simulated 14 days. Final level 22, 1007987 coins, 30 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 2.5 | 0.5–3 | PASS |
| level5_min | 14 | 8–25 | PASS |
| level10_h | 13 | 6–36 | PASS |
| ocean_open_h | 13 | 6–40 | PASS |
| whale_h | 174 | 150–336 | PASS |
| nursery_h | 0.21 | –4 | PASS |
| final_level | 22 | 19–24 | PASS |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 5.82 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 8 | –60 | PASS |
| stuck_no_space | 22 | –5 | FAIL |
| late_unspent_coins | 1007987 | –2000000 | PASS |
| fps | 37 | 30– | PASS |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |

## Level reached at (hours)
L1: 0.00h · L2: 0.04h · L3: 0.11h · L4: 0.17h · L5: 0.23h · L6: 0.30h · L7: 2.01h · L8: 4.00h · L9: 7.00h · L10: 13.00h · L11: 24.00h · L12: 30.00h · L13: 36.00h · L14: 48.00h · L15: 57.00h · L16: 72.00h · L17: 87.00h · L18: 108.00h · L19: 132.00h · L20: 171.00h · L21: 219.00h · L22: 300.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.03h · chunk:1,0: 0.17h · nursery: 0.21h · hab:donkey: 0.21h · breed:bunny+bunny: 0.21h · chunk:0,0: 0.24h · place:bunny: 0.24h · hab:penguin: 0.24h · chunk:2,0: 0.28h · sold:duck: 0.33h · hab:zebra: 0.33h · breed:zebra+donkey: 0.33h · chunk:3,0: 2.00h · hab:kangaroo: 2.00h · sold:bunny: 2.07h · sold:penguin: 4.00h · sold:donkey: 4.00h · hab:panda: 4.00h · chunk:0,1: 7.00h · hab:lion: 7.00h · chunk:3,1: 10.00h · hab:tiger: 10.00h · breed:lion+tiger: 13.00h · chunk:4,0: 13.00h · hab:seal: 13.00h · sold:panda: 13.05h · hab:giraffe: 13.05h · chunk:5,0: 24.00h · chunk:0,2: 27.00h · hab:elephant: 27.00h · sold:kangaroo: 27.00h · chunk:3,2: 30.00h · hab:turtle: 33.00h · sold:tiger: 36.00h · hab:polarbear: 36.00h · chunk:4,1: 36.00h · chunk:5,1: 39.00h · chunk:0,3: 48.00h · chunk:4,2: 51.00h · hab:dolphin: 51.00h · chunk:5,2: 63.00h · sold:zebra: 72.00h · sold:seal: 75.00h · hab:shark: 75.00h · chunk:1,3: 78.00h · chunk:4,3: 96.00h · hab:orca: 108.00h · breed:dolphin+orca: 111.00h · chunk:2,3: 120.00h · sold:lion: 123.00h · chunk:5,3: 150.00h · sold:giraffe: 153.00h · sold:dolphin: 174.00h · hab:whale: 174.00h · sold:turtle: 177.00h · sold:shark: 180.00h · chunk:3,3: 252.00h

## Smoke tests
- PASS shop opens
- PASS placement bar shows
- PASS bunny habitat built via UI
- PASS tap habitat collects coins
- PASS tap habitat (not ready) opens panel
- PASS mobile: no horizontal overflow

## Errors
none