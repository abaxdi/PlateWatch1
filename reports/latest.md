# Playtest report

Simulated 14 days. Final level 22, 1109274 coins, 34 goals done.

| Metric | Value | Target | |
|---|---|---|---|
| level2_min | 2 | 0.5–3 | PASS |
| level5_min | 18.5 | 8–25 | PASS |
| level10_h | 30 | 6–36 | PASS |
| ocean_open_h | 30 | 6–40 | PASS |
| whale_h | 183 | 150–336 | PASS |
| nursery_h | 2 | –4 | PASS |
| final_level | 22 | 19–24 | PASS |
| first_session_max_idle_s | 25 | –60 | PASS |
| species_owned | 18 | 16– | PASS |
| later_sessions_buys_avg | 5.86 | 1–8 | PASS |
| sessions_without_progress_after_day3_pct | 31 | –60 | PASS |
| stuck_no_space | 0 | –5 | PASS |
| late_unspent_coins | 1173209 | –2000000 | PASS |
| fps | 14 | 30– | FAIL |
| js_errors | 0 | –0 | PASS |
| smoke_failures | 0 | –0 | PASS |
| zero_buy_sessions_d10_14_pct | 13 | –40 | PASS |
| late_buys_avg_d10_14 | 2.8 | 1– | PASS |
| album_pct | 100 | 90– | PASS |
| fps_z1 | 12 | 30– | FAIL |

Report-only: stuck_no_buy_strict 8 · zero_spend_d10_14_pct 0 · jobs_done 80 · later_sessions_busy_pct 19 · album 21

## Level reached at (hours)
L1: 0.00h · L2: 0.03h · L3: 0.11h · L4: 0.19h · L5: 0.31h · L6: 4.00h · L7: 7.04h · L8: 13.00h · L9: 24.00h · L10: 30.00h · L11: 36.00h · L12: 39.00h · L13: 51.00h · L14: 57.00h · L15: 72.00h · L16: 81.00h · L17: 99.00h · L18: 120.00h · L19: 147.00h · L20: 183.00h · L21: 225.00h · L22: 276.00h

## Firsts (hours)
hab:bunny: 0.00h · hab:duck: 0.05h · chunk:1,0: 0.21h · chunk:0,0: 0.30h · nursery: 2.00h · breed:duck+duck: 2.00h · hab:penguin: 2.02h · place:duck: 2.03h · breed:penguin+penguin: 2.03h · hab:donkey: 2.03h · chunk:2,0: 4.00h · place:penguin: 4.00h · chunk:3,0: 7.00h · sold:bunny: 7.03h · sold:duck: 7.03h · sold:donkey: 7.03h · sold:penguin: 7.03h · hab:kangaroo: 7.03h · breed:kangaroo+kangaroo: 7.07h · hab:zebra: 10.00h · breed:donkey+donkey: 10.01h · breed:zebra+donkey: 10.04h · chunk:0,1: 13.00h · hab:panda: 13.00h · sold:kangaroo: 24.00h · hab:lion: 24.00h · chunk:3,1: 27.00h · hab:tiger: 27.00h · sold:zebra: 27.03h · hab:giraffe: 27.03h · breed:lion+tiger: 30.00h · chunk:4,0: 30.00h · hab:seal: 30.00h · chunk:0,2: 36.00h · hab:elephant: 36.00h · sold:panda: 39.00h · chunk:3,2: 39.00h · chunk:0,3: 39.00h · place:zonkey: 39.00h · chunk:5,0: 48.00h · hab:turtle: 48.00h · chunk:1,3: 48.00h · sold:tiger: 51.00h · hab:polarbear: 51.00h · chunk:2,3: 54.00h · hab:dolphin: 57.00h · chunk:3,3: 60.00h · chunk:4,1: 63.00h · chunk:5,1: 63.00h · chunk:4,2: 72.00h · sold:seal: 75.00h · chunk:5,2: 78.00h · sold:dolphin: 81.00h · hab:shark: 81.00h · sold:turtle: 81.00h · chunk:0,4: 84.00h · chunk:4,3: 105.00h · hab:orca: 120.00h · breed:dolphin+orca: 123.00h · chunk:1,4: 126.00h · chunk:5,3: 168.00h · place:wholphin: 171.00h · sold:orca: 183.00h · hab:whale: 183.00h · chunk:2,4: 183.00h · sold:shark: 192.00h · chunk:3,4: 222.00h · sold:lion: 228.00h · chunk:4,4: 240.00h · chunk:5,4: 318.00h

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