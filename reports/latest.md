# Playtest report

Simulated 14 days. Final level 23, 312334 coins, 34 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 2 | 0.5–3 | PASS |
| level5_min | 18.5 | 8–25 | PASS |
| level10_h | 30 | 6–36 | PASS |
| ocean_open_h | 30 | 6–40 | PASS |
| whale_h | 207 | 150–336 | PASS |
| nursery_h | 2 | –4 | PASS |
| final_level | 23 | 19–24 | PASS |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 5.18 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 35 | –60 | PASS |
| stuck_no_space | 0 | –5 | PASS |
| late_unspent_coins | 798161 | –2000000 | PASS |
| fps | 33 | 30– | PASS |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |
| zero_buy_sessions_d10_14_pct | 13 | –40 | PASS |
| late_buys_avg_d10_14 | 3.97 | 1– | PASS |
| album_pct | 100 | 90– | PASS |
| fps_z1 | 29 | 30– | FAIL |

Report-only: stuck_no_buy_strict 12 · zero_spend_d10_14_pct 0 · jobs_done 61 · later_sessions_busy_pct 19 · album 21

## Level reached at (hours)
L1: 0.00h · L2: 0.03h · L3: 0.11h · L4: 0.19h · L5: 0.31h · L6: 2.03h · L7: 7.00h · L8: 13.00h · L9: 24.00h · L10: 30.00h · L11: 33.00h · L12: 39.00h · L13: 51.00h · L14: 57.00h · L15: 72.00h · L16: 81.03h · L17: 102.00h · L18: 126.00h · L19: 159.00h · L20: 207.00h · L21: 246.00h · L22: 279.00h · L23: 324.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.05h · chunk:1,0: 0.21h · chunk:0,0: 0.30h · nursery: 2.00h · breed:duck+duck: 2.00h · hab:penguin: 2.02h · place:duck: 2.03h · breed:penguin+penguin: 2.03h · hab:donkey: 2.03h · chunk:2,0: 4.00h · place:penguin: 4.00h · sold:duck: 4.07h · sold:penguin: 4.07h · sold:bunny: 4.07h · hab:kangaroo: 4.07h · chunk:3,0: 7.00h · breed:kangaroo+kangaroo: 7.05h · sold:donkey: 10.00h · hab:zebra: 10.00h · breed:zebra+donkey: 10.00h · chunk:0,1: 13.00h · hab:lion: 13.00h · sold:kangaroo: 24.00h · hab:panda: 24.00h · hab:tiger: 24.00h · chunk:3,1: 24.00h · place:zonkey: 24.00h · breed:lion+tiger: 27.00h · sold:zebra: 27.00h · hab:giraffe: 27.00h · chunk:4,0: 30.00h · hab:seal: 30.00h · chunk:0,2: 36.00h · hab:elephant: 36.00h · chunk:3,2: 39.00h · chunk:0,3: 39.00h · chunk:5,0: 39.00h · hab:turtle: 39.07h · chunk:1,3: 48.00h · chunk:2,3: 51.00h · chunk:4,1: 54.00h · sold:panda: 57.00h · chunk:5,1: 57.00h · hab:dolphin: 57.00h · sold:seal: 60.00h · chunk:3,3: 63.00h · chunk:4,2: 72.00h · chunk:5,2: 81.00h · sold:dolphin: 84.00h · hab:shark: 84.00h · sold:turtle: 84.00h · chunk:0,4: 99.00h · place:liger: 99.00h · chunk:4,3: 123.00h · sold:shark: 129.00h · hab:orca: 129.00h · breed:dolphin+orca: 132.00h · chunk:1,4: 156.00h · hab:polarbear: 156.00h · sold:orca: 207.00h · hab:whale: 207.00h · chunk:5,3: 207.00h · chunk:2,4: 222.00h · sold:giraffe: 222.00h · chunk:3,4: 270.00h · chunk:4,4: 276.00h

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