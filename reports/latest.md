# Playtest report

Simulated 14 days. Final level 22, 3590486 coins, 33 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 2 | 0.5–3 | PASS |
| level5_min | 18.5 | 8–25 | PASS |
| level10_h | 30 | 6–36 | PASS |
| ocean_open_h | 30 | 6–40 | PASS |
| whale_h | 180 | 150–336 | PASS |
| nursery_h | 2 | –4 | PASS |
| final_level | 22 | 19–24 | PASS |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 4.7 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 42 | –60 | PASS |
| stuck_no_space | 4 | –5 | PASS |
| late_unspent_coins | 4774884 | –2000000 | FAIL |
| fps | 43 | 30– | PASS |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |
| zero_buy_sessions_d10_14_pct | 13 | –40 | PASS |
| late_buys_avg_d10_14 | 1.47 | 1– | PASS |
| album_pct | 95 | 90– | PASS |
| fps_z1 | 28 | 30– | FAIL |

Report-only: stuck_no_buy_strict 31 · zero_buy_strict_d10_14_pct 83 · jobs_done 33 · later_sessions_busy_pct 19 · album 20

## Level reached at (hours)
L1: 0.00h · L2: 0.03h · L3: 0.11h · L4: 0.19h · L5: 0.31h · L6: 4.00h · L7: 7.05h · L8: 13.00h · L9: 24.00h · L10: 30.00h · L11: 33.00h · L12: 39.00h · L13: 51.00h · L14: 57.00h · L15: 72.00h · L16: 81.00h · L17: 99.00h · L18: 120.00h · L19: 147.00h · L20: 180.00h · L21: 225.00h · L22: 276.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.05h · chunk:1,0: 0.21h · chunk:0,0: 0.30h · nursery: 2.00h · breed:duck+duck: 2.00h · hab:penguin: 2.02h · place:duck: 2.03h · breed:penguin+penguin: 2.03h · hab:donkey: 2.03h · chunk:2,0: 4.00h · place:penguin: 4.00h · chunk:3,0: 7.00h · hab:kangaroo: 7.00h · breed:kangaroo+kangaroo: 7.07h · sold:bunny: 10.00h · sold:duck: 10.00h · sold:donkey: 10.00h · sold:penguin: 10.00h · hab:zebra: 10.00h · breed:zebra+donkey: 10.03h · chunk:0,1: 13.00h · hab:lion: 13.00h · sold:kangaroo: 24.00h · hab:panda: 24.00h · hab:tiger: 24.00h · chunk:3,1: 24.00h · breed:lion+tiger: 27.00h · sold:zebra: 27.00h · hab:giraffe: 27.00h · chunk:4,0: 30.00h · hab:seal: 30.00h · chunk:0,2: 36.00h · hab:elephant: 36.00h · chunk:3,2: 39.00h · chunk:0,3: 39.00h · chunk:5,0: 39.00h · place:zonkey: 39.00h · hab:turtle: 39.07h · chunk:1,3: 48.00h · chunk:2,3: 51.00h · sold:panda: 54.00h · hab:polarbear: 54.00h · sold:lion: 54.00h · chunk:4,1: 57.00h · hab:dolphin: 57.00h · chunk:5,1: 57.00h · chunk:3,3: 60.00h · chunk:4,2: 72.00h · chunk:5,2: 78.00h · sold:seal: 81.00h · hab:shark: 81.00h · chunk:0,4: 84.00h · sold:turtle: 87.00h · chunk:4,3: 108.00h · sold:dolphin: 120.00h · hab:orca: 120.00h · breed:dolphin+orca: 123.00h · chunk:1,4: 126.00h · chunk:5,3: 159.00h · place:wholphin: 168.00h · chunk:2,4: 174.00h · sold:shark: 180.00h · hab:whale: 180.00h · chunk:3,4: 216.00h · sold:giraffe: 219.00h · chunk:4,4: 246.00h · chunk:5,4: 291.00h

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