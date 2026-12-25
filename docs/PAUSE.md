# Paused since 2026-12-25, 10:00 UTC (the owner: "break until my next go")

Nothing runs. The three scheduled tasks of this zoo ("Wildtide Zoo loop (:10)", "(:30)", "Wildtide Zoo improvement loop" at :50)
are switched off, not deleted. Start again only when the owner says go; then switch them on and delete this file.

## Where it stands
- Cycles 306 and 307 are finished: tested whole (683/683 and 689/689, all 20 targets), pushed, in the play version.
- **Cycle 308 is built and saved, but its last full test is missing.** First full run: 690 of 695, all 20 targets, no js errors.
  Of the five failures three held old texts or the old rule ("a wild plot pays nothing"), two were real: in small pens the
  baby hardly walked any more. All five are mended and their blocks passed three times (js/kids.js `SMALL`, tools/playtest.mjs).
  The second full run was stopped after 2 of 16 lanes for the break.
- The play version (private artifact "Wildtide Zoo (play)") shows cycle 307, not 308.
- Last council: after c305, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9).

## First steps after "go"
1. `node tools/playtest.mjs 14`, alone on the computer, 13 to 14 minutes. All green: put the metrics into the entry of cycle 308 in docs/LOG.md, commit, push.
2. Update the play version with the files changed since c307: index.html, css/game.css, js/amber, engine, kids, render, tales, ui, water, and the new js/sip.js.
3. The council after c308 (docs/COUNCIL.md). The brief of the last one is tools/council/council-c305.js; previous scores for it: [9.5, 9.5, 9, 9.5, 8.5, 9.5, 9, 9]. What to tell the seats stands below.
4. Then the backlog; next in line: "Day out" at home (c305 Loop #3).

## Waiting for the owner
- The online backend (needs a yes, nothing was created).
- Do the tunes and nature sounds sound right? Keep or swap the "Geep"? A code to copy one's zoo in the Menu? Is the first tap heard on a real iPhone? A second tap before "Finish now" on pens?

## For the council after c308
New since the last one:
- c306: Old Bones (js/bones.js), three beds of sand on levels 31, 33, 35, a bone a day; soft evening light (.45) while the guest waits, full for the scene, no daylight blocks before badges; babies copy their parent and lie down beside a sleeper; rings with foam, calves in their own colours, feathered wings; taps by nest, tank and hatching; "Expand · 1.3k", "Plot in 1h 5m" in cream; no "Built!"; "Give a star"; "Finish now" pays one round.
- c307: the first pup (js/pup.js); a return opens on what waited (`R.openSpot`); "Reach 5 habitat stars" before ten; "Baby Cottontail 1m 50s" on the card; Nursery and Fountain stay on the phone's screen; cards for the pieces of amber 2 to 5.
- c308: the first drink (js/sip.js); faces of babies born off the screen over "Collect all"; one of four nests works on the family nearest to gold; wild plots bring 2% coins (island 1%); in small pens the baby keeps to the side of the tail.

Where QA should look: beds sold, moved, bought in another order, damaged `stats.bones`; the evening layer on a turned phone; a pen sold while its baby copies; `fits()` for storage and huts; two pens of Meerkats, a full pen, an old save on level 5, sailing away during the pup's hop; `R.openSpot` with few pens, only tanks, desktop; goals g27a and g35 in old saves; a calf that grows up or is sold while it stands at the water, the pond moved or sold, a guest or a story in the same hour; `#kidsBar` at 320 px, turned, with a rare baby among them; `Z.nestPlan` with 4 to 6 nests; `Z.wildPay` in all prices.

## Learned in these three cycles
- The plain test player does not press the green Breed button: measure changes of the nest plan with `node tools/lab/islands.mjs <folder> 3 42 101 button`.
- Try a new measuring script on one short run before starting the long one.
- In checks that film a pen, set the camera in every frame: the view glides to a new wild visitor. Clear `R.visitors` before a tap beside a fence.
- While the big animal does its move (every second rest) the baby copies it and does not walk; wait for that instead of counting seconds.
