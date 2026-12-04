# Playtest report

Simulated 14 days. Final level 21, 14142366 coins, 22 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 3 | 0.5–3 | PASS |
| level5_min | 14.5 | 8–25 | PASS |
| level10_h | 7.05 | 6–36 | PASS |
| ocean_open_h | 7.07 | 6–40 | PASS |
| whale_h | 183 | 150–336 | PASS |
| nursery_h | 0.22 | –4 | PASS |
| final_level | 21 | 19–24 | PASS |
| first_session_max_idle_s | 30 | –60 | PASS |
| species_owned | 17 | 16– | PASS |
| later_sessions_buys_avg | 5.77 | 1–8 | PASS |
| sessions_with_no_level_gain_after_day3_pct | 92 | –60 | FAIL |
| stuck_no_space | 84 | –5 | FAIL |
| late_unspent_coins | 14142366 | –2000000 | FAIL |
| fps | 34 | 30– | PASS |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |

## Level reached at (hours)
L1: 0.00h · L2: 0.05h · L3: 0.12h · L4: 0.17h · L5: 0.24h · L6: 0.28h · L7: 2.00h · L8: 4.00h · L9: 4.07h · L10: 7.05h · L11: 10.05h · L12: 13.07h · L13: 27.00h · L14: 33.00h · L15: 36.07h · L16: 51.00h · L17: 75.00h · L18: 96.00h · L19: 105.00h · L20: 183.00h · L21: 288.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.05h · hab:donkey: 0.12h · chunk:1,0: 0.18h · nursery: 0.22h · breed:donkey+donkey: 0.23h · hab:penguin: 0.25h · breed:penguin+penguin: 0.27h · sold:bunny: 0.27h · chunk:0,0: 0.28h · place:donkey: 0.28h · chunk:2,0: 0.33h · place:penguin: 0.33h · hab:zebra: 2.00h · breed:zebra+donkey: 2.05h · chunk:3,0: 2.07h · place:zonkey: 4.00h · chunk:0,1: 4.00h · hab:kangaroo: 4.00h · chunk:3,1: 7.00h · hab:lion: 7.02h · chunk:4,0: 7.07h · hab:seal: 10.00h · chunk:0,2: 13.00h · hab:elephant: 13.00h · chunk:5,0: 24.00h · hab:turtle: 24.00h · chunk:3,2: 27.00h · hab:panda: 27.00h · chunk:4,1: 33.00h · hab:dolphin: 33.00h · chunk:0,3: 33.00h · chunk:1,3: 48.00h · hab:tiger: 48.00h · chunk:5,1: 51.00h · hab:shark: 51.00h · sold:duck: 60.00h · chunk:2,3: 75.00h · hab:giraffe: 75.00h · chunk:4,2: 96.00h · hab:orca: 96.00h · chunk:3,3: 105.00h · chunk:5,2: 183.00h · hab:whale: 183.00h · sold:donkey: 270.00h · breed:lion+tiger: 276.00h · sold:kangaroo: 276.00h · sold:zebra: 279.00h · sold:penguin: 288.00h

## Smoke tests
- PASS shop opens
- PASS placement bar shows
- PASS bunny habitat built via UI
- PASS tap habitat collects coins
- PASS tap habitat (not ready) opens panel
- PASS mobile: no horizontal overflow

## Errors
none