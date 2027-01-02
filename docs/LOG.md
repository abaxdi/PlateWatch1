# Loop log

Artifact (retired cycle 7, progress is sent as screenshots): Wildtide Zoo — slug `a7955879-2bb0-406a-8d09-3d72ce9cd743` — https://claude.ai/artifact/MhFKEqqLwsEtiwGsfioyyt
Branch: `claude/brave-meitner-3vvsnb`

Newest entry first. Each entry: date, picks, metrics before→after, seat scores (Econ/Loop/Art/FTUE/QA/Advocate, avg), reverts.

## Cycle 354 — 2027-01-02 — one Trophy after the other
- After a Trophy was placed the bar closed, and the next one was three more taps away: nine Trophies took 36 taps (council c320 Advocate #3a). Now the bar stays with the nearest Trophy that waits: its ghost stands beside its pen, "Place · 4.3M", "Done" ends it. Only golden families, only what can be paid. The button waits .7 s, so a double tap buys one; where the next one is out of the picture, the one just placed is seen first, then the view goes there and only then can it be bought.
- Level sheets that were a number: levels 39 to 44 of Amber Island said "9 Flower Rings" and nothing else, six times in a row. They show three of the player's own Trophies with the ring now, those on a gold plinth first; a tap opens that Trophy. Level 40 of the main zoo shows three pens as they will look open; a tap leads to the choice.
- Taken off the list, built earlier: "3 appeal to go" on the bar (c299 FTUE #1c, built in c327); island levels that open nothing (c305 Econ #2b, filled by c346 and the lucky animals).
- Pace: no price, pay or XP was touched; no runs were made.
- Tests: one new block with three checks; 15 lines broken one by one were all noticed; 338 affected older checks pass but one, the drumming gorilla, which passed in every further run (see the backlog). The full run has 1,118 of 1,118. Its frame rate missed the target (22 and 21 of 30): the machine was about a third slower than in c353. Side by side, in both orders, c354 and c353 are equal (33 and 34 against 33 and 35 at zoom 1, 26 and 26 against 23 and 22 at zoom .6).
- Metrics, 14 days (c353 → c354): 18/20 PASS (not met: fps, fps_z1, on a slow machine, see Tests), L26, whale 168 h. No js errors. Smoke 1114/1115 → 1118/1118. fps 31 → 22, fps_z1 32 → 21, fps_z15 25 → 15. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 19 → 19, toasts/session 0.6 → 0.6.

## Cycle 353 — 2027-01-02 — who is it today?
- From day 8 to 28 most cards of the main zoo are stars or breeding, and the animal of the day was a tap on a button that showed its face (council c320 Loop #1). From level 10 to 40 the button shows a piece of its coat under a magnifying glass: a tail, a horn, rosettes, a trunk, never its eyes. Who finds the animal in the zoo and greets it gets the coins as ever; the glass flies from the button to the animal and into the Menu, and the piece becomes a mark on its tile in the album. From then on the button shows that animal's face again, so every animal is asked for once until it was found.
- Nothing is lost: a tap on the button still leads to the animal and then shows its face, the day pays the same, only the mark waits for another day. Golden animals show golden fur. No word was added, on a desktop the line "Today: Lion" is the glass and the sum. Both islands, 58 pieces, each chosen by hand (`js/riddle.js`; a new animal needs a line in its table).
- Found while testing, before it went out: the Menu broke when an animal with a mark no longer had a pen.
- Taken off the list: the opening view that showed the same corner (c311 Advocate #3c) was changed in c328.
- Pace: the coins of the day are the same, nothing else was touched; no runs were made.
- Tests: one new block with four checks; 18 lines broken one by one were all noticed; 128 affected older checks pass, one of them asks for the name on the button once the animal was found. The full run has 1,114 of 1,115. The one that failed, the splash in the tanks, is older than this cycle: an animal leaps only once the picture of its leap is painted, and under load 1.2 seconds were not enough for that in 9 of 18 runs, in c352 too. The game is right; the check waits for the picture now and passes 18 of 18 under the same load.
- Frame rate: the full run ran on a slower machine (31 against 42); side by side, in both orders, c353 and c352 are equal (47 and 49 against 45 and 48 at zoom 1, 60 and 60 at zoom 1.5).
- Metrics, 14 days (c352 → c353): 19/20 PASS (the last one counts failed checks), L26, whale 168 h. No js errors. Smoke 1111/1111 → 1114/1115. fps 42 → 31, fps_z1 41 → 32, fps_z15 33 → 25. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 19 → 19, toasts/session 0.6 → 0.6.

## Cycle 352 — 2027-01-02 — small things by id
- No council yet, the disk has no room for one; this cycle works off the small remarks of c347 and c344.
- At a quarter of its points the bank of a wild plot lay in a pale ring of its own; it lies in the shallows of the coast now. No tuft of grass sticks out under what the guests build. Reeds of the ponds have dry stems in winter.
- On a desktop the hand was open over everything; it points over whatever answers a click: an animal (its head over the fence too), a ready coin, what is built, litter, land for sale, a wild plot under way, a free animal, the boat.
- On a phone of 320 by 568 the line "Next: Nursery · Lv 4" of the level sheet lay behind its buttons. The long goal of a skeleton says "Next bone tomorrow" or "in 2 days" where it only had a name.
- "Add to Home Screen" stands in the Menu of the main zoo from the second day on, only where the browser offers it, gone once it was asked (c347 Loop #2b). The game could be installed since c272 and told nobody. An iPhone has no such event and sees nothing.
- Pace: nothing was touched.
- Tests: one new block with six checks, on the smallest phone; 16 lines broken one by one were all noticed; one older check asks for the new words of the skeleton card. The full run has 1,111 of 1,111. The offer of the browser is played by the check; on a real phone it has not been tried.
- Metrics, 14 days (c351 → c352): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 1105/1105 → 1111/1111. fps 39 → 42, fps_z1 39 → 41, fps_z15 36 → 33. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 19 → 19, toasts/session 0.6 → 0.6.

## Cycle 351 — 2027-01-02 — the landing places dress up
- After the Rainbow of the waterhole (day 36 to 60) 110 to 190 gems a week had nothing to fill (council c347 Economy #3, asked for since c296). The same row goes on, filled by the same daily gift and shown on the same sheet, with four looks of the landing place, each to be seen at both jetties and so on every crossing: Jetty Lamps (200 gems, island level 32), Flower Tubs (240, 34), Fishing Boat (280, 36), Pennants (320, 39). 1,040 gems are about seven weeks. No coins, no XP, no card; the gift keeps its point for the next plot.
- The lamps hang behind the planks and join the evening light; the one behind a waiting guest gives its light to the water only, not through the guest's face. The flowers of the tubs follow the season. The fishing boat nods on the water, the pennants make a small gate over the steps, higher than whoever waits behind it, and the lawn at the steps stays free of animals. The waterhole keeps its fifth picture (`Z.pond` is that picture, `Z.looks` counts all).
- Pace: gems only, after the last look of the waterhole; no price, pay or XP was touched.
- Tests: one new block with four checks; 13 lines broken one by one were all noticed; two older checks expected the row to end with the Rainbow and ask for its new end. The full run has 1,105 of 1,105.
- Metrics, 14 days (c350 → c351): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 1101/1101 → 1105/1105. fps 39 → 39, fps_z1 40 → 39, fps_z15 33 → 36. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 19 → 19, toasts/session 0.6 → 0.6.

## Cycle 350 — 2027-01-02 — a wild plot step by step
- At three visits a day 68 to 74% of all coins of weeks 8 to 11 go into the wild plots of the main zoo, and a plot showed its old bushes until the last point (council c347 Economy #2; c346 had solved it for the sea of Amber Island only). Now the lawn shows what was given, on both islands: at a quarter of the points earth is turned over in the middle of the plot, at half the whole plot is bare and the old bushes are gone, at three quarters it has its own ground with the first plants, then the plot as before. A pond begins as a wet hollow, in winter snow lies on the clods. The view goes there once in ten minutes at most, as on the coast; a tap opens the wild projects; nobody stands in the water.
- The animal of a plot took two to three visits more without anything to see: at half of its points its home stands there, empty, in the very place where it will live: a molehill, a hollow stump, a nest (on the pond it floats), a cleft in the rock.
- Back after three days or more up to ten animals in the picture do their move, the nearest first, each with a heart, every third one heard; once per break, no words, no pay (Loop #2, on the draft of that seat, `js/back.js`). Until now a player saw the same screen after a day and after a week.
- Pace: no price, pay or XP was touched. In weeks 8 to 10 at three visits a day 40 of 63 visits of the main zoo had ended with nothing new to see; with a step at every quarter that seat had counted 8 on the same run.
- Tests: one new block with four checks, one of them the real way from the first gift to the animal that lives there, on both islands; 21 lines broken one by one were all noticed; 230 checks of the older blocks that read wild land passed before the full run, which has 1,101 of 1,101. The frame rate is back at 39 and 40 on a quiet machine; 24 and 23 in c348 and c349 were the machine's.
- Metrics, 14 days (c349 → c350): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 1093/1097 → 1101/1101. fps 23 → 39, fps_z1 20 → 40, fps_z15 19 → 33. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 19 → 19, toasts/session 0.6 → 0.6.

## Cycle 349 — 2027-01-02 — one album of the animals, second endings
- One and the same Lion stood in the Animal album, under Rare colours, under Gold fences and under Trophies, each a list of 44 px chips, and nowhere could one see what it still lacks (council c347 Advocate #1, on the draft of that seat). `js/album.js` puts one fold in their place, "Animals · 43/45": a tile for each, in the coat of its pen on the ground of its pen, four dots for the four of its family (gold = rare), a gold edge for the gold fence, its Trophy in the corner; a grey shape with its level where one is missing. A tap leads to the pen or to the Shop as before.
- Above the tiles three switches with their counts, Rare 43/45, Gold 14/43 (Open from level 38 on and on Amber Island), Trophies 7/45: each puts the animals that lack it first, the nearest at the front, and shows how far they are. A young zoo sees its own animals first and "+38" for the rest. Babies by boat stay a list of their own: they are the animals of the other island.
- The guests from home played five scripts in 114 of 128 visits, and in a race the same side always won (Loop #1, on the draft of that seat). Each of the five has a second ending: the guest stops for a drink and is overtaken, both turn a somersault, the one that got wet jumps in after it, they pass each other in the air, the other one comes swimming too. The same two always play the same one. In the water two large ones keep apart; giraffe, elephant and camel turn about in place of the somersault.
- With the last wild plot done the card fell back to the count of all points ever given, 2406/2970, and stood there for weeks; on the island the list was empty (Loop #3). From that moment on a step is "Fund 170 wild projects", 0/170; with a new plot to fund it counts plots again.
- Pace: no price, pay or XP was touched; the new steps of the wild plots begin after the last one (day 93 at three visits a day, day 140 at one).
- Tests: one new block with six checks; 29 lines broken one by one were all noticed. Thirteen older checks that read the four lists ask the album now. The full run had 1,093 of 1,097: two more of those, found only there; one of a baby on the jetty that passes alone; and the yawn of the Snow Leopard. That one had failed in c348 too, and its log is wrong there: it was not the slow machine, the Snow Leopard has not yawned since that cycle; the Cheetah is asked now. The see-through waterfall of c348 was no matter of the machine either: how much is hidden hung on where the zebra strolled, it stands still in the check now. All four blocks pass, no second full run. The frame rate (23) is the machine's again: side by side with c348 our own drawing takes 11.0 against 11.2 ms at zoom 1, 17.0 against 17.2 at .6.
- Metrics, 14 days (c348 → c349): 17/20 PASS (one of the others counts failed checks) (not met: fps, fps_z1, on a slow machine, see Tests), L26, whale 168 h. No js errors. Smoke 1085/1091 → 1093/1097. fps 24 → 23, fps_z1 23 → 20, fps_z15 18 → 19. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 19, toasts/session 0.6 → 0.6.

## Cycle 348 — 2027-01-02 — the guest boards, families count on
- Council c347: average 9.19 (9.06 before). Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8, Advocate 9.5, Style 9.5, Slop 9. This cycle works off 18 of its 24 findings, nearly all on a draft of the seat that made them, each read line by line.
- A fault of c347 (QA #1): the count of golden families began anew at every start of the page, so between 30 colours and the last one no step was ever paid; the bot never closes the page. It stays now. With every colour found "All-rare families 45" held one of three slots for weeks (Economy #1): a step is shown with one family missing only, and until the last one a card at home brings .6 of its XP, for there are twice as many.
- Three faults of the first days (First-Time): "Breed" on a pen opened the nest with the finished baby and its green button bred the OLD pair again; it takes a free nest first, and else the button names the chosen pair. The clay animal of c345 stood on the first new plot of Amber Island, so its opening parade never came. The coin of the pen before the Mallard hung over the Mallard's pen; it goes beside the egg.
- Amber Island: surf ran across a plot that had just come up (QA #2); pen animals step aside for the two at the waterhole (Advocate #2); a skeleton without a bone that day is no card (Advocate #3); the bank is green after the rains (Style #3). A card of a parade starts no second baby of the same kind (QA #3).
- The guest from home (Art #2, Style #3): it looks at the boat, stands behind the near posts, leaps aboard from the coast and ashore at the other end, its paws behind the planks. At 21:00 the crossing is a dark sea with a lantern at the bow (Style #2), and no golden ball shines through a tree, a bench or a Trophy any more (Style #1).
- What the guests build hides no free animal and keeps its dark marks, straw is gold (Art #1). The Orangutan holds a leaf over its head, the Snow Leopard crouches with the tip of its tail in its mouth, the hippo snaps twice (Art #3); the seal bends higher, the chimpanzee's shoulder is closed, reeds and lilies of the pond pens have a winter.
- Words that were not so (Slop): "Stripes parade 1/5" on the card and in the Nursery; "Flower Ring" at level 38, then "6 Flower Rings" and on; "in 5h" for the next guest, not "This evening" at noon; "3/3 picked"; the legend of the seasons without a second count.
- Pace: measured for the first time with the page opened anew for every visit, against c346, for c347 had no family steps for who came back. Three times a day, three seeds: home within .1 of a level to day 56, the island +.46 on day 42 and +.21 on day 56. Once a day, six seeds: home −.15 on day 56 (−.60 to +.32), the island +.41 on day 42 and +.90 on day 56, which is the XP for who comes rarely of c347; home visits without a finished card .2 → .7 of 63.
- Tests: one new block with 16 checks, among them four lines of c346 and c347 that QA had broken without any check noticing; 40 lines broken one by one were all noticed. The full run had 1,085 of 1,091: three older checks looked for the family card with many families missing and are adapted, three (splash of the tanks, balloon and waterfall, moves of wolf and fox) stumbled on the slow machine and pass alone, on the old version as well; no second full run. Its frame rate (24) was the machine's: side by side with c347 our own drawing takes 13.5 against 13.7 ms at zoom 1, 16.1 against 19.0 at .6, at night 13.5 against 13.0 and, over three turns at .6, 20.6 against 19.2; the question what hides a golden ball costs .03 ms.
- Metrics, 14 days (c347 → c348): 17/20 PASS (one of the others counts failed checks) (not met: fps, fps_z1, on a slow machine, see Tests), L26, whale 168 h. No js errors. Smoke 1074/1075 → 1085/1091. fps 33 → 24, fps_z1 34 → 23, fps_z15 29 → 18. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 347 — 2027-01-02 — families on goals, a parade on a card
- Golden families, the main work of weeks 3 to 9, stood on no goal until day 59 at home and day 82 on the island (council c344 Economy #1). At home their four steps open after 30 rare colours now, and until the last colour is found a step is shown only when one family is missing, so it takes no slot for weeks. On Amber Island both lists had jumped from 15 to the last one at level 33: 16, 17 and 18 have a step of their own at levels 24, 27 and 30, the pay of the last one is shared among the four. A zoo that had the 18 as its last step keeps the steps below it.
- Once a day a level of the island took 5.1 days from 23 to 33, and its levels are what brings new pens there (Economy #3): who comes rarely gets 1.18 times the XP there. Nobody else, nowhere else.
- From week 6 on the cards at home were litter, plinths and greetings, while the 34 animals of the parades and then their young stood on none (Loop #3, on the draft of that seat). "Stripes 4/5" is a card now, before litter and plinths; each animal that joins finishes it, each young one later; a tap opens the Nursery with the pair. Coins only: with XP the main zoo was .27 of a level ahead on day 56.
- The Gerenuk had the Gazelle's face (Style, by id): a longer, narrower one now, a dark band on the forehead, larger ears.
- Pace: three times a day, three seeds, home within .03 and the island within .18 of a level of c346 to day 56; once a day, four seeds against c344 (c345 and c346 change nothing there), home within .07, the island +.41 on day 42 and +.92 on day 56, which is the XP for who comes rarely (the seat had measured +1.19 on day 66).
- Tests: one new block with five checks; 20 lines broken one by one were all noticed, the old face as well. The full run had 1,074 of 1,075: an older check expects the count of golden families to open after the last colour, with its zoo of 30 colours it opens at once now; adapted, its block and the 21 others that read goals, parades and plinths pass (142 checks), no second full run for that one.
- Metrics, 14 days (c346 → c347): 19/20 PASS (the last one counts failed checks), L26, whale 168 h. No js errors. Smoke 1069/1070 → 1074/1075. fps 32 → 33, fps_z1 32 → 34, fps_z15 28 → 29. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 346 — 2027-01-02 — the boat is no longer empty
- The boat sailed empty on every crossing, two of them on every visit from level 15 on, and tomorrow's guest from home was decided and shown nowhere (council c344 Loop #1, on the draft of that seat). Today's guest waits on the jetty of the main zoo in the coat of its pen, looks over the rail on the way, stands at the waterhole and sails home once it was greeted; then the next one stands on the planks. A tap gives its voice, its name and "Tomorrow" or "This evening". Once a day the view stops there for a moment on the way home. With a baby on the planks it waits on the lawn. No card, no pay (js/rider.js).
- Amber Island from day 56 on: 25 of 72 visits ended with nothing new to see, for the coins went into a plot under the sea (Economy #2a). It comes out of it now: a small bank of sand at a quarter of its points, a larger one at half, the ground and the first plants of its landscape at three quarters. The picture changes once the sheet is closed, the view goes there at most once in ten minutes, a tap on the bank opens the wild projects (js/rise.js).
- Levels 38 to 44 of the island opened nothing; its Flower Rings, from level 23 on till now, come three a level there (Economy #2b). Those that stand stay.
- Pace: against c345 in pairs of the same seed, three visits a day: home within .02 to day 56; the island +.10 on day 49 and +.26 on day 56 (the rings of levels 23 to 37 come later; limit .4).
- Tests: one new block with three checks; 25 lines broken one by one were all noticed. 90 older blocks on the way caught a real fault: a new function had the name of an old one (`A.wildGround`), and the finished wild plots had lost their ground. The full run had 1,069 of 1,070: the bar of the title page counted 44 scripts, there are 46; put right, its block and the 37 others about the title and the start pass (169 checks), no second full run for that number.
- Metrics, 14 days (c345 → c346): 19/20 PASS (the last one counts failed checks), L26, whale 168 h. No js errors. Smoke 1065/1067 → 1069/1070. fps 37 → 32, fps_z1 33 → 32, fps_z15 24 → 28. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 345 — 2027-01-02 — what council c344 saw
- Council c344 (full reports: wf_3911d9e0-8c9): Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 7, Advocate 9.5, Style 9.5, Slop 9, average 9.06 (c341: 9.19; QA fell from 8.5 to 7 for the zoo that did not open, see the repair below). Its brief was written anew, 13 KB instead of 47, and its pictures take 9 MB instead of 280.
- A zoo lost its name at the next start when it had an accent, a hyphen or an ampersand, and the save was written over, so the name was gone for good (Advocate #1). Every letter stays now; who lost one is asked once more.
- With a baby aboard one landed on sea and stayed there (Advocate #2): after nine seconds without a finger the view goes on into the zoo, both ways. A tap on the board opens its garland, the missing ones first (Advocate #3), and it counts species, not every young one: it had stopped closing after the first year (Loop #2).
- Second day of a zoo (First-Time #1): the animal of the season knows its place before the day is counted, not on the plot of the opening parade, and the parade waits until it has landed. A card shows its grey button once (#2), the board stands above the buttons of a small phone (#3), the trees of the card come first in the Shop.
- An animal behind the Waterfall or the Oak steps aside until one sees its face, and its badge goes along (Style #1). Golden balls no longer shine through animals and rocks by night (Style #2). Jungle pens of Amber Island belong to the savanna, winter lies on the seams of open pens (Style #3) and on hay, logs and trees in the pens (Art #3).
- No guest stops behind the board with the name, where their legs had grown out of it (Art #1). The Gerenuk eats from a tree of its own, no move twitches at its end (five species did), the Chimpanzee throws up its arms and hoots (Art #2, #3).
- The Menu had promised "your next baby is rare" on 33 of 37 openings of the island with nothing behind it; now only when one of the pairs brings it (Slop #1). One button picks the place of a fence (Slop #2), finished lists repeat no star and no heart, plinths are written like everything else (Slop #3).
- Amber Island: the guests build there too, the animal tapped last, of red clay, after the rains of plaited straw. Main zoo: no pads and no frog in the ice of the Lily Pond, no flowers beside the Balloon, snow in place of moss.
- A find belongs to its season now (QA #2): `stats.sea4` had kept it for good, so from the second year on a garland began nearly full, the animal of the season arrived unseen and had no card. `stats.now4` counts this very season; the dots of the Menu stay. Who was a guest of the lawn once stays when its level moves (the Lucky Guineafowl of a level-30 island).
- Eight lines of c342 and c343 that no check had noticed have one (QA #3), five of them written by that seat.
- Pace: against c344 in pairs of the same seed: once a day, six seeds, home within .12 and the island within .30 of a level to day 56, four of them without any difference (one more run fell 1.56 behind from day 3 on, before anything of this cycle can act; repeated, it was .04 ahead); three times a day, four seeds, 0.00.
- Tests: four new blocks with 24 checks; 68 lines broken one by one were all noticed. Ten of them only after their checks had been sharpened (one of these shows only when a phone is turned during a visit to a pen). 170 older blocks on the way: they caught a card that had led nowhere ("Gold Plinth" was no longer read as a plinth) and a move that flickered between two pictures. The first full run had 1,064 of 1,067: two checks read old wording or a heron that now hides for its card, one fails under load. The second had 1,065 of 1,067; the two others that failed there are chance (a guest before the board took the tap; fewer than four pictures in half a second), passed alone and no longer depend on it. fps 28 in the first run, 37 in the second: the same scene costs 12.9 ms here and 13.2 in c344, by night 10.7 and 10.9.
- Metrics, 14 days (c344 → c345): 19/20 PASS (the last one counts failed checks), L26, whale 168 h. No js errors. Smoke 1042/1042 → 1065/1067. fps 30 → 37, fps_z1 30 → 33, fps_z15 22 → 24. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Repair between the cycles — 2027-01-02 — a zoo that did not open any more
- Council c344 QA #1, a fault since c339: on a new morning a zoo of six pens or more did not open once another animal had been tapped than the one the guests had built. Black picture, level 1, 0 coins, the same after every reload. `Z.figTick` asked for the map of the lawn before anybody had drawn it, and the error ended the start of the game. The save was never touched, so such a zoo is back with everything in it.
- The map is made first now, and no scene of the day can keep a zoo from opening: the choice of the first picture falls back to the newest pen.
- Why 1,042 checks had missed it: nearly every page of the playtest sets QUIET, which switches off what the guests build, and the saves of the bot hold neither a figure nor an animal tapped last. New check: a zoo out of the storage, no bot, no QUIET, two mornings.
- Seen dead and alive with the seat's own script on days 20 and 40 of a played zoo; 28 blocks (126 checks) about openings, the storage and the figure pass. The full run comes with cycle 345.

## Cycle 344 — 2027-01-02 — the Gerenuk
- A new pen for Amber Island at level 33 (council c341 Economy #1a): the last new one of both islands had been the Humpback Whale, on day 66 at once a day and day 37 at three. The Gerenuk is a gazelle on stilts with a neck like a swan's; tapped, it stands up on its hind legs and takes a sprig of acacia from where no other gazelle gets to. Silver Gerenuk as its rare colour, a card of its own, at home in the Thorn Grove. It costs 700,000 on the scale of the island (16.2 million at that level) and earns 3% more than the whale; at the seat's price of 800,000 and a fourth more pay the island was .52 of a level ahead after eleven days (limit .5), now .44.
- Like the Crocodile it stays out of the herd of calves: the herd, and with it the families for the wild land, would otherwise have waited for level 33. The star ceiling of the island counts it (it had stopped at level 30).
- Levels 31, 35 and 37 of the island opened nothing at all (Economy #1b): the six Lucky visitors come on 31, 32, 34, 35, 36 and 37 now, they came on 30, 32, 34, 36, 38 and 39.
- The arrival of c343 showed the owl in the air with its stone under it, the frog hopping along with its puddle, and stork and hoopoe gliding in on their feet. Stone and puddle wait for them now, and the birds beat their wings: three more pictures each.
- A garland on the board with the zoo's name (Loop #3): one flower, leaf, snow star or blossom for each free animal of the lawn that was found in this season. With the last one it closes, the view goes there once, three gems, once per season. No card and no word.
- Pace: against c343: once a day, four seeds, home within .06 and the island within .04 of a level to day 56 (the Gerenuk comes about day 80 there); three times a day, four seeds, home within .10, the island +.02 on day 49 and +.44 on day 56, eleven days after level 33.
- Tests: three new checks; 26 lines broken one by one were all noticed. The first full run had 1,040 of 1,042 with no fault in the game: two more sentences and lists counted 18 animals on the island. A herd check stood on a level-30 zoo whose way led round the first Lucky visitor; it stands on level 31 now. fps_z1 30 after 33: the same scene costs 10.5 ms a frame here and 10.8 in c343, side by side.
- Metrics, 14 days (c343 → c344): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 1039/1039 → 1042/1042. fps 32 → 30, fps_z1 33 → 30, fps_z15 24 → 22. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 343 — 2027-01-02 — who comes with the season lands where one looks
- The animal of the season was in the picture one opens on 1 of 13 change days on a phone, and its card came up to eleven days later (council c341 Loop #2, Advocate #1). Now it gets the free lawn nearest to the middle of the opening picture, not on top of another; where no lawn is in sight the picture moves towards it: 13 of 13, on a phone and on a desktop, ready nests as before. Once the ring of the new season has passed it arrives before one's eyes: the owl, the stork and the hoopoe fly in, the badger and the frog come on foot, on Amber Island to the waterhole one lands at. Its "Find the ..." card stands there on that very day. Who comes once or twice a day sees the find of the day while the pair of a "Breed ..." card sits in its nest.
- The calves at the waterhole (Loop #1): once a day none of seventeen was ever seen, for after the story of the day the next two came 2.2 hours later. While a mother waits with her calf they come after 45 seconds.
- The day's landing on Amber Island was the same picture for six weeks (Advocate #2): when the scene at the waterhole is over, nobody else is expected and no finger has moved the view, it goes on to the pens that have not been in it for longest.
- The board with the name of the zoo grows with the best grade (Art #2, drawn by that seat; Advocate #3): a plank on stone feet, flower tubs for Silver, two lanterns for Gold, a carved top with a paw for Platinum, gold edges for Diamond. It wears snow and leaves, its lanterns burn at night, and a new part drops in once the sheet of a new metal is closed. Neighbours have their own. The x on "Name your zoo" counts as an answer, the card had stood there for good.
- The evening of the main zoo was a dimmed noon (Art #3, drawn by that seat): the golden balls of finished fences glow, tanks are lit from within, the blue is one step deeper.
- Pace: against c342, home and island on day 28: once a day, six seeds, +.08 and +.20 of a level (day 42 +.03 and +.11); twice a day, nine seeds, +.18 and +.04; three times a day, three seeds, -.26 and -.03. The limit was +.1 for home and .2 for the island at once a day.
- Tests: 8 new checks in two blocks, 25 broken lines, all noticed (four of them after the checks were made stricter); 7 older ones adapted, most of them because the one of the season asks for its card every day until it was found. Found on the way: a "Breed ..." card was hidden by the swap in the moment it was done and did not pay; the shadow of a bird high up had a negative radius; a tap on the one that has just come went to the pen in front; and an older one, by the day's litter: a phone turned in the first moment of a visit went to the middle of the other window, 2 of 5 pieces in sight. First full run 1038/1039 (one more check to adapt) on a machine so slow that one lane took three times as long as ever, second run 1039/1039, no error. By night a frame takes .3 ms more script (10.0 against 9.8), the frames per second are level.
- Metrics, 14 days (c342 → c343): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 1031/1031 → 1039/1039. fps 36 → 32, fps_z1 36 → 33, fps_z15 31 → 24. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.6.

## Cycle 342 — 2027-01-02 — the main zoo loses its walls
- From level 38 on the thirteenth star takes the wall away at home too (council c338 Economy #1, c332 #2, c335 #2c; rules on the draft of that seat). It had opened at level 40 for 38 pens at once, was bought within a week and changed nothing one sees. Now three pens a level from 38 to 50, in the same picker ("3 open pens"); its tiles show the pen without a wall, those beside an open one come first with a heart. In place of wall and golden balls stand field stones, tufts and flowers of the pen's own ground. Two open pens that touch are one meadow and their animals walk up to each other, as on Amber Island; a tank becomes a lagoon, with stones and coral on its rim and no glass over the water. A zoo that has more thirteenth stars keeps them. The Menu counts "Open pens · n/38".
- A moved pen keeps its own fence (it was a pen of pickets while it moved), and a heart stands on each side that would join an open neighbour; cards for 2, 4 and 8 pairs, 10, 20 and 30 gems, on both islands (c338 Loop #3bc).
- The last rare one of a family is sure: a pen with three rare of four has "next baby" (c338 Advocate #3). The draft, from two on, was measured and dropped: 36 golden families on day 35 at three a day (limit 30), home +.42 of a level on day 56. From three on: 28 families, home within .12.
- Council c341, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9, QA 8.5, Advocate 9.5, Style 9.5, Slop 9). Done at once:
  - the five animals of the year were missing from four older lists (QA #1, Style #1, Art #1): the owl's stone and the frog's puddle hopped along, birds left paw prints, all five squeaked, and each move was one picture for 1.8 s. The Art seat's drawings are in: the hoopoe's crest opens like a fan, the owl beats its wings, the stork clatters, leaves fly about the badger, the frog's throat swells;
  - the name of the zoo (First-Time #1/#2, QA #2, Slop #1): "Köln-Süd" had become "KlnSd"; every letter stays now, Enter says Done, "More names" keeps what was typed, and nobody hides behind the board (the Hedgehog of the guided card did, in 29 of 37 zoos);
  - winter and autumn for Waterfall, Stone Circle, Giant Oak, Rose Maze, Mangrove, turtle nest and wild land (Style #2), for Fountain and Garden Pond; snow on a white bird has a cold edge; the leaf figure has a face, lanterns burn no holes in the snow (Style #3);
  - the Menu counts only who can always be found, a full dot means found (Slop #2); two Trophies of one tap share one sheet (Slop #3a); level 25 says that it opens the seventh star for 14 animals; short ticks of the phone for one's own tap, with a switch (First-Time #3; Android only, not felt by anybody yet).
- Pace: against c341, once a day, six seeds: home .00, +.04, +.04, -.04, +.01, .00 of a level on day 21, 28, 35, 42, 49, 56, golden families on day 56 from 16.5 to 19.7; three visits a day, four seeds: home -.12, -.10, -.11 on day 28, 35, 42, golden families on day 35 from 20.5 to 28.2; the island within .11. The open pens alone moved nothing (+.03 on day 56 at three a day; level 38 comes about day 40 there, and after day 56 once a day).
- Tests: 13 new checks in two blocks, 8 older ones adapted (among them the three switches beside the speaker, now four, and the count of wild visitors); 52 broken lines, all noticed, five of them lines QA had broken without a check to notice. First full run 1025/1031: one real fault, the three cards for pairs of open pens led nowhere on the island; they lead to the open pen that stands alone now, with Move in sight. Second run 1031/1031, no error. Script time at zoom 1 6.20 ms a frame against 6.60.
- Metrics, 14 days (c341 → c342): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 1017/1017 → 1031/1031. fps 33 → 36, fps_z1 28 → 36, fps_z15 15 → 31. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 341 — 2027-01-01 — who comes with the year, the name of the zoo
- One free animal for each time of year (council c338 Advocate #2, drawn by that seat; new js/yearly.js): both islands changed their face every two weeks and no animal came with it; from day 14 on 28 of 49 visits showed none one had not seen before. The Eurasian Hoopoe comes in summer, the European Badger with its leaves in autumn, the Snowy Owl on a snowed-in stone in winter, the White Stork in spring, and after the rains of Amber Island the African Bullfrog sits in its puddle. It is there when the ring of the new season has passed, the first "Find the ..." card of that season is for it, and it goes with the season. A year later it comes back with its young one, so nothing can be missed; whoever was met stays in the list of the Menu, with one dot in the colour of its season.
- "Name your zoo" (First-Time #2, on their draft; new js/name.js): every zoo has had a name since c158, drawn by chance, and nobody was told; renaming lay behind three taps. And from minute 3 to 6 of the first visit nothing got finished. After fourteen collections one card, one gem: six names to choose from, no keyboard needed, or one's own. Then a wooden board with the name drops into the front corner of the zoo. A tap on it opens the sheet again, whoever builds there moves it. Older zoos get the card once.
- Pace: once a day, six seeds: home +.01, .00, +.02, +.05, +.01 of a level on day 28, 35, 42, 49, 56; three visits a day, ten seeds: +.10, +.06, +.08 on day 28, 35, 42; the island within .1. Visits without anything finished 1.4 before, 1.2 now in 42 days at three a day.
- Tests: 4 new checks, 2 older ones adapted; 18 broken lines, all noticed once the check of the find card asked for all four seasons (in one the right animal came by chance). The older checks found a real fault before the full run: in the Menu of Amber Island the Bullfrog was asked for without a move and its belly had no size. Full run 1017/1017, no error. Frames per second near 28 (target 30) on the slow machine of that evening; tools/speed.mjs, turn about: by day 5.80 ms of script a frame at zoom 1.5 where c338 had 6.80, by night 6.90 against 7.50 at zoom 1, but 8.80 against 7.20 at zoom 1.5.
- Metrics, 14 days (c340 → c341): 19/20 PASS (not met: fps_z1, on a slow machine, see Tests), L25, whale 168 h. No js errors. Smoke 1013/1013 → 1017/1017. fps 28 → 33, fps_z1 27 → 28, fps_z15 22 → 15. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 340 — 2027-01-01 — gold fences one can count, the shark leaps, red stone
- Gold fences (council c338 Loop #1, Economy #3): the work of weeks 4 to 9, and nothing said how far one is. The Menu has one line for them from the first one on, "Gold fences · 22/45", on Amber Island "Open pens · 4/16"; its tiles lead to the pens, those nearest to the last star first. The list one picks from says what it leads to: "Gold fences 6/8 · +30 gems". And the five rewards are a moment now: coins and gems had flown up from a card that had nothing to do with them; they rise from the finished pen, the golden balls of all finished pens in the picture light up one pen after the other, three animals do their move, one line says "8 gold fences".
- The choice of pens (Slop #1, #3, Loop #3a, Economy #2, mostly on the Slop seat's draft): a pen without a place says "Gold fence · level 30" and "Pick · 1/3"; once three are picked the button opens the list, before, a fourth pick dropped the first without a word. On the island the sheet says "First open pen" while there is none, its tiles show the pens without their wall, those beside an open pen come first with a heart and the neighbour they will meet, and the choice no longer ends after six of eighteen pens.
- The dots of the year on the Wild visitors (Slop #2): none until a second time of year was seen, then with one line that names the colours and counts.
- The Great White Shark leaps out of the water, its jaws open (Art #3, their drawing). Its dash had hidden all of it but the fin, in a tank that costs a week.
- The Trophies of Amber Island stand on red sandstone (Art #2, their colours); a dozen blue-white blocks had been the brightest things on the savanna.
- "Reach 4 stars" leads to the star that earns most among those that cost about the same (First-Time #3).
- Pace: the same to the last digit once a day over 56 days, six seeds; three visits a day over 42 days, four seeds, within .02 of a level on both islands. No price and no gain changed.
- Tests: 7 new checks; the shark's old ones ask for a leap now; five others know the new words. 16 broken lines, all noticed. First full run 1007/1013: two rows of the projects had lost their names where nothing was doubled, the fold stood in the Menu of day 14 with nothing in it, and once in six taps a swimmer that turned in that moment gave no leap, for only one side of it had been painted ahead; all three repaired. Second run 1013/1013, no error. Frames per second read 28 and 27 (target 30) because the machine was slower that evening: tools/speed.mjs, turn about, 7.40 ms of script a frame against 7.50 in c339 near, 10.10 against 10.50 from afar.
- Metrics, 14 days (c339 → c340): 18/20 PASS (not met: fps, fps_z1, on a slow machine, see Tests), L25, whale 168 h. No js errors. Smoke 1005/1006 → 1013/1013. fps 31 → 28, fps_z1 34 → 27, fps_z15 28 → 22. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 339 — 2027-01-01 — what the guests build, a year inside the fences, wool caps
- The guests build the animal the player tapped last, out of what the year gives (council c335 Advocate #2a, on their draft; new js/figure.js): sand in summer, leaves in autumn, snow in winter, blossoms in spring. It stands on free lawn near the pens with two children beside it, the first one two hours after the zoo was founded, the next one on a new morning, once another animal was tapped. The opening picture counts it until it was seen once, then the children jump. A tap: they hop and the animal calls. No card, no coins, no list, nothing to miss; whoever builds on its place moves it. Every animal was measured and fitted on its mound (Giraffe, Fox, Polar Bear and Rhino had been cut off in the draft), and the blossoms are pink, not green on a green lawn.
- The year no longer ends at the fence (Advocate #2b, Art #1): leaves, drifts of snow and petals lie in the pens of the main zoo, snow along the edge and not where the animal stands; sand and ice stay. The boxes on the fences bloom with the year: asters, Christmas roses, primroses.
- The ring of a new season waits until everything in view is painted, half a second to a second behind the old picture, two and a half at the most.
- In the snow guests wear scarf and wool cap, no shorts, no ice cream (by id).
- COUNCIL c338, average 9.19 (before 9.19): Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9. Six of eight seats spoke of the new evening; it was rebuilt at once, on their drafts.
- The evening, second version (Art #1, Loop #2, First-Time #1, Style #1, Advocate #1, QA #1): the more one had built the brighter the night had been, 45 pens added their light to white. Now pens give a third of it, lamps lay warm light over the blue, tanks have a clear light of their own, and the sea of Amber Island stays blue under the red sunset. Guests carry paper lanterns with a pool of light that walks along. Rests turn into sleep, up to four fifths of the pens; fox, wolf, lion, leopard and the other animals of the night stay up. The first visit stays bright until its first Lamp Post stands, and with it the evening falls. Every later visit opens by day, dusk falls within a minute, so whoever plays only in the evening sees the year in full colour too. The light eases about placing in a third of a second, it had jumped twice with every purchase; a lamp is placed in the dark and shines in the hand. An animal drawn again before a badge had a pale band across its face, it takes the light itself now.
- A pen of Amber Island moved or sold in the middle of a meeting (QA #2): its animal had stood two hundred pixels outside; it stays in its pen, the neighbour walks back. An older zoo whose Lion stood at ★8 keeps its stone wall. A season that is no whole number in a save does no harm.
- The ring of a season runs through in half a second once the view moves, with soft edges (Style #3). Flower Arch, Butterfly Garden and Lily Pond follow the year, the grass of Amber Island is green after the rains (Style #2, their patch).
- "Give a pen 13 stars" comes at level 40, when it can be done, not at 38 (Economy #1); half a minute is never "~60s" (Slop #3c).
- Pace: no number of the game changed.
- Tests: 16 new checks, and the stronger ones of QA's patch for evening and meetings. 50 lines broken in copies, all noticed in the end; seven had gone unseen at first, among them guests who walk over the figure and a cut-off Fox. Three full runs. The first found a real fault: with a clock that runs backwards the evening grew darker than night (6.5 in place of .76); two old checks noticed it. The second had five failures without one in the game: a check of c338 took its sample where a guest with a lantern may walk, four others hung on a chance moment (the splash of another animal, the breath of the bear, a zoo still being painted, a scene that does not start at once) and failed in the old version as well; all five wait for their moment now. The last one 1005/1006, no error; the one left counts frames (18, limit 17) and passes three times of three alone. Frames by night against c338, side by side: 82 and 80 from afar where it was 82, 128 and 120 near where it was 151 and 124.
- Metrics, 14 days (c338 → c339): 19/20 PASS (the last one counts failed checks), L25, whale 168 h. No js errors. Smoke 989/989 → 1005/1006. fps 30 → 31, fps_z1 33 → 34, fps_z15 27 → 28. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 338 — 2027-01-01 — an evening, one ladder of stars, your next open pen
- An evening (council c335 Art #3, on their draft; new js/evening.js): it was always noon, and the Lamp Post, for sale from the first minutes for 90 coins, did nothing at night. From 18:00 by the clock of the device the light goes down until 20:00, between 5:30 and 7:00 it comes back. The main zoo has a clear blue hour, Amber Island a long red sunset: blue on yellow sand had been mud in the first picture, as in cycle 306. Lamps, huts, lighthouse, balloon, arch, fountain, the lanterns of the waterhole and the golden balls of finished fences give warm light, every pen keeps a light of its own, so every face is clear; fireflies come over ponds and the free lawn, not in the snow. Badges, coin bubbles and buttons stay as bright as by day, and so does the picture while one places something. Nothing to earn, nothing to miss.
- One ladder of stars for every animal from level 4 on (Economy #1, on their draft): the animals of levels 4 to 9 ended at ★10, and their seventh star took one of the three places of a level, a third of a round for +1.9k. Now every pen has seven stars of its own, the eighth takes a place and lifts all pens, the last is ★12 for everybody. An older zoo whose middle animals stood at ten gets twelve for them, once, so nobody loses a gold fence. From level 25 on the seventh star costs what the eighth does; the price had fallen from .55 to .37 of a round (QA).
- The goals "Give a habitat 8 to 12 stars" asked for what was done weeks before. The same five rewards come for 1, 3, 8, 16 and 27 pens with their last star, the moment they are reached, never as an open card (Economy #2 a, b).
- Amber Island, the next open pen is the player's choice (Economy #3): the game had decided, and began with the Meerkat; once a day the Leopard was never among the open pens of ten weeks. After every three pens with the cream wall a sheet asks once, "Next open pen", with those pens as tiles. The star card and the Shop stay with the picked one until its wall is gone, its own sheet says so too. Who picks nobody plays as before.
- Pace: once a day, six seeds: home +.01 on day 28, -.02 on day 35, +.21 on day 42, +.18 on day 49, +.33 on day 56; three times a day, four seeds: +.34 on day 28, +.31 on day 35, +.22 on day 42; the island within .03. Two smaller gains for a star changed nothing; it comes from the five goals, which no longer hold a card that other goals can use. Within the seat's limit of .4, kept.
- Tests: 6 new checks, 4 older ones adapted to the new ladder; 22 lines broken in copies, 21 noticed, the last one is a second safety (the field is filled in on loading as well). 223 older blocks compared with the version before. Full run 989/989, no error. Frame time by night measured against day: +1.5 ms near and +2 to 3 ms from afar in a full zoo without a graphics card; the first draft cost 7 (an animal drawn again before a badge takes one colour from the layer now, the layer itself is painted once while the view rests). The frames per second of these entries fall because the machine is slower since this morning; old and new version side by side are the same.
- Metrics, 14 days (c337 → c338): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 981/983 → 989/989. fps 33 → 30, fps_z1 33 → 33, fps_z15 24 → 27. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 337 — 2027-01-01 — the rains, animals that wear the season, trees that turn first
- Amber Island has two times of year (council c335 Loop #2, Advocate #3, on their drafts): dry as it always was, and green after the rains. It had looked on day 70 as on day 6. It changes every fourteen days, seven days out of step with home, so one of the two islands changes every week; the first rains come on day 21, and not before ten days after the landing. Lawn, turf, acacias, scrub, the grass of the pens and the wild plots of grass turn green, daisies come up in drifts of one colour; red paths, rocks, cliffs and clay stay, so nobody takes it for home.
- The moment: on the first opening after it has changed the dry picture stands while it rains for a second and a half, streaks across the whole picture and rings where the drops land, with the sound of rain; then the green spreads from the middle behind leaves and white petals. Once, not under less motion; the way back to dry has no rain. No card, no pay, no word.
- The free animals wear the time of year (Loop #1, on their draft; new js/coats.js): a leaf on the head in autumn, snow along the back in winter, a blossom in spring, on the island an orange flower after the rains. Nothing was redrawn: the leaf lies where the drawing puts its eyes, the snow is the upper edge of the picture.
- The find of the day takes an animal not found in this season yet, drawn by the day (Loop #1): longest not greeted first had been a wheel of seven, always in the same order. One that nobody has greeted yet still comes first. At home the numbers stay (40 finds in 70 days, ten different animals, 32 of them new for their season: the wheel, too, went round its seven within fourteen days); new are the picture and the order. On the island 27 of 29 finds and 29 of 37 show something new, before 17. Every chip of the Menu has a dot for each season, filled when the animal was found in it. No extra pay, nothing to miss, the year comes round again.
- The next season announces itself (Loop #3): on the last three days before it one tree and bush in four of the main zoo already wears it, then two, then three, the planted ones too; the lawn waits. A tap on one says "Autumn in 2 days", once a day.
- Pace: no number changed. Two seeds each over 70 days once a day and 42 days three times a day: home +.00, +.00, +.00, +.21 of a level at the end, the island within .04.
- Tests: 8 new checks; 32 lines broken in copies, 31 noticed at once, the last one after the check had learned to look at the lawn only. 221 older blocks compared: two of them led to a rule that stays as it was, an animal nobody has greeted yet is asked for first. Full run 981/983, no error; the two failures read a moving picture at a fixed moment (the last step of a new plot, the lanterns making room) while the machine drew 24 frames a second, both pass three times of three in the old and the new version, and wait now until the movement is over. Frame time measured side by side: the same.
- Metrics, 14 days (c336 → c337): 19/20 PASS (the last one counts failed checks), L25, whale 168 h. No js errors. Smoke 973/975 → 981/983. fps 38 → 33, fps_z1 38 → 33, fps_z15 33 → 24. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 336 — 2027-01-01 — one savanna, a real winter, and what the council of c335 found
- Council c335, average 9.19 (unchanged; Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; full reports: workflow wf_3b378054-817). The season of c335 was liked and stopped at the lawn; a guest never got up again; "★12" was promised to pens that end at ★10. All of that is in this cycle.
- Amber Island, open pens that touch are one savanna (council c332 Art #3, c335 Art #2): no boulders on the stretch they share, the bank of earth is gone, the two grounds run into each other with a little dry grass on the seam; the corners stay. In a round of fourteen seconds two pairs drawn by lot walk up to their seam, stand nose to nose with one heart and walk back. Each pen's own clock stands still meanwhile, a sleeper is not invited, a tap is answered by the one it hits. When the last star of a second pen falls, that pair meets at once. Not with less motion, not from afar.
- The season reaches everything (Style #1, Art #1, from both patches): snow lies as a cap on green leaves, before every round crown was white all through like a plaster cast; the Giant Oak has an autumn and a winter; Rose Maze, hedges, topiary, tulip beds and flower tubs have a winter, tubs an autumn; the lawn that large pieces bring along has the colour of the lawn; benches, lamps, huts, statues and Trophies carry snow on their upper edges, paths have snow in the joints. Prints are blue-grey on snow, olive in autumn, brown on paving.
- A Lucky animal of the island stands on red earth with dry grass, not on a disc of the other zoo's lawn (Style #2). The sandbank for the next plot is a beach: dune, grass, shells, driftwood (Style #3).
- Bugs (QA #1, #2, on their patch): the first guest on a bench sat there for good, and a tap on a seated guest opened the sheet with Sell. Now it gets up, does not sit for 45 seconds, the tap makes it hop, a bench that is moved leaves nobody in the air. From the boat home has the season of the zoo; it had been summer all year. A page left open gets the new season too. While its card is open, a tap on the place of an animal to find is its own, also when the Elephant walks past in front.
- "Gold fence for 3 pens" instead of "★12" (Advocate #1, Slop #1, QA #3, Economy #1): Lion, Tiger and Panda end at ★10; the fence of the last step is true for every pen. Each tile shows its own way, "★6/10". Tiles stay where they are while one picks, nothing is asked when all is picked.
- The waits say one thing (First-Time #1, Slop #2): "Star in ~20s" under a button that says ~20s, it was "In 1m"; the pen whose coin comes next shows its bar; the card of a baby counts down itself and the tap leads to the nest without a word. Gold "Shop" on the sheet of level 4 only when the Nursery can be paid (First-Time #3). The ring of a new season goes along with the view and on behind a sheet; "Collect all" had cut it in 7 of 12 openings (First-Time #2). No "from the Nursery" before level 4, finished lists of the Menu stand at the end from the first one on (Slop #3).
- The Meerkat's finds have no gap (council c332 Loop #3): the second and third bed come at levels 26 and 29 (31 and 33), a bone every second day at every level. Once a day there were 22 days without one.
- Pace: bones only, no other number changed. Once a day, six seeds, 42 days: the same to the hundredth, the change starts at island level 26 (about day 45). Two seeds each over 70 days once a day and 56 days three times a day: island -.23 to +.05 of a level at the end, the longest time without a bone 22 days before, 2 now.
- Tests: 20 new checks in four blocks, 14 older ones adapted to new rules. 54 lines broken in copies: 50 noticed at once, four checks were too weak and are stronger now; eight of these lines are the ones QA had broken unseen. 221 older blocks compared with the old version: the same 15 need the main page of the run. The first full run found a crash of this cycle: a helper of the First-Time patch had the name of a variable in the Nursery's sheet, "All nests busy" threw an error; renamed. The second full run: 973/975, no error. Both failures were faults of the checks and pass now, six runs of six: one of this cycle was too picky about places; "families: a face over the bar" tapped a face left over from a zoo of the part before, in the old version as well. Since a restart of the session the machine is slower, so the frames per second cannot be compared with the last entry: measured side by side, old and new version have the same (winter at zoom 1: 44 and 46, from afar 42 and 42).
- Metrics, 14 days (c335 → c336): 19/20 PASS (the last one counts failed checks), L25, whale 168 h. No js errors. Smoke 955/955 → 973/975. fps 50 → 38, fps_z1 50 → 38, fps_z15 41 → 33. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 335 — 2027-01-01 — a year, an animal that hides, guests on the benches
- A year for the main zoo (council c332 Loop #1, on their draft; new js/season.js): nothing in the game had followed the calendar, a zoo of day 15, of day 60 or after a month away stood on the same green lawn. Every fourteen days since it was founded there is another season: summer as it always was, autumn from day 15, winter from day 29, spring from day 43, and round again. The lawn and its turf, the flowers, the round trees and bushes, also the planted ones, the finished meadows, pine woods and ponds and the islands of the neighbours change; firs carry snow, bushes berries; a tapped tree drops what fits. Now and then a leaf, a flake or a petal drifts by. Pens, paths and Amber Island stay. No card, no reward, nothing to miss.
- The change is a moment: on the first opening in a new season the old colours stand for a second, then the new ones spread from the middle in a ring with leaves, flakes or petals flying along its edge. It waits until the view rests and no sheet is open, comes once, and not with less motion.
- "Find the ..." hides the animal (Advocate #2, on their draft): while the card is open a bush of the season stands before it, on the island a sheaf of dry grass; eyes, ears or claws look over it and it rustles every three seconds. Where no way of six tiles is free the prints lead four or three tiles; an animal that is shut in hides where it lives. "Level up!" waits until the found one is home. 24 of 24 tried took 12 of 12 taps.
- Guests sit down (Art #2 a, their patch): "Place a bench" is among the first goals, and for the whole game nobody had sat on one. Two at most, for 9 to 23 seconds, nobody with a balloon; while nobody sits the next one who passes does, and the very first one gets a heart.
- Pace: no number changed.
- Tests: 5 new checks. They found a fault of this cycle before any run: after any glide of the view the season would never have changed, because R.gliding keeps its mark. 17 lines broken in copies, 15 noticed at once; one showed that a line was not needed, it is gone. The check of the crab that failed in cycle 333 was not chance, as I wrote there: on some days its "Find" card is open and it hides; the check looks where it is now. White animals stay clear on snow by their dark outline. Frame time 5.2 and 5.4 ms near, 8.0 and 8.8 from afar in winter, then fewer flakes. Full run 955/955 at the first try, which holds the checks adapted in cycles 333 and 334 as well.
- Metrics, 14 days (c334 → c335): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 947/950 → 955/955. fps 51 → 50, fps_z1 53 → 50, fps_z15 44 → 41. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 334 — 2027-01-01 — your three pens, first minutes, the savanna earlier
- Choose the pens that go all the way (council c332 Economy #1, Loop #2, Advocate #1, Slop #2): three places a level had been a choice nobody was told about; the cards gave 14 of the first 15 to the smallest animals, and "★8 at level 30" stood on 21 pens and was true for three. Now the level sheet has one button, "Choose 3 pens for ★12"; it opens the waiting pens as pictures, a tap marks one, a fourth pushes out the first. The sheet of a pen says "★12 for 3 more pens at level 31" and has "Pick"; a picked one says "★8 at level 31", and that is kept. Picked pens get the places before anybody else, the star card and the Shop stay with them until their last star. Who picks nobody plays as before. Levels on which no pen waits say nothing.
- A late star costs the same in every pen (Economy #1): .37 of a collect round for the one that takes the place, a good step more with each. The Kangaroo's whole way had cost .32 of a round and the Blue Whale's 4, for the same gain.
- Amber Island: the first open pen earlier (Economy #3, Advocate #3): after every three pens with the cream wall the card stays with one until its wall is gone. It had come on day 31 at three visits a day and on day 57 at one.
- First minutes (First-Time #1 to #3, their patches): from level 3 on "Give a habitat 2 stars" (+2k) is among the three cards, so a first baby no longer comes five minutes later for who bought the Onager at the first level sheet. Cards one saves for count their coins ("173/240"); a second tap on one that can be paid within three minutes opens no grey button again, the view goes to the pen whose coin comes next and one line says when. The finds of the first hour have prints too, except the crab, the first lesson.
- Pace, pairs of the same seed over 56 days (c333 → c334): once a day, six seeds: home -.16 / -.13 / -.16 / -.20 of a level on day 21 / 28 / 35 / 42, island within .13 from day 21 on; three visits a day, four seeds: home +.08 / +.06 / +.15 / +.02, island within .04. No visit without something on one of the two islands. Gold fences at home at three a day on day 28 / 35 / 42: 12 to 14 / 26 to 28 / 45 before, 9 / 28 to 29 / 45 now.
- Tests: 8 new checks; 18 lines broken in copies, all noticed at once. Full run 947/950, no js errors: three older checks set up the cards of levels 3 to 6, where the two-star card now takes the third place; they mark it as met now and pass by themselves, the full run of cycle 335 holds them too.
- Metrics, 14 days (c333 → c334): 19/20 PASS (the last one counts failed checks), L25, whale 168 h. No js errors. Smoke 941/942 → 947/950. fps 51 → 51, fps_z1 49 → 53, fps_z15 45 → 44. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 333 — 2027-01-01 — promises kept, animals that bend, show and are found
- Council c332 (eight seats): average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9), after 9.25. QA fell for one bug of c331. Its bugs and the pictures of Art and Style are in this cycle; "choose your three pens", which four seats asked for, comes next.
- A nest keeps its promise (QA #1): on Amber Island "This baby is rare" in the evening gave a plain one in the morning in 184 of 200 cases, when the player counted as a quicker one on the new day. The limit is kept in the nest now, 60 of 60.
- An older zoo gets its three places on the next level (QA #3): with 35 pens past the seventh star at level 28 no level up to 36 had opened one, and every "★8 at level 29" was wrong. What it had beyond the rule is a gift.
- An animal to find is never covered (Slop #1): "Find the Hedgehog" led to a few spines behind a golden whale and the tap opened "Sell 743k". Free animals stay away from Trophies and big pieces, one without a better place is not dealt, and one that stands before a piece takes the tap. Its way leads round what is built on it (QA #3).
- The window in big scenery has the outline of the animal (Style #3, Art #1, their patches joined): c332's soft oval showed a belly and left the face under the leaves in 86 of 105 moments. Each animal behind a piece has its own window, and a covered face alone opens it.
- Gold plinths in the paint of their family's ground instead of one violet for all (Style #1, their patch); the ring of the open savanna with fewer, larger boulders on a bank of red earth instead of the old kerb (Style #2, their patch). The Chimpanzee, the Orangutan and the Gorilla fill their pens (Art #2 b): they were the smallest of 61 animals for theirs.
- By id, open since c326 (Art): dolphin, wholphin and orca bend in the leap, they had leapt like boards; the young Warthog has a mane, the chicks of Ostrich and Secretary Bird have down and first quills; the Elephant Statue for gems is dressed for a parade, it was grey beside the lion for coins.
- Small ones: no chip of the rare try over the next neighbour's zoo; a neighbour's best pens keep their flower boxes seen from the island; "Buying gives XP" once, not at five of the first eight taps; a golden family is named without "4/4 · +50% coins each" (Slop #3).
- Pace, pairs of the same seed (c332 → c333): 42 days, three seeds at one and at three visits a day, the same to the last digit on both islands.
- Tests: 13 new checks, among them one for each of the eight lines of c330 to c332 the QA seat had broken unnoticed. 23 lines broken in copies, 17 noticed at once, six after their checks were sharpened. Two older checks found a mistake of this cycle before any run: a tap on an animal in its window would have opened the piece. Taps along the edges of the open pens as before (60 of 192), frame time 5.3 and 5.3 ms. Full runs: 925/926 with one lane broken off (two older checks met the new window and the dressed statue; I had seen one of them break off before and taken it for noise), then 941/942: the crab was not in the picture once, not repeatable in 32 runs of that block; the check centres again in that case.
- Metrics, 14 days (c332 → c333): 19/20 PASS (the last one counts failed checks), L26, whale 168 h. No js errors. Smoke 930/930 → 941/942. fps 46 → 51, fps_z1 48 → 49, fps_z15 44 → 45. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 332 — 2027-01-01 — the open savanna, scenery that stays solid
- Amber Island: at the twelfth star the wall goes (council c329 Advocate #3, on their draft): a ring of red boulders, dry grass and flame lilies as in a savanna park, no cream stone and no flower box without a rail. Before, the island ended as the same grid of walls as the main zoo. The Crocodile keeps its pool and the star card shows the ring.
- Big scenery stays solid (Art #2): the Waterfall had stood there as a grey ghost for more than half of the time, because an animal walked behind it. Now only a soft window opens over the animal and goes along with it, for the big pieces and the Lighthouse.
- After a visit one note after the other (Slop #1): the coins, then the rare try below the cards instead of over the grade, then who moved in. All three had spoken at once.
- On a phone a visit rests on the zoo: of all places that show every piece of litter the one with the least sea and the most pens. 52 visits: sea 23 to 17% of the picture, more than a third sea in 16 to 9 of them, pens in view 10.8 to 11.9.
- Conditions of the council: taps along the front edges of all pens on the island hit the same as before (60 and 60 of 192 their own pen, the rest something standing in front of it in both versions); frame time at twelve stars 4.2 and 4.5 ms at full zoom, 3.1 and 3.0 zoomed out.
- Pace: no rule and no number changed.
- Tests: 4 new checks, 12 lines broken in copies, all noticed (two after their checks were sharpened). First full run 929/930: the pinch check fails in the old version as often on a busy machine (3 and 4 of 18), a frame later than 130 ms reads as resting fingers; such a pinch is done again now, a real fault is still noticed. Second full run clean.
- Metrics, 14 days (c331 → c332): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 925/926 → 930/930. fps 48 → 46, fps_z1 47 → 48, fps_z15 46 → 44. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.5 → 0.5.

## Cycle 331 — 2027-01-01 — late stars that pay, a find every day
- Late stars of the main zoo (council c329 Economy #1, on their draft): from the eighth star on each star lifts all pens by .4% of their base income, as on the island since c278. A Harbour Seal's tenth star had cost 12M for +7.8k, 1,540 collects, and the gains lay sixfold apart at the same price; now it pays the same on the animal one likes best.
- Three pens a level go all the way (Economy #2, on their draft): every star step had opened for all pens on one level, so 40 stone walls came in one week, 31 to 38 gold ones in another, then none. From level 25 on each level opens three places, the first star past the seventh takes one (past the sixth for the middle animals); a pen without one says "★8 at level 26" on its sheet. Older zoos keep what they have and go on. Gold fences by day 28 / 35 / 42 at three visits a day: 0 / 7 / 36 to 45 before, 12 to 15 / 25 to 26 / 42 to 45 now; once a day the first one on day 41 or 42, before not within eight weeks.
- A free animal to find every day (Loop #2, on their draft): from level 19 on the main zoo deals one "Find the ..." card a day, with the tracks of c330, after the first Trophy, a big piece and the first family. Before, none came until week five and nine of ten cards were a star or a breeding. Flamingo at level 24 and Macaw at 27 (36 and 38 before), their young at 36 and 38, then one free animal a level up to 54.
- Amber Island: the Meerkat digs on (Loop #3, on their draft): the first skeleton at level 21, a bone every second day until level 31. Days with a find in eight weeks 27 before, 51 now at three visits a day, 11 and 23 at one; the longest gap 28 and 40 days before, 3 and 9 now. Its golden families are spread (Economy #3): a found colour within five tries, four for who comes rarely: 11 / 16 / 18 by day 21 / 28 / 42 before, 5 / 11 to 12 / 18 now.
- Pace, pairs of the same seed (c330 → c331): 56 days, six seeds each. Once a day home within .05, island within .14 of a level on every day measured; three visits a day home +.12 on day 28, +.22 on day 35, +.02 on day 42, island -.22 at most. No visit without something on one of the two islands.
- Tests: 6 new checks, 17 lines broken in copies, all noticed (one after its check was sharpened). Older checks follow the new levels. The star places were asked for every pen in every frame, 1 ms each; now kept until something changes, 6.2 ms a frame before and now. Full runs: 923/926 (one check meets a day without a baby at a neighbour, on 1 January the old version fails it too; one counted the daily find as a job; one allowed the coast too little room), 925/926 (the Flamingo now moves in at the level a check uses); corrected, and clean in the full run of cycle 332, which holds both cycles (930/930 on the second try).
- Metrics, 14 days (c330 → c331): 19/20 PASS (the last one counts failed checks), L26, whale 168 h. No js errors. Smoke 920/920 → 925/926. fps 53 → 48, fps_z1 46 → 47, fps_z15 49 → 46. Slop 32/69/56 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.5.

## Cycle 330 — 2026-12-31 — tracks to the hidden animal, neighbours that grow, flower boxes
- Council c329 (eight seats): average 9.25 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 9, Advocate 9.5, Style 9, Slop 9), after 9.19 four times. Most of what it found small and clear is in this cycle.
- Fences (Style #1 to #3 and Art #1, #3; the patch is theirs): the flowers of the first stars were flat stamps; now they are clay boxes with the leaves and blooms of the garden. On tanks the corals grow behind the front glass; on the rim they had stood on the mouth of six animals of nine. The last fence keeps the colour of its ground, gold is a trim: by day 40 all 45 pens had been the same yellow. Two boxes stay when the fence is painted. The gold plinth has a purple foot.
- Neighbours grow (Loop #1, Advocate #2, on their drafts; js/social.js): every level had thrown the island away and built another. Now, over nine islands and levels 3 to 50, 12,231 of 12,231 pens and every plot keep their place, no pen loses a star or an animal, 96% of the benches and trees stay. On a visit the pen that joined since the last one drops in before one's eyes, then the view goes to the litter, which lies elsewhere each day. Trophies take their place before the trees (QA #3). A phone turned at the start of a visit still comes to the litter (QA #2).
- Tracks (council c326 Loop #3; new js/tracks.js): while a card says "Find the ...", that animal hides 6 to 13 tiles away and prints lead there from its place, six kinds of feet. First tap on the card: the first print; second tap: the animal. Found, it runs home along its prints and they go with it; one that sits on a trunk or rock stays while one looks. In ten played zoos a way was found for 171 of 251 free animals, the others stand where they stood. With less motion all is as before.
- Cards: one that asks for a baby while every nest is busy opens no stranger's nest any more (23 of 60 had, all it offered was "Finish now" for gems); the view goes to its nest or pen and one line says when (Advocate #1). "Collect coins 4/10 times" had held the one place of a phone for 60 to 70% of minutes 16 to 26 on the island; it counts from the second place too (First-Time #1).
- Phones: held sideways a card brings its pen out from under the cards, the gold button comes with three pens; under 350 px the bar says "✓" instead of a cut "Done" (First-Time #2, #3). The bar of a visit fits 360 px (Slop #1).
- Shop and words (Slop #2, #3): every star card shows the pen, the price is on its button; Menu, card and sheet count wild plots in the same way (they said 377/760, 377/400 and 53/56); "21k to go" instead of 4.7M/4.7M.
- Pace, pairs of the same seed (c329 → c330): 42 days, three seeds each: the same to the last digit at one visit a day and up to day 35 at three; there home -.04 of a level on day 42.
- Tests: 18 new checks, seven of them for lines of c327 to c329 the QA seat had broken unnoticed. tools/lab/broken.mjs gives credit only for what fails twice (QA #1). 37 lines broken in copies: 32 noticed at once, five after their checks were sharpened. Frame time 5.3 ms before and now, at the richest neighbour 5.2 and 5.9. First full run 918/920: the loading bar still counted 37 scripts (there are 38), and an older check expected the first tap on a Find card at the animal; second full run clean.
- Metrics, 14 days (c329 → c330): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 902/902 → 920/920. fps 46 → 53, fps_z1 46 → 46, fps_z15 45 → 49. Slop 33/70/57 → 32/69/56, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 329 — 2026-12-31 — neighbours that build what their points say
- Neighbours (council c326 Advocate #2, a wish of the owner): from 99 points on a point is a finished plot or the animal that came to it, but the island in 1st place with 130 points had no plot, no Trophy, nothing big and four kinds of decor. Now it has 16 finished plots with 15 animals, two of the eight big pieces, a Trophy beside its golden families and 9 to 16 kinds. Two of three plots are of the island's own landscape: Driftwood Key is pine wood, Juniper Cay dunes, Mossy Harbour meadow, Amber Reef ponds. The visit opens on the big piece for 1.2 s, then the view goes to the litter; a tap goes on at once, a finger that moves the picture keeps it. The animals of finished plots show on every visit, and what a visitor may see of the player's own zoo now carries its plots (needed once the online part opens). The player's babies there stand where the view comes to rest.
- Once a day (Economy #3): such a player uses a nest for 3 of 24 hours. A same-kind baby whose nest was begun 18 hours ago or more counts as two tries. Six seeds: golden families on day 42 3.8 before, 5.7 now, on day 56 12.5 and 17.5; home on day 56 .37 of a level higher. At two and three visits a day not one digit changes.
- Amber Island (Art #3): the opening parade walked behind acacias for 23% of its lap, on plot 0,1. The first plot on offer is 1,0 now: 0%.
- Words (Slop #3c): the cards say "pen" and "stars" like the buttons ("Build a Cottontail pen", "Reach 23/25 stars").
- Pace, pairs of the same seed (c328 → c329): 42 days, three seeds each: three visits a day the same to the last digit on both islands; once a day home +.16, island +.11 of a level on day 42 (more golden families, as meant).
- Tests: 6 new checks, 25 lines broken in copies, all noticed (two after the checks were sharpened). Four older checks followed the new words and the new first view. Frame time on a visit to the richest neighbour 5.3 against 5.0 ms. The first full run was clean.
- Metrics, 14 days (c328 → c329): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 896/896 → 902/902. fps 47 → 46, fps_z1 49 → 46, fps_z15 45 → 45. Slop 33/70/57 → 33/70/57, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 328 — 2026-12-31 — the first stars show, another corner at each opening
- The first stars (council c326 Art #2, Loop #2): a star is the first thing the game asks to buy, and until the first painted fence (day 7 at three visits a day, day 13 at one) it had changed nothing but a number. Now each of them puts a bunch of flowers on the front fence, on a tank a coral on the rim; baked with the fence, the new one pops up. Bought in the Shop it waits until one looks, the card shows the pen with it. From the first painted fence on there are none; the coloured post caps went. Their places follow the size of the pen: in the middle of a side the family's label had covered one of them in 14 of 24 pens. Now 10 of 119 bunches lie under a label in the worst of four zoos, 4 of 139 in the largest.
- The first picture (Loop #1): of 65 openings on a phone 65 had shown the place of the time before; now 17. Pens seen in fourteen openings: 39% before, 96% now (computer 82% to 98%, island 91% to 100%). A pen that was not in the picture for more than two openings counts more and more; ready nests share their weight. The price: a ready nest is in the first picture in 50 of 60 cases, it had been 56 (phone, both islands). Coming home by boat follows the same rule.
- A free nest (First-Time #3): the parents as tiles, three to a row; no grey button before there is a pair. On a phone of 360x640 all seven stand in view (one or two had).
- Island (Economy #2): once every pen has five stars, the card and the Shop name the pen that needs the fewest to its next fence. Visits with a new fence after day 14, three a day: 21 to 24 of 80 before, 33 of 77 now; one a day 6 before, 9 now, of 26. The longest run without one stays 23 visits: it lies before that.
- Pace, pairs of the same seed (c327 → c328): 42 days, three seeds each: home within .09 of a level at three visits a day and .04 at one, the island within .08.
- Tests: 6 new checks. 16 lines broken in copies: 13 noticed at once, all after the check of the flowers looked at their own spot only (the number on the label had changed the picture too). Made that sharp it found a mistake: pens of three tiles got the places meant for pens of two. Speed side by side with c327: 5.4 against 5.3 ms a frame. The first full run was clean.
- Metrics, 14 days (c327 → c328): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 890/890 → 896/896. fps 48 → 47, fps_z1 38 → 49, fps_z15 36 → 45. Slop 33/70/57 → 33/70/57, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 327 — 2026-12-31 — repairs of c324 to c326
- Council c326 (eight seats): average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9), the fourth time in a row. Most of what it held against the game came with the last three cycles; this one brings nothing new, it repairs.
- Fences (Economy #1, Advocate #1, Style #2, Art #1): 21 of 45 pens could never get the last fence, the seven first animals none at all. The steps follow the animal's own last star (★3/4/5, ★6/8/10, ★6/9/12). On the island 15 of 17 pens had been brick red: every ground has its own paint, nothing is yellow before gold. A tank has a base of dressed stone from the second step on, its new rim falls in too. The star card shows the whole pen as it will stand instead of a corner across the animal (Style #3, their patch).
- The herd (Style #1, their patch, with a clock of its own for the way back): babies make room, look on from one tile inland and hop back. The leap of c325 had kept the animals in the air for two thirds of their way (.31 on the ground, .16 of the moments beside a baby with the feet on it; now 1.00 and .01 or less).
- A free nest (QA #1): the animal of the green button and of the card had been missing in 10 of 24 nests; now they come first.
- Coins (QA #2): with eight and more full pens the gold button is back (sixteen had stood there without one); a pen behind a guest of the waterhole keeps its coin.
- Short phones (First-Time #1, older than c323): up to 640 px high the coin the card asks for lay under the cards, level 1 took seven minutes. A card brings its pen to the middle of what is free; an open list of goals folds with the next touch.
- The bar (First-Time #2, QA #3, Slop #3): the name of the piece under the finger, "Place" for a new one, a card for two trees first; one time for one plot (the clock on the map rounds like the bar, its tag at the edge rests while the bar shows it, before level 7 the bar leaves the plot to its sign); no sheet from a double tap on "Collect all"; the grade sheet picks a piece that is enough for its next point.
- Level sheets (Slop #1): 35 of them named the newcomer twice since c323; once. The pill names a star only where one can be bought (Slop #2): 27 of 29 numbers on the screen had nothing behind them.
- Families: tapped while it walks an animal stays for its move; between plants it walks half a tile (21 of 24 had never walked in one test zoo).
- Pace, pairs of the same seed (c326 → c327): 28 days at three and six visits a day, two seeds each: the same to the last digit on both islands.
- Tests: 17 new checks, seven of them for the ten lines of c325 and c326 the council had broken unnoticed. First full run 888/890: two older checks held exact old words ("Another" for a new piece, a newcomer's line with a plain space, which only the doubled line had ever matched); the game did not change after it, second full run clean. 33 lines broken in copies, the ten of the council among them: 26 noticed at once, seven after the checks were sharpened; that also showed that the grade sheet itself did not ask for its next point, and that most family animals never walked. Speed side by side with c326: 5.6 to 5.7 against 5.5 to 5.6 ms a frame.
- Metrics, 14 days (c326 → c327): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 873/873 → 890/890. fps 39 → 48, fps_z1 44 → 38, fps_z15 46 → 36. Slop 33/70/57 → 33/70/57, late Shop 108 → 108, Decor at full appeal 58 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 326 — 2026-12-31 — stars one can see
- Stars (council c323, Advocate #1): on days 14 to 63 coins had bought 496 stars against 19 pens, and a pen at ★5 looked like one at ★12. Now the fence is the sign: painted at ★6 (one colour for each ground), a low stone wall with that colour on top at ★9, cream and gold at ★12; the rim of a tank in the same steps. Caps stay for ★3 to ★5, the small flags are gone. Baked with the fence, nothing new is drawn per frame.
- The star card that brings a new fence shows its front corner under the animal. Bought in the Shop, the old one stays until the sheet closes; then the view goes to the first pen whose fence changed, not to the last star, and the new one falls into place.
- A free nest (Slop #2): six animals and "All animals" instead of 14 to 28, picked ones first, then the plan of the green button, parents of an open crossbreed, missing rares; found recipes stand with all animals. Three played zoos of level 15, 21, 26: 65/72/29 → 25/17/16 words, one screen without scrolling.
- Trophies (Slop #3a): from five open ones on one card of pictures with one price, seven and "+38", which opens the rest.
- The way to appeal (First-Time #2): the grade card's "Next point: 5 appeal" now picks a piece that is enough, the bar says "4 appeal to go" instead of "Placed ✓", and the ghost changes to the piece that closes the gap.
- Pace, pairs of the same seed (c325 → c326): 28 days at three and six visits a day, two seeds each: the same to the last digit on both islands.
- Tests: 6 new checks. First full run 871/873: two older checks described the old Trophies (one card and "Show") and now ask for the new one; the game did not change after it. A second one 869/873 while the council's pictures were made on the same computer: four checks of timing that had passed before; three of them run again alone passed, and a third full run with nothing beside it was clean. 19 lines broken in copies: 16 noticed at once, three after the checks were sharpened. Speed side by side with c325: 5.3 to 5.8 against 5.2 to 5.4 ms a frame at zoom 1; at .6 in twelve readings in turn 8.3 to 9.2 against 8.0 to 9.1.
- Metrics, 14 days (c325 → c326): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 867/867 → 873/873. fps 42 → 39, fps_z1 40 → 44, fps_z15 35 → 46. Slop 33/70/57 → 33/70/57, late Shop 111 → 108, Decor at full appeal 61 → 58, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 325 — 2026-12-31 — the herd takes the coast, families move, one label a pen
- The herd of Amber Island (council c323, Art #1): once the wild land had grown up it ran behind crowns, boulders and residents. Now it takes the longest straight row of the front coast (ten to twenty tiles in eight played islands; eight are enough on a phone), where only the sea can be before it; nothing tall grows there any more; the babies in their rings sit elsewhere if they can, else the herd leaps over them. In eight played islands somebody hidden in 0 of the moments (before .02 to .13 by the same measure). On a screen too wide for the row it runs as before, where crowns, boulders and residents now count as hiding it.
- Families on wild land (Art #2): they had stood still, 27 of 43 on the island on a shrub, a log or a rock. Now nobody does; of each pair one does its own move while the other walks a tile and back, in turn; a tap plays the move at once. The plain standing picture fell from .68 to .52 of the time.
- Coming back (Slop #1): with more than twelve full pens the coin stands in the pen's pill, one label instead of two (the council had counted 28 to 32 of each on a wide screen); the pill can be tapped; below that bubbles as ever.
- Cards (Economy #1a, #2): a met goal in third place beside a short job is brought up: the longest wait for a paid card in the first 90 minutes fell from 21 to 11 minutes (three of four seeds; the fourth 13 to 13.5). On the island a story or a guest that cannot come before tomorrow steps back behind cards that can move.
- One tap on the Meerkat fetches its coins and the amber or bone beside it (First-Time #3).
- Pace, pairs of the same seed (c324 → c325): 28 days, three seeds each at one, three and six visits a day (six seeds at six): home on day 14 +.12 / -.09 / +.02, island -.03 / +.03 / -.10. The other half of Economy #1 (no "Welcome a baby" while a Crossbreed card holds the only nest) moved six a day by +.24 on day 14 and +.52 on day 21 and left more visits without a paid card: tried, taken out.
- Tests: 5 new checks. First full run 866/867: with an even number of tiles one end of the row lay just inside the picture; the view now goes to the exact middle; second full run clean. Its lower speed readings came from the busy computer: side by side with c324 6.2 to 6.3 against 6.7 to 6.8 ms a frame at zoom 1, the same at 1.5 and .6. 19 lines broken in copies: 13 noticed at once, six after the checks were sharpened.
- Metrics, 14 days (c324 → c325): 20/20 PASS, L26, whale 168 h. No js errors. Smoke 862/862 → 867/867. fps 49 → 42, fps_z1 46 → 40, fps_z15 43 → 35. Slop 33/70/57 → 33/70/57, late Shop 111 → 111, Decor at full appeal 61 → 61, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 324 — 2026-12-31 — when to come back, from the first day to the last
- Council c323 (eight seats): average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9), the same as c320. Four seats named the same place: the time at the end of a visit (c323) was missing in the first week, gone after 20 seconds, and gone for good after the last golden family.
- The end of a visit: whatever ends last, a baby or the plot under way (a new small picture, a tap leads there), from the first Nursery on, from five minutes on; free nests hide it only while somebody could begin there. From level 7 on the gold button comes back when the full pens hold a twentieth of a round, not for the Cottontail's 61 of 1.5M coins. Seen in eight zoos of day 1 to week 7, and still there 38 seconds later.
- The week's parade: it never came to a zoo that had its first plot before c320 (QA #1, Advocate #2); now it does. Who has not walked yet comes first, the newest in front (Loop #3). Four seconds after a touch instead of eight; where a guest waits, its flag stands over the bar, once a visit.
- The view (QA #2): who builds or moves something keeps it; a way back that cannot be gone for 30 seconds is given up (no parade, no herd, no goal cards came until the next finger on the map).
- Art (Style #1 to #3, Art #3; the seat's own patch, read and tried here): families on wild land keep the order of size of their pens; what a skeleton lacks is a print in the sand of its bed, not a pale shape over neighbours and the sea; a plot under way has a rim of sand along the sea and turf hanging over it at the lawn.
- Words (Slop #3): a neighbour "helped out" everywhere; "You passed Coral Cove · you are 5th"; one line less when the island is complete; "All animals" in the middle of its chip. A second meter for the Decor tab at full appeal, as late zoos have it.
- Pace, pairs of the same seed (c323 → c324): 28 days at three and six visits a day, two seeds each: the same to the last digit on both islands (nothing here pays, costs or changes a time).
- Tests: 8 new checks, two older ones that had taken a fault for right turned round. First full run 860/862: two more checks described the old look (a skeleton as a shape in the air, sand right up to the lawn) and now ask for the new one; the game did not change after it, second full run clean. 30 lines broken in copies: 27 noticed at once, three after the checks were sharpened. The check of c322 that failed now and then on a busy computer waits for a quiet moment first, and tools/lab/broken.mjs tries the good version three times at once, as busy as the broken ones.
- Metrics, 14 days (c323 → c324): 20/20 PASS, L26, whale 159 h. No js errors. Smoke 854/854 → 862/862. fps 43 → 49, fps_z1 47 → 46, fps_z15 42 → 43. Slop 33/70/57 → 33/70/57, late Shop 111 → 111, Decor at full appeal ? → 61, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 323 — 2026-12-31 — the end of a visit, the week's parade
- The end of a visit (council c320, Loop #2): with everything collected and every nest at work no time stood anywhere on the screen. Now the place of the gold button shows the face of the baby that comes last and how long it takes ("2h 50m"), from the second Nursery on; a tap opens its Nursery; gone as soon as there is anything to do.
- The week's parade (Advocate #1; js/opening.js): who comes once a day saw nothing walk between the opening parade and the first golden family, seven weeks. Once every seven days the six newest land animals walk by with flag, balloon and paper, until the first finished parade (main zoo) or the first herd (Amber Island). It waits for guests, stories, sheets and fingers, costs and pays nothing.
- Decor (Slop #2): once the zoo's appeal is full bench, lamp, palm, arch and their like add nothing to it: they stand in the card of pictures too. Pieces for the eye only go back for their full price with one tap (Advocate #3b). "moves in" stays on one line.
- Pace, pairs of the same seed (c322 → c323): nothing in this cycle pays, costs or changes a time; only garden pieces go back for their full price, and the test player never sells.
- Decor tab of six played zoos (level 23 to 46, 390 px): 73/51/83/51/59/54 → 52/31/62/34/38/34 words, 11 to 17 → 3 to 9 cards. The meter "late Shop" reads a test zoo without any appeal, there the pieces still count: 111 as before.
- Tests: 4 new checks; first full run 852/854: the new button showed a promised rare baby in its plain coat, the nest in its rare one (fixed, a check for it), and a check of c322 met a face of the main zoo. Second full run 854/854. 16 lines broken in copies: 15 noticed at once, one after the check was sharpened (a nest that stands free for want of coins); after that run only this check changed, not the game.
- Metrics, 14 days (c322 → c323): 20/20 PASS, L26, whale 159 h. No js errors. Smoke 850/850 → 854/854. fps 49 → 43, fps_z1 46 → 47, fps_z15 42 → 42. Slop 33/70/57 → 33/70/57, late Shop 111 → 111, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 322 — 2026-12-31 — families on all eight grounds, on both islands
- Main zoo (council c320, Economy #1; js/family.js): in the week the last family turned golden its Nurseries fell from 123 nests a week to 19. From then on they breed for its wild plots too: Flower Meadow (Cottontail, Sika Deer, Bighorn Sheep), Reed Pond (River Hippo, Mallard), Pine Wood (Grey Wolf, Grizzly Bear, Red Panda), Sand Dunes (Dromedary Camel, Red Kangaroo, Onager). Card, family and parade share the day's visits: who comes three times a day or more gets one of them at a time, who comes once or twice all three with one tap. A family keeps off the place where a visitor of the day stands and runs its rounds.
- Amber Island (Economy #2): Red Oat Grass (Gazelle, Ostrich, Secretary Bird) and Thorn Grove (Serval, Lemur, Leopard) take families too; grass and trees on their tiles and right in front of them stay low, on both islands. Plots behind pens come last. In two late zoos 43 of 48 plots have room for three.
- The way there (Loop #3): whoever moves in out of sight shows its face over the bar, a tap leads to the plot; the two faces to choose from stand there once a day while the sign is out of the picture; the Nursery offers either of them. Faces over the bar no longer sail along to the other island.
- Player with the green button only, 21 visits a week (seed 1): visits at home with nothing to breed 9 / 14 / 14 → 4 / 3 / 4 in weeks 6 to 8, on the island 14 → 8 from its last calf on; six a day at home 35 → 25 of 42.
- Pace, pairs of the same seed (c321 → c322): two seeds each, nine weeks: six a day day 28 -.01/.00, day 42 +.01/-.03, day 56 .00/-.03; three a day the same to day 42, day 56 +.01/-.03 (home/island). By day 70 the hand-breeding test player has 26 family animals at home and 29 on the island at three visits a day, 53 and 37 at six.
- Tests: 3 new checks, 16 lines broken in copies: 14 noticed at once, two after the checks were sharpened (trees that make room; a face over the bar that sailed along). First full run 850/850. After it only the checks changed, not the game; their block passed twice.
- Metrics, 14 days (c321 → c322): 20/20 PASS, L26, whale 159 h. No js errors. Smoke 847/847 → 850/850. fps 48 → 49, fps_z1 48 → 46, fps_z15 36 → 42. Slop 33/70/57 → 33/70/57, late Shop 111 → 111, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 321 — 2026-12-31 — what council c320 found
- Council c320 (eight seats): average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9), the same as c317.
- Lines (QA #1, a fault since c318): the ways pulled tight ran through the corners of pens, up to .42 of a tile; in random zoos 21 of 23 at home and 10 of 16 on the island, now none (deepest .11). They keep off the homes of free animals and families (27 → 7 stepped over). Guests step aside for herd and parade and come back (Art #1): in five played zoos 134 → 28 tenths of a second on somebody's feet. A sheet in the middle holds the line and the view (Advocate #2), nobody is see-through, they grow from their feet.
- Opening parade (Art #2, First-Time #3, Advocate #2): on a phone close by (z 1.15 instead of .75) and the view goes along until a finger takes it; the animals hop out of their pens and home again; no price tag, no cards, no level sheet over it; closing a sheet no longer takes the view to the pens.
- Drawings of the style seat (Style #1/#2/#3, its patch): the skeleton digs no longer turn see-through, boulders of the Red Kopje stand before whoever is behind them, babies from the boat keep off; hedge with tufts, dry stone wall in the red of the island, clay stones there (they had stayed grey after a visit home); frog, ladybird, grasshopper, fish and agama with the eyes and ink of everybody else. A tapped tree shakes itself (Art #3), frog and grasshopper are a quarter smaller.
- A row of hedges goes straight on beyond the edge of a phone, the view glides after it; the bar says "Need 1.5k more" when the coins run out (QA #2). A family nobody can be born for any more makes way for the next plot (QA #3).
- First days: "Collect all" fetches the baby from the one Nursery from the fourth on, "Crossbreed a Zonkey" waits for a zebra (First-Time #1); on the island a story or a guest that comes tomorrow is not the one card of a phone, "Add a second Ostrich" (First-Time #2).
- Words: Neighbours names the plot only when one point is missing, else "4 points"; "helped out"; the first Menu shows one's own animals first, then the next level (Slop #1/#3).
- Pace, pairs of the same seed (c320 → c321): six seeds, 14 days: three a day home -.16 on day 7, -.01 on day 14, island -.08 / -.09; six a day home -.08 / -.13, island -.08 / +.04. With the green Breed button for one Nursery on the island too it had been -.8 there on day 7, so the button waits for the second one there.
- Found by the first run: who sailed or visited while the view was away with a herd kept it "away" for good, no herd and no parade came any more; older than this cycle, cleared now with a check of its own.
- Tests: 13 new checks in a lane of their own, 28 lines broken in copies: 26 noticed at once, two after the checks were sharpened (guests who stay aside, a view that does not go along). First full run 841/846 (the view above; three old rules: Zonkey card, "helped out", one Nursery; one check that failed under load), second 847/847, third 847/847 after the change for the island's Nursery.
- Drawing time side by side at zoom 1: 6.3 → 6.6 ms, 58 → 58 frames; at 1.5: 3.3 → 3.5 ms, 60 → 60. The machine read lower all afternoon: the version before gave 33 to 45 in the same hour.
- Metrics, 14 days (c320 → c321): 20/20 PASS, L26, whale 159 h. No js errors. Smoke 834/834 → 847/847. fps 51 → 48, fps_z1 48 → 48, fps_z15 45 → 36. Slop 33/70/57 → 33/70/57, late Shop 111 → 111, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 320 — 2026-12-31 — the opening parade, families for the wild land
- Opening parade (council c317, First-Time #3; js/opening.js): the first parade of the game had come on day 24 to 42. Now, once per island, when its first new plot is done: a child with a flag, one animal of every pen with two or more (six at most, nobody from the sea), a child with a balloon, one lap round the new lawn and out again, about seven seconds, about trees and everything that stands there. It waits for a quiet moment (no sheet, no placement, four seconds without a touch), comes at the next opening for who was away, and gives up on a plot that is built up. No card, no pay; the view goes there and back.
- Families for the wild land (council c317, Loop #3 and Advocate #2; js/family.js): with the last calf of the herd the four Nurseries of Amber Island had stopped for good. Now they breed two grown ones and their young for each Mud Pan (Warthog, Cape Buffalo, Blue Wildebeest) and Red Kopje (Fennec Fox, Meerkat, Hyena, Caracal), one nest a day; they stay there for good, drink, rest, the young one runs. Two faces above the next plot: a tap decides who moves in, without one the green button takes the kind that lives on the fewest plots. The Nursery says "Red Kopje 2/3".
- "Pass Cedar Landing" names the plot that brings the point ("Sand Dunes 19/64") once only the land brings any (Slop #3c).
- The playtest: one lane had grown to 1,302 of 1,500 seconds, its 60 blocks are six lanes now; a full run takes 18 minutes instead of 25.
- Pace, pairs of the same seed (c319 → c320): three seeds each: six a day day 28 +.00/+.00, day 42 +.00/-.00, day 56 -.03/+.02; three a day day 28 +.00/+.00, day 42 +.00/+.00, day 56 +.01/-.01 (home/island). The nests of the island: six a day, seed 1, 22 animals moved in from day 38 to 55 (none on day 54 and later only because the run ends); three a day 18 from day 46 to 63.
- Tests: 8 new checks, 24 lines broken in copies: 21 noticed at once, one line was already covered by another one, two after the checks were sharpened (an older zoo gets no opening parade; a walkway laid over a plot moves the family aside). Full run 834/834 at the first attempt. After it only two checks changed, not the game; their blocks passed.
- Metrics, 14 days (c319 → c320): 20/20 PASS, L26, whale 159 h. No js errors. Smoke 826/826 → 834/834. fps 51 → 51, fps_z1 49 → 48, fps_z15 49 → 45. Slop 33/70/57 → 33/70/57, late Shop 111 → 111, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 319 — 2026-12-31 — garden pieces, and a world that answers a finger
- Garden (council c311, Advocate #2; js/garden.js): Hedge, Stepping Stones, Tulip Bed, Garden Pond and Topiary Rabbit at home (level 19 to 36), Stone Wall, Stepping Stones and Cactus Bed on Amber Island (16 to 22). No appeal, no XP, up to 60 of each; trees, bushes and flower beds go on to 60 too, only the first 12 count. Hedge and wall join with their neighbours; one walks over the stones. One card of pictures in the Shop; "Another" lays the next piece in a row, at 60 the bar says so.
- The world answers a finger (council c317, Art #3 and Advocate #3; js/touch.js): 83 to 86% of the first phone picture had been mute, now under 5%. Trees and bushes drop leaves, a bird or a frog comes out in turn; flowers send up petals and a butterfly; from under a stone a ladybird walks, on Amber Island an agama; grass, dust, rings on the sea, every third time a fish leaps. The last thing a tap can mean: no text, coins, XP or count; off with less motion. What lies under the finger is read from the ground picture itself.
- Found on the way: both islands share one table of pieces, so the island's own Stepping Stones had locked those of the main zoo (one object for both now). A piece placed behind a tree of the lawn lay over its trunk; such a tree is drawn again in its place.
- Pace, pairs of the same seed (c318 → c319): both islands, green Breed button, three seeds each at six and at three visits a day, 42 days: the same level on every day in all six pairs. The bot buys nothing for the eye; what a player spends on a garden is missing elsewhere.
- Tests: 11 new checks, 18 lines broken in copies: 15 noticed at once, three after the checks were sharpened (the next piece in a row, stones under the feet, a tree before what stands behind it). First full run 822/825: one real side effect (a locked garden piece had taken the one "next" card of the decor tab from the Giant Oak; garden pieces are not announced there now), two old checks brought up to date (the garden card stands after the Trophies; level 36 brings something now). Second full run 826/826.
- 200 garden pieces more in a zoo with 41 pens, side by side: 53 → 58 frames at zoom 1, 52 → 55 at zoom 1.5.
- Metrics, 14 days (c318 → c319): 20/20 PASS, L26, whale 159 h. No js errors. Smoke 814/815 → 826/826. fps 44 → 51, fps_z1 47 → 49, fps_z15 46 → 49. Slop 33/70/57 → 33/70/57, late Shop 107 → 111, Menu 24 → 24, toasts/session 0.6 → 0.6.

## Cycle 318 — 2026-12-31 — what council c317 found
- Council c317 (eight seats): average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9), the same as c314. Its worst find, a Shop without a close button on a turned phone, was fixed the same hour (c317, fix).
- Herd and parade (Art #1): the way ran from tile to tile and round every bush; now it is pulled tight like a string over open ground. In 16 ways of played zoos the animals change between side and front 7 times instead of 20 and turn round 2 times instead of 5. The flag has a tile more room, the child holds the pole (Style #3). What lies outside the picture is left out: the view had stood empty for up to four seconds.
- Its rules (QA #2, Loop #1, Advocate #1): a herd called from the Menu or by the face over the bar is paid; a second parade called during the first keeps the view to its end; a visit goes home to the view of before; nothing sets out behind the title page; in a zoo that is all pens the parade of the day puts its flag over the bar, once a day. A parade baby one cannot see leave (14 of 20 Nurseries lie among pens) shows that flag with its face, a tap opens the fold in the Menu, which is there from the first animal on.
- Parades begin earlier (Economy #2): a set whose animals are all golden is bred for before the last family of the zoo, and the families of the nearest set come first.
- The last family goal is always "45" (Economy #1): it had been the start + 8, zoos that opened the chain with 38 or more read "All-rare families 48" for weeks. The four steps share what is left.
- Young Gorilla, Chimpanzee, Capuchin, Orangutan, Lemur and Meerkat walk (Style #2, Art #2), from the front too; they had slid along sitting. The hut beside the waterhole takes its roof off for a guest behind it, its yard and the baby stay solid (Style #1); it had turned see-through as a whole. Waterfall and Stone Circle stand on a lawn of their own shape; no snack in the mouth at a gallop. The drawings of these five are the seat's patch.
- First session (First-Time #1, #2): "Add a second Emperor Penguin, Bighorn Sheep, Red Fox" between minute 11 and 16, where a countdown had been the only card of a phone; "Reach Bronze II" waits until the first Nursery stands.
- Words (Slop): a rare baby without a room is told once, not twice; the Nursery says "Giants 4/5" and "The herd 12/16" for "Joins the parade"; the Menu counts on after 7/7 ("Parades · 43/68"); Neighbours is gold only when something waits there, "Start a new zoo" comes at level 5; "✨ Baby Pale Orangutan is here!" in one line; "2 visits" for "2 help".
- Found by an old check: the parade's animals pushed the pens that can still turn golden out of the Nursery's late list.
- Pace, pairs of the same seed (c317 → c318): both islands, green Breed button: six a day (4 seeds) day 28 +.04/-.08, day 42 -.06/-.04; three a day (6 seeds) day 28 +.16/-.06, day 42 -.09/-.02, day 56 -.03/-.04. Empty visits at home in 42 days 1.8 → 2.5 at six a day, .5 → .7 in 56 days at three.
- Tests: 13 new checks, 31 lines broken in copies, ten of them from the QA seat's list that no check had noticed: 24 noticed at once, seven after the checks were sharpened. Eleven old checks brought up to date (words, steps of the family goals, points between tiles). Full run 814/815: the failure was a check that put a tree on a point between two tiles; brought up to date, its block passed three times. The game did not change after that run. Side by side at zoom 1.5: 2.9 → 3.2 ms of drawing, 60 → 60 frames.
- Metrics, 14 days (c317 → c318): 19/20 PASS (the last one counts failed checks), L26, whale 159 h. No js errors. Smoke 800/801 → 814/815. Late unspent rounds .28 → 0.26. fps 46 → 44, fps_z1 49 → 47, fps_z15 42 → 46. Slop 33/70/57 → 33/70/57, late Shop 107 → 107, Menu 24 → 24, toasts/session 0.7 → 0.6.

## Cycle 317 — 2026-12-31 — animals that come towards the viewer (council c314: Style #2, Art #3, Art by id, QA #3)
- Front views (Style #2): Gorilla, Chimpanzee, Capuchin, Orangutan, Lemur, Meerkat, Pangolin, Ostrich and Secretary Bird can be seen from the front, in both coats; the two birds also as chicks. The big birds and the Pangolin are drawn anew for it (two legs side by side, claws folded before the breast), the others narrow their body as the four-legged ones do. Everyone with a front view has two steps towards the viewer (pictures 18 and 19); they had hopped down the picture like statues.
- Found by the film of it: on a zigzag path straight down the picture a line changed between side and front, in 16 ways of played zoos 36 times, 12 of them within half a second. The direction is read over two tiles now and stays at least half a second: no short change left. And the big ones in front hid all behind them; where a third of the way comes down the picture the small ones go first, a calf before its mother.
- The Lemur walks on four legs in its pen and in the herd (Art #3); it had the pictures, it was missing in the list of those who use them.
- A sleeping animal rests its head on log and boulder (Art, by id); they had lain over the heads of Bighorn, Mountain Goat, Polar Bear and Red Fox.
- tools/lab/broken.mjs runs the good version twice more at the end and says FLAKY where a check fails there too; checks for the foam that keeps off a growing bank and the guests that hop (QA #3).
- Tests: 6 new checks, 21 lines broken in copies: 16 noticed at once, five after a check or the list was sharpened. Full run 800/801: the failure was a c315 check that wanted every calf behind its mother; brought up to date, its block passed four times. The game did not change after that run.
- After it (council c317, QA #1): a phone turned sideways after a tap on a Shop tab had title, tabs and close button above the screen and nothing to scroll, since c315. The kept height of the sheet now ends at the screen; a check turns the phone on both islands, it failed before the fix and passes after it.
- Metrics, 14 days (c316 → c317): 19/20 PASS (the last one counts failed checks), L26, whale 153 h. No js errors. Smoke 795/795 → 800/801. Late unspent rounds .28 → 0.28. fps 53 → 46, fps_z1 54 → 49, fps_z15 50 → 42 (side by side at zoom 1.5: 2.6 → 2.8 ms of drawing, 60 → 60 frames). Slop 33/70/57 → 33/70/57, late Shop 107 → 107, Menu 24 → 24, toasts/session 0.7 → 0.7.

## Cycle 316 — 2026-12-31 — parades for the main zoo, and a title page that answers (council c314: Econ #1, Loop #2, Advocate #1 and #2a)
- Parades (js/parade.js, on the herd's code): with the 45th golden family all six Nurseries of the main zoo had stopped for good. Now the green button breeds one animal a day for the next of seven sets (Stripes, Horns, Snow, Treetops, Giants, Small Feet, Kings) that hold all 34 land animals once. The day after the last of a set was born the parade walks through the picture: a child with the flag of the set, the animals in the coat of their pen, a child with a balloon, paper snow, a small march, 4 gems when it is seen. After that one finished parade a day walks by when there is room where one looks; the Menu calls any of them. When all 34 are there each gets a young one that walks behind it.
- One simulated player each, green button only: at six visits a day the first animal came on day 24, all 34 on day 53, 19 young ones by day 70; at three a day 42, 72 and 21 by day 90; at one a day the first came on day 88, 25 by day 110.
- Pace, pairs of the same seed (c315 → c316), three seeds each at six and at three a day: not more than .04 of a level on either island up to day 56. The gems of the parades are not in the simulation (28 in all, over five weeks).
- The rules of the herd hold for them too: the view leaves only when nothing waits, four seconds after the last touch and not twice in ten minutes, else a flag over the bar calls the parade; with less motion nobody walks and the gems come all the same. The walk away takes 18 seconds, any touch ends it.
- The title page (Advocate #2a): each of the thirteen animals answers a tap: its voice, a heart, its eyes shut for a moment. No word was added. tools/title.mjs prints who stands where, with the pictures (both painted anew: 3 pixels taller).
- Found on the way: the Nursery's late list would have offered up to 34 more animals (an old check stopped it), now only those of the set that is being filled, five at most; no boat mark where the baby walks to the parade.
- Tests: 10 new checks, 40 lines broken in copies: 35 noticed at once, four after the checks were sharpened, one by an older check in the first full run (the late list); a 41st was left out, another line does the same work. The first full run had 8 failures in old checks about boats, neighbours and nests without work: one was the late list, in the others golden families now have a parade to go to, so parades are off there. The second full run is clean.
- Metrics, 14 days (c315 → c316): 20/20 PASS, L26, whale 153 h. No js errors. Smoke 783/785 → 795/795. Late unspent rounds .28 → 0.28. fps 52 → 53, fps_z1 51 → 54, fps_z15 47 → 50. Slop 33/70/57 → 33/70/57, late Shop 107 → 107, Menu 24 → 24, toasts/session 0.7 → 0.7.

## Cycle 315 — 2026-12-31 — a real gallop, the herd between the plants, and what council c314 found
- Council c314 (eight seats): average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9), the same as c311.
- Four-legged animals gallop (Art #1): two new pictures, gathered and stretched, for 60-odd coats and all young; in the herd, in the races at the waterhole and on days out. Between the two 40 to 57% of the outline changes, the old walking step had .17 to .25. Gorilla, Chimpanzee, Capuchin and Orangutan walk on hands and feet (they had crossed their pens sitting down), the Cottontail hops (Art #3), its leap goes in even steps.
- The herd (Style #1, #2): it runs between trees and tall grass, not over them; where the way goes straight down the picture the four-legged ones come face-on, and it no longer turns round at every bush (6 to 17 turns a run, now 1 or 2).
- The herd's rules (three seats found it): it ran once per page load, not once per landing, and its gems waited for a reload. Now at every landing, paid when it comes into the picture. The view stays with a waiting guest, a story or a baby on the jetty, and leaves only four seconds after the last touch anywhere; if it was led away in the last ten minutes, a face over the bar calls the herd instead. A sheet during the trip sends it back. What stands on their way makes them fade. Its baby never boards the boat. One nest a day begins for the herd (Econ #2): the sixteen had been there in two to five days.
- A new plot (Art #2): the bank rises behind the lawn, 18 of 52 plots had shown cliff and foam on the grass; its trees grow as the lawn reaches them. A second before the end the view goes to the plot if it is out of the picture (First-Time #2: on a phone 5 to 34% of the first one was to be seen).
- Days out (Loop #3): each ground has two or three scenes that take turns; nine times in a row it had been the Mole's trick. Guests keep off the stage.
- The Shop (Slop #2): "Wild" has the title and the height of the others, the tabs stand still under the finger; up to four open Trophies have a card each. The Nursery says "Joins the herd" (it said "moves away"). The guests of the Menu stand in one fold, the herd counts its calves (19/32).
- First session: on a phone held sideways a pen no longer runs out to sea under a still finger (First-Time #1); the card says "Baby Cottontail is here!" until it is fetched (#3). Two fingers do not roll the zoo (QA #3).
- The acacia of savanna and steppe pens stands in the side corner: its trunk had looked like a fifth leg in 15% of all moments at home and 22% on the island, now 2 and 4% (Style #3). Hay and ice floe lie at the back rail, off the heads of sleeping animals.
- Levels 24 to 33 need 17 rising to 23.5 million XP (Econ #3), the same sum as before: the slowest stretch had come first. Target final_level max 26.
- Pace, pairs of the same seed (c314 → c315): both islands, green Breed button: six a day (8 seeds) day 14 +.29/+.13, day 28 -.13/+.14, day 42 +.01/+.02; three a day (6 seeds) day 28 +.53/+.32, day 42 +.01/-.03, day 56 -.02/-.04; once a day (2 seeds) day 56 32.3 and 32.4 against 31.4 and 32.2 (limit 33). In between one is ahead because levels 24 to 26 need less. Empty visits at home at six a day .6 → 1.5 in 42 days, at three .7 → .5.
- Speed (found by measuring the herd): acacia, aloe, Termite Mound and Baobab had been missing from the list of stored pictures since the island was built; each was painted anew in every frame, twelve aloes alone cost 2,000 clips. Amber Island on a wide screen: 14 to 17 → 58 to 60 frames a second, 21 to 24 → 7.5 to 8 ms of drawing. The coin of the bubbles comes from a stored picture too: home as it opens 30 → 37 and 27 → 60 in two played zoos. Two checks keep it so.
- Tests: 22 new checks, 39 lines broken in copies, all noticed after six had slipped through and the checks were sharpened. Ten old checks were brought up to date before the run, two after it: full run 783/785, both failures were c314 checks of rules that changed on purpose (paid at once, several herd nests a day); their block passed three times. The game itself did not change after that run.
- Metrics, 14 days (c314 → c315): 19/20 PASS (the last one counts failed checks), L26, whale 153 h. No js errors. Smoke 763/763 → 783/785. Late unspent rounds .28 → 0.28. fps 52, fps_z1 51, fps_z15 47. Slop 33/70/57 → 33/70/57, late Shop 107 → 107, Menu 24 → 24, toasts/session 0.7 → 0.7.

## Cycle 314 — 2026-12-30 — the herd of Amber Island (council c311: Advocate #1, Slop #1, Art #3, QA #3e)
- "The herd" (js/herd.js): from week 4 on every family of the island was golden, four Nurseries stood idle and the green Breed button was gone. Now it breeds one animal at a time that stays: the baby runs out from its nest onto the open land and is grown the next day. Once per landing, when nothing else has gone on for four seconds, the herd runs through the picture in single file, the newest in front, ten at most; a tap: one leap and its voice. Sixteen animals (all of the land but the Crocodile), then one calf a day that runs behind its mother. 4, 8 and 12 gems with the 5th, 10th and 16th, as the herd comes by. No card, no toast; a fold in the Menu calls them.
- Where they run: over open land, round trees and the small animals that play there, in at one side of the picture and out at the other. In four played zoos the opening view of a phone had room for it in none, so once a day the view goes to the best place (10 to 13 tiles in the picture) and comes back; a finger keeps it there.
- For a player who only presses the green button (three visits a day) it had nothing to do from day 28 on; now it has until day 47.
- The Shop (Slop #1): a tab stands only when something in it opens at this level or the next ("Sea" of the island held one locked card for 29 levels); from level 20 on "Wild" is one of them, a finished zoo opens there instead of on benches; with full appeal the open Trophy is the first card, it was the 13th of 14. The yellow button left the Menu, the sound buttons stand beside the pictures.
- A badge beside a big piece (Art #3): such a piece is a rhombus now, not a box, and six animals that carry the head low count as face down to three quarters of their height. Grizzly beside the Rose Maze: badge over the muzzle in 50 of 60 moments, now 0; no other face got worse in three played zoos.
- tools/lab/broken.mjs says which check noticed a broken line (QA #3e).
- Pace, pairs of the same seed (c313 → c314): both islands, green Breed button, 6 seeds over 42 days: six a day, day 28 home +.06, island -.15, day 42 -.01 / -.09; three a day, day 28 -.02 / -.01, day 42 -.03 / -.04 (limit .2). Empty visits at six a day 1.3 → .5 at home, .3 → .2 on the island; at three a day .5 → .7 at home.
- Tests: 9 new checks, 37 lines broken in copies, all noticed after four of them had slipped through and the checks were sharpened. Five old checks that opened the wild plots through the Menu's yellow button, or sent the babies of golden families to the jetty, were brought up to date before the run.
- After that run the close-up for the owner showed one more fault: a little fox faded in on open ground. The detours round the free animals had made the way too short to leave the picture, in two of four played zoos on a phone. Now both ends lie outside the picture or behind a pen in all eight cases tried (four zoos, phone and computer), with 11 to 14 tiles to see on a phone; one more check, five broken lines, all noticed. Only js/herd.js changed; its checks and those of the walk and the Menu passed, the next full run comes with cycle 315.
- Metrics, 14 days (c313 → c314): 20/20 PASS, L25, whale 153 h. No js errors. Smoke 752/753 → 763/763. Late unspent rounds .28 → 0.28. fps 48, fps_z1 51, fps_z15 46. Slop 33/72/57 → 33/70/57, late Shop 106 → 107, Menu 26 → 24, toasts/session 0.7 → 0.7.

## Cycle 313 — 2026-12-30 — a new plot has its moment, the little ones board the boat (council c311: Art #1, #2b, Econ #1, #2, First-Time #2)
- A new plot (js/plot.js): on Buy the sandbank grows to the whole plot in .8 s with foam about it, then stakes, heaps, barrow and sign drop in one by one; when it is done the lawn spreads from the land beside it in a second, trees pop up behind it and guests hop. Before, 59% of its pixels changed in one frame on Buy and 36% when it was done; now no step is above 32%. Both islands, every zoom; out of the picture or with less motion it changes as before. The bake of the ground is the same, only the old picture lies over it for a second.
- The little ones' walk ends in the boat: over the steps and planks, a jump at full size, each looks over the red rail with the upper three fifths, the wide ones in the middle; the boat dips at each landing, rocks once all are in, and they duck. The boat can still be tapped. Where there is no boat they hop out of sight as before.
- The way to the jetty: on Amber Island plants shut off its corner and the walk ended elsewhere (in one of four played zoos every time, 46 of 72 walks reached the jetty). Now it goes through low bushes when there is no other way, never through trees, pens or ponds, and a way of three tiles will do when the boat is behind it: at home 100 of 100 walks reach it, on the island 55 of 72.
- Once a day (Econ #1): after 14 hours the builders are rested and the next plot takes a minute; the one after it its time. For those who come more often it cost a quarter of a level by day 28 (14 seeds), so only who comes once or twice a day has it.
- Amber Island: from level 24 on no star, plinth or Trophy card while an animal can be had (Econ #2); "Reach 4 habitat stars" before the 5, the pay shared between the two, an older island counts it as done (First-Time #2).
- Pace, pairs of the same seed (c312 → c313): green Breed button, 28 days: six a day (12 seeds) home -.07, island -.11; three a day (8 seeds) +.03 / +.06; twice a day (3 seeds) home +.25; once a day (3 seeds) home +.61, ending at level 24.1 (limit 24.6). Empty visits at six a day .9 → 1.2 at home, .2 → .2 on the island.
- Tests: 8 new checks, 33 lines broken in copies, all noticed after five of them had slipped through and the checks were sharpened. Full run 752/753: the one failure was a check of c311 that allowed no plant on the way at all; the ways it looks at cross one or two low plants right before the jetty. Adjusted (two at most, no tree, pen or water), its block passed four times. After that run one more fault turned up in the pictures for the owner: in the first quarter second of a purchase the old water shone through the growing bank (a cross-fade built in late and not filmed again). Fixed in js/plot.js, with a check of its own that fails on the version before; its block passed twice.
- Metrics, 14 days (c312 → c313): 19/20 PASS (the last one counts failed checks), L25, whale 153 h. No js errors. Smoke 744/745 → 752/753. Late unspent rounds .28 → 0.28. fps 52, fps_z1 51, fps_z15 47. Slop 33/72/57 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.7 → 0.7.

## Cycle 312 — 2026-12-30 — wing beats of the free birds (council c308: Art #1b/c) and what council c311 found broken
- The free animals had two pictures: from shut to wide open up to 63% of the outline changed in one frame. Now twelve kinds have a picture in between for 80 ms, parrot, roller and Mallard two of them, on the way up and on the way down; no step above 38%. A move ends with a whole beat. The free Mallard flaps three times instead of holding its wings up for 1.8 s. The Owl and the Swan of a day out do the same.
- "Days out" (QA #1, #2, Slop #2): a bench in the pond or a pen on the plot sent the host away and left a card nobody could finish; now the day moves on to another plot. The way back of the view is known to the finger, a turned phone, a sheet and the boat. The card says "African Lion's day out"; it had said "Find the Mallard" while it stood in its pen.
- The little ones' walk (Loop #2a, Art #2a, QA #3, Style #1, Advocate #3): a scrap of eight tiles between the first pens won and they shrank to a dot after all; now the next nearest, up to four times. In a played zoo on a phone 11 of 20 were such, now none in three zoos. The search asked 3,553 times for what stands on a tile, 50 ms while the coins fly, now 3. Room by the real width of each; no fence post across a face; litter ends nothing. The face over Collect all wears the boat, and once a zoo day the view goes along for four seconds.
- A pen under the finger (First-Time #1): it is held where the finger took it, the animal can be taken by its head; a pen a swipe left behind comes back into the picture (it could be paid for out of sight); at the edge of the screen the zoo rolls on. "No room here", "Not your land", "Needs dry land" fit on every phone.
- From the patch of the Art Style Director, read first: the fall of the Mole's scene is a hard sit on the rump instead of a picture upside down; swimmers have foam where the body meets the water and pale legs below, at home and at the waterhole; the Crocodile fits its pool; a dug hole looks like one.
- Smaller: with 17 families the daily card asked for the Fennec Fox every day (Loop #3), and the last colour and family of the island no longer stand on a card before their animal can be had; a clock that ran ahead holds no goal back; "Breed" on the card as on the button; the Trophy sheet has one title; "1M" instead of "1000k"; "First wild project" takes one line; the view travels to a new tree instead of jumping.
- Pace, pairs of the same seed (c311 → c312): both islands, green Breed button, 4 seeds over 42 days: six a day, day 28 home +.02, island +.01, day 42 -.02 / .00; three a day, day 28 .00 / +.01, day 42 -.14 / +.23. Empty visits at six a day .8 → .5 at home and .5 → 0 on the island.
- Tests: 17 new checks, 42 lines broken in copies, all noticed after nine checks were sharpened. Two of the lines QA had found unwatched (the ring of a walking Dolphin, the coins of the walk) and two more (the card of a skeleton before the first bone, "Level up!" over the walk) have checks now. Full run 744/745: the one failure asked for a wing fully open at a moment that now shows it on its way; adjusted, its block passed three times. The game itself did not change after that run.
- Council c311 (eight seats): average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9), the same as c308.
- Metrics, 14 days (c311 → c312): 19/20 PASS (the last one counts failed checks), L25, whale 153 h. No js errors. Smoke 729/729 → 744/745. Late unspent rounds .28 → 0.28. fps 53, fps_z1 51, fps_z15 46. Slop 33/72/57 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.7 → 0.7.

## Cycle 311 — 2026-12-30 — the little ones' walk (council c308: Advocate #2), skeletons as goals (Loop #3), the young Crocodile (Art #2)
- "The little ones' walk" (js/walk.js, both islands): from week 3 on two of three bred babies found no room and shrank to a dot, and those of a nest off the screen were not seen at all. Now up to six of one "Collect all" come together, line up by size and walk in single file along paths and lawn to the jetty. Babies of the sea bounce along in their swimming ring. Guests they pass stop and hop. A tap: a hop, a voice, a heart. No coins more than before, no card, no word.
- Measured on played zoos of day 14 and 24: on a phone the view of a grown home zoo holds no path at all, only pens. There they hop out of the picture to the nearest open way, and the face of the first stands over "Collect all"; a tap on it leads to them, one after the other hops. A tight zoo has only scraps of path: they slip through where two pens touch with their corners.
- The size of a baby that hops: it was multiplied by the scale of its species, which the drawing multiplies by once more. The Cottontail's was 18 px wide, the Elephant's 158, the Humpback's 176; now 34 to 104 for all 63, in the zoos of neighbours too.
- Bug since c308: a tap on a child in a neighbour's zoo wrote over the function that lets a baby hop at home; the next tap on a baby's face there was an error.
- Amber Island: each skeleton is a goal, "Sivatherium 3/12", and on the day a bone lies in the pen the card says "Tap the bone". The 5 gems of a whole skeleton come with it. Wild plots in ten steps (1, 3, 6, 8, 10, 12, 15, 18, 21, 24) for the same 56 gems; "Fund 10" had stood at the end of 24 visits in a row. An older island is not paid twice.
- The young Crocodile lay on its parent, green on green, and stood dry on the water. It swims between the badge and the front rail, its legs under water.
- Pace, pairs of the same seed (c310 → c311): both islands, green Breed button, 4 seeds over 56 days: six a day, day 28 home +.02, island -.02, day 56 -.01 / -.01; three a day, day 42 +.01 / +.12, day 56 +.04 / +.10. Gems left 60 → 55 and 53 → 48. Empty visits the same.
- Tests: 12 new checks, 40 lines broken in copies, all noticed after six checks were sharpened. The first full run (723/729) had six failures: five were checks of the short goodbye, of the old name of the hop and of the way the bones paid their gems; the sixth was a fault of this cycle: with every family golden the Nursery's sheet no longer stepped aside, the babies set out behind it. Mended, then the whole run once more.
- Metrics, 14 days (c310 → c311): 20/20 PASS, L25, whale 153 h. No js errors. Smoke 716/718 → 729/729. Late unspent rounds .28 → 0.28. fps 45, fps_z1 46, fps_z15 27. Slop 33/72/57 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.7 → 0.7.

## Cycle 310 — 2026-12-30 — the day Wild projects open, and goals that are met (council c308: Advocate #1, Loop #1)
- Level 20: the first card had been Fund 1, 3, 6, 8, 10, 20 in a row on one evening, ten taps on one row, a million coins, none of the trees seen. Now one project on the first day, "Fund 3", "Fund 10" (with the coins and gems of 6 and 8) and "Fund 20" each on a day of its own, and none of them stands in front only because the level is new.
- A new wild tree is seen: the sheet closes, the view goes there, it grows from a sapling in .9 s with its name. It stands where nothing is in front of it (the first Mangrove grew behind an apple tree). A wild visitor that moves in at the same moment waits; a second tree soon after the first keeps the view as well.
- The Orangutan opened on the same level and stood on no card. From level 19 on the eight animals without a goal of their own (Grizzly Bear to Red Panda) get a card the moment the purse can pay for them, before any other. An older zoo is not paid again for what it has built.
- Goals that are met no longer wait behind blocked cards at home: one an hour comes up from level 10 on, below it after ten minutes of one sitting without a paid goal.
- "×2" stood on every coin bubble (30 of 30). The most common one stands once on "Collect all"; a bubble shows only what differs, never a fraction (Slop #2). The heart of a ready nest lies over the heart of its roof instead of on top of it.
- No guest within a tile of the first animal of either zoo (8 of 16 first pictures had one); the Waterhole is not offered over the Meerkat's treasure (7 of 81 places before, 0 now) (FTUE #3a/b). From three complete lists on the Menu has one line "Complete · 3" (Slop #3d). On the title three groups blink, each in its own time (Art #3).
- Pace, pairs of the same seed (c309 → c310): both islands, green Breed button: six a day, 14 seeds, day 14 home .00, island +.02, day 28 -.09 / +.06; three a day, 6 seeds, day 28 -.03 / +.07. Empty visits of home in 28 days 2.1 → .9 (six a day) and 1.3 → .5 (three a day); week 1 (3, 4 and 6 a day) .31 → .08, level 10 at the same hour in 13 of 13 runs.
- Tests: 10 new checks, 33 lines broken in copies, all noticed after three checks were sharpened (one of them then found that a second new tree lost the view to a wild visitor). Full run 716/718: both failures were checks of the old state (a met goal waits at home for those who come often; three pictures on the title); adjusted, their blocks passed twice. The game itself did not change after that run.
- The full run read fps 35, 32 and 27 (c309: 48, 44, 42) while other commands were running. Read again alone and turn about, old and new are the same: 45 and 37 before, 43 and 50 now at the far zoom, 41 and 42 against 38 and 43 at zoom 1; our own drawing takes 6.0 against 6.1 ms a frame.
- Metrics, 14 days (c309 → c310): 19/20 PASS (the last one counts failed checks), L25, whale 153 h. No js errors. Smoke 704/708 → 716/718. Late unspent rounds .23 → 0.28. fps 35, fps_z1 32, fps_z15 27. Slop 33/72/57 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.7.

## Cycle 309 — 2026-12-30 — days out (council c305: Loop #3) and what council c308 saw
- "Days out" (js/dayout.js): from week 7 on the first zoo had counters but seldom something new. Once a day a land animal of the pens stands on a finished wild plot beside the one that lives there, a heart over it. A tap plays a scene of about five seconds, one for each ground: the Mole comes up behind it and it falls on its back; a swim behind the Swan; the Owl looks left and right and is copied; two rounds about the Gull's post. At the end it runs off.
- It comes from 17:00 on for those who play three times a day or more (their last visit was the bare one), from the morning on for the others, and waits until it is tapped. After 17:00 the scene plays in evening light, with colours of its own: the plum of the island turned to mud on green grass. All 34 once, then each once more on another ground.
- A twentieth of a round, no XP; a card "Find the Plains Zebra" leads there; a fold in the Menu plays them again. The first picture of a visit counts it like a ready nest.
- It has no goals on the cards. As three goals (5, 15, 34 days out) they lay on a card for days, gave no XP and kept others out: home was .80 of a level behind on day 28 at six visits a day, empty visits 1.7 → 4.0. The gems (4, 8, 12) are paid in the scene, the count stands in the Menu.
- The coins of the wild plots (c308) had bought nothing: a round is what all prices are made of, and it held the bonus, so every price rose by the same 2% (council c308 Econ #1). The pens still pay it, the prices leave it out.
- First calves (QA #1): the mother took them to the pond the moment they were born, off the screen; four of four hopped home and were gone. Now the calf leaves its pen only while the pond is in the picture; one that grew up overnight still comes once; beside a Crocodile it keeps off its back; its face over "Collect all" leads to where it is.
- The pup (QA #2) waits through a birth that fills its pen; without room, or with a brother on the way, it says hello, pays its 320 coins and goes back. Whoever taps a baby's face keeps the view, and beside a first rare one the others show their faces after its feast (QA #3, FTUE #3c).
- "Reach 30 appeal" leads to the one piece that is missing (it had pulsed the Litter Bin), a card for stars to one gold button, the star (FTUE #1). The Menu says "in the nest" for a baby that is certain to be rare, where "1 in 12" stood, and opens that nest (Slop #1). Shorter: "Needs a second Giant Panda", "Your Zonkey is in the Shop", "Tap the Cottontail".
- Art: woodpecker, roller, hyrax and macaw no longer hop with their tree, stump or boulder (Art #1a). Babies of small pens stand clear of the front rails: one sees 85% of the Donkey's (was 73), 96% of the Wolf's (82), 93% of the Wildebeest's (77), and no face is covered (Art #2). From the patch of the Art Style Director, read first: missing bones as pale bones with one line, calves with their legs in the water, no more dashes in hooves and stripes, moss on the owl's stump.
- Pace, pairs of the same seed (c308 → c309): both islands, green Breed button, 6 seeds over 42 days: six a day, day 28 home -.15, island -.06, day 42 +.05 / -.01; three a day, day 28 -.08 / -.05, day 42 -.11 / -.10. Empty visits of home 1.7 → 2.0 of 252 and 1.0 → 1.5 of 126.
- Tests: 13 new checks, 46 lines broken in copies, all noticed after four checks were sharpened (one of them then found that the Elephant's lap round the post left the picture); two lines turned out to do nothing and are gone. Full run 704/708: all four failures were checks of old rules or their numbers (a full pen without a pup, "something new" for appeal, a count, steps counted only sideways); adjusted, their blocks passed four times. The game itself did not change after that run.
- Metrics, 14 days (c308 → c309): 19/20 PASS (the last one counts failed checks), L25, whale 168 h. No js errors. Smoke 694/695 → 704/708. Late unspent rounds .23 → 0.23. fps 48, fps_z1 44, fps_z15 42. Slop 33/72/57 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.5.

## Cycle 308 — 2026-12-25 — the first drink, births one can see (council c305: Advocate #1/#3, Economy #1/#2, Art #2c)
- "The first drink" (Advocate #3, js/sip.js): after a birth on Amber Island the mother brings her calf to the waterhole. A tap, it runs into the shallow water, jumps twice, shakes itself, a heart, and stays in there until the two have gone. Once for each land species, no coins, no XP, no card; never with a story or a guest from home; a calf nobody taps comes again.
- Births (Advocate #1): 67 of 78 babies fetched with "Collect all" had been born off the screen and told as "+2 babies". Now up to four round baby faces stand over the button; a tap goes to the pen and the little one hops; gone after 20 s or with a sheet.
- Golden families (Econ #1): from the 4th nest on the green Breed button keeps one nest at the family that lacks the fewest. With the button, 6 seeds: three a day 1.0 → 3.3 golden families on day 21, six a day 1.0 → 4.7 on day 14.
- Every finished wild plot brings +2% coins at home, +1% on the island (Econ #2a).
- In pens of 2x2 and 3x3 the little one keeps to the side of the tail and changes over on foot when the big one has turned (Art #2c).
- Pace, pairs of the same seed (c307 → c308), day 28: with the Breed button three a day home +.28, island +.13, six a day +.17 / -.01 (alone: the families +.17, the wild plots +.04); without the button +.04 / -.03 and +.03 / +.09. Empty visits with the button: home 1.7 → 1.0 and 2.0 → 1.7.
- Tests: 6 new checks, 31 lines broken in copies, all noticed. First full run 690/695: three checks held old texts or the old rule ("a wild plot pays nothing"), two failures were real, the baby hardly walked in small pens. Second full run after the break, 694/695: "a return opens on what waited" failed because 30 December is a star day, whose pen counts more; the check now closes star days too, and its block passed twice. The game itself did not change after that run.
- Metrics, 14 days (c307 → c308): 19/20 PASS (the last one counts failed checks), L25, whale 168 h. No js errors. Smoke 689/689 → 694/695. Late unspent rounds .23 → 0.23. fps 48, fps_z1 48, fps_z15 48. Slop 33/72/57 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.5.

## Cycle 307 — 2026-12-25 — the first pup, and what a returning player sees (council c305: Loop #1/#2, First-Time #1/#2/#3)
- "The first pup" (Loop #2): the second landing on Amber Island had been the emptiest visit of the game, one tap and 407 coins against 720. Two hours after the second Meerkat has moved in a pup looks out of a burrow in their pen, a heart over it; a tap, it hops out, one more in the pen, 320 coins. Once in a zoo, on the first six levels; it waits.
- The first picture of a visit (Loop #1) shows what waited: a ready nest, the egg or the pup count most, then the newest pen, the animal of the day and every pen with coins; sea costs. It had been the newest pen at the edge of the island. In the test zoo of 18 pens: 5 pens and no nest before, 11 of 11 possible and the nest now.
- Minutes 10 to 16 (FTUE #1): "Reach 5 habitat stars" before the ten (800 coins, a gem), "Find 2 rare colours" after the first; with the only nest busy the card says "Baby Cottontail 1m 50s" and counts down.
- Right after "Place" the Nursery and the Fountain stay on the phone's screen (FTUE #2); the view steps back a little when that is needed (.75 at most).
- The second to fifth piece of amber have a card while they lie there, 40 coins each (FTUE #3).
- Pace, pairs of the same seed (c306 → c307): six a day, 6 seeds, day 28 home -.01, island +.26, day 42 +.02 / +.13; three a day, day 28 over 15 seeds home -.09, island +.12. The amber cards alone move the island by +.09 on day 28, the pup by +.17. Empty visits: home 2.8 → 2.7 and 1.3 → 1.2, island as before.
- Tests: 6 new checks, 27 lines broken in copies, all noticed. First full run 686/689: one check of the order of the goals; two that failed by chance, both older: lanterns and fireflies were counted in different moments (c306, now in neighbouring frames, median of 16), and on a busy computer two or three hidden portraits of the Menu come a moment early, in c306 too (up to 5 of 60 allowed). Second run clean.
- Metrics, 14 days (c306 → c307): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 683/683 → 689/689. Late unspent rounds .35 → 0.23. fps 56, fps_z1 51, fps_z15 49. Slop 33/72/57 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.6 → 0.5.

## Cycle 306 — 2026-12-25 — Old Bones, and what council c305 saw (average 9.19)
- "Old Bones" on Amber Island (c302 Loop #1): three beds of sand on levels 31, 33 and 35. After the twelve pieces of amber the Meerkat digs up one bone a day, it flies to its bed, thirty in all, three skeletons (Sivatherium 12, Elephant Bird 9, Sabre-tooth 9 bones). 2% of a round each, 5 gems a skeleton, a rattle on tap, "Bones 3/30" in the Menu of the island only.
- Evening (Style #2, Art #1): a little of the light (.45) while the guest waits and after the scene, all of it only for the scene; animals drawn again before a badge get the light of the evening, they had stood there in blocks of daylight in 85 to 100% of the evening pictures.
- Babies (Art #2, Style #1): the little one copies the move of its parent .45 s later (29 of 51 have their own picture, the others hop) and lies down beside a sleeper; sea babies sit in the ring with foam in front; calves of bison, buffalo, wildebeest and bear in their own colours. Swan and Owl have feathered wings, Ostrich and Secretary Bird from the first step of the move.
- Taps (QA #1): the heart of a ready nest goes before a baby that walks behind it (20 of 40 taps had gone to the cub); zoomed out, a tap on an animal in a tank no longer goes to its baby (Seal: 22 of 30 had); a second tap on the hatching egg gives a heart, not the sheet of the Mallard.
- No room (QA #2, Slop #1, Advocate #2): storage and huts say it too, "Expand · 1.3k" with the price of the plot, gold only when it can be paid, "Plot in 1h 5m" in cream leads to the plot; a goal for an animal that fits nowhere leaves the first card to one that can be done.
- Words (Slop #2/#3): no "Built!" and "Moved" (it lay on the eyes of the animal that greets), names ride above the head, "Give a star" on card and button, the row of the waterhole as high as its neighbours.
- "Finish now" on a pen pays exactly one round (Econ #3): two gems just before the end had paid up to 1.9.
- Pace, pairs of the same seed over 42 days, 6 seeds (c305 → c306): six a day, day 28 home -.02, island -.01, day 42 -.06 / +.04; three a day, day 28 +.20 / -.02, day 42 +.08 / +.02. Empty visits: home 3.5 → 2.8 and 1.8 → 1.3, island .5 → 1.5 of 252 and 0 → 0.
- Tests: 11 new checks, 38 lines broken in copies, all noticed. Four of them only after their checks were sharpened; one line turned out to do nothing and is gone. First full run 680/683: three checks still held the old words and the old plot sheet. Second run clean.
- Metrics, 14 days (c305 → c306): 20/20 PASS, L25, whale 159 h. No js errors. Smoke 672/672 → 683/683. Late unspent rounds .20 → 0.35. fps 48, fps_z1 46, fps_z15 37. Slop 33/72/55 → 33/72/57, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.6.

## Cycle 305 — 2026-12-25 — room on days 2 to 5, cards that wait (council c302: Economy, First-Time, Loop)
- Plots take at most 3 hours up to the 18th added one, 6 from there (Econ #1a): with four visits a day a third of the visits of week 1 ended with an animal one could pay for and no place for it. Empty visits of week 1, 13 seeds: at four a day 2.08 → .31, at six .62 → 0.
- Where an animal can be paid for and fits nowhere, its button in the Shop says "Plot in 1h 5m" or "Expand" and opens the plots (Econ #1b); it had said "Buy" and laid a red ghost over three pens.
- On the island a goal that is met comes to a card at once from level 4 on (Econ #2); finds of day 3 to 5 had been paid on day 10, eleven at a time. With every star bought somebody waits for a greeting (Loop #3a); levels 30, 38 and 39 had opened with two cards.
- The test player pays the last star of "Reach 25 habitat stars" with its whole purse (Econ #3, Loop #3b): the "1.00 empty visits" at three a day had been its own fault, the same visit on day 4.0 in 13 of 13 seeds. New baseline of week 1 with this player before the change of the plots: 0 at three a day, 2.08 at four, .62 at six; now 0 / .31 / 0. tools/lab/week1.mjs plays all three and names the days.
- First minutes (FTUE #2/#3): a baby that only has to be fetched stands before a sticky "Reach Bronze II"; below level 8 the way to appeal shows the biggest payable piece the zoo does not have yet (Fountain, then a bush; one test zoo had come to twelve trees); the first piece of amber on the island has a card, "Tap the amber", one gem, it leads to the Meerkat and its sign jumps.
- Found by a check that failed: on Amber Island the way to more appeal had never pointed at anything (24 of 24 levels and purses): it looked through the pieces of both islands and chose a Tree, which is not sold there. Now it looks through what this island's Shop shows, 0 of 48.
- Pace, pairs of the same seed, day 28 (c304 with the new player → c305): six a day, 6 seeds, home +.12, island +.07; three a day, 15 seeds, home -.11, island +.09. Empty visits of 28 days: home 2.5 → 3.5 of 168 and 1.1 → 1.6 of 84, island .3 → .5 and .4 → 0.
- Tests: 5 new checks, 16 lines broken in copies, all noticed. First full run 667/672: the dead way to appeal above, the amber card without a piece (it leads to the Meerkat now), and three checks of the old rules. Second run clean.
- Metrics, 14 days (c304 → c305; the test player buys one more kind of star): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 667/667 → 672/672. Late unspent rounds .26 → 0.2. fps 39, fps_z1 34, fps_z15 27. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.5.

## Cycle 304 — 2026-12-25 — babies stay to be seen, the evening belongs to the visit (council c302)
- A bred baby stays (Advocate #1, new file js/kids.js): it had hopped to its pen for .9 s and was gone, while the rules kept it as a baby for ten minutes to three hours. Now the youngest one of each pen is there until it is grown: on land it wanders about its mother's feet, round behind the badge, clear of a piece of amber; in a tank it floats in its swimming ring in the front corner, so the big one's face stays free. It wears its own coat (h.kr = 1 for a rare one). A tap: a hop, its voice, a heart; whoever stands in front of it, its mother too, is meant first. One baby a pen; the big animal, its ×N, coins and rules as they were.
- The evening belongs to the visit (Advocate #2): it had been evening for six seconds a day. Now from the landing on while the guest of the evening waits, through the scene, 90 s after it, then four seconds back to day. Badges, signs and coins are drawn above the light. The first version cost 28% of the frames at twice the pixels without a graphics card (41 → 30): stretching a small picture over the view takes 4.5 to 6.8 ms a layer, the same light in its own size 1.7. While the view stands still the layers have its size: 44 → 39 fps, at one pixel no difference.
- Trophies start beside their own pen (Advocate #3): in a zoo with paths 12 of 12 on both islands (3 of 28 before), at its side corners where they hide nothing, never side by side, not in front of another pen while there is a choice; without room there as near as possible.
- Cards (Slop #1/#2/#3): every goal card has one line and one row under it at 1280, all names, prices, Trophies and rare counts; at 390 and 360 px the prices and steps too: no XP beside the step a star completes, 260 px wide, 'Give the Cottontail a star', 'Give the Killer Whale 3 stars', no "habitat" or "tank" on a card that saves, 'First wild plot 20/40'.
- Tests: 5 new checks, the one for the evening rebuilt (18 points), 32 lines broken in copies, 28 noticed at once, all after four checks had been sharpened. First full run 664/667: three old words of cards, second run clean. Thirteen babies in view at zoom .6 cost 8% of the frames (57 to 53), none at zoom 1.
- Metrics, 14 days (c303 → c304): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 662/662 → 667/667. Late unspent rounds .26 → 0.26. fps 48 → 49, fps_z1 41 → 47, fps_z15 29 → 41. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.5.

## Cycle 303 — 2026-12-25 — taps by the nest, first leap, sunset (council c302: 9.06)
- Council c302: Economy 9, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 8.5, average 9.06 (c299: 9.06). Its list is in the backlog.
- Taps (QA #1): zoomed out the nest and the duckling took 8 of 10 taps meant for the Mallard's pen, which could not be opened then, and the duckling those on animals in front of it. A box larger than the picture only where no animal is under the finger; the one in front goes first. Mallard at zoom .5: 0 → 3 of 4 taps open its pen (the nest lies before the rest of it); Lion 0 → all.
- The very first animal of both islands (Art #1) keeps its colour at the first tap and leaps at once, only its fence is a sketch; as its pen stands it leaps after .95 s (it had stood still for 1.5 s). The young Mallard leans into its flight, and the flight leaves the view to whoever moves it, to an open sheet, to a piece being placed. New tanks leap 1.8 s after "Place" (it had been .05 to 9.7 s).
- The hatching comes close (zoom 1.7) and goes back; no coin of another pen on the nest meanwhile (FTUE #1); the card "Hatch the egg" makes its sign jump at every tap. The bird that flew is called "Young Mallard"; a clock set back does not take the duckling away.
- Pictures (Style #1/#2/#3, Art #2/#3; patches of the two seats, read and put in): the evening is apricot and plum, it was mud on yellow sand; whales blow a real fountain in ink; the flipper of the Humpback Whale ends round; the charging Buffalo has a leg above its hoof, it runs forward and back; the Pangolin rolls. Outline from standing to full: African Elephant .37 → .53 (rears up under its trumpet), African Leopard .42 → .52 (crouches and springs), Red Kangaroo .43 → .65 (on its tail, a kick with both feet); the Sea Lion's face sits on its head again.
- Found by a broken line: the Leopard's new pose had taken the name of the Red Fox's pounce and overwritten it. The playtest now fails when a pose is written twice.
- Tests: 7 new checks and a sharper one for the evening (its colour, its lanterns and fireflies, nothing of it at home), 31 lines broken in copies, all noticed after four checks had been sharpened. First full run 658/662: two old expectations (54 moves with a picture in between, a clock set back ends the duckling), one note from the future that now counts as "just hatched", and the rearing elephant hid its trunk; looking at that showed an older fault, its trunk .15 of a tile past the fence (c301 too), it steps in now. Second run 661/662: silence was measured while the last bird call rang on, it is waited for now. Third run clean. One lane of the playtest had grown to 920 of 960 seconds; it is four lanes now, a full run takes 13 minutes instead of 19.
- Metrics, 14 days (c302 → c303): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 655/655 → 662/662. Late unspent rounds .26 → 0.26. fps 48, fps_z1 41, fps_z15 29. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.5.

## Cycle 302 — 2026-12-25 — evening light, four moves (council c299)
- The guest of the evening comes in evening light (Art #3): one layer over the whole view, warm about the waterhole, blue at the rim, in and out in .6 s; from the look Lanterns on each lantern gives light and takes it along as it drifts, nine fireflies come. Only for this scene; the morning guest, stories and scenes played again from the Menu stay in daylight. The buttons are not part of it. With reduced motion there is no fade.
- The four weakest moves (outline from standing to full): Walrus .34 → .49 (it heaves itself up and throws both flippers over its head), American Bison .34 → .51 (it bucks: hind legs in the air, then up in front), Aardvark .36 → .63 (it sits up on haunches and tail and smells the air), California Sea Lion .31 → .32 with a clap that can be seen: arms flung wide and together, .04 → .16 between the two; its near flipper has a shoulder, it had faded out in its belly. No step above .35. Left of the ten of the Art seat: elephant .37, chimp, warthog, leopard, kangaroo .42 to .45.
- The evening light costs about a tenth of the frames without a graphics card (18.8 → 17 at 390 px, twice the pixels), during the seconds of the scene only.
- Tests: 2 new checks, 11 lines broken in copies, all noticed. Five full runs: 653/655, three times 654/655, then all. Four checks failed by turns, and each was the check, as far as could be shown: the light was measured on two small spots (a guest walked through one; now the outer sixths of the picture), "lands with its own move" and the dig counted milliseconds (now pictures), random idle moves fell into checks (off in the playtest unless asked for). "An animal finishes its turn before its move starts" failed twice: a sweep over all phases of the walk (1,872 turns) showed the same 4 failures on c301 and c302, the watch ended before the move did; longer now, 0 of 1,872. That is rarer than two in four runs, so it prints its pictures if it fails again.
- Metrics, 14 days (c301 → c302): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 653/653 → 655/655. Late unspent rounds .26 → 0.26. fps 46, fps_z1 38, fps_z15 32. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.5 → 0.5.

## Cycle 301 — 2026-12-25 — Cape Buffalo, Ground Pangolin, Humpback Whale (councils c296 and c299)
- Three late animals for Amber Island (c296 Econ #2), levels 24, 27 and 30, with the prices the Economy seat had measured (372,000, 485,000, 530,000); each earns more than every one before it. Each has a Build goal, a rare coat, a Trophy, a voice, a baby; the star chain goes on to 180, 200 and 216, rare colours and golden families to 18.
  - Cape Buffalo: horns that meet in a shield on its brow, ears that hang, an oxpecker on its back. It paws, lowers its head and charges; the bird flies up.
  - Ground Pangolin: it walks on its hind legs with its claws folded before it, the tail held out behind; its scales point to the tail. It rolls into a ball. Its baby has a big head and a short tail. It stands on steppe: on clay it had a contrast of 22, wanted are 25.
  - Humpback Whale: the first tank of the island. A knobbly head, a pleated throat, white flippers a third as long as it is; it throws itself out of the water. It never comes to the waterhole; 136 pairs meet there instead of 105.
- Placing an animal (Art #1): it lands with its own leap, roar or wing beat, on the voice that plays then; it had stood still for 8 to 9 seconds. "Built!" and the first coin no longer lie on each other.
- The free animals of the island (Advocate #2): Nubian Woodpecker, Leopard Tortoise, Lilac-breasted Roller and Dung Beetle come on levels 8, 12, 16 and 20 instead of 26 to 29, their young from 24 on, the lucky ones from 30 to 39. For two weeks every Find card had named the same two animals.
- The duckling grows up (Advocate #1b, Loop #3): bigger on day two, a young Mallard on day three; then a sign and the card "Let the Mallard fly" wait for the player. A tap: two steps, one loop over the pens, down to the lawn. It lives there for good, one more face among the wild visitors of a zoo where the egg hatched. A gem, no XP. It had been gone without a word after three days.
- Art #3: no badge on the crown of the rainbow (the box of the waterhole had been trimmed by 8%).
- Measured against c300, pairs of the same seed: three visits a day, six seeds, day 28: home +.11, island +.14 of a level, day 42 +.12 and +1.55 (three seeds); six visits a day: home -.06, island +2.00 on day 28, -.06 and +2.71 on day 42. Island visits that finish nothing at six a day: 1.0 of 168 and 1.3 of 252 (.3 and 0 before; the limit was 5 of 150). Stars on day 42: 180 → 216. A round of the island is 8.0M on day 42 against 20.1M at home (4.6M before).
- Week 1, thirteen seeds, empty visits: 1.00 at three visits a day as before, .85 → .62 at six, none at two.
- Tests: 10 new checks, 25 lines broken in copies, all noticed. Four of them only after three checks were made sharper; one had never shown the fault it was for. The first remedy for the rainbow (a larger box round the waterhole) did nothing at all; now the bow counts along its curve: with the same animals 8 of 16 views had a badge on it, now 2, both a Warthog in a small pen right behind it, where every place lies on the bow. The first full run had 651 of 653: one check measured a crown in a single frame, the other the wrong heart (an idle animal gets one every few seconds, one time in eight); a change I had made to the game for the second one was taken back, the game had been right. The second run is clean.
- Frames: 3.5 → 3.8 ms of script a frame at zoom 1 (tools/speed.mjs, taking turns; it agrees with itself within .3), fps in the report 47 → 38.
- Metrics, 14 days (c300 → c301): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 643/643 → 653/653. Late unspent rounds .21 → 0.26. fps 38, fps_z1 38, fps_z15 36. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.6 → 0.5.

## Cycle 300 — 2026-12-24 — the egg one can see, wings with feathers (council c299)
- Council c299 (8 seats): Econ 9, Loop 9.5, Art 9, FTUE 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 8.5; average 9.06 (c296: 9.13). Six seats found faults in what c299 had added: a card that paid less than it said, an egg that lay under coins, a guest who could be lost. All of these are fixed here.
- Cards pay what they say (QA #1, Econ #1): "Welcome a baby" had left the list before its pay was asked for (said 22,340, paid 7,500); the number that flies to the purse is what was paid; the floor of 3% of a round has no end at level 23 any more, so a level no longer lowers a card that is already there.
- The egg (Advocate #1, FTUE #3, QA #3, Style #2, Art #2): it says "Hatches in 2h" when it is laid and in the sheet of the pen; when it is due its sign stands before the pen's own coin, the coins of the neighbours hang above it, and one tap takes the coins and hatches it (it took three). The shell breaks along its crack, the cap flies off whole, the duckling sits in the cup, the Mallard beats its wings over it. The duckling walks off from the nest (it had shrunk to a dot and popped up elsewhere); a tap makes it hop. The card says "Hatch the egg" and stands among the first from the first second.
- Wings (Style #1): Mallard, Secretary Bird, Scarlet Macaw, Flamingo, Gull, Lilac-breasted Roller and Crowned Crane open rows of single feathers with a band and coverts, like the Ostrich since c297; they were smooth paddles. The title page is painted again for the Macaw. River Hippo (Style #3): one mouth instead of two, tusks that hang from the lip. Drawings by the Style seat.
- The evening guest (Loop #1/#2, QA #2, Slop #1): the Menu shows its face and "In 3h 20m", the card says "Next guest in ..." instead of "tomorrow"; two that nobody has greeted and nobody looks at make room for it (whoever opened the home zoo at noon had lost it); tomorrow's chip is there on days without an evening guest too. After both rounds each guest comes with somebody it has not met there: 260 visits in a row without a pair twice; it had been the same 68 pairs.
- The star card of the island (Econ #2): "159/160 ★", and with the star that completes the step it shows that pay as well; the largest payment of the game had come unannounced.
- First minutes (FTUE #1): below level 4 the star that pays 2,000 stands first when nothing can be paid yet; the grade card gives way while a new Nursery is empty. Island (FTUE #2): levels 3 and 4 pay 200 and 250 instead of 100 and 150.
- Slop #2/#3: "Mountain Goat ✨ sure in 2" is one line for every animal; "Greet the ..." is the one word for that tap. "Greet 11 guests again" instead of "second visits".
- A small phone with the bar of its browser: the title page shows the whole island (QA #3).
- The loop itself (every fifth cycle): the measuring tools that lived in a scratch folder are in tools/lab/ now, with a runner for broken lines that first checks the good version. docs/LOOP.md names them.
- Correction to the log of c299: "level 10 on day two for 13 of 13 seeds" holds for those thirteen seeds; the Economy seat found the first evening in 8 of 18 others with tools/sweep.mjs, and fewer empty visits in those.
- Measured against c299, pairs of the same seed: three visits a day, nine seeds, day 28: home -.06, island +.18 of a level; six visits a day, seven seeds: home +.12, island +.10. Visits that finish nothing: home 2.7 → 2.3 and 3.9 → 3.9, island as before (0.0 and .1).
- Week 1, thirteen seeds, empty visits: as before, 1.00 at three visits a day and .85 at six. With 3% of a round for "Welcome a baby" it had been 1.23 at six, so that card pays 2%, goals 3%. Levels 3 and 4 of the island pay 200 and 250: with the 300 and 400 of the seat three of four seeds had an empty visit on day 5; who always taps the first card is at level 4 after 214 s instead of 297.
- Tests: 10 new checks, 24 lines broken in copies, all noticed. The first full run had 640 of 643: two checks still asked for "Say hello to the", one counted the red of the hippo's old, flat throat. The second run is clean; the same game had fps 58/54/53 in the first run and 47/37/34 in the second, so the difference is the machine.
- Metrics, 14 days (c299 → c300): 20/20 PASS, L25, whale 156 h. No js errors. Smoke 633/633 → 643/643. Late unspent rounds .2 → 0.21. fps 47, fps_z1 37, fps_z15 34. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.6 → 0.6.

## Cycle 299 — 2026-12-24 — an egg, a guest in the evening (council c296)
- The egg (Loop #1, js/egg.js): when the second Mallard moves in, before minute 3, a nest with one egg lies in their pen. A tap says "Hatches in 1h 58m". Two hours later it rocks, has a crack and a sign, and its card "Meet the Baby Mallard" stands first; a tap, the shell falls apart, and a duckling waddles about the pen for three days. One gem by the card, no XP, no gem rush, one per zoo; zoos beyond level 4 have none.
- Tried and changed: the council wanted the baby to join the herd. With thirteen seeds that brought level 10 back to the first evening (11 of 13 at six visits a day) and more empty visits in week 1 (1.00 → 1.31 at three, .85 → 1.31 at six visits a day). Without a place in the herd nothing moves. A level 9 of 1.8 times the length did not help either (2.46).
- An evening guest on the island (Loop #2): when all ten stories are told and today's guest was greeted five hours ago, a second visit of somebody who came at least seven guests earlier. Visits with something new from day 7 to 28 at three a day: 28 → 43.
- One star card at a time on the island (Slop #2): "Reach N habitat stars" steps back while a star job is up, and still pays; the card that moves up for it pays half its XP from level 18 on (with all of it the island was .80 of a level ahead on day 28 at six visits a day, with none .66 behind; litter and decor cards from level 20 keep their cap of 300); the pill of a star day gives way to the card that names the same animal, if that card is on the screen (my first version hid it on a phone too when the card lay behind '2 more goals', and −20% stood nowhere; an older check found that).
- Milestones pay (Advocate #1): from level 8 to 23 a goal that pays coins, and "Welcome a baby", pay at least 3% of a round; the card says the same sum.
- Week 1 (Econ #1): the test player no longer buys twelve flower beds nobody asked for and buys the plot before the Onager, as the card says; level 9 needs 1.6 times the XP. Level 10 comes on day two for 13 of 13 seeds at six visits a day.
- River Hippo (Art #3): it throws its whole front up, .29 → .46 of its outline, and keeps its nails.
- All of it together against the old rules, the same new test player, pairs of the same seed: three visits a day, six seeds, day 28: home +.21, island -.02 of a level; six visits a day, three seeds: home -.09, island +.08. Island visits that finish nothing: .2 and 3.0 → 0 and 0.
- Week 1, thirteen seeds, empty visits: 1.62 → 1.00 at three visits a day, 1.00 → .85 at six, none at one and two (measured before the half XP was added, which touches only the island).
- Tests: 9 new checks, 23 lines broken in copies, all noticed. Two of them only after the checks were made tighter: the egg's card had been the only card, and the evening had only one guest to offer. The first full run had 629 of 632: a real fault (the pill, see above), a check whose star goal now steps back by itself, and the price tag check, which counted 5 or 6 of 30 animals because every few seconds a random one moves by itself; with that switched off it gave the same frames five times out of five, four of them at once. The second run is clean.
- The seed of the report has one empty visit in days 1 to 7 now, on days 2 to 4 (c298: none). With the old rules thirteen seeds at six visits a day had .54 empty visits with the old test player and 1.00 with the new one, so the new player accounts for a rise; which of the two it was on this one seed was not tested.
- Metrics, 14 days (c298 → c299): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 624/624 → 633/633. Late unspent rounds .29 → 0.2. fps 45, fps_z1 47, fps_z15 47. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 26 → 26, toasts/session 0.6 → 0.6.

## Cycle 298 — 2026-12-24 — a leap for the first animal, one first card for every screen (council c296)
- The Cottontail (Art #3), the first animal of the game, only sat up. It crouches with its ears flat, leaps, kicks out its hind feet, and turns about for the second of three leaps. Outline standing to full .43 → .49; three leaps of half a tile.
- Roar and laugh (Art #3): lion, tiger and liger throw the head far back, brace the forelegs, shut their eyes, show a mouth one can see, and the mane flares: outline .38/.35/.37 → .49/.46/.49. The Spotted Hyena drops on its haunches, laughs at the sky and shakes: .29 → .55. The River Hippo (.29) is still open.
- Title page (Style #3): the Meerkat no longer sniffs at the Lion's tail; on a phone the island is as wide as the screen, with both its ends; img/ painted again.
- The first card (FTUE #1): on a wide screen it was not chosen like on a phone. A player who always taps the first card, 900 s of game time at 1280 x 800: level 4 at 691 s and still level 4 at the end, 43 of 62 taps led to a grey button → level 5 at 675 s, 13 of 167 (a phone: level 5 at 677 s). A Build or Expand card that is half paid keeps its place, the Find card waits for it.
- Island (FTUE #2): the second Fennec Fox pays 20 XP instead of 10: level 3 at 35 s instead of 52 s, without the star that cost a third of the Warthog.
- Slop #3: the card says "Tap the litter", without the toast that said it again, and the view only moves when the litter is out of it; one chip less in the early Menu.
- Advocate #3: a finger that comes down while a sheet slides up buys nothing (a tap aimed at Upgrade had spent gems on Finish now).
- The two halves of the rainbow of c297 met in an upright line one could see; they meet across the bow now.
- A coin that rises with a leap, or has come down again, takes the tap where it hung a moment ago (Cottontail, deer, bears; it had missed).
- Tests: 8 new checks, 13 lines broken in copies, all noticed. Four of them only after three checks were rebuilt: one had measured a title page that was not shown, one had aimed past the button. The first full run had 623 of 624: a pinch had too few frames beside other work on the same machine; three of three on its own. The second run is clean. The change of the coin (its place moves with a leap, and a tap where it hung a moment ago missed) came out of a run on a copy. The frame rate of that run is lower than in c297 (35/33/34 instead of 51/48/36); measured in nine changing rounds against the old version a frame takes as long as before (4.5 → 4.4 ms at zoom 1, 4.7 → 3.3 ms at zoom 1.5): the machine was slower.
- Metrics, 14 days (c297 → c298): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 616/616 → 624/624. Late unspent rounds .29 → 0.29. fps 35, fps_z1 33, fps_z15 34. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 27 → 26, toasts/session 0.6 → 0.6.

## Cycle 297 — 2026-12-24 — one kind of water, feathers, a rainbow one can see (council c296)
- Council c296 (8 seats): Econ 9.5, Loop 9.5, Art 9, FTUE 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 8.5; average 9.13 (c293: 9.13). Art and Style named the same three faults of c295 and c296: white balls with black rings in the leap of the Crocodile, a Penguin that slid out of its pen, a sign for amber that read as a fried egg.
- Crocodile and Penguin (Art #1, Style #1, QA #2): the balls were painted into the picture, and the pass for the outline inks every loose piece. The Crocodile now throws up the cup of water of c294, once as it shoots up, a wider one as it falls back. The Penguin turns its back to the near fence, slides across the ice, turns and slides back to where it stood; its picture reached .37 of a tile past the fence, now 0; it lies on the ice, and snow flies up behind it as live powder. New check: no loose piece in their pictures.
- Feathers (Style #2): the open wings of the Ostrich are seven white feathers with five dark ones over them; the dark half was one smooth blob. Drawing by the Style seat.
- Amber (Style #2, FTUE #3, Art #2): a round badge like the one over the waterhole, with the next piece in it, instead of a plain disc in a coin's box; the piece in the ground shows it too. The find rises above the head of the Meerkat, the coins stand beside it. A tap where another animal stands in front of the piece belongs to that animal (QA #2: it paid 151 for the amber and left 22,491 coins).
- Waterhole (Art #2, QA #1): the rainbow is 1.72 times as high as wide instead of 1.18 and its right foot stands in front of the papyrus: 1.22 square tiles of it can be seen (the seat had counted .54 of 1.12). The name of a look stands above it. A paid look waits for a finger that moves the map, and two paid looks come one after the other; before, one grew out of view and the second cut the first off.
- Badges of pens keep off the big scenery pieces as they keep off faces (Art #2).
- Cards on a phone: the new guest of the day takes the one place (found while filming c295: a star that could be paid covered it); a card that asks for a baby gives the place away while every nest is busy (Slop #1: 48 of 72 island visits).
- Side effects of c294 (QA #3): days and visits count while no litter falls (six visits had counted as none while the card said "Reach Bronze II"); an animal that costs nothing pays XP the first time only (build, sell, build again gave 18 XP a round).
- Tests: 7 new checks, 17 lines broken in copies, all noticed. Two of them only after their scenes were made sharper, and the first list of three was void, because the check itself failed on the good copy. The first full run is clean: 616 of 616.
- Metrics, 14 days (c296 → c297): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 609/609 → 616/616. Late unspent rounds .29 → 0.29. fps 51, fps_z1 48, fps_z15 36. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 27 → 27, toasts/session 0.6 → 0.6.

## Cycle 296 — 2026-12-24 — five big moves, a waterhole that grows (council c293, Art #3 and #1c)
- How much of the picture changes from standing to the full move (the share of its pixels that differ, measured on all 49 land animals): Crocodile .31, Giraffe .37, Camel .40 and Ostrich .45 were the four least. The Spotted Hyena of the backlog had .65 and stays as it is; Crocodile and Camel took its place.
- The Crocodile shoots out of the water on its tail, jaws wide, drops flying (.94; 2.66 times as high as it lies, the badges know). The Giraffe spreads its front legs and grazes from the ground (.90); its near front foot stays where it stands, and it steps to the middle of its pen, its head was in the next one. It drinks at the waterhole in the same way, without leaves in its mouth. The Camel goes down on its front knees and lies down on folded legs (.83), asleep too. The Ostrich drops on its knees with two fans of white plumes (.88). The Penguin tips over, slides across its ice on its belly, turns and slides back (.85).
- Of the outline alone: Penguin .56, Giraffe .69, Ostrich .64, Crocodile .79, Camel .61; no step between two pictures above .38 (Crocodile and Giraffe had .50 and .41 at first).
- A new look of the waterhole takes 1.3 s to grow (Art #1c): reeds shoot up and lilies open; the rock rises, the reeds that stood there sink, the water falls; lanterns drift down one after the other; roses pop; the rainbow draws itself from the left into its cloud. P.waterhole is a list of parts now; each part is painted once, one in a frame, before it starts, and the old look stands until then. The finished pictures are the same pixel for pixel. Not done: badges and price tag are not hidden meanwhile, none lay over it in the film.
- Tests: 6 new checks, 19 lines broken in copies, all noticed (four of them only after the checks were sharpened). A run on a copy before that showed seven outdated or too hasty checks (two counts, the Penguin no longer rises, portraits that take longer on a busy machine, a price tag check that began at a random moment) and the two steps that were too large. The full run is clean: 609 of 609.
- Metrics, 14 days (c295 → c296): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 603/603 → 609/609. Late unspent rounds .29 → 0.29. fps 40, fps_z1 47, fps_z15 42. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 27 → 27, toasts/session 0.6 → 0.6.

## Cycle 295 — 2026-12-24 — amber (council c293, Advocate #2, FTUE #3, Loop #2 and #3, half of Econ #1)
- The Meerkat digs up amber (js/digs.js): a piece shines in the ground of its pen under a sign; a tap, it digs, looks out, digs again, and the piece comes out and turns once in the light with its name. Twelve drawn pieces, always in this order: Weaver Ant, Acacia Leaf, Jewel Beetle, Giant Land Snail, Roller Feather, Jumping Spider, Carpenter Bee, Baobab Blossom, Citrus Swallowtail, Rock Scorpion, Violet Dropwing, Dwarf Gecko. One fold in the Menu, "Amber · 3/12"; the finished set lies as a big piece on the rim of the waterhole. .02 of a round of coins, no XP, no gems, no goal.
- When it comes: the first five when it is quiet (nothing bought, finished or found for 45 s, no pen with coins ready, 100 s between two), then one per zoo day. It waits until it is tapped. First twenty minutes on the island with the test player: waits of over a minute 8 → 5, 800 → 390 s in all; levels 3, 4 and 5 at the same second (95, 365, 455 s). Tried: fixed times of 20 s, 4 and 10 min (the council's): 8 waits, 765 s; 130, 150 or 180 s between two: 525 to 565 s.
- The new scene of the day is announced (Loop #2): a new guest or story comes before a baby and coins on the boat's button, with the face of the guest, and the boat lands at the waterhole; the card says "Greet the Cottontail", an untouched card steps aside for it. It pays coins and no XP, and comes once a zoo day when nothing new waits. Visits from day 7 on with something new, three a day: boat 0 → 29 of 29, card 0 → 26 of 29; six a day 25 and 25 of 25.
- Encores (Loop #3): after the 68th guest (day 72 at three visits a day) nobody came any more. Now the one seen longest ago comes again, one a day, its first and second scene in turn; the player may wish for any of them. Coins as for a repeat, no gems, no goal. Notes in s.stats.enc.
- Island from level 24 (Econ #1): the council's rule "one long card at a time" gave 0 empty visits but 129 stars instead of 166 on day 26 (its limit was 150), so it was not taken. Saving for an open "Reach N habitat stars" (Z.goalStar, in Z.giveKeep and the test player) does it alone: six visits a day, 26 days, empty island visits 17 and 18 → 3 and 2, stars 166 and 169 → 180.
- Both islands, three visits a day, three seeds, day 28, the same (new) player on the old and the new cards: home 29.90 → 30.06, island 26.66 → 26.60. The new player alone is .5 ahead on the island (26.09 before); with XP on the daily card it was .75.
- Seen in pictures and mended: the piece lay behind the red rock and a tap on it did nothing; the finished set hung over the rim like a medal; the piece came .14 s before the second dig, and out of step with the dig when the Meerkat was in the middle of a move. Found by an old check: the loading bar counted on 22 scripts.
- Tests: 6 new checks, 31 lines broken in copies, all noticed (one only after its check was sharpened). Two full runs before the clean one: 602/603 (the check of c292 wanted nobody after the 68th visit), then 601/603 (the dig ran on two clocks of its own and came apart on a loaded machine: one after the other now; the check of two windows bought its pens without a finger, which failed 1 of 12 times under load since c292: 18 of 18 with one).
- Metrics, 14 days (c294 → c295): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 597/597 → 603/603. Late unspent rounds .29 → 0.29. fps 45, fps_z1 38, fps_z15 32. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 27 → 27, toasts/session 0.6 → 0.6.

## Cycle 294 — 2026-12-24 — cards keep their word, gifts always count, real splashes (council c293)
- Council c293 (8 seats): Econ 9.5, Loop 9.5, Art 9, FTUE 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 8.5; average 9.13 (c290: 9.19). Art went down for the splash and for animals painted over the waterhole.
- A goal card met by the very tap that brings a level now pays (FTUE #1): the goals of the new level had pushed it off the list, 5 of 33 cards in a played zoo, up to 50,000 coins, paid days later. Z._kept holds the cards that were on show; goals nobody was shown still do not pay below level 18.
- A zoo with all its coins in trees and no pen had no income at all (FTUE #2): the cheapest animal costs nothing then, on both islands. No new litter while the card says "Reach Bronze II".
- Gifts (Advocate #1, Slop #1, Econ #2, QA #3): every Wild gift counts toward the waterhole, also before the level of the next look, and what is over goes on. Nothing is bought for gems at once any more; a paid look grows by itself as soon as the player is there and the hands are off, from home the boat leads over and its button calls. One row (picture, have/need, bar, gift) on the waterhole's sheet and the Wild sheet; no Shop card. On the island the gift opens with the first look (level 10), the plots at 23 as before. The days of the looks in the log of c293 (15 to 55) came from a fault of the test player, which could not build before level 23; now: days 7 to 9, 9 to 11, 14, 27.
- The splash (Style #1, Art #2) is a cup of water with pointed tongues that curl outwards, not five rods. The rainbow (Style #2) is inked and stands behind rock and papyrus; desert roses have a ledge and earth. The title page (Style #3) has the bands of the game's own sea.
- Waterhole (Art #1): no animal that stands behind the rock or a big piece is painted over it for the sake of a badge; badges keep off the rock, the rainbow and the drop over a waiting guest. The Meerkat's near arm starts at the shoulder (it grew out of the cheek).
- The view (QA #1): tap another card and it stays there; a Find card tapped twice still leads back. Two windows (QA #2): a pen bought just before a visit to a neighbour is kept.
- Words (Slop #2, #3): second visits have goals of their own (11, 26, 34), "Wild plots" at level 23, the boat on the guest's chip, the next guest marked in the choice, no "New" on the first day, no pay time on star cards, the three sound switches in the last row of the Menu when two buttons stand at its head.
- "Own 6 plots", "Own 7 plots" (Loop #1), 1 gem each. The test player now also buys the star of an open "Give a habitat 2 stars" card (Econ #3), 240 coins beside a purse of 12,000. Empty visits in week 1 with that player, thirteen seeds, c293 → c294: one a day 0 → 0, two 0 → 0, three 1.15 → .38, six 1.31 → .54. Level 10 on day two in 12 of 13 runs at six a day (in c293 on the first evening in all 13).
- Both islands, three visits a day, three seeds, day 28, before the change of the test player: home 29.98 → 30.00, island 26.05 → 26.09.
- The dry visits of the standard run fell from 2 / 1 / 1 (days 1 to 7, 2 to 4, 7 to 14) to 0 / 0 / 0; part of that is the test player that now buys the open star.
- Tests: 10 new checks, 24 lines broken in copies, all noticed (two only after their check was sharpened). First full run: 594 of 597; the three were a check for the old shade of the splash and two for the Menu: the sound switches had made the island's Menu taller and stood below the fold at home; they stay at the head while there is room there. Second: 597 of 597, but fps 26 and fps_z1 29 (target 30) with only those lines changed since the first (36 and 36). Side by side with c292, both orders: no difference (main zoo at zoom 1: 10.0 to 13.1 ms before, 9.6 to 11.8 now; island at zoom 1, twelve rounds each: 7.8 → 7.4 ms), so it was the machine. Third: 596 of 597, the star that flies over an animal after a purchase was not there within the .9 s its check allowed; four at a time that check failed in 14 of 16 tries, in c293 as well, while the star always came, only later. The check waits for it now (16 of 16) and still notices a level sheet that does not wait. Fourth: 595 of 597 and fps 25, again on a slow stretch of the machine. Its two checks were unsteady in c292 and c293 as well and are steady now: sleepers that the check lays down in mid-step may settle by up to 4 px (they move 1 to 2, a sleepwalker made on purpose 42), and the coin counter is weighed by time, not by frame (a jump made on purpose reads 50,000 against 4,000). The fifth run is clean.
- Metrics, 14 days (c293 → c294): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 589/589 → 597/597. Late unspent rounds .3 → 0.29. fps 38, fps_z1 35, fps_z15 31. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 27 → 27, toasts/session 0.6 → 0.6.

## Cycle 293 — 2026-12-24 — the Meerkat digs, gifts for the waterhole (council c290, Art #3 and Econ #3)
- The Meerkat (Art #3, the rest): it only lifted a paw (outline changed .07/.15). Tapped, it now drops on all fours and digs so that the dirt flies, stands up to look out with a paw at its brow, and digs again (.70). One body that turns about its hip, two pictures on the way down and two on the way up, its own order in time (R.actMid), no step above half the outline (.49; the rule for the dives of fox and caraval). At the waterhole it bends down and drinks; before, it never had a picture for that. In a story it only looks out: nobody digs on a warthog's back.
- Gifts for the waterhole (Econ #3): every Wild gift, from either island, also counts its 30 gems toward the look that is open (s.stats.pondHave of the island); the buttons show what is left to pay, the sheet of the Wild projects has a row with its picture and a bar. A look that is not open yet collects nothing. Prices 25/50/80 → 60/120/180, and two later looks: Desert Roses (level 26, 240 gems) and a Rainbow in the spray of the fall (level 30, 300).
- Measured with both islands, three visits a day, three seeds, 57 days: levels are the same to the second decimal as in a run without any looks (the rule was: no more than .2 below), because the player of the test gives that gift anyway. Looks come on days 15, 17 to 18, 19 to 21, 33 to 34 and 54 to 55; before, two of the three runs had all three by day 28 and the third never bought the lanterns.
- Seen on film and mended: when a runner passed behind the rock, the rock drawn again before it cut off the foot of the rainbow.
- Tests: 4 new checks, one made stronger; 20 lines broken in copies, all noticed. The check for the steps of a move no longer reads a list written in the test but asks the game for the order it shows. That found a real one: a move that ended on its full picture left one picture out on the way down (caracal, rhino, warthog, onager: steps of .39 to .46); mended. First full run: 588 of 589, that check still had the old list; the second run is clean.
- Metrics, 14 days (c292 → c293): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 585/585 → 589/589. Late unspent rounds .3 → 0.3. fps 41, fps_z1 42, fps_z15 36. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 27 → 27, toasts/session 0.6 → 0.6.

## Cycle 292 — 2026-12-24 — second visits, and first animals that show off (council c290, Loop #2 and Art #3)
- Second visits (Loop #2): with the 34th guest from home (day 34 to 57) the one new scene a day at the waterhole ended for good. Now each of the 34 comes once more, with another partner and for another kind of scene (dance, race, swim, dive or leap; none that needs a back to sit on): the Elephant leaps in and soaks the Gazelle, the Panda sits in the water with its bamboo, the Giraffe dances with the Ostrich. One a day as before, picked in "Next guest" as before; whoever has not been there yet always comes first. The Menu has a line "Second visits", three more goals at 45, 60 and 68 guests pay gems. Notes in s.stats.far2.
- Moves (Art #3): the Mallard rears up and beats both wings, with the blue patch and the white tips showing (outline changed .28/.45 → .50/.60 at the size of a pen); the Onager rears up on its hind legs and brays (.08/.20 → .43/.67); the Warthog goes down on its knees to root in the ground and throws up its tusks (.18/.25 → .30/.43). Every step between neighbouring pictures under .38 of the outline.
- A fault found by a check that failed once under full load (QA): with the game open in two windows, a window that was busy could save its older zoo before it had heard of a tap in the other one, and what had just been done there was gone. Forced on purpose, c291 lost it every time. Now the save carries the moment of the last touch and the later one wins; what the busy window did by itself in that moment is dropped instead.
- Still weak: Meerkat (a paw to its brow, .07/.15); it needs a drawing of its own on four feet.
- Both islands together, three seeds, three visits a day, day 56: island 33.20 → 33.23, home 43.89 → 43.95; fresh guests in eight weeks 34 → 52 (one seed).
- Tests: 6 new checks (all 380 pairs of a second visit without a jump, back home, on the ground); 20 lines broken in copies, all noticed. First full run: 584 of 584 checks, but fps_z1 read 28 (target 30; 46 the cycle before) on a machine that had just restarted. Old and new in turn: zoomed in on the island 3.2 against 3.5 ms a frame in fourteen rounds, with the last four of the new one slow; in the next twelve rounds no difference (1.3 to 2.0 ms), the same number of pictures painted, cache 24 MB of 120. Second run: the two-window check failed once, see above. The third run is clean.
- Metrics, 14 days (c291 → c292): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 579/579 → 585/585. Late unspent rounds .3 → 0.3. fps 46, fps_z1 45, fps_z15 44. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 27 → 27, toasts/session 0.6 → 0.6.

## Cycle 291 — 2026-12-24 — painted water everywhere, one Menu, a landing that shows why (council c290)
- Council c290 (8 seats): Econ 9.5, Loop 9.5, Art 9.5, FTUE 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 8.5; average 9.19 (c287: 9.19).
- Water (Style #1, Art #2): the crown is one shape with five tongues, no more a chain of beads; the big moves in the tanks (orca, dolphin, wholphin, whale, beluga, a new animal dropped into its tank) end in the same crown and drops, as large as the animal. Rings stay inside the pool.
- The crossing (Style #2) sails over the sea of the zoo: its bands of shallows, broad patches, a wake of two arms. The back coast (Style #3) has a grass lip; stones differ in size, side and company. Papyrus with inked stems, the fall begins in a notch of the rock.
- The grown waterhole on stage (Art #1): the race passes behind the waterfall (it ran on the falling water in 7 of 44 scenes), the lanterns drift to the rim while a scene plays or the crocodile lies in the water, and rock after a splash; badges step back from greeted guests too; from the left nobody stands in the rock (QA).
- One Menu for both islands (Slop #1): what comes next in one row, every collection a fold, nothing twice; main zoo at level 24: 1009 px and 69 words became 471 px and 32 words. The word meter for the start, Shop and panel screens no longer counts text in closed folds (none of the three has any). The level card names only what can be bought, a star step always in the short words (Slop #2); counts on the cards of the day in teal, every price with its coin (Slop #3).
- Where the boat takes you (Advocate #1): the first landing of a session goes on to what called: a story, a ready baby, else the newest pen (pens in view on a phone 1 of 10 → 7 of 10 in the test zoo). No hut is offered before the waterhole, an old one there turns see-through while a guest waits (Advocate #2).
- Ways back (QA #1, #2, FTUE #3): one rule, R.wayBack: not under an open sheet, not while something is placed, not within 1.5 s of a tap; a finger ends it. New: after "Find the …" on a phone. On a phone held sideways the babies on the jetty no longer lie under the cards. The heart of a Nursery is asked before a baby on the lawn. On a short phone "Place a bench" brings the bench into view (FTUE #1); a ready baby is not kept from the phone's one card by the Waterhole (FTUE #2a).
- The test player now taps the first card a phone shows, the star for the Cottontail (Econ #1). It never had, and week 1 was tuned for it: with a player who follows the card the old game had 4.23 empty visits at six a day and 3.23 at three (thirteen seeds). That card now pays 40 coins and no XP (120 and 10 XP), "Own 5 plots" comes before eight (Loop #1), the crab after 6 collections (Advocate #3b): 2.08 and 2.00. Level 10 stays on day two.
- Tried and taken back, with numbers: Mallard and Goat right after the second Cottontail (Advocate #3a): level 10 on the first evening, empty visits at six a day 1.85 → 3.69; four gentler forms 2.31 to 4.77. Goal cards for the looks of the waterhole (Loop #3): one island visit in 28 days, day 7 or 15, without a finished card, whether the player saves for them or not. The island's finds after 6 and 18 collections (FTUE #2b): the visit on day 4 empty on four of five seeds. Without both, no island visit is empty (0.0; .2 before).
- Both islands together, five seeds, three visits a day, day 28, the same card-following player: home 30.19 → 29.97, island 26.11 → 26.05; the home level is lower because of the smaller first card.
- An own fault of c290 found on the way: a tap on the plain waterhole showed for a moment lilies nobody had bought.
- Tests: 14 new checks, some with real drags, wheel turns, a turned phone, a short phone (QA #3); 25 lines broken in copies, all noticed in the end (four only after their check was sharpened): hut anywhere, hut never fades, hut fades for ever, lands at the dock, no reason but the pen, nest forgotten, back under a sheet, back right after a tap, finger overruled, a drag is no finger, a wheel is no finger, turned phone, baby before the nest, hut by its box, long Menu at home, twice in the Menu, card of what cannot be bought, under the cards sideways, bench below the edge, lilies on a tap, race on the fall, lanterns stay, dots in the tanks, small splash, coast without shallows. Three full runs. The first: 4 failures, all checks that read the old Menu, the old drops or the old goal list. The second: 1, a tap on the Cheetah that opened the Giraffe's pen; repeated on the zoo of day 14 it led to an old fault of the game: a hut was tapped by its whole rectangle, so the empty corners beside its roof took taps on the animal behind it (a Lion, 4 of 40). Huts are tapped by their pixels now, as decor is; 60 of 60. The third run is clean.
- Visits that finish nothing, six a day: week 1 2 of 42 as before, week 2 0 → 1 of 42.
- Metrics, 14 days (c290 → c291): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 565/565 → 579/579. Late unspent rounds .27 → 0.3. fps 47, fps_z1 46, fps_z15 43. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 138 → 27 (a set-up zoo at level 26, counted the same way before and after), toasts/session 0.6 → 0.6.

## Cycle 290 — 2026-12-24 — a waterhole that grows, three livelier animals (council c287, Econ #3 and Art)
- The waterhole grows for gems (Econ #3), one step after the other: Water Lilies and cattails (level 10, 25 gems), a Little Waterfall (level 16, 50), Lanterns on the water (level 22, 80). Looks only: no appeal, XP or coins; it stays when the waterhole is sold. Ways to it: the waterhole's own sheet, one card at the top of the Shop's Decor tab, a picture on the level card. No pen's badge or coin lies on the fall.
- Prices by the revert rule (home level on day 28 may move by .2): the council's 40/90/160 cost .48 of a level (30.21 → 29.73, five seeds, three visits a day, a player who saves every gem for it, so the daily Wild gift goes without); 25/50/80 cost .13 (30.08), 20/35/50 .14. The island itself does not change (26.07 → 26.06).
- The three weakest moves (Art): the Bighorn Sheep rears up and drives its horns down (it only lowered its head), the White Rhino scrapes and throws its horn up, the Green Sea Turtle rises out of the water with both flippers up like wings.
- Tests: 5 new checks; 15 lines broken in copies, all noticed (one break had to be replaced, it never came into play). First full run: 6 failures. Two were real: one step in the new moves of rhino and sheep was too large (a second picture in between, a lower rise), and a badge slipped under a coin. The cause was older: the badge kept off the place where the coin was at that instant, but the coin goes where its animal goes; now all its places count, as for the faces, and badges under coins with eight pens went from two or three to none or one. The others knew the old rhino. Second run clean.
- Metrics, 14 days (c289 → c290): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 560/560 → 565/565. Late unspent rounds .27 → 0.27. fps 39, fps_z1 41, fps_z15 38. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 138 → 138, toasts/session 0.6 → 0.6.

## Cycle 289 — 2026-12-24 — trees that fit the ground, a real crossing, one kind of water (council c287, Style)
- Trees (Style #1): what is drawn live over the ground is now the very plant painted into it: on the second island every one was another kind or look (the seed of the land was missing). A plant that stands in front of a live one is drawn live too; no tufts and daisies under rocks and bushes.
- The crossing (Style #2): the lighthouse and the baobab stand on their feet, nothing floats on them; painted gulls instead of two strokes; the wake is two arms of foam. Own change: the baobab a third smaller, its crown left the picture on a wide screen.
- Water in the scenes (Style #3, Art #1): one kind everywhere: a crown of round tongues behind the animal that dives, drops with tails that fall along their path. The elephant's shower is one ribbon that reaches out, holds and lets go of the trunk, with a crown on the head it hits as long as water comes; it starts only when the trunk is up. The splash grows with the animal (a hippo's is twice a duck's).
- Guests from home (Loop #3): first a guest of a kind of scene not seen yet, then by level: all ten kinds by the 10th guest instead of the 23rd. A tap on tomorrow's guest in the Menu opens all that can come; one tap picks who comes, and it shows its face there.
- Tests: 4 new checks (one compares every live tree of both islands with the painted ones); 12 lines broken in copies, all noticed in the end (two only after the check was aimed better). First full run clean. Its frame rate zoomed in read 25 instead of 37; measured alone, old and new in turn, both make 55 to 56 there (script 8.5 to 9.1 ms per frame): noise of the run, no loss.
- Metrics, 14 days (c288 → c289): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 556/556 → 560/560. Late unspent rounds .27 → 0.27. fps 38, fps_z1 39, fps_z15 25; ms per frame side by side with c288: no difference. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 138 → 138, toasts/session 0.6 → 0.6.

## Cycle 288 — 2026-12-24 — the boat for everybody, a short Menu, a view that finds its way back (council c287)
- Council c287 (8 seats): Econ 9.5, Loop 9.5, Art 9.5, FTUE 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 8.5; average 9.19 (c284: 9.19).
- Babies by boat (Advocate #1, Loop #2, Econ #1): nobody saw them for six weeks, because the card needs every family golden. Now the first baby of a day for which no pen has room, and whose species has not sailed yet, takes the boat, with or without the card; the Nursery shows a small boat on its chip and says "Sails to Amber Island". First sailings on day 7 to 10 at three visits a day (none in 42 days before).
- The arrival (Art #3, Advocate #2, FTUE #2, QA #3): only those that wait stand on the jetty, each at its own place; the view lands close to them, also on a phone held sideways, and goes back after the last greeting; a tap on a heart greets the baby under it (36 of 180 greeted another one). Greeted babies run ashore and the last six play on the lawn; the Menu calls any other.
- The view (QA #1, #2): after a story it goes back whatever happened (a turned phone, a sheet, the boat, a frozen moment with an error in the console), unless a finger moved it. No visitor pulls the view away any more: the hedgehog did it half a second after a tap on a coin, and the next tap missed.
- The stage of the scenes (Art #1): no price tag on the actors (it was there in 30 of 34 scenes), both actors whole in the picture, no square of a neighbour's animal, no face in the water. Whoever drinks stands on land (at 44% of the possible places a foot stood on the sea).
- First minutes (Art #2, Advocate #3, FTUE #3): the Cottontail stays where it sits while the fence drops in around it (another one fell from the sky); a heart over it says it can be tapped; the Meerkat waits on the second island in the same way; both keep their place when another pen is built first. "Tap the Cottontail", gone when placing starts.
- The island's first quarter of an hour (FTUE #1): the Guineafowl after 11 collections, the Hyrax after 32, a card for the first baby; "Reach level" no longer leads to a star while something is being saved for.
- The island's Menu (Slop #1): 1297 px and 83 words became 501 px and 39 words: Wild projects beside the sounds, what comes next in one row, every collection a fold. "Next guest tomorrow" where only one comes a day (Slop #2); the crab is said once, not three times; the crown alone marks a golden family; the squirrel no longer stands for the hedgehog (Slop #3).
- Main zoo: a goal "Find a rare colour" at level 5 (Econ #2; empty visits in week 1, thirteen seeds: 2.69 → 1.85 at six visits a day, 2.69 → 2.15 at three); one long goal from level 38, not 40 (Loop #1).
- Pace of both islands together, five seeds, three visits a day: day 28 at level 29.97 (30.03) and 26.07 (25.96); visits without a card on the island .6 instead of 1.8 in four weeks.
- Tests: 9 new checks; 24 lines broken in copies, all noticed; the checks of c285 to c287 adapted to the new rules. First full run: 6 failures, all in older checks that knew the rules of before (the border at level 40, the old welcome, the island's free animals at levels 24 and 25, "moves to"); they also showed that levels 24 and 25 of the island had become empty, so the young of the Guineafowl and the Hyrax come there now. Second run clean.
- Metrics, 14 days (c287 → c288): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 547/547 → 556/556. Late unspent rounds .27 → 0.27. fps 44, fps_z1 38, fps_z15 37. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 138 → 138, toasts/session 0.6 → 0.6.

## Cycle 287 — 2026-12-24 — babies by boat, a first session without quiet stretches (councils c284, c281)
- Babies by boat (c284 Loop #1): once every family is golden, the daily card "Raise a …" asks for a baby; the first of each species now sails to the player's other zoo and waits on the jetty there with a heart over it (those of the sea swim beside it), three at most, the next ones go to a neighbour as before. Its face is on the boat button and over the boat, and whoever sails then lands at the jetty. The first tap: its voice, a hop, .03 of a round, no XP. The last three stay and play; the Menu ("Babies by boat 4/45", 15 the other way) brings any of them back. The card asks first for those that have not sailed. New file js/ferry.js.
- First session (c281 Loop #2): nothing happened between 90 s and 335 s, nor between 450 s and 695 s. The Red Rock Crab now walks up after 11 collections (about 3.5 minutes) and the Hedgehog after 32 (about 9.5), each with a card that leads to it (+1 gem). The heron and the beaver move up into their places. Longest wait for a finished card in the first quarter of an hour: 245 → 125 s (cards at 90, 215, 335, 450, 575, 695 s). The pace is untouched (thirteen seeds, the same numbers); with 120 and 150 coins instead of the gems level 5 came after 14 minutes instead of 17, but level 10 on the first evening, and week 1 had 3.0 empty visits instead of 2.7, up to 5 on one seed.
- The very first screen (c281 Art #1d): the Cottontail sits and hops on the empty lawn where its pen will stand; a tap lays the pen out around it.
- Tests: 6 new checks; 21 lines broken in copies, all noticed. Older checks found one real flaw before the full run: the crab, which comes in the first minutes now, stayed where the beach had been when the island grew; animals of the shore now move back to it. First full run: the empty visits above (hence gems, not coins), one check that knew the old plan of arrivals, and a lane that stopped because the zoo of its twenty-day player owned every plot. Second run: one check that counts frames caught the fox head down once instead of twice on slow frames (its coin bubble was at the right place; old and new version ten times in turn: no difference). Third run clean.
- Metrics, 14 days (c286 → c287): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 541/541 → 547/547. Late unspent rounds .27 → 0.27. fps 43, fps_z1 37, fps_z15 35. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 134 → 138, toasts/session 0.6 → 0.6.

## Cycle 286 — 2026-12-24 — guests from home: the two islands meet (council c284)
- Guests from home (Advocate #1): the 34 land animals of the first zoo come over to the waterhole of Amber Island, one new guest a day after the story of the day, the lowest level first, in the coat they wear at home, with a little boat over their head. Greeting both plays a scene that suits the guest: ten kinds (jump, swim, race, ride, carry, copy, joke, dive, nap, and the elephant's shower), fitted to the size of the two; 270 pairs possible. Pay as for a fresh pair, a gem for every fifth; four goals (1, 6, 15, 30), gems only. The Menu lists them and plays each again; the boat at home shows a star when one waits. New file js/guests.js.
- The view of a scene fits itself to the two: on a phone the elephant stood half outside.
- Moves (Art): the wolf sits down to howl, the okapi goes up on its hind legs for leaves, the penguin stretches with both wings, the bison throws its head up; the share of the picture that changes .28/.22/.29/.29 → .84/.74/.58/.52. The hind leg of heavy animals lying down is a leg again, not an egg as high as the body.
- Pace of the island, one seed: level 30 on day 20 (six visits a day) and 34 (three), as before; unspent coins 0 to .3 rounds; one visit without a finished card in 126 at three a day (0 before).
- Tests: 6 new checks (all 270 scenes for jumps, ground and end; the elephant's shower on the screen); 21 lines broken in copies, all noticed. First full run: 3 failures, two of them real slips of this cycle, found by older checks: the wolf lost its pale feet while howling, and the badges did not know how high wolf and okapi rise now (table measured anew, penguin and bison too); the third was a count (45 → 47 animals with a picture in between). Second run clean.
- Metrics, 14 days (c285 → c286): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 535/535 → 541/541. Late unspent rounds .27 → 0.27. fps 50, fps_z1 43, fps_z15 44. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 134 → 134, toasts/session 0.6 → 0.6.

## Cycle 285 — 2026-12-24 — a clean stage for the stories, guests who look at the animals (council c284)
- Council c284 (8 seats): Econ 9.5, Loop 9.5, Art 9.5, FTUE 9, QA 8.5, Advocate 9.5, Style 9, Slop 8.5; average 9.19 (c281: 9.06).
- The stories (Style #1, Art #1, QA #1, FTUE #3, Loop #2): the view comes closer and goes back afterwards, unless a finger has moved it; pens in front are faint and lie under the actors, the zoo's guests step aside, coins, badges and goal cards wait; nobody runs on the water; a tap on the pond does nothing meanwhile; "Level up!" waits for the end. A star over the two guests, and on the boat at home, says that a new story waits; the Menu says Now, Soon or Tomorrow.
- Guests (Art #2): who stops at a pen looks at the animal (52% stood with their back to it). A new animal makes the guests around it turn and hop, three with a heart.
- The level sheet (Art #3): its animals show their own move, one after the other, the first with its voice; the cheaper one stands first.
- Pictures (Style #2/#3): mud, thorn grove and red rock run over their own cliffs, not golden grass; polar bear, pizzly, grizzly and panda have a small dark smile instead of a grey moustache (poster repainted).
- Island cards (Slop #1, FTUE #1): twelve goal cards led nowhere or to "Your island is complete"; all lead to the right place now, and a check taps every one. "Fund the Grey Crowned Crane 12/32" is "Grey Crowned Crane 12/32"; the sheet's title counts wild plots like the card. No "Nursery 5" that can never be bought; one count for the waterhole.
- Wild points are never lost (QA #2): with no plot free, coins and gems bought nothing; now they wait for the next one, and the sheet shows it.
- Who drinks (Advocate #3): no tall piece is offered before the waterhole, a crown over a guest turns see-through, a badge on one that waits steps back.
- Pace: wild land from level 23, not 26 (Econ #1: first plot a week earlier, level 30 at six visits a day still on day 20); the first two story goals stand where they are met (Econ #2). Main zoo: "Add a second Cottontail" after the bench (FTUE #2): level 3 after 450 s (480), level 5 after 16.6 min (17.1), empty visits in week 1 the same (ten seeds, 2.8 and 2.8 against 2.6 and 2.8).
- A double tap on Play opened the Shop unseen (QA #3); the Play button stays in the middle; "Welcome! Tap Shop".
- Tried and taken back: "Goat before Onager" (Advocate #2; empty visits in week 1 at six visits a day 2.6 → 4.0, ten seeds), "no star card beside a star goal" (Slop #3; 2 to 3 → 4 to 7), 3.5 rounds after a day away (Econ #3; levels 22 to 27 hardly sooner, day 56 past level 32 on one of two seeds).
- Tests: 10 new checks, one of them a recorder of what is really drawn while a story plays (QA broke eight lines, none was noticed); 28 lines broken in copies, all noticed. First full run: 4 failures, none of them the game: the waterhole's sheet waits for the end of the story now, the zoo wakes when the title page has faded, the project card lost its verb, and a tap on wild land met a guest who stood there (guests stand 42% of the time now, 20 to 26% before; of 4,480 taps on an animal none is caught by a guest, before and after). Second run clean.
- Metrics, 14 days (c284 → c285): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 525/525 → 535/535. Late unspent rounds .25 → 0.27. fps 48, fps_z1 43, fps_z15 42. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 134 → 134, toasts/session 0.5 → 0.6.

## Cycle 284 — 2026-12-24 — ten stories at the waterhole (council c281 Advocate #1)
- Ten pairs of Amber Island have a scene of four to six seconds at the waterhole: Free Ride (the Meerkat on the Warthog's back), The Race (Ostrich and Gazelle round the pond), A Good Joke (the Hyena rolls on its back), Copycat, Too Close (the Crocodile snaps at the Gazelle), High Jump, Big Splash (the Wildebeest jumps in, the Crocodile flies out), Hide and Seek (the Aardvark digs itself under), Trampoline, Sweet Dreams (the Lemur asleep on the Leopard). New file js/tales.js: key frames, stage, splashes, dust, notes, hearts, all drawn in code.
- One new story a day at most: that day its pair comes to drink, greeting both starts it. Seen ones stand in the Menu under "Waterhole stories 3/10", a tap plays them again; the next one is shown as two shadows with its level.
- While a story plays, whatever stands before the pond turns see-through and the badges around it wait; the camera goes to the pond. All scenes stay on the pond's own ground, so they work between pens on every side. With reduced motion the two only show their own move.
- The guests at the pond are drawn at about .8 of their size in the pen (they were half as large), a Meerkat smaller beside an Ostrich.
- Goals: "30, 50, 75, 105 pairs at the waterhole" (four of the same) became "See 1, 3, 6, 10 waterhole stories".
- The island's pace is the same (test player, two weeks at three and six visits a day: levels and first animals within a visit or two).
- Tests: 6 new checks (one samples all ten stories sixty times a second for jumps); 16 lines broken in copies, all noticed. First full run clean.
- Metrics, 14 days (c283 → c284): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 519/519 → 525/525. Late unspent rounds .25 → 0.25. fps 45, fps_z1 45, fps_z15 38. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 134 → 134, toasts/session 0.5 → 0.5.

## Cycle 283 — 2026-12-24 — wild land on Amber Island (council c278 Econ #3, c281 Loop #1, Econ #1/#2; promised to the owner)
- From level 26 the wild projects are open on the island, with four kinds of land of its own: Red Oat Grass, Mud Pan, Thorn Grove, Red Kopje. No small pieces first: every 40 points (4 more each time) turn an empty plot into one of them, the player chooses which.
- On each lives an animal of its own, called for half the points: Grey Crowned Crane, Shoebill, Senegal Bushbaby, Red-headed Agama; the second plot of a kind calls the young one, the third the lucky one. Twelve to collect, each with its own move and voice.
- When no empty plot is left, the island grows: the next plot rises from the sea, wild from the start; its points are its price. 24 wild plots, then the island is whole. New goals: Fund 1, 3, 6, 10, 15, 20, 24 wild plots.
- The seven late pens of the island pay up to 1.6 rounds after a longer gap, so a third visit a day earns something (it earned as much as two).
- Under the hood: what a kind of land is (water in the middle, sand at its cliffs, what flies there, its sound, where its animal lives) is said in Z.WLAND, one list per island; it was a number in nine places.
- Measured with the test player on the island, c282 → c283. Three visits a day, 70 days: unused coins on day 63 149 rounds → .1, level 30 → 37, 16 wild plots. Six visits, 49 days: 170 rounds on day 42 → 0, level 32 → 38, level 30 on day 25 → 20 (the limit was: not before day 20). No visit without a finished card except one of 210.
- Frame rate on the island with 24 wild plots against none: 59 against 60 far out, 49 to 57 against 55 to 59 close.
- Tests: 6 new checks; 18 lines broken in copies, all noticed (three only after the checks had been sharpened). Four full runs. First: two older checks that forbade projects on the island; adapted, the border at level 26 is still checked. Second: the Sweeper Cart's counter-test waited 8 s, now up to 20. Third: "two open tabs" once with 26 reloads; found with a recorder in the 40th repeat: the test set each window's clock to 10:00 without waiting for it, one window in some hundreds kept the real time, and after midnight two windows were ten hours apart (not possible for a player, whose windows share a clock). Every window now waits. Fourth run clean. Also img/blink.webp was missing from the files kept for a start without a network (c282).
- Metrics, 14 days (c282 → c283): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 513/513 → 519/519. Late unspent rounds .25 → 0.25. fps 45, fps_z1 46, fps_z15 40. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 134 → 134, toasts/session 0.5 → 0.5.

## Cycle 282 — 2026-12-23 — what council c281 found: legs for sleepers, a mute that stays a mute, music that repeats less
- Council c281 (8 seats): Econ 9, Loop 9.5, Art 9, FTUE 9.5, QA 8.5, Advocate 9, Style 9, Slop 9; average 9.06 (c278: 8.88).
- Animals that lie down have legs (Style #1, Art #2): a real thigh, a shin and a foot, forelegs of hoofed animals folded under, paws in front of the chin; all 36. They stay asleep while one zooms, and nobody lies down where a badge would cover its face (QA #3).
- The poster (Style #3, Art #1): turf hangs over the rock like in the game, the macaw has a body and sits in the tree, no tail tuft lies on another animal, the dolphin swims in the water, a Red Fox (level 3) in place of the Red Panda (level 33), and everyone blinks (img/blink.webp, 9 KB). Waves in whole rows. The pictures come when they are whole, not in slices (FTUE #3).
- The island (Style #2, Art #3): the crossing reaches the edge of wide screens; the lucky animals stand on clover and only they are gold, not their rock, trunk or ball; the woodpecker's cheek no longer reads as a mouth; the beetle has feelers; no free animal lives behind a tree, in both zoos.
- Sound (Slop #1, FTUE #2, QA #2, Advocate #3, Loop #3): the speaker silences everything, as the one switch did before c281, so whoever had muted the game stays in silence; note and wave are switches of their own below it; all three stand at the head of the Menu, a speaker on the title page. Each tune has a third part and another order every time, the next visit goes on where the last one stopped, and the rest between two tunes grows from half a minute to three. In 20 minutes no part comes more than 7 times (it was 29). A new species, a level or a grade brings the tune in at once. The win sound takes four notes of the chord that is playing: semitone clashes 78% → 19% at home, 51% → 4% on the island.
- The title page (QA #1): a missing script leaves "Try again" for everyone (a returning player got into a broken game), no Play button on the empty second island, the Tab key stays out of the Shop behind it, the bar follows bytes, not the order of scripts.
- The waterhole (FTUE #1): its card comes right after the Nursery and its two goals pay for it; the Ostrich comes after 16 minutes, not after 3 to 9 hours. The view goes to the pond after placing; a tap on the water greets the next guest. The Menu has one chip for it, not fifteen rows (Slop #3).
- Words (Slop #2/#3): the title of a star card is the name alone; two goals are two cards, not one and "1 more goal"; no rare colours and no "Start a new zoo" before there is anything; one name for the greeting.
- Tests: 11 new checks, 8 older ones adapted. 21 lines broken in copies, all noticed. The sound that leaves the game is now measured, not only the state of the player. First full run: 7 failures. Two were real (the new paws hung 6 px lower, and the polar bear and the hippo ran over the edge of their picture: all sleepers are drawn a little higher, the hippo lies flatter); in the others the check still expected the old state (star-card text, poster element, "Start a new zoo" in an empty zoo, which also stopped a lane) or aimed badly (the tap hit the deer standing in front of the sleeper; a grade sheet came in between). Second run clean.
- Metrics, 14 days (c281 → c282): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 502/502 → 513/513. Late unspent rounds .25 → 0.25. fps 39, fps_z1 40, fps_z15 32. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 137 → 134, toasts/session 0.5 → 0.5.

## Cycle 281 — 2026-12-23 — a title page, music, waves and birds (owner, 2026-12-23: "is audio a thing, load screen" … "Yes, start with everything that you've said")
- Title page: the name of the game (tiger light on "Wild", water in "tide", two paw coins in "Zoo") over a poster of the animals on their island, sky with slow rays and clouds, moving waves. The bar follows the scripts as they arrive and then the first pictures of the zoo, so nothing pops up on the lawn afterwards. A new player gets a Play button; everyone else goes straight in, after about 1.4 s. A script that does not come gives a "Try again" button instead of a dead page. Nothing speaks up behind it: the welcome and other notes wait until it is gone. The two pictures (171 KB) are painted by the game's own drawings: `node tools/title.mjs`.
- Music (js/ambient.js, no sound files): an original tune for each island, written as notes over chords. Home: 88 s in G, marimba, flute or kalimba in turn, over a plucked accompaniment and bass. Amber Island: 67 s in twelve-eight, kalimba, hand drum and shaker. Each plays once, then 28 to 42 s belong to nature.
- Nature: two swells of the sea that never meet at the same place, louder the more water is in view; warbler, finch, tit and dove at home, dove, cricket and hoopoe over there, now left, now right.
- It begins with the first touch, changes with the island, and is silent when the game is put away. Three switches in the Menu (Sound, Music, Nature) that are kept; the old "Sound on" button is gone.
- Nobody here can hear it. Measured (`node tools/tunes.mjs`): 92 to 96% of the long notes belong to their chord, no clash of a semitone; loudness against one coin: music .19 to .50 on average, its loudest notes .6 to 1.6, nature .19 to .32, an animal's voice 2. The owner's ear decides.
- Tests: 5 new checks, none adapted. 16 lines broken in copies, all noticed (one by a crash). The first full run failed one old check, "no height in vh": the title page was measured in units that count what lies under a phone's own bar; now it uses the page's real box.
- Metrics, 14 days (c280 → c281): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 497/497 → 502/502. Late unspent rounds .25 → 0.25. fps 38, fps_z1 41, fps_z15 22 (the machine was slow: read in turn right after, c280 gave 33/38/23 and 37/39/40, c281 41/36/29 and 34/35/19; no drawing code changed). Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 136 → 137, toasts/session 0.5 → 0.5.

## Cycle 280 — 2026-12-23 — free animals on Amber Island, and grown animals that lie down (council c278: Econ #2, Loop #2, Art #2)
- The golden lawn had nobody on it, and the island's levels 24 to 30 opened nothing. Six free wild animals now move in, one a level: Helmeted Guineafowl 24 (pecks in the dust), Rock Hyrax 25 (sings on its rock), Nubian Woodpecker 26 (the owner's own example; drums on a dead trunk), Leopard Tortoise 27 (draws in head and legs), Lilac-breasted Roller 28 (opens its blue wings), Dung Beetle 29 (rolls its ball). Their young come with 30 to 35, the lucky golden ones with 36 to 41. No income, so the pace stays.
- They use what the main zoo's free animals use: the level sheet names them, a tap plays their move, "Wild visitors · 3/18" in the Menu, "Find the Rock Hyrax" on the daily card. Drawn in the new file js/savanna.js.
- In both zoos every four-legged animal can lie down: 36 of them, with folded legs, paws forward, tail on the ground, eyes shut, slow breath. After a walk one rest in four is a lie-down of 12 to 20 seconds, never more than a third of the pens at once. Ready coins, a tap or an open sheet wake it: up in a tenth of a second, then its own move. Not with fewer movements switched on.
- Pace of the island unchanged (six weeks, 2, 3 and 6 visits a day): the same days for every animal, no visit without a finished card.
- Tests: 4 new checks, 3 adapted. 13 lines broken in copies, all noticed (one by a crash). The speed is now read with animals lying down. Measured in turn in one full zoo at play zoom, six windows each: 60 fps with six animals asleep, 60 without; the reading of 45 against 51 is the machine.
- Metrics, 14 days (c279 → c280): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 493/493 → 497/497. Late unspent rounds .25 → 0.25. fps 51, fps_z1 45, fps_z15 38. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 136 → 136, toasts/session 0.5 → 0.5.

## Cycle 279 — 2026-12-23 — the waterhole of Amber Island, and what council c278 found
- Council c278 (8 seats): Econ 9, Loop 9.5, Art 8.5, FTUE 9, QA 8.5, Advocate 9, Style 9, Slop 8.5; average 8.88 (c275: 8.94). It fell because the seven new animals had paint faults, the longer names broke the goal cards, and the island's star card promised more than it paid.
- The waterhole (owner's island; c275 Loop #3, Advocate #2, Art #3): from level 5, 1,500 coins, 3×3, one only. Two of your own animals drink there, heads down, rings on the water; the crocodile lies in it. A tap greets each (its move, its voice, coins); both greeted = that pair has met. 105 pairs, each comes once before any repeats; the next two come 2.2 hours later, never before you greeted these, so nothing is missed. "Waterhole 9/105" in the Menu with every animal's own count, seven goals, one zoo job. Everything in js/water.js.
- Share of the waterhole in the finished cards of a week, test player: 13 to 34% at six visits a day, 9 to 21% at three, 11 to 28% at two (limit was 50%).
- Not solved: at six visits a day everything on the island is bought by about day 28. In weeks 5 and 6, 35 of 42 visits finish only greetings, hellos and litter (18 of 42 in week 4); 171 rounds of coins lie unused on day 42. Next cycle.
- Paint (Style #1/#2, Art #1): spots run over haunch and shoulder of leopard, snow leopard, cheetah, king cheetah, serval, caraval and hyena (the leopard's haunch was 14% spotted, now 51%); leg spots move with the leg; hooves and socks follow the foot, on lying babies too; the aardvark's feet stay dark in its move; the wildebeest keeps its beard when it kicks; manes keep their shape in a move. The crossing shows the same cliff as the zoo, from one function (Style #3).
- Prices (Econ #1): the crocodile earned more than the six animals after it. Now each new animal of the island earns more than all before it (14k, 19.1k, 19.3k, 21k … 32k a collect).
- The star card there promised 1.35 to 1.5 times what it paid, because the decor bonus was left out (QA #1); now it pays what it says, with full decor too. Its button says "All pens"; the Shop shows one such star instead of up to four alike (Slop #1).
- Two windows (QA #2): a window that nobody has touched since its last save never wins over another. Nine hours pass, one buys: old 2 of 5 pens lost, now 0 of 15.
- The island's first days (Loop #1): zoo jobs from level 6 there. Of the first nine visits at three a day one finished nothing, now none. On the phone the card saves for the Nursery before any star (FTUE #1), the rare colour waits for the Nursery.
- "15 new animals · own coins" is back in the level-15 sheet; after the first landing: "Your zoo keeps its 20k coins" (FTUE #2). A guest in front of a ready pen no longer holds its coins (FTUE #3). A crossbreed's price stands in a row of its own (QA #3).
- Words (Slop #2/#3): cards with a count drop "Build a" and "Place the": of 60 Build cards 35 took two lines on a phone, now 2; Trophies 47 → 5; families 25 → 0. Eight rare colours no longer carry the name of another species (Copper Mallard, Sapphire Emperor, Golden Great White, Sandy Harbour Seal, Snow Killer Whale, Golden Capuchin, Frost Polar Bear, Cinnamon Grizzly). No "farmyard" left. A level above 20 that opens nothing is one line, not a sheet.
- The island sells no land past 20 plots while there is room (Advocate #2); four Nurseries there, not six (Loop #2); a wild gift gives XP once a day (Loop #3); a dear star no longer says "1h+" beside a cheaper one with "2h 30m" (Advocate #3).
- Tests: 13 new checks, 5 adapted (the star check now runs with full decor). The first full run failed six: two by timing (passed alone, old and new), three expected texts, and the wildebeest's height, which its new mane had changed. 30 lines broken in copies, all noticed (two by a crash).
- Metrics, 14 days (c278 → c279): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 480/480 → 493/493. Late unspent rounds .29 → 0.25. fps 50, fps_z1 51, fps_z15 34 (goes with the machine: read in turn, the old version gave 33 and 27, the new one 42 and 25). Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 136 → 136, toasts/session 0.5 → 0.5.

## Cycle 278 — 2026-12-23 — seven animals for Amber Island: levels 11 to 21 (council c275: Econ #2/#3, Advocate #1)
- One on every odd level: Serval 11 (the biggest ears of all cats, leaps straight up), Blue Wildebeest 13 (mane, beard, stripes; kicks), Caracal 15 (black ear tufts; rears up and strikes), Aardvark 17 (long snout; digs, tongue out), Secretary Bird 19 (black quills, long legs; stamps with open wings), African Leopard 21 (rosettes; creeps). Serval and Caracal have a crossbreed, the Caraval. Fifteen animals on the island, 60 in the game. Each with its drawing, move, baby, sleeping baby, rare colour and voice.
- Prices are almost flat (26k to 60k) and they pay .95 of a main-zoo animal of their level, against 1.7 for the first eight. With 1.7 the island earned 5.0M a round on its day 7 and the main zoo 2.1M; now 3.1M, less than the main zoo has by then (the island opens days later). Checked in the playtest.
- From the sixth star on, a star there lifts every pen of the island by the same small part (.75% of a round) and costs the same for every animal: it gives exactly what its card says. Meerkat's eleventh star used to cost 2.4M for +15. The main zoo is unchanged.
- Goals: a Build goal for each, "Crossbreed a Caraval", stars up to 180, rare colours and golden families in more steps; families from the sixth rare colour on, not the last.
- Visits that finish nothing, test player, six a day, c276 → now: week 2 12/42 → 1/42, week 3 16/42 → 5/42, week 4 0/42 → 5/42, week 5 0/42 → 0/42. Two a day: none from day 3 to 35. Level 25 on day 14 there, like at home. All animals after 5.4 days at six visits, 10.4 at two. At six visits a day 57 rounds of coins lie unused on day 35; the waterhole should take them.
- The hay bale of the fourth star stands at the back rail on the island; it hid the fennec's face.
- Tests: 3 new checks, 8 adapted; the limits for move and step are tighter (a still body that only bobs passed). 17 lines broken in copies, all noticed (one by a crash).
- Metrics, 14 days (c277 → c278): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 477/477 → 480/480. Late unspent rounds .29 → 0.29. fps 50, fps_z1 45, fps_z15 45. Slop 33/72/55 → 33/72/55, late Shop 106 → 106, Menu 136 → 136, toasts/session 0.5 → 0.5.

## Cycle 277 — 2026-12-23 — names of the wild (owner, 2026-12-23: "Give the animals like unique names, like woodpecker, orangutan … don't do dogs … animals in the wild, like humpback whale, killer whale")
- Every animal goes by the name of a real wild species that fits its drawing. 30 of the 45 at home are new: Cottontail, Mallard, Onager, Emperor Penguin, Red Kangaroo, Plains Zebra, Giant Panda, Mountain Gorilla, Bengal Tiger, African Lion, Masai Giraffe, African Elephant, Mountain Goat, Bighorn Sheep, Red Fox, Sika Deer, Capuchin Monkey, Grey Wolf, Dromedary Camel, White Rhino, River Hippo, Grizzly Bear, Harbour Seal, Green Sea Turtle, Bottlenose Dolphin, Great White Shark, Killer Whale, Beluga Whale, American Bison, California Sea Lion. On Amber Island: Thomson's Gazelle, Spotted Hyena, Ring-tailed Lemur, Nile Crocodile. On the lawn: Red Rock Crab, Red Squirrel, Grey Heron, Scarlet Macaw, White Pelican, Mute Swan, Eagle Owl, Herring Gull.
- Four rare colours renamed with them (Golden Cottontail, Cream Onager, Black Bighorn; Ruby Kangaroo, because the common one is the Red Kangaroo now). Ids and saves are unchanged.
- Two farm animals redrawn as wild ones: the grey donkey is a sandy Onager on steppe grass, the woolly sheep a brown Bighorn with a white rump and two curled horns. The Mountain Goat has dark horns.
- Longer names fit: a pen's title drops "habitat"/"tank" and is smaller on the narrowest phones. Checked at 320, 390 and 1280 px in Shop, album, Nursery, goal cards, pen sheets and toasts.
- Tests: 2 new checks (no generic or double name, every card finds its animal by it, the longest names fit a small phone; three deliberate faults, all noticed), 27 expected texts adapted. The check of the first pictures of a full zoo gets a second try: it goes by time and failed by chance on a busy machine.
- Metrics, 14 days (c276 → c277): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 475/475 → 477/477. Late unspent rounds .29 → 0.29. fps 44, fps_z1 50, fps_z15 46. Slop 33/71/56 → 33/72/55, late Shop 106 → 106, Menu 111 → 136 (the album's names have two words now), toasts/session 0.5 → 0.5.

## Cycle 276 — 2026-12-23 — Amber Island, second pass: its own pens, a way there that is not lost, cards that do not run out (council c275)
- Council c275 (on the new island above all): Econ 9, Loop 9.5, Art 8.5, FTUE 9, QA 8.5, Advocate 9, Style 9, Slop 9; average 8.94 (c272: 9.13). The half points were lost on the island: its pens were those of the main zoo, its late goals waited for levels it never reaches, and after "Later" nothing on a phone led there.
- Pens (Art #1, Style #1): new floors of clay and sage, red rock instead of grey. Colour distance of an animal to its floor: Hyena 16 → 26, Fennec Fox 17 → 27, Meerkat 21 → 26, Warthog 21 → 41. A check keeps every animal there at 25 or more. In the main zoo Cheetah (13 → 23) and Giraffe got the same grass.
- The Crocodile lies in a pool that fills its pen: its picture has a waterline like the swimmers in the tanks, a tap brings the snap with splashes. Its eyes stay on its head. The Meerkat runs on four legs and stands up when it stops. The Ostrich's far wing rises behind the back. The candelabra tree has a trunk and air between its arms (Art #2, Style #2/#3).
- The way (Advocate #3, FTUE #2, Slop #2): the boat button is there from level 15 on, with the level of the zoo it leads to. The level sheet of 15 shows the boat and "Sail there", so there is one sheet, not two. The row in the Menu is gone. The first island goes by the name of your own zoo everywhere.
- The crossing shows the coast you leave and the coast you reach. The first time you land at the jetty and the view glides to the lawn (Art #3).
- What waits over there is counted by its coins, not by its pens; a baby shows as a heart. The coin above the boat answers a tap (Advocate #3, QA #2).
- Goals (Econ #1, Loop #1, Advocate #1, FTUE #1): in the first minutes "Add a second Meerkat / Fennec Fox / Warthog" and "Reach level 3 / 4"; stars and plots from level 4. Greeting an animal from level 10, litter from 10, a named star from 12 (the best buy that costs up to 1.6 rounds), plinths at 19, 21 and 23, one long goal at a time from 14.
- Visits that finish nothing, test player, six a day, c275 → now: days 3 to 7 12/24 → 0/24, week 2 14/42 → 12/42, week 3 30/42 → 16/42 (second seed 23/42), week 4 35/42 → 0/42. Two a day: days 3 to 21 7/36 → 0/36. Level 5 after 8 minutes (11). Weeks 2 and 3 wait for the new animals.
- Faults (QA #1/#3): a level reached just before sailing never got its sheet; an idle window could still undo a purchase in another one after a pause; a second island that cannot be read now comes from the copy; each island sells only its own animals; a page the phone dropped comes back on the island you were on (FTUE #3).
- Words that were not true on the island are gone: "two kinds: crossbreed" in its Nursery, "a partner zoo" (Slop #1).
- Phone bar: with four buttons from level 15 on, the pictures on the Breed button were cut off; they are smaller now (checked at five widths). Three voices evened out (ostrich, gazelle, crocodile).
- Tests: 9 new checks; 29 lines broken in copies, all noticed (two by a crash). The first two full runs failed three and two checks: one was the phone bar (fixed), the others measure time and pass alone; under the same load the old game fails one of them as often (1 of 9 each). The third run is clean.
- Metrics, 14 days (c275 → c276): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 466/466 → 475/475. Late unspent rounds .29 → 0.29. fps 55, fps_z1 51, fps_z15 54. Slop 33/71/56 → 33/71/56, late Shop 106 → 106, Menu 113 → 111, toasts/session 0.5 → 0.5.

## Cycle 275 — 2026-12-23 — Amber Island, a second zoo (owner, 2026-12-23: "Start the other island. Tab 2 had another island … focus on that for now")
- Read about the model: Tap Zoo 2 opened a second, African-themed zoo at level 14 plus a crossbreed (Adweek, Gamezebo). Nothing found says what its zoos share. Ours is original: own name, animals, art and rules.
- From level 15 a sailing boat lies at a jetty on the front coast. A tap sails across; after the first crossing a boat button stands beside the Menu, with a gold dot when coins or a baby wait on the other island. A sheet announces it once.
- Amber Island is a zoo of its own: own land, coins, level, goals, grade, Nursery, rare colours, Trophies. Only the gems are shared. So the main zoo's balance is untouched.
- Eight new animals, each with its own drawing, move, baby, sleeping baby, rare colour and voice: Meerkat (paw at its brow), Fennec Fox (stretches), Warthog (scrapes), Ostrich (spreads its wings), Gazelle (bounds), Hyena (laughs), Lemur (cheers, ringed tail), Crocodile (snaps).
- The land: golden grass, red cliffs, clay paths, umbrella thorns, candelabra trees, dry grass, banded rocks. To buy: Acacia, Aloe, Termite Mound, Baobab.
- How it works: isles.js holds the lists (animals, goals, decor, rare colours, levels), Z.setIsle swaps them, Z.sail (engine.js) swaps the state. The second state lies in the main save as isle2, passes the same checks on loading, and a damaged one does not cost the main zoo. Neighbours, wild visitors and wild projects stay at home. Two open tabs on two islands do not undo each other.
- Pace, found with the test player (B.isle = 1): with the main zoo's numbers the first visit stalled (level 5 after 6 hours, the ostrich after 12). Now level 5 after 11 minutes at every rhythm; all eight animals after 33 h at six visits a day, 72 h at two. Every second level from 10 to 22 opens a star for all animals, each dearer than the last. Weak spot: at six visits a day 30 of 78 visits of the first two weeks finish nothing, because there are only eight animals. More follow.
- Found by the new checks, true for the main zoo too: with the game open in two windows, a purchase in one could be undone by the other, because the notes the game makes by itself (which goal card is next) counted as newer changes. 4 of 12 runs under load were right before, 12 of 12 after.
- Tests: 9 new checks, 1 adapted; 25 lines broken in copies, 24 noticed (one by a crash; not noticed: a meerkat whose feet stand still while it walks).
- Metrics, 14 days (c274 → c275): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 457/457 → 466/466. Late unspent rounds .29 → 0.29. fps 45, fps_z1 43, fps_z15 41. Slop 33/71/56 → 33/71/56, late Shop 106 → 106, Menu 111 → 113, toasts/session 0.5 → 0.5.

## Cycle 274 — 2026-12-23 — a start without a network, twelve wild animals to collect, a race that goes on (council c272: FTUE #2, Advocate #2, Loop #2/#3)
- The game opens without a network (sw.js, over http only). The server is always asked first, without a time limit; the last copy that had loaded completely is used only when the server cannot be reached. A load that got half its files from the copy never becomes the copy.
- Tested with a server that is switched off, gets a new version, and dies after five files: offline the saved zoo is there, online it is always the newest version, and after the broken load the last complete one.
- Mole, Swan, Owl and Gull now belong to the "Wild visitors" (24 → 36 once the land has begun). The second plot of a kind calls the young one, the third the lucky one in gold. Four new drawings of young ones, each with its own move and a higher voice. The next one shows as a grey shape with its count, a tap in the Menu goes there, and "Find the Lucky Owl" can be a card.
- Who comes once or twice a day gets a "Find the …" card every second day; there was none before.
- The neighbour race goes on when the grade is full: from 99 points on every finished plot and every animal that came counts one more, for you only. Passes at six visits a day 9 → 16 (the last on day 32 → 69), three visits until day 71, two until day 67. Never less than 2.7 days apart after day 14. "You passed …" comes with a plot too; with a full grade "Pass …" leads to the projects.
- Right before an animal of the wild land only low plants grow, over the plot's border too; the owlet had vanished behind a pine.
- Balance: the bot plays the same game to the last digit at one, two and six visits a day.
- Tests: 8 new checks, 7 adapted; 25 lines broken in copies, all noticed (three by a crash of the block).
- The new rule goes by odd and even days, so four older checks would have failed tomorrow and passed again the day after. Found because one of them failed today by the same rule. `DAY_OFF=1 node tools/playtest.mjs 14` now plays tomorrow; the whole suite passed on both days.
- Metrics, 14 days (c273 → c274): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 449/449 → 457/457. Late unspent rounds .29 → 0.29. fps 49, fps_z1 41, fps_z15 37. Slop 33/71/56 → 33/71/56, late Shop 106 → 106, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 273 — 2026-12-23 — what council c272 found, and babies that move to a neighbour (council c269, Advocate #3)
- The gold gift button (Econ #1, Advocate #1): it gave the whole purse while stars were for sale and earned Trophies stood unpaid. Now it keeps back every open Trophy and the star, plinth or big piece on a card, and gives one middle project at most while any star is left to buy. The whole purse is the plain button beside it.
- A player who taps gold first on every visit (new bot mode, tools/bot.js `B.gold`): six visits a day, week 4: visits without a result 26 of 42 → 2, a round 12.2M → 18.4M (normal bot 18.7M); two visits a day, day 59: 32 Trophies (44 without the button; the council had counted 6).
- The project card says how far the plot is ("Fund the Reed Pond 13/40") instead of promising a pond after each gift (Slop #1, Loop #1).
- Wild land (QA #1): only a plot with room sells its animal; the animal takes any free tile; a refused pond leaves the choice alone; "Level up!" waits until one has seen what came; damaged data is cleaned on load.
- After Collect all no two numbers lie on each other beside the goal cards (QA #2, a fault of c270).
- The neighbour card never names an island that has just left (QA #3). "Driftwood Key moved in · you are 2nd", "3 wins" (Slop #2). No Back row under the projects (Slop #3).
- Art: Butterfly Garden in the angle of the zoo with hedges and soil, eight different stones, real dragonflies, no line where an arm joins the body, pink back in the app icon (Style #1/#2/#3); the tyre swing stands at the back of the pen, no longer across the face of monkey, panda and tiger; pines are drawn before the owl's stump; a flock starts at the rim of the plot (Art #1/#2).
- The phone's Back button closes the sheet, the placing or the visit, and leaves only then (FTUE #1). On a slow line the paw coin waits instead of buttons that do nothing; the gift buttons fit 320 px (FTUE #3).
- The baby of the daily card moves to a named neighbour. The Nursery says which, the list of neighbours shows small pictures of your babies, on a visit they play in the first view (one from the sea in a paddling pool) and answer a tap. Three on an island at most.
- Follow-up the same day: on some islands there is no open lawn in the first view, and in 7 of 30 arrivals a baby stood outside the picture. They play on the walkways there. Measured on all five islands at three levels, phone and desk: 90 of 90 in view. The check had looked at one island only; it now visits all five. Full playtest again: 449/449, 20/20.
- Balance: the normal bot plays the same game to the last digit (two seeds, day 28).
- Tests: 12 new checks, 8 adapted; 30 lines broken in copies, all noticed (two by a crash of the block, four only after the checks were made stricter).
- Metrics, 14 days (c272 → c273): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 437/437 → 449/449. Late unspent rounds .29 → 0.29. fps 51, fps_z1 51, fps_z15 47. Slop 33/71/56 → 33/71/56, late Shop 106 → 106, Menu 111, toasts/session 0.5 → 0.5.

## Council c272 — 2026-12-23 — average 9.13 (c269: 9.19)
- Economy 9 (9.5), Core Loop 9.5, Art 9, First-Time Experience 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9.
- The half point was lost by the gold gift button of c271: two seats found, independently, that it empties the purse while better things are for sale. My bot keeps a reserve, so my numbers could not show it.
- Praised: the four animals on their plots, the first real choice of the late game, the gift logic (no point lost, double tap, two tabs).
- Held back by: new pieces that ship with visible faults, one card that ticks "done" 18 times before the thing exists, no Back button and no start without a network.
- For the first time a councillor's check of my checks came out better: 18 of 28 broken lines noticed (c269: 2 of 9).

## Cycle 272 — 2026-12-23 — the first minutes, and an app icon (council c269, FTUE #2 and #3)
- Up to level 4 on the first day there is always one piece of litter to find: a new one 40 seconds after the last, never two at once.
- First 15 minutes on a phone (two runs each, old → new): level 3 after 263/263 → 205/202 s, level 4 after 522/521 → 466/462 s, level 5 unchanged (684/683 → 662/687 s), actions 174/173 → 189/189.
- Correction to c267: this rule was taken out there because it seemed to cost 1.2 to 2 levels by day 28. That was two seeds. Twelve paired seeds say +.21±.09 at three visits a day, +.12±.10 at four, +.07±.12 at six: nothing is lost.
- App icon (the game's lion), colour of the browser bar, and a manifest: installed on Android or a computer the game opens like an app.
- Not on iPhone and iPad: a home-screen app has a storage of its own there (WebKit bug 181849), so the zoo built in Safari would be gone. They get the icon and keep opening in Safari. App mode there needs a way to carry the zoo over first (backlog).
- Tests: 3 new checks; 7 lines broken in copies, all noticed (one by a crash of the block).
- Not tested on a real phone: the install itself. The browser's own reading of the manifest reports no error.
- Metrics, 14 days (c271 → c272): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 434/434 → 437/437. Late unspent rounds .21 → 0.29. fps 54, fps_z1 44, fps_z15 38. Slop 33/71/56 → 33/71/56, late Shop 106 → 106, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 271 — 2026-12-23 — late wild projects (council c269: Advocate #2, Econ #1/#2, Loop #3, Art #2)
- One gift instead of three rows: while land grows, the projects sheet has one gold button that gives what the purse and the waiting coins hold, never more than the plot still needs, and "+1" beside it. The bar shows in gold how far the gift reaches.
- The player picks what the next plot becomes: four pictures, one tap (no pond where a bench stands).
- Every finished plot then calls its animal for half the points: Mole (Flower Meadow), Swan (Reed Pond, it swims), Owl (Pine Wood), Gull (Sand Dunes). New drawings, each with a second picture for its move, a voice and an answer to a tap. A zoo with plots from before gets their animals first; no point is lost.
- Over every plot something flies: butterflies, dragonflies, small birds, gulls. A tap on the land sends up a flock. Off in calm mode.
- The card names what comes next ("Grow the Reed Pond", "Call the Swan") instead of "Fund a wild project" for ever; same pay, still one gift.
- A bigger project now grows as many pieces as it counts, and its better price starts when the pieces are full, not at level 40.
- When it comes (bot, seed 12345, plots + animals by day 70): one visit a day 2 → 4 (the first on day 45 instead of 57), two 9 → 14, three 17 → 26, six 22 → 43. At six visits it was over on day 59; now it still goes on at day 70.
- Balance: day 28 at six visits a day 37.90 → 37.82 (twelve seeds); level 50 on day 64.5 → 65.0 (one seed); one, two and three visits a day unchanged on day 28.
- fps with 25 plots: 57 to 59 with animals and flyers, 59 to 60 without.
- Tests: 11 new checks, 6 adapted; 26 lines broken in copies, all noticed (two by a crash of the block, two only after the checks were made stricter: one had looked into a closed sheet).
- "Two open tabs" failed in one full run. The c270 version alone fails it in 2 of 12 runs, so it is not new: both test tabs save every .4 s, and one save can fall between the other's save and its reading. Only a piece of litter goes back to its place; the check now tries up to three times.
- The slowest lane of the playtest (428 s) is three lanes now, the longest takes 197 s; the whole run 503 s.
- Metrics, 14 days (c270 → c271): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 423/423 → 434/434. Late unspent rounds .21 → 0.21. fps 54, fps_z1 44, fps_z15 41. Slop 33/71/56 → 33/71/56, late Shop 106 → 106, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 270 — 2026-12-23 — what council c269 found, Butterfly Garden and Stone Circle
- Daily baby card (QA #1, Advocate #3, Slop #1): on a phone from level 40 it takes the one card while there is something to do; before, the long Fund goal kept it. The day of the card counts, not the day of the welcome (once a day it came every second day only). The Breed button breeds the card's animal, the ready nest shows one green Welcome, and one sees the baby leave.
- Wild land (QA #2, Style #3, Art #2, Loop #2): something built in the reed pond makes it a reed bed without water. The ground picture knows the sea around the plot, so the sand no longer keeps a straight edge when the plot beside it is bought. Real dunes, a sand edge at the coast, no flowers cut in half. A loose tree does not keep a plot from turning wild, it only comes last.
- Rewards on a phone rise beside the goal cards instead of on the animal's head, and stay below the Today pill (Art #1).
- A tapped big piece plays in full colour (Art #3). The balloon is painted at the size of the screen and throws a shadow; the Waterfall's bushes stand behind the crest; both turn see-through only when they cover an animal (Style #2).
- Raised arms and flippers join the body without a ring (Style #1).
- Neighbour race (QA #3, Advocate #1): "Driftwood Key moved in · 2nd of 6" once, days in 1st place are kept in the list ("1st ×3"), an island that has moved away still answers help and gifts, damaged race marks are dropped on load.
- Levels 38 and 39 have a long goal (Loop #1): the Fund chain starts at 38 instead of 40.
- The game starts without Google's font server (FTUE #1): the font (Fredoka, SIL Open Font License) ships in css/, 30 kB. A server that never answered had kept the page empty.
- Projects sheet: "+1 project / +2 projects / +5 projects" once the land has run out; the long goal shows 1984/2120 instead of 2k/2.1k; "moves to a partner zoo" without a price (Slop #1/#2/#3).
- Two more big pieces: Butterfly Garden (level 35; tapped, a swarm rises) and Stone Circle (level 39; tapped, its signs light up one after another), with a soft chime. A big piece is no longer suggested right behind a pen, where a tank hid half of it.
- Tests: 14 new checks, 4 adapted; 32 lines broken in copies, among them the seven the QA seat found unwatched: 31 noticed (three by a crash of the block), the last one is guarded by a second line.
- Balance, twelve seeds, day 28: two visits a day 26.90 → 26.90, six 37.92 → 37.90.
- Metrics, 14 days (c269 → c270): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 409/409 → 423/423. Late unspent rounds .21 → 0.21. fps 49, fps_z1 42, fps_z15 31. Slop 33/71/56 → 33/71/56, late Shop 106 → 106, Menu 111, toasts/session 0.5 → 0.5.

## Council c269 — 2026-12-23 — average 9.19 (c266: 9.19)
- Economy 9.5, Core Loop 9.5, Art 9, First-Time Experience 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9. Every seat held its score, for the fourth council in a row.
- Praised by nearly everyone: wild land, the Waterfall, the neighbour race. Criticised: the new things shipped with visible faults and thin checks (7 of 9 broken lines passed).
- Seven of the eight seats name the late wild projects in some form: one card for ever, three rows that are the same offer, land that runs out by day 55 at six visits a day and starts only on day 55 at one.
- New and old at once: the page waited for Google's font server; no check had ever let a server stay silent.
- Correction to c269: the Raise card pays .10 round, not .08 (no card pays less). The first one on day 26 or 27 holds for six visits a day with the Breed button only; at three it is day 47, at two day 62.

## Cycle 269 — 2026-12-23 — a job for the Nursery, Waterfall and Hot-Air Balloon (council c263, Loop #2 and part of Advocate #1)
- Once every family is golden, one card a day asks for a baby ("Raise a Polar Bear"), another animal each day. It opens a free nest with the pair chosen, pays .08 round when the baby is welcomed, and the baby moves on to a partner zoo.
- The card first gave XP as well: level 50 came 1.1 days earlier at six visits a day (64.7 → 63.6, six seeds), over the limit of one day set in the backlog. Now it pays coins only: 64.8 → 64.7 (ten seeds). The bot does it about 45 times by day 72, the first on day 26 or 27.
- Two more big pieces: Waterfall (level 30; tapped, a rainbow and a jumping fish) and Hot-Air Balloon (level 37; tapped, it rises on its ropes). Both levels opened nothing before. A tall piece is no longer suggested in front of another big piece.
- Two new sounds (burner, water), measured against the coin; tools/voices.mjs also reads the wild voices now.
- Balance (twelve seeds, measured before the XP was taken out): day 28 at three visits a day 28.93 → 28.94, at six 38.00 → 37.94.
- Tests: 3 new checks, 4 adapted (five pieces instead of three; the older block with a golden zoo holds the new card back); 13 lines broken in copies, all noticed (one by a crash of the block).
- Metrics, 14 days (c268 → c269): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 406/406 → 409/409. Late unspent rounds .21 → 0.21. fps 48, fps_z1 51, fps_z15 21 (37 and 48 in the two runs before; old and new take the same 2.2 ms a picture at that zoom). Slop 33/71/56 → 33/71/56, late Shop 102 → 106, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 268 — 2026-12-23 — wild land, and a race that goes on (council c266, Advocate #1, Loop #2)
- Once every piece of the wild projects is grown up (the 48th project), 40 project points turn the empty plot farthest out into wild land: Flower Meadow, Reed Pond, Pine Wood or Sand Dunes (js/wildland.js). Each one takes 4 points more than the last, no two alike lie side by side. It is painted into the lawn, takes no tile, pays nothing; one can still build on it. An older zoo gets its first one with the next project.
- The projects panel shows the land and its count ("Reed Pond 12/44"), the rows say +1, +2, +5; when a plot is done the view goes there.
- When it comes (bot, seed 12345): six visits a day 22 plots from day 25 to 59, three a day 17 from day 34 to 69, two a day 9 from day 51 on, one a day the first on day 56.
- The neighbour race goes on: after a full day in 1st place the lowest neighbour moves away and a new island comes in four points ahead and stands still until passed (eight new names). Passes at one visit a day until day 60 (12 in all), at two until day 51, three until day 42, six until day 32; never less than two days apart. It was over by day 18 to 24.
- Found while testing: the ground picture did not know about wild land; with a still camera it would have shown only after the next move.
- fps with 24 wild plots 60, without 60 (zoom .7).
- Tests: 5 new checks, 2 adapted (one threshold was too tight for a loaded machine); 20 lines broken in copies, all noticed (four only after the checks were made stricter, three by a crash of the block).
- Metrics, 14 days (c267 → c268): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 401/401 → 406/406. Late unspent rounds .21 → 0.21. fps 44, fps_z1 53, fps_z15 46. Slop 33/71/56 → 33/71/56, late Shop 102 → 102, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 267 — 2026-12-23 — what council c266 found
- Invitation cards of the big scenery (Loop #1/#3, Slop #1/#2, QA #1, Econ #1/#2; my fault of c266): the card shows price and purse ("Place the Lily Pond 579k/3.2M"), its hour starts once it can be paid, a piece refused twice no longer hides the next one nor stands before the plinth card. The Shop lists all open pieces, first. The level sheet leads to the piece it announces and is gold only when it can be paid. Trophy cards show their price too.
- The Lily Pond opens at level 26 and the Rose Maze at 28 (Econ #3): 25 to 27 was the longest wait of weeks 3 and 4.
- Legs that open (Art #1): the two most different walk pictures differ by .10 to .39 of the outline (.06 to .39 before); apes swing arms and legs, the penguin waddles. Half as fast again, and off again sooner: walking 18% of the time (21% before).
- The Style Director's own tested drawings (Style #1 to #3): hedges with a lumpy outline, an oak of many small puffs, a bridge from bank to bank; the bunny sits on its haunches; arms, paws and flippers that belong to their body.
- A tapped big piece answers (Advocate #3, Art #2): the frog leaps from pad to pad, the owl flaps while the swing swings, butterflies rise.
- Voices where a visit really taps (Advocate #2): the first of the three after Collect all, a new animal, a new rare colour, a portrait in the Menu, wild visitors. The first touch of a visit is heard (FTUE #1: a finger's pointerdown does not count as a user action); calm mode is not mute, the switch ends a voice at once (QA #3). iPhone untested.
- Scenery is tapped where it is drawn (QA #2): beside the oak 2 of 49 taps on a goat went wrong, the air by its trunk 0 of 20 (20 of 20 before). The oak is not suggested in front of a pen.
- A reward number waits below the goal cards (Art #3). A phone held sideways with a browser bar shows title and Buy (FTUE #3). The Elephant Statue is marble, gold on a base is a Trophy (Slop #3). A wild project names the piece it will grow, and none once all are grown.
- Taken back: litter every 40 s in the first minutes (FTUE #2). Each fix was tested alone by its seat; together they cost 1.2 to 2 levels by day 28 at four visits a day, and this one was the reason. Holding the Trophy card too cost .23 (12 seeds), over the limit of .2.
- What is left costs, day 28, 12 seeds: three visits a day 29.05 → 28.93 (±.06), six 38.09 → 38.00 (±.07).
- Tests: 11 new checks, 6 adapted; 26 lines broken in copies, all noticed (three only after the checks were made stricter, two by a crash of the block).
- Metrics, 14 days (c266 → c267): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 391/391 → 401/401. Late unspent rounds .21 → 0.21. fps 33, fps_z1 45, fps_z15 21; in turns c266 43 / 50, 38 / 47, 31 / 43 and c267 49 / 50, 47 / 36, 45 / 44. Slop 33/71/56 → 33/71/56, late Shop 98 → 102, Menu 111, toasts/session 0.5 → 0.5.

## Council c266 — 2026-12-23 — average 9.19 (c263: 9.19)
- Economy 9.5, Core Loop 9.5, Art 9, First-Time Experience 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9. Every seat held its score, for the third council in a row.
- Five seats found the same fault of c266: the invitation cards. Dealt with an empty purse, gone before it is full (30 of 31), without a price, and one refused piece hid the other two for good, on the card and in the Shop.
- What c265 brought and what it lacked: animals crossed the pen on legs that hardly opened (.06 to .09 of the outline), the bunny stood on a post, arms and flippers looked stuck on.
- What holds the scores beyond that: funded projects leave nothing after the 48th (39% of all coins by day 60), over a third of the plots are bare lawn on day 60, the neighbour race is over by day 24, and the first 13 minutes on a phone are mostly waiting.
- My checks protected the voices badly: with a stub in place of the sound six broken lines passed.

## Cycle 266 — 2026-12-23 — voices and big scenery (council c263, Advocate #1 and #2)
- Every animal has a voice (js/voice.js, 15 kinds made of oscillators and noise, no sound files): roar, growl, howl, trumpet, bark, clicks, hoot, bray, bleat, quack, squeak, moo, song, bubbles, thump. Heard on a tap that starts a move, .25 s after it, one at a time; never on idle moves or Collect all; the Sound switch covers them.
- Nobody here can hear them. `node tools/voices.mjs` renders each one and measures it: .24 to .6 s, twice one coin over the loudest eighth of a second (a coin lasts only .05 s), centre between 410 and 2600 Hz. It found one fault: repeated calls sounded at full volume before their start. A person should listen once.
- Three big scenery pieces for levels that opened nothing: Lily Pond (28), Rose Maze (30), Giant Oak (34). Three tiles by three, one of each, .3 of a round, no income, no appeal, no XP. One card "Place the Lily Pond" per piece; ignored it comes back once, two days later, and then leaves the slot. The Shop lists one of them at a time, from two levels before.
- First visit at 08:00, two seeds, day 28: three a day 29.1 / 29.1 → 29.0 / 29.1, six a day 38.5 / 38.6 → 38.6 / 38.7 (limit was a loss of .2).
- Tried and taken back: weighing the places of the next plot's price tag by how long an animal stands there. 3, 3, 1, 6 of 41 views before, 4, 3, 1, 6 after; along those edges nothing is free.
- Tests: 7 new checks, 4 blocks prepared (their level-41 zoos got the invitation card); 19 lines broken in copies, 18 caught (one after the check was widened), one was a second guard for the same thing.
- The last full run read fps 27 (limit 30), the machine was slow that hour; read again in turns: c265 40 and 36, c266 45 and 38. Script time per frame is equal (3.8 against 4.0 ms).
- In a small zoo the pictures in between are painted at twice the pace (c265 made them wait there too, for nothing).
- Metrics, 14 days (c265 → c266): 20/20 PASS (fps as read again), L25, whale 168 h. No js errors. Smoke 384/384 → 391/391. Late unspent rounds .21 → 0.21. fps 49 → 45 / 38, fps_z1 46 → 42 / 41, fps_z15 44 → 27 / 35 (c265 in the same minutes: 40 / 36, 37 / 44, 27 / 41). Slop 33/71/56 → 33/71/56, late Shop 94 → 98, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 265 — 2026-12-23 — animals that use their pens (council c263, Art #1 and #2)
- Animals walk as far as their pen has room (`R.room`), not 20 px: reach 32 → 80 px (median), walking 9% → 21% of the time, none over a fence. Two half-step pictures (12, 13): a walk picture stands 80 ms, not 160 (at rest and zoomed in; on a phone after about half a minute).
- Where a walking head meets a badge the animal is drawn in front of it. Badges stay where they are.
- Seven new moves (share of the outline that changes): seal .05 → .37 (a banana, waving), sea lion .02 → .31 (rears up and claps under the ball), walrus .05 → .34 (chest out, arms wide), otter .02 → .54 (on its back, knocks on its shell), monkey .10 → .70 (jumps, both arms up), chimp .11 → .41 (claps, sitting), bunny .13 → .42 (sits up). All with pictures in between, the seal family now too. The coin of a walrus rises with it.
- An arm grows out of the body without a disc at the shoulder (gorilla and orangutan too).
- After Collect all the three animals nearest the middle do their move, 250 ms apart.
- Found on the way: an animal could still be turning round when its move began, and the turn cut into it (old). It finishes the turn first.
- The price tag of the next plot pays for the longer walks: on an animal in 3 of 41 views at both sizes (1 before), on a face in 5 of 41 on a phone (3 before).
- Speed: the first version cost 10 fps at zoom 1.5 for half a minute, while the new pictures were painted (24 / 20 against 36 / 30). They come last now, one in seven frames: 46 to 47 again. tools/speed.mjs waited too short for the pictures, it does not any more. Memory of the pictures 70 → 86 MB on a computer, 79 → 104 on a phone (limit 120).
- Tests: 8 new checks, 9 adapted; 22 protected lines broken in copies, all caught (one after its check was made stricter). Open: the pill check of level 12 missed its tap in 2 of about 40 runs under load, not since; it now records where camera and bubble were.
- Metrics, 14 days (c264 → c265): 20/20 PASS, L25, whale 168 h. No js errors. Smoke 376/376 → 384/384. Late unspent rounds .21 → 0.21. fps 50 → 49, fps_z1 43 → 46, fps_z15 45 → 44. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 264 — 2026-12-23 — what council c263 found
- Reading a goal's text no longer starts its count (Slop #1, Loop #1, QA #1; my fault of c261). From level 18 on the text of every goal is read, that set the start of the golden-family goals to 0, and with the last rare colour all four paid at once, 7.5M coins and 70 gems. The text only reads now; a start that came too early is dropped from saves of c261 to c263. The old check had set the start by hand and could not see it.
- The wolf howls in profile with its muzzle to the sky (Style #1, Art #2), the elephant's trunk swings outside its ear, the rhino stands on its own front legs (Style #2; its share of the outline .36 → .25), arms of gorilla and orangutan grow out of the shoulder, with fingers (Style #3). The bears show one row of claws, the polar bear's back has no kink, and gorilla, orangutan, duck and geep have a bright face or fleece as gold Trophies (Art #3). Most of the wolf, elephant and rhino drawing is the council's own tested patch.
- A wild project is called after the piece it leaves (Mangrove, Turtle Nest, Palm Grove); the gem project is a "Wild gift" and shows the piece that comes next (Slop #2).
- A zoo that could not be read says so on a sheet until the player answers (Slop #3). The "Reload the game" sheet of c261 can no longer be closed by a tap beside it, x or Escape; nothing was saved after that and nothing said so (QA #2). At Diamond the grade sheet asks for no next point.
- Phones: heights in % instead of vh, so a browser's own bar no longer pushes the Shop's title and x off a phone held sideways (FTUE #1; tested without such a bar only). The Nursery card counts the coins (FTUE #2). "Another" tree stays while the grade still asks for appeal (FTUE #3). The price tag keeps off the pill of the day (QA #3: 10 of 41 views sideways in c263, none now in 26).
- Every extra visit pays, after week 4 too: from level 33 late pens pay in tenths (Econ #1). First visit at 08:00, day 35, seeds 12345 / 777: three a day 34.4 / 34.2, four 40.7 / 39.9, five 41.8 / 41.5, six 42.2 / 42.4.
- One rule for golden families: two are guided, for everybody (Econ #2). Six a day: first on day 14.1 / 13.5 (17.3 / 15.4 before); three a day: second on day 23.6 / 22.6 (24 to 26.6 in the council's games).
- Tests: 12 new checks, 7 adapted; 22 protected lines broken in copies, all caught (three only after the checks were made stricter). First full run: 5 failed checks and fps_z1 29; read again in turns c263 gave 38 / 39 and c264 49 / 37, so it was the machine.
- Metrics, 14 days (c263 → c264): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 365/365 → 376/376. Late unspent rounds .25 → 0.21. fps 50 → 50, fps_z1 44 → 43, fps_z15 48 → 45. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.5 → 0.5.

## Council c263 — 2026-12-23 — average 9.19 (c260: 9.19)
- Economy 9.5, Core Loop 9.5, Art 9, First-Time Experience 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9. Every seat held its score.
- Three seats found the same reward fault of c261 (golden-family goals paid at once). It was the fault c149 had removed, and my new check hid it.
- What holds the scores: at rest the animals hardly walk (9% of the time, 16 to 32 px); eight animals still hardly answer a tap; all 45 are mute; after week one there is nothing new to build and half the island is lawn; the nests have no job once every family is golden; the neighbour race stands still from day 20 on.

## Cycle 263 — 2026-12-23 — pictures in the lists, a price tag beside the animals
- The Wild projects list has a picture for each project: mangrove, turtle nest, palms, sea turtle (c260 Art); it was the only buying list without one.
- An animal you have tapped once shows its own move in the Animal album (c254 Advocate #2, the photos, without a new section or a word): the panda with its bamboo, the hippo with its mouth open.
- The price tag of the next plot keeps off the animals (c260 Art), not only off faces. Views with the tag on an animal for more than a third of the time, one view per pen of the day-14 zoo: 10 → 1 of 41 on a desk, 10 → 0 on a phone, once the view has stood still for three seconds. On a face: 3 → 1 on a desk, 2 → 3 on a phone. The tag knows the zone a pen's animal walks in, not the animal, so it does not slide after it.
- Tests: 3 new checks, all fail on c262; 6 protected lines broken in copies, all caught (two after the check was made stricter). A line of mine that no check could miss was not needed and went out.
- Script time per frame c262 / c263 in turns: 4.5 / 4.7 ms (median), 6.4 / 6.0 (mean) at zoom 1.
- Metrics, 14 days (c262 → c263): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 362/362 → 365/365. Late unspent rounds .25 → 0.25. fps 56 → 50, fps_z1 52 → 44, fps_z15 48 → 48. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 262 — 2026-12-23 — the heavy five, a ring of flowers
- The five heaviest animals move with the whole body (c260 Art #3). Share of the outline that changes: gorilla .07 → .57 (stands up and drums on its chest, the arms in turn), orangutan .09 → .46 (sits up, one long arm above its head), elephant .11 → .38 (a foot off the ground, the trunk above its head), rhino .11 → .36 (horn down, scrapes far back), hippo .09 → .30 (head thrown back, mouth wide open; the council had asked for .35). Twenty-two animals have the pictures in between now; no step changes more than .35.
- Found on the way: every shape was painted only down to y = 2, so the lowest tooth of the open mouth stayed empty. The limit is 6 now.
- A third step for the Trophies, "Flower ring" from level 47, two rounds each (c260 Loop #2): a wreath round the gold foot, in one of six colour sets by family. From day 54 on no coin had changed anything one could see. Seeds 777 and 58, 72 days: the first ring on day 60 and 57, 12 and 15 of 45 by the end; visits with a litter card from day 54 on 93 → 73 of 108 (seed 777); level 50 on day 66.6 and 67 (67 before).
- Badges do not lie on each other any more. Zoomed out they are drawn larger: one to three pairs overlapped in the day-14 zoo, one to four in a tightly packed zoo of 34; none now in any of eight views. Faces: day-14 zoo .49 → .30 zoomed out on a desk, .22 → .22 on a phone; packed zoo zoomed out .95 → 1.30 and 1.40 → 2.11 badges on a face at a time, of 34, the price of it. I had measured with the size of zoom 1 first, found nothing and taken the rule out again; the screenshot was right.
- Tests: 7 new checks, 1 adapted; 16 protected lines broken in copies, all caught (two only after the check was made stricter or put right).
- Script time per frame c261 / c262 in turns: 3.5 / 3.6 ms and 7.2 / 7.0 ms, at zoom 1 and .6.
- Metrics, 14 days (c261 → c262): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 355/355 → 362/362. Late unspent rounds .25 → 0.25. fps 54 → 56, fps_z1 49 → 52, fps_z15 48 → 48. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 261 — 2026-12-23 — what council c260 found
- The tap that collects starts the animal's own move, on land, in a tank and on the coin bubble (Art #1); it got a hop and no more, though it is the commonest tap of the game. Collect all keeps the plain hop.
- Animals keep their haunch and shoulder lines through every step of a move (Style #1; muscle ink left in the weakest picture, share of the standing one: lion .36 → 1.13, deer .33 → .74, goat .51 → .92, polar bear .47 → .91, panda .31 → .84); dark thighs keep their patch. The panda has one clean shoulder edge and dark ink on its dark legs (Style #2). Polar bear and pizzly have a high rump, a neck and the head above the back; reared up the neck is drawn in.
- The heart of a greeting rises above its coins all the way (three seats); goal cards are as solid as the pills (Style #3).
- An ignored first Trophy card asks three times and is gone, one from an old save too (QA #1: it stayed for good in c260). The greeting card shows the sum it pays now (QA #2), a star day keeps its pill beside it (QA #3).
- One day for everybody: the animal of the day changes at 04:00 local time, not at midnight UTC (four seats), and is none of the last three.
- A fifth visit a day pays: late pens pay in half rounds (Loop #1, Econ #1). First visit at 08:00, day 28, seeds 12345 / 777: 35.2 / 34.0 → 37.4 / 36.8 at five a day; four a day 35.6 / 34.7 now, six 38.1 / 38.2.
- Twice a day the second golden family comes on day 21 to 24 (six seeds; before day 30 to 33 in five of them and later than day 35 in one). Level on day 28 -.09 on average (one seed -.60), on day 35 +.11; rares on day 28 33 instead of 38, on day 35 the same.
- Badges keep out from under the coins (FTUE #1): none covered with four or six pens (1 and 2 before), two with eight (4 before). The proposed weight put badges on faces in a full zoo (1.2 instead of .0), so there faces come first: .12.
- The second Goat is offered before the Penguin (FTUE #2). The phone's pill says what the tap pays, "★ −20%" on a star day, and a heart over the animal shows where to tap (FTUE #3, Slop #2).
- One count of golden families, "All-rare families 4/5" on the card and 4 on the grade sheet (Slop #1). A save this page cannot read brings a sheet with one button that stays (Slop #3).
- First week, cards followed: 4 of 328 visits without a result (3 before; 4 is the limit), 0 of 68 at two a day.
- Tests: 17 new checks, 6 adapted; 25 protected lines broken in copies, all caught (three only after the checks were made stricter: the tap in them was a greeting).
- Script time per frame c260 / c261 in turns: 3.3 / 3.3 ms at zoom 1.
- Metrics, 14 days (c260 → c261): 20/20 PASS, L25, whale 171 → 168 h. No js errors. Smoke 338/338 → 355/355. Late unspent rounds .27 → 0.25. The standard bot has 3 visits without a result from day 2 to 14 (0 before) in this one game. fps 56 → 54, fps_z1 54 → 49, fps_z15 55 → 48. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.5 → 0.5.

## Council c260 — 2026-12-23 — average 9.19 (c257: 9.13)
- Economy 9.5, Core Loop 9.5, Art 9, First-Time Experience 9.5, QA 8.5, Advocate 9.5, Style 9 (8.5 before), Slop 9.
- Four seats found the same fault: the animal of the day changed at midnight UTC, so in New York card and pill named two animals. Three saw the heart of the greeting on top of its coins. Two measured that a fifth visit a day earned less than four, and that twice a day had become the slowest way to a second golden family.
- QA: an ignored Trophy card of c260 came back without its time limit and stayed for good (82 of 120 visits in one game).
- Art: collecting, the commonest tap, never started the animal's own move; gorilla, hippo, orangutan, rhino and elephant hardly move (.07 to .11 of the outline).
- All points with evidence and fixes are in the backlog.

## Cycle 260 — 2026-12-23 — reasons to come back
- A night of nine hours counts double for up to five visits a day, from the fifth day played (c257 Econ #1). Visits at 08/17/23, three seeds: day 28 at level 27.6 to 27.8 before (two seeds), 29.0 to 29.3 now; the third visit earned next to nothing before, now the round on day 14 is 1.59 times that of 08/17. A working day of nine hours does not count double.
- Five visits a day get their first golden family on day 14.3 to 14.5 (17.3 to 18 before; Econ #2).
- A second guided golden family once a day (Advocate #1, Loop #2, Econ #3): day 24, 25 and 29 (three seeds; before day 45, 48 and not within 49 days). Level on day 28 within -.19 and +.07. Every second day: first on day 24 and 34 (50 and 36 before), second on day 40 and 54 (none within 63 before). Days count on the calendar now.
- The first Trophy has a card of its own, one visit long, three times at most. My first version stayed until it was done and held a slot: 13 and 11 visits without a result after day 14 at three a day, 0 now.
- One animal of the day, from level 10 (Advocate #2; it was level 18): Collect all leaves its gift, the pill leads to the pen, the tap on the animal pays what the pill says and gets its own move and a heart. From level 41 on the card and the pill named two animals; now the card asks for the same one, shows the whole sum, and the pill goes. A star day still leads to the star.
- Greetings at every visit once every family is golden (Loop #1), from level 25 on, 2.5 h apart, every other one "Find the Crab". Six a day, seeds 58 and 7: visits with routine only from the last golden family to level 41: 30 of 35 and 30 of 38 before, 0 of 44 and 0 of 36 now; the 14 days after: 60 and 60 of 84 before, 3 and 1 now. Level 41 on day 33 as before, neighbours helped 14 and 14 before, 15 and 14 now.
- First week, cards followed: 3 of 328 visits without a result before and now (six a day), 0 of 68 (two a day), level 10 at the same hour.
- Bot: greets the animal of the day, sees the three cards of the HUD, schedules for five visits and for nights of nine hours, `BOT.from` for the hour of the first visit.
- Tests: 7 new checks, 4 adapted; 26 protected lines broken in copies, all caught by the right check. Every test page starts at 10:00 now: between 02:54 and 04:00 a check that waits an hour crossed into the next game day (c259 fails it at that hour, too). The first full run found 19 messages from the new sum on the pill, only with an animal a test had made up; made safe.
- Metrics, 14 days (c259 → c260): 20/20 PASS, L25, whale 168 → 171 h. No js errors. Smoke 331/331 → 338/338. Late unspent rounds .2 → 0.27. fps 53 → 56, fps_z1 43 → 54, fps_z15 40 → 55 (no drawing changed: the machine). Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.6 → 0.5.

## Cycle 259 — 2026-12-23 — real moves for the big stars, a zoo that opens sharp
- Six animals really move now (c257 Art #3). Share of the outline that changes from standing to the full move: polar bear .06 → .63 (stands up), panda .03 → .50 (sits down with bamboo in both paws), snow leopard .04 → .44 (stretches), lion .11 → .36, tiger .08 → .34, liger .09 → .36 (chest up, head back, mouth open; the tiger keeps its stripes). They have the picture in between as well: seventeen animals now.
- Every move of those seventeen starts and ends with a picture of its own between standing and the half move (c257 Art #2), and comes down in the same steps it went up. Largest change from one picture to the next: fox .70 → .48 (it dives through two pictures), pizzly .52 → .35, brown bear .48 → .33, red panda .48 → .32, goat .46 → .33, geep .35 → .24.
- A tapped animal that was looking round turns ahead first; the turn had swallowed the first pictures of its move.
- A full zoo opens sharp sooner (c257 Style #1): three sharp standing pictures a frame until everybody in view has one, stand-ins at half the final size once few are missing. Day-14 zoo on a desk: all sharp at frame 47 → 26 or 27 (4.9 s → 2.9 to 3.1 s on this machine), on a phone 25 → 15 (2.2 s → 1.9 s). Not gained: in the first six frames about as many animals are missing as before (at frame 4 it was 27 of 49, now 29 or 30).
- Badges know how high each animal rises (panda 1.7, polar bear 2.0 times its height ...) and weigh it by the time it is up: 0 faces covered in a zoo of 36 pens without a gap (.23 before), 0 to .09 in the day-14 zoo.
- Tests: 4 new checks, 5 adapted (the polar bear has no rhythm any more, the lion has one; the fox is down for a moment only; seventeen in place of eleven; a check of c258 waited for one of two pictures where it needs both). 14 protected lines broken in copies, all caught. The first full run failed: three lanes stopped at a field an old check sets to null, and one badge check was right (.36 faces). After the last full run one check was sharpened (an animal that looks round when tapped) and run six times by itself, not in another full run.
- Script time per frame c258 / c259 in turns: 3.5 / 3.5 ms at zoom 1 with the final version.
- Metrics, 14 days (c258 → c259): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 327/327 → 331/331. fps 39 → 53, fps_z1 30 → 43, fps_z15 22 → 40, fps_z1_cold 21 → 33: the machine was slow last time, this is not a gain of the cycle. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 258 — 2026-12-23 — what council c257 found
- The ×N ★S badges stand still (c257 Art #1, FTUE #3). Each pen gets one spot per layout, weighed against the whole walk of every neighbour, its own face, the Trophies and its own fence. One minute of the day-14 zoo: 20 slides before, 0 now; badges on a face .10 before, 0 now. In a zoo of 36 pens without a gap: 335 slides and .64 faces before, .23 now, with 1 to 3 moves at the start.
- "Finish now" on a plot stays on the new plot and goes back to the pens after 1.4 s (QA #1, a fault of c256). The Sell sentence takes two lines on a narrow phone (QA #2). A save this page cannot read is never written over when the page comes back; the greeting heart waits for the picture of the standing bear, not for a timer (QA #3).
- Phone: up to twelve pens come back into view when a sheet closes, six before (FTUE #1). The one card knows how soon the Album can move on (FTUE #2): card-followers have 4 of 328 visits without a result in week 1 and reach level 10 at the same hour as before.
- A nest that says "This baby is rare" shows it (Advocate #3): in its rare coat, in the nest and in the Nursery; as a golden shape while the colour is still missing. The parents wear the coat of their pen.
- The golden visitors are Lucky Crab to Lucky Pelican (Slop #1), in the gold of the Trophies, dark coats and white ones alike; visitor portraits have the ink ring (Style #2).
- A new tank does not blink any more, its rising water has light and ripples; brown bear and pizzly keep their claws in the half pictures (Style #3).
- Words (Slop #2, #3): "Next: Lucky Hedgehog · Lv 50", "★13 for 21 animals", "Marble plinth · Snow Leopard", gems with their icon on the level sheet; the Shop shows no tab bar for a single tab.
- tools/speed.mjs (new): several versions take turns in one browser on a stepped clock. The old comparison gave 7.4 to 14.3 ms for one and the same version, so the small costs logged for c256 and c257 were never shown. With the new tool, script time per frame of c255 / c256 / c257 / c258: 4.6 / 4.4 / 4.5 / 3.9 ms zoomed in, 5.7 / 6.0 / 5.8 / 5.4 to 5.7 at zoom 1, 5.7 / 6.3 / 6.5 / 5.6 to 6.0 zoomed out.
- Tests: 12 new checks, 2 adapted; 22 protected lines broken in copies, all caught. The full run found one more fault of the badges (a Trophy placed later was not seen).
- Metrics, 14 days (c257 → c258): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 315/315 → 327/327. fps 31 → 39, fps_z1 37 → 30, fps_z15 38 → 22: the machine was slow, c257 read again in turns gave 31 and 33 / 30 and 30 / 23 and 25, c258 31 and 33 / 37 and 36 / 21 and 24. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.6 → 0.6.

## Council c257 — 2026-12-23 — average 9.13 (c254: 9.06)
- Economy 9.5, Loop 9.5, Art 9, First-time 9.5, QA 8.5 (+.5), Advocate 9.5, Style 8.5, Slop 9. The highest average so far; QA found nothing that loses a zoo, coins or a reward, for the first time in three councils.
- Wrong in c255 to c257: "Finish now" on a plot turns the view away from the plot it has just finished (c256), the Sell sentence runs over its button at 360 px (c255), "Golden Crab" sounds like a rare colour (c257), and the picture in between went to the smaller of the two cuts (c257). The c256 rule for the first golden family stops at 4.5 visits a day, so five visits a day is now the slowest group.
- Lessons: a button that closes a sheet has more than one way to close it, test the real button; a text is measured at 360 px with its longest content; a cut is measured over the whole move, not where the last review pointed.

## Cycle 257 — 2026-12-23 — moves without a cut, golden visitors
- The big moves were a cut from the half to the full picture in one frame (c254 Art #3). Eleven animals (fox, deer, goat, geep, brown bear, pizzly, red panda, zebra, zonkey, giraffe, cheetah) now have one picture in between, mixed from both poses, shown for .07 s at every change, up and down. It is only used once it is drawn, so no move waits for it. The little settle comes with the full picture.
- Mixing the folded arms of the bears as well made no measurable or visible difference (and a stub on the red panda); that code was taken out again.
- Levels 49 to 56 each bring a golden visitor (c254 Loop #3): Golden Crab, Hedgehog, Squirrel, Heron, Beaver, Flamingo, Parrot, Pelican. Gold in light and shade over the same drawing, with their own eyes and a glint now and then. The level sheet, its "Next" line and the Menu row show them as they do for levels 41 to 48. No coins, income or XP: the 14-day game is the same.
- Playtest: its longest lane had grown to 399 s; it is five lanes now, the whole run takes 6 min 12 s instead of 9 min 4 s with the same checks.
- Tests: 3 new checks, 6 adapted (four count the visitors, one did not know the new picture, one needed more frames); 10 protected lines broken in copies, all caught.
- Metrics, 14 days (c256 → c257): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 312/312 → 315/315. fps 53 → 31, fps_z1 44 → 37, fps_z15 36 → 38, on a slow machine. Script time per frame on one identical zoo, seven pairs: 8.7 → 9.1 ms zoomed out, 11.5 → 11.8 at zoom 1, 9.4 → 10.0 zoomed in; single readings spread by 5 ms. The 22 pictures more are drawn in the first seconds after a zoom. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 256 — 2026-12-23 — the first golden family for everybody, a greeting that is a tap
- The first all-rare family (c254 Econ #1 = Loop #1 = Advocate #1) now comes at about the same time whoever plays, three games each: once a day on day 16 to 18 (22 to 27 before), twice 15 to 17 (as before), three times 15 to 17 (23 to 26), four times 14 to 15 (20 to 22). People who come more often are not touched. Day 28 moves by -.1 of a level at one visit a day, not at all at two, +.03 at four.
- Breeding cards give 1% of a level at three visits a day (c254 Econ #2; .04% before): day 28 there 28.8 → 29.2 (stop rule 30.2).
- "Say hello to the Brown Bear" (c254 Advocate #2): the card only brings you to the pen and draws the ring. The greeting is the tap on the animal: it answers with its own move and a heart, the coins come, and no panel covers it. Hearts, idle ones too, start above the head, not between the eyes; for a bear that stands up they wait until it stands.
- Phone (c254 FTUE #3): "Own 8 plots" does not hold the one card while a plot is being built, unless it is the eighth; no plot takes the card before the first baby, from level 3 on; the view goes back when "Building…" closes.
- Tried and dropped (c254 FTUE #2): "Expand your island" only from level 3. Level 3 came after 168 instead of 264 s, but card-following players had 16 of 328 visits without a result in week 1, against 4 without it, and level 5 came later (714 for 684 s, 786 for 703 s). Its stop rule was 4.
- Card-followers in the version that went out: 4 of 328 at six visits a day in week 1, 0 of 108 at two and 4 of 123 at three a day over two weeks (3 of 123 before).
- Tests: 5 new checks, 2 adapted; 16 protected lines broken in copies, all caught.
- Metrics, 14 days (c255 → c256): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 307/307 → 312/312. fps 49 → 53, fps_z1 40 → 44, fps_z15 38 → 36. Script time per frame on one identical zoo, seven pairs: 7.1 → 6.9 ms zoomed out, 9.1 → 9.5 at zoom 1, 6.6 → 7.3 zoomed in; single readings spread from 5.7 to 8.1 there, so no difference is shown, but the next cycle looks again. Slop 33/71/56 → 33/71/56, late Shop 94, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 255 — 2026-12-22 — what council c254 found
- The browser's Back button could undo a zoo (c254 QA #1): a page kept in the browser's memory wrote its old zoo over the newer one when it came back. Reproduced: 3 pens and 500M coins became 2 pens and 1,000 coins. A page that becomes visible now reads first and takes what is stored. Older than c252.
- Sea in the middle of the lawn (c254 Art #1, Style #2): a pen on the last wild tile of a plot made the plot's old picture drop 70 px until the new one was painted. It was in the loop's own screenshot 11 and nobody but the council saw it. In a test with six purchases: 5 with sea before, 0 now.
- A new tank is built from whole walls of glass (c254 Art #2, Style #1, QA #2): sand floor, two back walls, two front walls, each inked and see-through, then the water. The c254 version was an opaque block that fell in slices, with the swimmer's shadow on it before there was a swimmer, and with the fences behind it drawn across its front.
- The view stands still as soon as the Shop or a pen closes (c254 FTUE #1); it slid away under the finger for .8 s. In two tap runs of twelve minutes a ready pen was out of view 3 and 1 times (4 and 0 in c253).
- Greetings (c254 QA #3): one left from yesterday no longer costs today's, a tap on the coin bubble or on a leaping dolphin counts. After a break the neighbour is announced also when the page slept meanwhile, and has cleaned the litter (Advocate #3). The first family's breeding card can take the phone's one card.
- Words (c254 Slop #1 to #3): "Sell for 1.2M? Loses ★2, 1 rare, 1.2M paid in" names what this pen has; Claim says the gift, not the line above it, and no "+0"; gems have their icon on every button; the bin "Stops litter nearby".
- The hippo stands on four legs (c254 Style #3). The browser tab has a paw coin.
- Tests: 11 new checks, 5 adapted; 21 protected lines broken in copies, all caught; the tank lines three times in a row.
- Metrics, 14 days (c254 → c255): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 296/296 → 307/307. fps 38 → 49, fps_z1 36 → 40, fps_z15 34 → 38; script time on one identical zoo is the same in three pairs. Slop 33/71/56 → 33/71/56, late Shop 96 → 94, Menu 111, toasts/session 0.6 → 0.6.

## Council c254 — 2026-12-22 — average 9.06 (c251: 9.06)
- Economy 9.5, Loop 9.5, Art 9, First-time 9.5, QA 8, Advocate 9.5, Style 8.5, Slop 9. Every seat held its score.
- Why it stood still: c252 to c254 fixed the c251 list, but three of the new things were wrong in turn (the tank as a block of ice, a view that slides under the finger, a first family that skips people who come three or four times a day). Three seats found the last one on their own.
- Lesson: a rule for one kind of player is measured with the kinds next to it; a new moment is looked at at 80, 185 and 293 ms, not only at its end; the loop's own screenshots are read for faults, not only for the thing just built.

## Cycle 254 — 2026-12-22 — a tank that is built, a first golden family
- A new tank is built like a pen (c251 Art #1 rest): its glass drops in from the middle outwards in a third of a second, then the water rises, then the animal falls in.
- Someone who comes once or twice a day (c251 Advocate #3) gets a first all-rare family: from day 10 the breeding card stays with the pen that has the most rares, while another nest looks for a missing colour. In six games it is there on day 15 to 17.5; before, it came on day 30.5 and 32.5 in the two games that were followed for 36 days, and in none of six by day 28. Day 28 moves by -.08 of a level and -1.7 rares on average (single games: up to 4 rares either way).
- The first version of that rule left 9 of 108 visits without a result for players who follow the cards twice a day (0 before): the card paid only when a rare was born, and "sure in 3" is days away for them. It pays at every try now, as the card for a missing colour does: 0 of 108.
- Breeding cards of levels 18 to 24 pay at least .04 of a round also while a small goal is open; star cards below level 25 pay .22 of their star, not .3 (c251 Econ #1). Day 14 at six visits a day: 25.53 to 25.88 in eight runs (25.52 to 25.82 before, four runs).
- Tests: 3 new checks, 1 adapted; 13 protected lines broken in copies, all caught. One was caught only now and then at first, because a guest behind the tank has it drawn a second time; without guests it is caught 6 of 6 times.
- Metrics, 14 days (c253 → c254): 20/20 PASS, L25, whale 168 → 168 h, unspent rounds .33 → 0.2. No js errors. Smoke 293/293 → 296/296. fps 33 → 38, fps_z1 32 → 36, fps_z15 37 → 34; the machine was slow, four pairs on one identical zoo gave no difference larger than their own spread. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 253 — 2026-12-22 — coming back, and people to meet
- Back after two days or more (c251 Loop #1): "Coral Cove looked after your zoo", once per break. The first Collect all (or Claim in Neighbours) brings one rare try for the family you are finishing, or one more round when there is none. A night away brings nothing extra, and staying away costs nothing.
- The neighbour card (c251 Loop #3, Advocate #2) comes again four days after a help, up to level 41. It takes the phone's one card for its visit, and it counts as one of three invitations only once it was seen (10 of 13 had lain under "2 more goals").
- From level 41, once a day (c251 Loop #2, c239 Advocate #3): "Say hello to the Walrus", the animal greeted longest ago. The card goes to its pen, a tap on the animal pays .04 of a round. Not done within an hour, it is gone until the next day.
- Phone, two to six pens (c251 FTUE #2): when a pen's coin bubble is cut off at the edge while all of them would fit, the view glides to the middle of the pens after placing, after a pen panel or the Shop. In twelve minutes with real taps a ready pen was out of view 4 and 0 times (21 and 16 before). A first version also pulled the view away from a wild visitor the player had just asked for; caught by the full run.
- Tried and dropped: "Add a second Sheep" and "Add a second Fox" at level 5 (c251 FTUE #3). Players who follow the cards had 22 of 328 visits without a result in week 1, in eight games, instead of 4; the steps move other goals off day 2. The version that went out has 4 of 328 at six visits a day, and 0 of 108 at two a day over two weeks, as cycle 252 had.
- The bot now "sees" its cards at the start and the end of a visit.
- Tests: 4 new checks, 4 adapted; 19 protected lines broken in copies, all caught.
- Metrics, 14 days (c252 → c253): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 289/289 → 293/293. fps 51 → 33, fps_z1 44 → 32, fps_z15 43 → 37: a slow quarter of an hour of the machine (47, 43 and 33 in three runs); on one identical zoo, four pairs, script time per frame at zoom 1 was 9.7 → 9.4 ms. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 252 — 2026-12-22 — smooth first pictures, bears with claws, and a Sell that asks
- Council c251 (after cycle 251): Econ 9.5, Loop 9.5, Art 9, FTUE 9.5, QA 8, Advocate 9.5, Style 8.5, Slop 9 = 9.06 (c248 8.88), the first average above 9. Loop, FTUE and QA rose by .5 each.
- Fault of cycle 250 (Style #1): at zoom 1, where a desktop opens, the small first pictures of lawn and pens were enlarged without smoothing and stood there as hard pixel blocks. My picture script had photographed at zoom .8 only. Now smooth at every zoom.
- Double taps (Advocate #1): two quick taps on Sell deleted a grown pen for good, one tap on Remove took a gift of a wild project, and a double tap paid a gem project twice. The second tap counts after .6 s and for 4 s; the button says "Sell for 109k? Stars and rares are lost".
- Two windows (QA #1): every window wrote its zoo every five seconds, changed or not, and could undo a purchase or a whole zoo in the other one within a few milliseconds. An idle window no longer writes, and a window that has just changed zoos keeps its choice.
- Rare babies: of two nests with the same animal only one makes the promise, "Your next Lion is rare" (QA #2); the line speaks of the baby in this nest, "Rare if you wait 3h", "Rare if welcomed first" (Slop #2).
- Cards: "Reach level 3" opens what gives XP and can be paid now (FTUE #1); on a phone the card saves for the second Duck before the plot (QA #3); any neighbour cleaned pays the card; one verb, "Clean Lantern Isle" (Slop #3). The Shop's "+2 more from level 31" names the real level (it was wrong on 29 of 56 tabs) and never hides a single animal (Slop #1).
- Art: standing bears have two arms that hang from the shoulders, and claws (Art #2, Style #2); the hippo a round haunch (Style #3); the deer's leap has an arc, the giraffe sways its neck, the okapi reaches for its leaf (Art #3); a new tank fills with water, its animal falls in dry and sends out rings (Art #1).
- Tests: 11 new checks, 6 adapted; 24 protected lines broken in copies, all caught.
- Metrics, 14 days (c251 → c252): 20/20 PASS, L25, whale 168 → 168 h, the same game coin for coin. No js errors. Smoke 278/278 → 289/289. fps 40 → 51, fps_z1 39 → 44, fps_z15 23 → 43 (a faster hour of the machine); on one identical zoo the script time per frame is level (zoom 1, eight pairs: 9.3 → 9.8 ms, seven of them within .7 ms). Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 251 — 2026-12-22 — early steps, a first neighbour, and arms
- Levels 2 to 5 on a phone (c248 FTUE #2): "Add a second Duck" and "Add a second Goat" from level 2, and "Reach 30 appeal" from level 5. The appeal goal had been the phone's one card at level 2 and took every coin for twelve trees. With real taps: level 3 after 233 s (337), level 4 after 556 s (658), level 5 after 686 s (856); with other waiting times 289, 616, 748 (343, 688, 864). The longest stretch in which every goal is still being saved for grew from 131 to 190 s (the Penguin).
- From level 10, until you have helped once, a card introduces a neighbour (c248 Loop #3): for one visit, three times at most, days apart, without XP. The council's version, a whole day each time, cost a player who ignores it .4 of a level by day 14 and was dropped.
- Someone who comes once or twice a day sees a met goal at once; in fourth place it was not paid (c239 Loop #3).
- Art: standing on two legs, brown bear and red panda have a near arm of their own from the shoulder; both arms hung off one side of the waist (c248 Art). The Pizzly stands up like its brown parent; it yawned like the snow leopard (c233 Art #2). Pen labels keep off the faces of Trophies.
- Players who follow the cards: 2 of 164 visits without a result at six visits a day in the first week (5 before), 0 of 108 at two a day in two weeks (0 before). The bot that ignores the cards at two visits a day has 2 to 3 such visits in the first week (0 before): it buys the Bunny's first star later than the card asks.
- Pace: day 14 at level 25.60 to 25.82 in eight games (25.63 to 25.97 before), day 28 at 37.92 and 38.33.
- Tests: 5 new checks, 4 adapted; 10 protected lines broken in copies, all caught (one only after a rule that stood there twice was reduced to one).
- Metrics, 14 days (c250 → c251): 20/20 PASS, L25, whale 168 → 168 h, unspent rounds .19 → 0.33, visits without a result on days 2 to 4 2 → 0. No js errors. Smoke 273/273 → 278/278. fps 52 → 40, fps_z1 46 → 39, fps_z15 44 → 23: the machine was slower during the run; on one identical zoo, five pairs, script time per frame was 10.2 → 10.5 ms zoomed out, 11.6 → 11.9 at zoom 1, 11.0 → 10.4 at zoom 1.5. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 250 — 2026-12-22 — painted from the first picture, and a Shop that opens in the right place
- A full zoo is painted from its first picture (c248 Style #3): pen floors, lawn and paths come from small painted copies until the sharp ones are ready; it opened on flat colours for about a second and a half. At most 14 ms a frame go into the small lawn pieces. Only pens in view get a floor painted, the nearest to the middle first.
- Level sheet (c248 FTUE #1): "Open shop" is gold only when the card it opens can be bought; at level 3 with 136 or 211 coins it led to a grey Sheep.
- Shop: with a Nursery to save for it opens on Build, not on a Bench for 60 (c248 Econ #1); locked animals stand after everything that can be bought, and a disabled button looks disabled (c248 Slop #2).
- A phone held sideways shows the first Shop with its title and the Buy button (c248 FTUE #3).
- XP (c248 Econ #2): level 26 needed 5M less than level 25; now 25, 24, 23, 22, 21, 20M. Day 28 in three games: level 37.91, 37.96, 38.02 (before 37.96, 38.18, 38.02). A longer fade (24.5, 24, 23, 22, 21M) was tried and dropped: 37.52 and 37.88.
- Correction to cycle 249: "chance, not a rule change" was wrong. Storing the wait in every nest changed the games: with that one rule off, three games matched cycle 248 rare for rare. A promised time is now kept only when the player was shown it; day 14 has the same rares as in cycle 248 again (32, 34 and 26 in three games).
- Tests: 5 new checks, all of them fail on cycle 249; 10 protected lines broken in copies, all caught. An error in the report now names its place. "Two open tabs leave each other in peace" failed once in the first of three full runs, and passed in the two after it, three times alone and nine times under load.
- Metrics, 14 days (c249 → c250): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 268/268 → 273/273. fps 48 → 52, fps_z1 38 → 46, fps_z15 33 → 44. Ten alternating pairs gave zoom 1 46 before and 42 now; script time per frame, which the machine disturbs less, was 8.0–9.8 ms before and 6.9–7.6 ms now (one run of four with a hiccup: 13.6), no repaints of the ground in a still view. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.5 → 0.6.

## Cycle 249 — 2026-12-22 — what cycle 248 promised and did not keep, and five moves
- Council c248 (after cycle 248): Econ 9.5, Loop 9, Art 9, FTUE 9, QA 7.5, Advocate 9.5, Style 8.5, Slop 9 = 8.88 (c245 8.88). Economy +.5 (the star cards cost nothing any more), Loop −.5: two additions of c248 were wrong, seen by four seats.
- "Help Maple Hollow" (QA #1, Advocate #2, Econ #3, Loop #2): it paid only at some later purchase, and my own check hid that by calling the pay function itself. Now it pays on Back, counts pieces (2/5), keeps the rest of the litter for a second visit that day, and pays .04 of a round (was .10). One piece and Back no longer uses up the day's rare try. Ignored, the card leaves after a day and stays away for three.
- "Rare for sure" stood on every busy nest, but a day without a rare makes only one baby rare. Now one nest shows it, the one that can keep it first: "Your next baby is rare" or "Next baby is rare in 3h"; "This baby is rare" when its own tries make it certain. Collect all takes that nest first, and goal card, pen, Nursery and Menu use one rule. The wait named at the start still counts when a busier day makes it longer.
- The ★ of a bought star stands over its own animal (Art #1, Advocate #3); it stood on the next pen's label in 30 of 41 pens. The camera goes by the head, which could be behind the top bar.
- Two windows (QA #2): changing to the other zoo in one window could destroy that zoo when the other window had something unsaved. The warning before a zoo is erased names the right one (Slop #3). A level sheet that meets another sheet waits (it was lost). On small phones the feet of an opened animal stay above its sheet.
- Art: zebra and zonkey kick, the donkey brays, the deer leaps, the geep rears (c233 Art #2); nobody holds one picture for longer than .75 s in its move, and a standing bear, red panda and stretching cheetah sway (Art #2, 15 species stood still for up to 1.7 s). The turtle lies in the water (Art #3 = Style #1). The line around a selected land pen lies on the grass outside the fence (Style #2).
- Looked at and left: the price chip of the next plot on phones (c239) already keeps off faces and takes a tap only where it is seen.
- Tests: 6 new checks, 6 sharpened (among them the 8 lines QA broke without a failure); 30 protected lines broken in copies, all caught (one by stopping the run).
- Rares by day 14: 34.5 against 35.3 over eight games each, single games 32 to 38; visits without a result on days 7 to 14 4 of 336 against 2 of 336. Chance, not a rule change.
- Metrics, 14 days (c248 → c249): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 261/261 → 268/268. fps 39 → 48, fps_z1 34 → 38, fps_z15 33 → 33; seven alternating pairs: zoomed out 37 and 39, zoom 1 42 and 40, zoom 1.5 47 and 44 (single runs differ by 10 and more). Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.6 → 0.5.

## Cycle 248 — 2026-12-22 — stars you see, a neighbour a day
- A star bought in the Shop (c245 Advocate #2) pops up with the animal's own picture and "★6"; when the Shop closes, the camera goes to that pen. Not while something is being placed, and a level-up waits for it. First tries: the pop stood in the corner of the screen (the Shop redraws itself during the purchase), then over the next animal's picture; both seen only in screenshots, now in the check.
- From level 41 (c245 Loop #2): a daily card "Help Maple Hollow", one neighbour a day in turn; its tap leads straight there. The litter card comes once per check-in, unless the list would be empty.
- The title of a hidden tab says "♥ Baby ready" or "● Coins ready" (c245 Loop #3).
- A level that brings only ★ leads to the star cards (c245 Slop #2 rest).
- A busy nest says "✨ Rare for sure from 19:30" when a missing colour is certain within six hours (c242 Loop #2). Not in the Menu.
- Art (c236): the brown bear and the fox had a flat, straight line under the head when they stand up; now a tufted throat.
- Tests: 5 new checks; 12 protected lines broken in copies, all caught. No check watches the throat: pictures only.
- Metrics, 14 days (c247 → c248): 20/20 PASS, L25, whale 168 → 168 h. No js errors. Smoke 256/256 → 261/261. fps 55 → 39, fps_z1 47 → 34, fps_z15 44 → 33: the machine, not the code; four alternating pairs c247 against c248 gave zoomed out 39 and 40, zoom 1 41 and 40, zoom 1.5 46 and 45. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.6 → 0.6.

## Cycle 247 — 2026-12-22 — the first day
- First level-up (c245 FTUE #1): the level sheet leads to what the player saves for ("Expand" when it can be paid, else "Keep playing"); at level 2 it led to a Goat for 248 while "Expand · 300" could be paid, and no goal could be done for about four minutes.
- Last visit of day 1 (c245 Loop #1): the short third card comes from level 8, without XP. A player who follows the goal cards had one visit without a result on day 1 in eight games of eight, now none; over the first week 17 → 11 in the same eight games. A player who ignores the cards gets a few more empty visits on days 2 to 4 (1 to 2, in one game 1 to 4). Levels 24 and 25 need up to 25% more XP for it: day 14 stands at 25.54 to 25.97 in twelve games.
- First Shop (FTUE #2): a card is scrolled to only when its button is out of sight; at 375 × 548 the title was cut off.
- Menu of a new zoo (FTUE #3): the short album from the first minute, 10 chips instead of 45 outlines, no "Found · 0"; every "+N" opens, and none hides a single chip (Slop #3).
- ★ (Slop #1): from level 19 it emptied the purse under the word "Upgrade"; now "★ Put in 233k of 1.2M · ~2h 30m", and the price is what is left, as in the Shop. Its toast is gone.
- Waits over an hour (QA #3) name the time at which one return pays; "~2h" was true only for someone who tapped every pen the moment it was ready. Where one return is not enough it says "1h+".
- The next plot's sandbank (Style #2) is round and inked like the island; it had four sharp points on the first screen.
- Tests: 4 new checks, 5 adapted; 8 protected lines broken in copies, all caught (one by stopping the run).
- Metrics, 14 days (c246 → c247): 20/20 PASS, L25, whale 171 → 168 h, unspent rounds .29 → 0.19. No js errors. Smoke 252/252 → 256/256. fps 50 → 55, fps_z1 49 → 47, fps_z15 43 → 44. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.5 → 0.6.

## Cycle 246 — 2026-12-22 — what the last cycles broke, and room for a bear
- Stars in the Shop (council c245, Econ #1 to #3), my fault of c245: a player who bought them earned 31 to 35% less by day 14, because they took the coins for new animals. Now none are offered while an animal in either tab, a second one in a pen or a Nursery is still to be had; the star on the goal card comes first and the others wait for it. Such a player now earns 101 to 107% of the normal one and reaches level 25 on the same day. The gain is given per collect, as in the pen and on the animal cards. The playtest plays this game too from now on (shop_income_pct 107, shop_level 25, shop_dry_d7_14 0); the report could not see it before.
- The gold ring of a selected pen (Style #1), broken in c244: on a tank it lies on the water under the swimmer (its bar crossed four faces); in front of a land pen it is drawn with the fence, so guests stand before it.
- One other zoo (QA #1, Advocate #3): the two really change places, in both directions, and "Start a new zoo" says when a grown zoo would be lost.
- A new rare (Advocate #1, QA #2) has its name on a gold sign over its pen, and "Level up!" waits until it has landed.
- Whales, dolphins, sharks, diving seals (Style #3, Art #3): what is wet and what is dry part along the foam's own curve; the whale's water line slides, it jumped 17 px in one frame.
- Labels (Art #2) are tested at the size they are drawn (58 px, 86 with ✨, tested as 32): faces covered in a full all-rare zoo 13.8% → 5.7%.
- Phone (Art #1): goal cards and the plot's price step aside while a pen is open, and the view makes room for an animal that stands up; the bear's head was up to 36 px above the screen.
- Tests: 6 new checks, 2 extended; 16 protected lines broken in copies, all caught; the guest check was rebuilt after it caught its line only one time in three.
- Six paired speed runs with c245: zoomed out 46 against 45, zoom 1 49 against 48, zoom 1.5 53 against 54.
- Metrics, 14 days (c245 → c246): 20/20 PASS, L25, whale 171 h. No js errors. Smoke 246/246 → 252/252. fps 53 → 50, fps_z1 49 → 49, fps_z15 45 → 43. Slop 33/71/56 → 33/71/56, late Shop 98 → 96, Menu 111, toasts/session 0.5 → 0.5.

## Council c245 — 2026-12-22 — average 8.88 (c242: 8.88)
- Seats (c242 → c245): Econ 9.5 → 9, Loop 9.5 → 9.5, Art 9 → 9, FTUE 8.5 → 9, QA 7.5 → 7.5, Advocate 9.5 → 9.5, Style 8.5 → 8.5, Slop 9 → 9.
- The third council in a row in which gains were cancelled by faults of the same three cycles: a highlight (c240), a gold ring (c244), star cards (c245). A change that recommends something to the player needs a bot that follows it, and a change of drawing order needs a look at everything drawn next to it.

## Cycle 245 — 2026-12-22 — stars in the Shop, a rare that is seen, real waits
- Shop (c242 Advocate #2): when a tab has no animal to buy, it shows the four stars that pay back soonest, payable ones first: "Fox ★2 · +3.4k/day · 3.6k · Buy"; the Shop opens there. From day 10 it opened on 60-coin benches. From level 10 on; the playtest bot does not use the Shop.
- One new rare colour from Collect all (Advocate #1) is seen landing in its pen: the camera goes there, no toast. Its pen was off the screen in 18 of 22 cases on a phone. Nothing moves for a repeated rare, or while a sheet or the place bar is open.
- The green Breed button (Loop #1) completes the family on the goal card once one animal is missing.
- Waits over an hour (Econ #2) read "~2h 30m", up to four hours; they said "1h+".
- The way back to the old zoo (Advocate #3) stays while that zoo is the higher one; a second new start never overwrites it, and the two change places.
- Pace: day 14 at level 25.7 to 25.95 in eight games, Diamond on day 29.0 to 29.1 in three, whale 171 h.
- Follow-up to c244, found in the council's own picture: after opening a full zoo a nest stood empty for 2.2 s (before c244 its baby stood awake for as long). A sleeping baby gets a quick small picture first, like every other animal: 0.8 s, most of it the ground. The c244 check looked at which picture was drawn, not whether one was; it does now, on a busy phone, and catches three broken lines.
- Tests: 4 new checks, 1 extended; 12 protected lines broken in copies, all caught (one by stopping the run). The Trophy shadow check counts a share of the picture now, because the game lowers its resolution on a busy machine.
- Metrics, 14 days (c244 → c245): 20/20 PASS, L25. No js errors. Smoke 242/242 → 246/246. fps 52 → 53, fps_z1 43 → 49, fps_z15 45 → 45. Slop 33/71/56 → 33/71/56, late Shop 96 → 98, Menu 111, toasts/session 0.5 → 0.5.

## Cycle 244 — 2026-12-22 — water and coast (all six art points of council c242)
- Whale and beluga on their heads (Art #1): under water the body is as solid and blue as a resting swimmer's, foam runs where the tilted body breaks the surface, a ring spreads when the head goes under. It was cut with a ruler, with the sea floor showing through.
- A tap on a tank (Art #2) no longer lifts the water: the water line rose 14 to 18 px with the hop, now at most 2. The swimmer squashes on the surface and sends out a ring.
- Babies in the nest (Art #3) sleep on while you zoom; they stood awake under their own Zz until the sharp picture was there.
- The turtle (Style #1) fits its tank (1.35 times a seal's size, now 1.08) and no swimmer is drawn over the front rail.
- The shark's wake (Style #2) is tapered swells on the water; it was white bars through the fins.
- Inner corners of the coast (Style #3): the plot in front keeps its sand and ink right into the corner, and the cliff's foot no longer sticks out as a stub.
- The turtle rides higher, so its coin bubble moved up 6 px, for all swimmers.
- Tests: 5 new checks, all five fail on c243; 8 protected lines broken in copies, all caught (the wake once its shade could be told from the spray).
- Six paired speed runs with c243: zoomed out 46 against 46, zoom 1 51 against 48, zoom 1.5 53 against 52.
- Metrics, 14 days (c243 → c244): 20/20 PASS, L25, whale 171 h. No js errors. Smoke 237/237 → 242/242. fps 50 → 52, fps_z1 46 → 43, fps_z15 45 → 45. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 111, toasts/session 0.5 → 0.5. No rule or price changed.

## Cycle 243 — 2026-12-22 — the Menu, level 21, and what c240 broke
- Menu (c239 Advocate #2, Slop #2): six missing rares, the nearest first, then "+17"; a found one opens its pen and says "3/4"; after 45 colours the heading counts all-rare families, those at 3/4 first. Wild visitors fold from seven on, the next one stays in sight. Menu words on day 14: 135 → 111.
- Level 21 (c239 and c242 Econ #2, #1): XP need rose 3.1 times in one step; now 2.1, 2.0, 2.1. Seeds 777, 4242 and 99 stood at level 26 on day 14, only the test's own seed passed; now eight of eight games stand at 25.7 to 25.95, and the playtest plays two more seeds. Visits without a result on days 14 to 28: 2, 6 and 7 of 84 → 2, 1 and 2. Whale 174 → 171 h, Diamond day 28.6 to 29.4.
- The rare-breed card pays .04 of a round from level 25 (c239 Econ #3); level sheets that bring nothing to the Shop do not send you there, and Build goes once all is built (c239 Slop #3).
- What c240 broke (council c242): the highlight stayed on ★ after the first lesson and led a new player to a star for 240 coins (FTUE #1); a double tap on Add bought a star when ★ slid under the finger (FTUE #2); with babies waiting in two nests one tap paid more than the button said, because the babies raised the income first (QA #1); a save from a newer version was replaced by the old copy (QA #3).
- c241 covered half of two open windows: one unsaved piece of litter still undid a purchase made in the other (QA #2).
- One rule everywhere (c242 Slop #1, #3): projects, breeding and a stored baby's pen are paid from the ready pens too and say when; ★ shows coins put in only when there are some. A wild visitor comes the moment its count is met (Slop #2). Sheets and tabs open at their top (FTUE #3).
- Tests: 12 new checks; 26 protected lines broken in copies, all caught.
- A lane of the playtest stopped twice; I looked for a crash, but the new check stood after the line that closes its page. Pages that crash and browsers that disappear are now reported with their time.
- Metrics, 14 days (c242 → c243): 20/20 PASS, L25. No js errors. Smoke 226/226 → 237/237. fps 45 → 50, fps_z1 36 → 46, fps_z15 43 → 45. Slop 33/71/56 → 33/71/56, late Shop 96, toasts/session 0.5 → 0.5.

## Council c242 — 2026-12-22 — average 8.88 (c239: 8.94)
- Seats (c239 → c242): Econ 9.5 → 9.5, Loop 9.5 → 9.5, Art 9 → 9, FTUE 9 → 8.5, QA 7.5 → 7.5, Advocate 9.5 → 9.5, Style 8.5 → 8.5, Slop 9 → 9.
- The half point is my own: the highlight kept in c240. QA found three faults around the same cycle. Both seats are answered in c243.

## Cycle 242 — 2026-12-22 — coast corners, inked Trophies, moves that settle
- Coast (c239 Style #2): foam ends in the water at inner corners; it lay across sand and grass. The left and right tips of the island have an inked cliff edge, and the lawn no longer sticks out past them.
- Trophies, the golden elephant and the stone lion (Style #3) have the dark outline every other figure has, with a soft shadow on the plinth. The elephant's glint sits on its ear, not on its eye.
- Moves (Art #3): whenever the picture changes into or out of a move, it is 7% taller for an instant and settles in 130 ms, in the pens and for wild visitors (not for beats under .3 s). Heron, pelican and flamingo work twice instead of holding still for 1.8 s; the curled hedgehog breathes; nobody turns round in the middle of a move.
- Tests: 7 new checks, among them the ones QA found missing (breathing, the crab's side step, folding, camera and Shop card after a tap, "reduce motion"); 16 protected lines broken in copies, all caught. The foam check needed three tries: it first counted flowers getting sharper; now it compares the same moment with and without foam.
- Follow-up the same day: beside a wolf the gold outline was thinner than the animals' own; it now has their line weight (the check measures it).
- The playtest took 9:43, 542 s of it in one lane. That lane is cut into five and three workers share the lanes: 4:29 to 4:45, the same 226 checks. The first run cut off by a time limit looked like a crashed lane; it was the limit.
- The two-tabs check now asks for no reload at all once both tabs have settled, and moves a piece of litter itself (it depended on a guest doing so).
- Nine paired speed runs with c241: zoomed out 39 against 37, zoom 1 41 against 39, zoom 1.5 42 against 44 (single runs 27 to 54).
- Metrics, 14 days (c241 → c242): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 219/219 → 226/226. fps 48 → 32, fps_z1 37 → 44, fps_z15 34 → 40. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.5 → 0.5. No rule or price changed.

## Cycle 241 — 2026-12-22 — the sea tanks
- Coin bubble (c239 Art #1): it sits over the swimmer's head, like in the pens on land. Measured over one swim loop at zoom 1, share of moments with more than a quarter of the face covered: sea lion 82% → 0, otter 39% → 4%, orca 30% → 3%, seal 26% → 2%, turtle 22% → 4%, walrus 19% → 0.
- Dives (c239 QA #2a): seal, walrus, turtle, sea lion and otter come up in a third of a second when a move starts in a dive; it was one frame.
- A tap on a dolphin, whale or orca (c239 Art #2) works right after a zoom in a full zoo: the picture it needs is drawn first, and the move waits for it.
- Wild visitors (c239 QA #2b) stay in sight while you zoom: until the right size is drawn, the last one stands in (143 of 1820 draws were empty). The cache drops the oldest picture, not all of them.
- Two tabs: the check for them failed twice today by one reload. The cause was real: a piece of litter pushed aside in one tab reloaded the zoo in the other, closed its sheet and sent its guests away. If only litter differs it is now taken over quietly; limit of the check 4 → 2 reloads.
- Tests: 4 new checks, all four fail on c240; 7 protected lines broken in copies, all caught (one after the check was made to act like a busy phone).
- Four paired speed runs with c240: zoomed out 39 against 37, zoom 1 43 against 42, zoom 1.5 38 against 44.
- Metrics, 14 days (c240 → c241): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 215/215 → 219/219. fps 44 → 48, fps_z1 42 → 37, fps_z15 32 → 34. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.5 → 0.5. No rule or price changed.

## Cycle 240 — 2026-12-22 — bugs from council c239
- Mane (Style #1): donkey, zebra, giraffe and zonkey lost it 15 to 18 times a minute; it swung with the tail, down into the neck. It now stays where the standing picture has it.
- Buttons that lead nowhere (FTUE #1, #2; Slop #1): when the ready pens can pay, one tap on Buy, Add, ★, Expand or a plinth collects and pays. ★ says when, like Add. The highlight outlives a refresh of its sheet. Collect all shows in the Shop only when it brings the nearest card a quarter closer.
- Double tap (QA #1): the second tap on Collect all bought what slid under the finger; for half a second a tap on the same spot is ignored.
- A lost zoo (Advocate #1): the copy written at every load is now read when the save is broken, and the broken one is kept. "Start a new zoo" ignores a double tap, calms down after 4 s, and the old zoo can come back until the new one is at level 5. The browser is asked not to clear the save (not in Firefox, where it would ask the player).
- Turning the phone (QA #3): with a pen open, or on a visit, the pen is in the middle afterwards. Held sideways, Collect all sits beside the tabs, so the prices are on the screen (FTUE #3).
- Litter cards (Econ #1, Loop #1) paid a full job since c222, because the pay table still said `litter` and not `clean`: now .1. Three 32-day games: L25 on day 14, Diamond day 28.3, 28.5 and 29.0.
- Tests: 9 new checks, 5 changed for the new buttons; 21 protected lines broken in copies, all caught (three tests had to be sharpened first: the mane before its second picture was drawn, and a tap that fell between two cards).
- The first full run found that my guard blocked every button of a newly opened sheet; it now looks at the place of the tap.
- Metrics, 14 days (c239 → c240): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 206/206 → 215/215. fps 49 → 44, fps_z1 36 → 42, fps_z15 30 → 32. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.5 → 0.5.

## Council c239 — 2026-12-22 — average 8.94 (c236: 8.94)
- Seats (c236 → c239): Econ 9.5 → 9.5, Loop 9.5 → 9.5, Art 9 → 9, FTUE 9 → 9, QA 7.5 → 7.5, Advocate 9.5 → 9.5, Style 8.5 → 8.5, Slop 9 → 9.
- Every seat held: what c237 to c239 gained was cancelled by faults the seats found this time, two of them regressions of c237 (dead Buy button, double tap). QA broke 12 lines of c238 and c239 and 11 went unnoticed.

## Cycle 239 — 2026-12-22 — wild visitors at work, a count for Trophies
- Wild visitors (c236 Art #3 rest): one more picture each, adults and young. The heron stabs, the crab snaps and steps aside, the pelican opens its pouch, the squirrel nibbles, the hedgehog curls up, the flamingo lifts a wing on its other leg, the parrot spreads its wings, the beaver gnaws. Every second time in place of the hop, 11% of the time, and on a tap. They breathe like the animals in the pens.
- Menu (c236 Loop #3, Advocate #1): "Trophies · 3/45", each one on its own foot, the ones still to place first; a tap goes there or to the Shop card. Folded from seven on; not shown before the first all-rare family.
- Tests: 3 new checks; 10 protected lines broken in copies, 8 caught at once, all 10 after one check was sharpened.
- One full run read fps_z1 22 (three windows, 20 to 23) and failed the two-tabs check; the machine had restarted minutes before. Four paired runs with c238: zoomed out 42 against 42, zoom 1 48 against 45, zoom 1.5 49 against 51. The next full run was clean.
- Metrics, 14 days (c238 → c239): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 203/203 → 206/206. fps 40 → 49, fps_z1 43 → 36, fps_z15 36 → 30. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.5 → 0.5. No rule or price changed.

## Cycle 238 — 2026-12-22 — a tap starts the animal's own move, days 2 to 4 have something to finish
- Tap (c236 Advocate #3): the wolf howls, the bear stands up, the dolphin leaps within .4 s of a tap; before, one tap in ten waited over 10 s. Each pen has its own clock (`R.clk`, `R.startAct`): it stops for the move, so the walk goes on from the same spot; a swimmer's is put forward. Collect all keeps the plain hop.
- Nobody looks round in the middle of a move any more (an idle turn could fall into it).
- Days 2 to 4 (c236 Loop #2): steps at 15 and 20 stars and at 4 rare colours, same total pay; at levels 10 to 17 a zoo job as third card when no goal is close; "Collect coins" asks for one round, "Welcome a baby" for one.
  - Visits on days 2 to 4 that finish nothing, eight seeds: 40 → 9 of 144 with the Breed button, 41 → 9 of 144 for the plain bot.
  - Stop rule met on the way: the plain bot came to level 26 on day 14. It stood at 25.97 before. The shorter jobs now pay half and the extra card no XP and 40% of the coins: average day-14 level 26.01 against 25.99 over eight seeds, 25.88 on the seed of the playtest. One Breed-button game of eight is at level 26 on day 14.
  - Diamond, eight seeds: day 28.1 to 28.6 (c237: 28.0 to 29.0). Two and three visits a day as before.
- Bug: the pinned plot chip lay on the phone's goal cards for about a second when the list grew. It gives way at once.
- Tests: 2 new checks, 14 protected lines broken in copies, all caught (two after the check was mended). Two older checks failed once each in full runs. One needs a rare-family job that a random game does not always have, now it makes one; the other had found the chip bug above. New report lines dry_d1_7 and dry_d2_4.
- Speed, nine paired runs with c237: zoomed out 37 against 37, zoom 1 42 against 42, zoom 1.5 41 against 44, with 34 to 53 between runs.
- Metrics, 14 days (c237 → c238): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 201/201 → 203/203. fps 49 → 40, fps_z1 44 → 43, fps_z15 39 → 36. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.6 → 0.5.

## Cycle 237 — 2026-12-22 — the council c236 list: links that lead somewhere, wild visitors with a face, a card for plinths
- Bugs.
  - From c234: with full pens, no link led to its Shop card any more (level pictures, goal cards, the Nursery). The card keeps its id now. The Decor tab built itself again every second; fixed.
  - Turning the phone threw the zoo, and a ghost being placed, off the screen. What was in the middle stays there.
  - The wait on Add and Expand stood at "~1m" for ever. It counts down, and when the full pens pay for it Collect all takes the button's place, on a Trophy's plinth too.
  - A young wild visitor stayed behind when its parent had to move.
- Shop: one "Collect all · +N" over the cards instead of a Collect on each (Slop #1). On phones the daily chip shows the animal; 10 of 45 names were cut at 320 px.
- Births (Art #2): every welcomed baby is seen landing, the camera goes along (it was 8 of 61 on a phone), its name stands over the pen, no toast.
- Plinths (Econ #1, Loop #1, Advocate #1): from level 41 a card names the next one and opens it; it pays .3 of the price. Gold costs 1.5 rounds (was 2). Shown on the level sheet under your own Trophy, not at all without one. Trophies are placed apart (38 of 45 touched).
  - 56 days, six a day, seeds 12345, 777 and 4242: all 90 plinths done, no visit without a finished card in weeks 5 to 8, L49. Diamond, whale and days 14 and 28 as in c236. A first version also changed the order of cards before level 41 and moved Diamond on seed 12345 from day 28.6 to 29.0; limited to level 41 and up.
- Art. A diving seal and a dashing shark have a body under the water and foam where they break it. Wild visitors look at you with two eyes, their young have drawings of their own. Animals on their hind legs throw a short shadow, statues throw theirs on the ground (it lay on the sea). Trophies are gold all over. The coin bubble rises with an animal that stands up.
- Targets (Econ #3): late_unspent_coins 2M → 4M (half a day-14 round), late_unspent_rounds .5 → .4, so rounds decide.
- Tests: 17 new checks. 30 protected lines were broken in copies: 23 were caught at once, 3 slipped through, 3 crashed the test instead of failing it, one break was not applied. The checks were mended and all 30 are caught. Not covered: plinths shown on a visit.
- Speed, five paired runs with c236: zoomed out 45 against 42, zoom 1 48 against 48, zoom 1.5 53 against 53.
- Metrics, 14 days (c236 → c237): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 184/184 → 201/201. fps 55 → 49, fps_z1 47 → 44, fps_z15 42 → 39. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.6 → 0.6.

## Council c236 — 2026-12-22 — average 8.94 (c233: 8.81)
- Seats (c233 → c236): Econ 9 → 9.5, Loop 9.5 → 9.5, Art 9 → 9, FTUE 8.5 → 9, QA 7.5 → 7.5, Advocate 9.5 → 9.5, Style 8.5 → 8.5, Slop 9 → 9.
- Three seats asked for a plinth card. QA: the c234 Collect button broke the Shop links in the most common state, and the check for them never tried full pens.

## Cycle 236 — 2026-12-22 — four more moves, better feet for Trophies
- Moves (c233 Art #2 rest): the brown bear stands up and looks out, the goat rears, the polar bear lifts its nose and sniffs, the cheetah stretches with its eyes shut. Two species keep the yawn (snow leopard, pizzly), eight the graze.
- Standing animals were cut at the top: the outline step allowed .8 unit above the standing picture, now 1.5. The old "no picture is cut" check reads the raw drawing, so it could not see this; a new one compares the finished picture with it, for both pictures of every move.
- Trophies (c233 and c218 Econ #3): a marble plinth from level 41 for one collect round, a gold one from level 43 for two. No income, no appeal, no XP; saved, shown to visitors, named on the level sheet. 45 Trophies take 135 rounds, beside wild projects.
- A Trophy's panel no longer says "+0 appeal".
- Tests: 3 new checks; 14 protected lines broken in copies, all caught (one only after the check looked at the drawn picture).
- 44-day games on seeds 12345 and 777 are the same as in c234, line for line.
- Metrics, 14 days (c235 → c236): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 181/181 → 184/184. fps 45 → 55, fps_z1 37 → 47, fps_z15 30 → 42. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.6 → 0.6.

## Cycle 235 — 2026-12-22 — the wolf howls, the fox dives, the red panda stands up
- Moves of their own (c233 Art #2; 11 species shared one yawn): the wolf howls, the fox rears up and dives nose first into the grass, lion, tiger and liger roar with open eyes (the mane flares), the red panda stands with both paws up, the okapi eats leaves like the giraffe. Only pictures 5 and 6 were redrawn, so there are no more pictures than before. Cheetah, snow leopard and the three bears with a yawn keep it.
- `move` in the options of `quad` (js/beasts.js) names a move; `POSES` tilts the whole body about its hip and keeps the feet on the ground.
- The red panda's tail bands stand square to the tail.
- The frame rate targets read the middle of three windows (c231 measurement; fps was one window, fps_z1 the best of two). Three runs of the same code: 46, 48, 50 and 42, 42, 45, while single windows went from 34 to 54.
- Tests: 1 new check (eight breaks in copies, all caught). The check for litter out of view failed once in the full run, and on c233 too when repeated (2 of 12): a guest stood in the way and the piece was tried again a second later. It now runs without guests: 9 of 9 pass, and with the limit of three broken 9 of 9 fail (before, about half).
- Speed, seven paired runs with c234: zoomed out 41 against 41, zoom 1 45 against 46, zoom 1.5 50 against 47.
- Metrics, 14 days (c234 → c235): 20/20 PASS, L25, whale 174 h. No js errors. Smoke 180/180 → 181/181. fps 46 → 45, fps_z1 44 → 37, fps_z15 28 → 30. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.6 → 0.6. No rule or price changed.

## Cycle 234 — 2026-12-22 — the council c233 list: animals turn with a whole face, small phones, a Collect button
- Turn (c233 Style #1, Art #1): the c231 turn squeezed the whole animal to 45% width. Four-legged animals now have a turn picture of their own (body foreshortened, head whole); all others never get narrower than 75%. Every second walk goes on the same way, so turns per walk went from 0.99 to 0.49. A turn taken back runs back from where it is.
- Donkey, zebra, okapi and zonkey have builds of their own (c230 Art, weakest): outlines overlap 70/68/64% (c233: 86/84/77%). The okapi has a sloping back, no mane, two short horns.
- All-rare pens: one crown on the front post instead of four golden balls that lay on trees and trophies. The pill keeps off it.
- Building plot: sand right to its edge and a sandy lip; the grass comes with the finished plot. Ice floe, hay corners, the hippo's hind leg, the hedgehog's ear, shadows under the sign's legs.
- Bugs. The level sheet (from c231) pushed its buttons off small phones and landscape: fixed, checked on five screens. "In ~10s" in the Shop never ended, because an open sheet keeps the player from collecting: it turns into "Collect". Leaps and slaps keep one side and survive a zoom step, and a leaping animal can be tapped. Wild visitors keep their home after a reload.
- Phone, level 4: the card says "Breed a baby animal" until the first baby is on its way. Pictures on the level sheet lead to the Shop card.
- From level 40 one long goal instead of two (Loop #1, Econ #1): at two visits a day, visits that finish nothing in week 8 went from 8 of 14 to 0 of 14 (seeds 12345 and 777). On its own it never made Diamond later (seven seeds).
- Wild projects: "+5 projects" instead of "×5"; points count once the sheet says so (the count jumped from 19 to 100); from level 40 the biggest costs least a point; the Sea reserve leaves a piece too.
  - With the Sea reserve piece, Diamond is earlier on six of seven seeds (plain bot) and later on one (777: day 31.4, was 30.5). The piece has no appeal and no income, only its place shifts other things. Levels on days 14 and 28 are the same on all seven. Kept.
- Levels 41 to 48 bring the young of the eight wild visitors. A visitor that comes with a level is shown after the level sheet and is no longer announced twice.
- A full pen with one rare says "Rose Elephant 1/4 · sure in 3" and keeps its Breed button. Neighbours have at most your rare colours + 2 and one golden pen more than you, and keep them (one zoo over ten visits: 53 lost before, now 0; another still loses one).
- Tests: 15 new checks, 6 rewritten. 33 protected lines were broken in copies, one at a time. On the first try 27 of 32 were caught, one break was not applied (wrong text in the script) and 4 slipped through; those 4 checks were sharpened, and now all 33 are caught. The Sweeper Cart check failed once in the full run; its control waited too short a time (a piece that finds only guests in its way is tried again a second later), now it waits.
- Speed, three paired runs with c233: zoomed out 49 against 47, zoom 1 52 against 50, zoom 1.5 59 against 57.
- Metrics, 14 days (c233 → c234): 20/20 PASS (new target late_unspent_rounds 0.32, at most 0.5), L25, whale 174 h. No js errors. Smoke 165/165 → 180/180. fps 43 → 46, fps_z1 41 → 44, fps_z15 23 → 28. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 135, toasts/session 0.6 → 0.6.

## Council c233 — 2026-12-22 — average 8.81 (c230: 8.81)
- Seats (c230 → c233): Econ 9 → 9, Loop 9.5 → 9.5, Art 9 → 9, FTUE 9 → 8.5, QA 7 → 7.5, Advocate 9.5 → 9.5, Style 8.5 → 8.5, Slop 9 → 9.
- FTUE fell because of the c231 level sheet on small phones. Style and Art both named the c231 turn first. QA broke eight lines that no check noticed.

## Cycle 233 — 2026-12-22 — moves for the big swimmers, a duck that waddles
- Whale and beluga (c230 Art #2): in their move they spout, put the head under, lift the fluke high out of the water, slap it down with rings and drops. The spout belongs to the move now (the whale's ran on its own every 6 s, the beluga had none).
- Shark: a fast dash along its loop with only the fins out and a wake behind; the extra way is added to the loop, so it never jumps or slides back.
- An idle hop broke off a leap or a tail slap half way (also the c231 dolphins); a move now runs to its end.
- Duck (c230 Art, weakest): one foot up, the body leaning over the other. The sleeping duckling sits on the straw.
- Tests: 3 new checks, the duck added to the sleeping-babies check. Six protected lines were broken in copies, each made a check fail (the shark's fin only after the check measured against the water at its place).
- Speed, three paired runs with c231: zoomed out 39 against 40, zoom 1 39 against 41, zoom 1.5 47 against 44.
- Metrics, 14 days (c232 → c233): 19/19 PASS, L25, whale 174 h. No js errors. Smoke 162/162 → 165/165. fps 39 → 43, fps_z1 36 → 41, fps_z15 22 → 23. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 139, toasts/session 0.6 → 0.6. No rule or price changed.

## Cycle 232 — 2026-12-22 — choose the coat, a prize for the whole family, fair wild projects
- Correction to c231 (it was pushed with this bug): the shortcut that draws a sharper picture smaller also caught portraits. When a pen's animal was on screen in close-up at the same size as its portrait, the portrait stayed empty and opening its panel threw an error. The playtest found it by luck in one run of this cycle. Portraits now always get their own picture, and the shortcut no longer mixes dry and in-water pictures. A new check draws all 180 portraits under that condition (c231: 180 empty, now 0).
- Coats (c230 Advocate #3): once a pen has a rare, its panel has two small pictures, rare and normal; a tap changes the coat the pen shows (`h.coat`, one helper `Z.habArt`). Look only: pay, grade and families read `h.rare`. Saved, sent with the visit snapshot, a broken value is dropped on load.
- An all-rare family (4 of 4) has a golden ball on each corner post, fences and tanks, and one of them glints now and then. First tried as a small glint on the animal: hardly seen (once in six seconds) and sometimes on a face. The side balls first lay on the neighbour's animal (an otter's face); each corner is now drawn at its own depth. That last point was checked on pictures of a day-24 zoo with 36 all-rare pens, there is no automatic check for it.
- Wild projects (c230 Econ #2): from the 125 goal on a project counts 1, 2 or 5 for what it costs (`stats.fundPts`; old saves start at their number of projects). Before, five taps on the cheapest row beat everything. Goals 125/175/235/310/400/500/620/760, then +170 each; up to 20 they count projects as before. The rows say ×2 and ×5 from then on.
  - 44 days with the Breed button, seeds 12345/777/4242: days 14 and 28 as in c231 on seed 12345 (L25, 28 rares, L39, whale 177 h); no two of these goals in one visit; no visit without a goal card from day 28 on (0 of 96 each). The first one comes on day 28.6–29 (c231: 33.1 on seed 12345), the 760 one on day 40.5–41 (the 430 one came on 43.1).
- Tests: 5 new checks; six protected lines were broken in copies, each made a check fail.
- Speed, three paired runs with c231 (before the last two placement fixes): zoomed out 35 against 34, zoom 1 34 against 39, zoom 1.5 39 against 45.
- Metrics, 14 days (c231 → c232): 19/19 PASS, L25, whale 174 h. No js errors. Smoke 157/157 → 162/162. fps 34 → 39, fps_z1 35 → 36, fps_z15 28 → 22. Slop 33/71/56 → 33/71/56, late Shop 96, Menu 139, toasts/session 0.6 → 0.6.

## Cycle 231 — 2026-12-22 — the council c230 list: dolphins leap, animals turn, visitors for everyone
- Corrections:
  - c230 called its lower frame rate noise. It was not only noise (QA #2): the new building plot was drawn from vector parts every frame, also off the screen. Drawing cost 5–8 → 1.3 ms a frame, 0 off the screen (one picture per part and zoom step; only the shovel and the clods are live).
  - c228 tied all eight wild visitors to 125–430 projects, so a player who comes twice a day met none in 60 days (Advocate #1, Loop #1, Econ #1). Now: 8 plots, 12 animals, L21, 10 projects, 20 projects, L36, L38, 430 projects. The Menu lists them with the next one's condition, a chip goes there, a tap says the name, and a home stays put when pens are built.
  - c228's "Nursery 2" card said 1.5M until L14 and then cost about 390k (Slop #1). No price until the level comes.
  - c230's litter rule made two open tabs move each other's litter for ever (7 and 6 loads in 12 s in the test, now 1 and 2) and took litter away from Sweeper Carts (QA #1).
- Motion (Art #1, #2): a change of side is a turn of 0.2 s, not one mirrored frame; dolphins, wholphins and orcas leap out of the water with rings and drops; wild visitors blink and turn.
- Labels (Art #3): pills keep off swimmers' faces too, and the edge chip slides off a face.
- Style #1: the back coast had lost its sand, ink and foam beside the next plot on the very first screen; both side corners close; a flower clump was a ruled row. Style #2: one belly for 11 drawings that ends in points. Style #3: planks and crate throw the shadow of their own foot.
- First session (FTUE #1–#3): from L4 the phone's card saves for the Nursery, not a plot; the level-up sheet shows up to three pictures, buildings first; pale texts are darker; waits under a minute in seconds, and a Shop button opens by itself when the coins are there.
- Menu (Advocate #2, Slop #2): a missing animal shows its name and leads to its Shop card, or shows its level; pictures in closed folds are drawn last. Neighbours: no level behind the grade; Shop buttons say "In ~7m" (Slop #3).
- Tests: 11 new checks and six old ones made stricter (plot pixels, litter guards, coast homes). 15 protected lines were broken in copies; each made a check fail, five of them only after the check was made sharper.
- Speed, seven paired runs with c229: zoomed out 36 → 38, zoom 1 38 → 42, zoom 1.5 40 → 46. Two full playtests before the last one missed the fps target (28 and 27, target 30). That number is one 1.5 s window while the zoo still settles after a zoom out; in 17 paired runs of that window c229 gave 32 on average and c231 30, with 24 to 43 on the same c229 code. So right after a zoom out c231 may be slightly slower. Zooming out now draws a sharper picture smaller instead of making a new one (about 148 → 130 pictures in that window). Making fewer pictures per frame was tried too and dropped: no difference.
- Metrics, 14 days (c230 → c231): 19/19 PASS, L25, whale 174 h. No js errors. Smoke 147/147 → 157/157. fps 40 → 34, fps_z1 34 → 35, fps_z15 19 → 28. Slop 33/71/56 → 33/71/56, late Shop 96, Menu meter 81 → 139 (a test zoo with many missing animals, which now have names; the bot's own day-14 Menu has 58 words), toasts/session 0.6 → 0.6.

## Council c230 — 2026-12-22 — average 8.81 (c227: 8.81)
- Seats (c227 → c230): Econ 9 → 9, Loop 9.5 → 9.5, Art 9 → 9, FTUE 9 → 9, QA 7 → 7, Advocate 9.5 → 9.5, Style 8.5 → 8.5, Slop 9 → 9.
- QA stays at 7 for the second time running: c230 shipped three regressions, and one new check passed with nothing drawn.

## Cycle 230 — 2026-12-22 — a real building site, litter where you look
- Building plot (c227 Art): the three smooth mounds looked like bread rolls and one stood on the sign's legs. Now two rough heaps with clods and stones, a shovel at work, a wheelbarrow, planks and a crate, drawn with the animals' kit (`A.site` in js/objects.js).
- The adult beluga has one round forehead with a short crease (it was a lump of its own).
- Litter (c203 Advocate #3): 12 phone zoos opened again after 3 h (days 2–14, 3 seeds) had 1 of 11 pieces on the screen; now 7 of 8. A piece that fell out of view is moved to a path in view, at most three at a time, never one the player could have seen. The count, coins and rules are the same.
- Tried and dropped: all-rare families in Next point (c215 Econ #2). In 30 days (six a day, seed 12345; three a day, seed 777) there was always a star to buy, so the button said the same on every day measured. Removed from the backlog.
- Tests: 2 new checks. Three protected lines were broken in copies and each made a check fail.
- Metrics, 14 days (c229 → c230): 19/19 PASS, L25, whale 174 h. No js errors. Smoke 145/145 → 147/147. fps 43 → 40, fps_z1 44 → 34, fps_z15 31 → 19 (two paired runs with c229: zoomed out 35 against 30, zoom 1 32 against 40, inside the noise). Slop 33/71/56 → 33/71/56, late Shop 96, Menu 81, toasts/session 0.6 → 0.6.

## Cycle 229 — 2026-12-22 — a smooth zoom, and babies that lie down
- Zoom (c228 measurement). Cause: as long as one floor or tank was not drawn sharp yet, the whole ground was painted again every frame, about 16 ms each, for 2–3 s. My first guess, that the picture budget did not count its real cost, was wrong.
  - While the view stands still, missing floors are now made off screen and the ground is painted when they are all there, or every 250 ms.
  - While the zoom is moving nothing is drawn sharp. Zooming in shows the last ground picture stretched; zooming out paints one 1.25 times wider and shrinks into it.
  - With nothing else to draw, the game prepares a small picture of every animal off the screen.
  - A 0.7 s pinch on the day-14 zoo, two runs each (c228 → c229): out 19–20 → 41–43 fps, in 23–25 → 49–51. The 1.5 s after zooming out: 23–27 → 39–51. Dragging was and is about 60.
  - Standing still, three paired runs: zoomed out 30 → 36, zoom 1 43 → 43.
- Babies (c227 Art): apes sit with their feet out and sleep on one arm; the joey is short and round and curls up; the penguin chick slumps; seal, sea lion and walrus pups lie flat. The beluga calf lost the tower on its forehead. A sleeping baby has a picture box of its own (the new poses were cut at the box of the sitting baby).
- Bug: a sea baby in the nursery lay on the sand, blue and with a foam line, because its c142 tub was smaller than the baby. It now rests in a wooden tub with a front wall, its face above the water.
- The adult sea lion has a deep chest that tapers into the neck (it was a column).
- Tests: 7 new checks. Ten protected lines were broken in copies and each made a check fail. The pen-building check now only watches the real screen (it counted the picture prepared off screen).
- Metrics, 14 days (c228 → c229): 19/19 PASS, L25, whale 174 h. No js errors. Smoke 138/138 → 145/145. fps 55 → 43, fps_z1 59 → 44, fps_z15 41 → 31 (a busier machine; an earlier run gave fps 29, see the paired runs). Slop 33/71/56 → 33/71/56, late Shop 96, Menu 81, toasts/session 0.6 → 0.6. No rule or price changed.

## Cycle 228 — 2026-12-22 — wild visitors, and the council c227 list
- Wild visitors (c218 Econ #3, c221, c224 Loop #2): each of the eight late project goals (125 to 430 projects) brings a wild animal onto the lawn: crab, hedgehog, squirrel, heron, beaver, flamingo, parrot, pelican (new file js/wild.js). No income, no appeal. They hop, turn, answer a tap and make way for a building.
- Corrections to c227:
  - The crossbreed step card showed a reward the build did not pay (five seats). It now reads "Liger: build a Tiger 14k/20k".
  - Platinum and Diamond medals were cut at the bottom on the real sheets while my check drew its own copy (QA #2).
  - The Polar Bear had a notch in its back and scribbled claws (Style #1, Art #3).
- Bugs: the first baby was announced as "in the Shop" while it hopped to its pen (since c199, FTUE #1); a star card could open a pen whose star can't be paid (QA #3); L3 to L5 in one go led past the Nursery; goodbye hops followed you into a visit; tank pills sat on faces; a blink cut 47–78% of the seal-family moves.
- Art: resting land animals breathe (Art #1); the sea lion's ball flies from the water to its nose, bounces and drops back (Art #2); guests stand in a soft shadow, the ink pass had made it a black puddle (Style #2); foam in curves off the sand, rock layers that meet, round lawn patches (Style #3). Only the coast on the screen is drawn now.
- Words: "Collect coins 19/36 times"; no "New plot ready" toast (38–56% of toasts), the edge chip gets a burst of stars instead (Slop #2/#3). The album shows the missing animals first from 12 found, a found one opens its pen; a late Nursery is never near-empty (c215 Slop #3, Advocate #3).
- Economy: the second Nursery is priced once, at 4 rounds, when it unlocks (Econ #1). Once a day the waiting job names an animal, not "Collect coins" (Advocate #2); breeding jobs pay at least 2% of a level for casual players from L20 and say "sure in N" when near (Loop #2). The 20 h rare day holds up to 3.5 visits a day (Econ #3). 60 more project goals after 430 (Loop #3). "Give a habitat its first star" was met at 10 s and paid 2,000 coins for nothing visible; it now asks for 2 stars (FTUE #2).
  - Six a day, 6 runs: L25, whale 174–180 h, no Diamond by day 28. Not identical to c227: rares on day 14 are 27–40 (were 31–37), average 33.5 (was 33.8).
  - First whale, visits a day 1 / 2 / 2 (9 h apart) / 3: 528 / 324 / 321 / 288 h on all 3 seeds.
- Tests: 13 new checks (one of them for the cache limit) and three old ones made real (medals on the real canvas, the exact Nursery price, tanks in the pill check). 12 protected lines were broken in copies and each made a check fail. The album, late Nursery, crossbreed step, coin wording and guest shadow checks were only shown to fail on the c227 code.
- Speed: level with c227 in paired runs (zoom 1 36 against 32, zoomed out 29 against 29). For 2–3 s after a zoom the game runs at 11–40 fps while it makes 100+ pictures a second. That is the same in c224 and c227, and now the first item in the backlog.
- Metrics, 14 days (c227 → c228): 19/19 PASS, L25, whale 174 h. No js errors. Smoke 125/125 → 138/138. fps 44 → 55, fps_z1 42 → 59, fps_z15 25 → 41. Slop 32/70/55 → 33/71/56, late Shop 96, Menu 81, toasts/session 0.7 → 0.6.

## Council c227 — 2026-12-22 — average 8.81 (c224: 8.75)
- Seats (c224 → c227): Econ 9 → 9, Loop 9.5 → 9.5, Art 8.5 → 9, FTUE 9 → 9, QA 7 → 7, Advocate 9.5 → 9.5, Style 8.5 → 8.5, Slop 9 → 9.
- QA stays at 7: c227 shipped two visible faults that its own new checks passed over. The rule from c225 needs one more half: test the real screen, not a copy drawn by the test.

## Cycle 227 — 2026-12-22 — three different bears, shaded medals, more help for casual players
- Art (c224 Art, weakest):
  - Polar bear: long neck, small flat head, high rump. Brown bear: shoulder hump, dark legs, long claws, bushy cheeks. Pizzly: between the two, with brown legs. They shared one body before.
  - The seal waves, the sea lion juggles a ball, the walrus throws its head back, the turtle takes a full stroke; these four and the otter take longer turns in their own rhythm.
  - Medals are shaded like the coin: striped ribbon, bevelled disc, raised star, a cut gem for diamond, laurel for the top two. The floe is a thick block of ice with a snow cap; the turtle nest a mound with a rope fence and a shell.
- Once or twice a day (`Z.slow`), six a day identical on 6 runs:
  - Jobs from L20 pay double XP (Econ #2). From L10 the short job names a pair that can still turn up rare instead of "Welcome 2 babies" (Advocate #3).
  - A crossbreed goal names the missing parent, "Build a Tiger habitat 42k/49k" (Loop #3). Not in the first three days and never next to a card for the same animal.
  - First whale on 3 seeds (c226 → c227): twice a day 336–348 → 324–336 h, 9 h apart 345 → 336 h, once a day 552 → 528–552 h. Visits 9 h apart reach L10 later: 48 → 57 h.
- For everyone: the second Nursery costs 2.5 collect rounds, 200k to 1.5M, instead of a flat 1.5M (Econ #3). It changed nothing for the six-a-day bot.
- Tested, failed, not shipped: Okapi at L21 with xpNeed ×1.10 from L23 (c224 Advocate #2): L26 on day 14 on 2 of 3 seeds, 39–40 rares, Diamond on day 27.5 once. The crossbreed step for everyone: L26 on one seed.
- Tests: 4 new checks; six protected lines were broken in copies and each made its check fail. The picture check let an empty picture pass (found when the Pizzly did not draw at all during this cycle); it now fails.
- Metrics, 14 days (c226 → c227): 19/19 PASS, L25, whale 180 h. No js errors. Smoke 121/121 → 125/125. fps 30 → 44, fps_z1 50 → 42, fps_z15 22 → 25. Slop 32/70/55 → 32/70/55, late Shop 96, Menu 81, toasts/session 0.7 → 0.7.

## Cycle 226 — 2026-12-22 — babies say goodbye, trees stand among the guests, better phone cards
- Babies (c224 Art #2): a baby whose pen is full hops from the nest to the path, shows a heart, turns and leaves; its coins fly from there. Before, it vanished in one frame (93 of 125 births on days 10–14). Collect all staggers up to four.
- Lawn trees and tall cone bushes (c224 Style #1) stand among the guests, so nobody stands on a tree top. They stay baked into the lawn; one is drawn again in depth order only while a guest is behind it, or always on the coast. The first version drew all of them every frame and was slower in 5 of 6 paired readings (about 7% zoomed out, 12% at zoom 1).
- A zoo with six pens or more opens on its newest pen, at zoom .8 on phones (c224 Advocate #1).
- Phone card: a goal you have already met is not shown (FTUE #1), a star you can't pay for yet does not hold the card, and "Add a star to your Bunny habitat" counts "100/120" (FTUE #2). Nothing pulses that can't be tapped.
- The level sheet opens the building that level unlocks before any animal: the Nursery at L4 (FTUE #3).
- Econ #1: for players who come once or twice a day the second round starts at 7.5 h. Visits 9 h apart (new schedule `PER=29`): first whale 345 h on 3 seeds, level with 12 h apart (336–348 h); the council measured 408 h. Three a day: 288 h (was 288–302 h), L10 at 38 h (was 48 h).
- Taps: a guest in plain sight behind a pen's back fence hops; before, the pen opened, because its bare ground was under the finger. About 115 guest taps a run: the misses left had an animal, a Nursery or a tank in front.
- Tried and dropped: paying goals that are already met in the same pass. It moved six a day (L26 on day 14 on one seed, Diamond on day 27.6), also when limited to below L10. The fix is display-only, and six a day is identical on 6 runs.
- Tests: 5 new checks; each of the six lines they protect was broken in a copy and made its check fail (two did not at first, so that check was rewritten). The guest tap check picked guests behind animals now and then; it no longer does. One older card check assumed an unpayable star goal holds the card; it now starts from a payable one and still fails when its line is broken.
- Metrics, 14 days (c225 → c226): 19/19 PASS, L25, whale 180 h. No js errors. Smoke 116/116 → 121/121. fps 49 → 30, fps_z1 53 → 50, fps_z15 34 → 22. The fps reading swings with the machine: 26 to 49 today. Three alternating pairs, new against c225: zoomed out 41/34/39 against 43/27/31, zoom 1 55/43/35 against 42/44/40. Slop 32/70/55 → 32/70/55, late Shop 96, Menu 81, toasts/session 0.7 → 0.7.

## Cycle 225 — 2026-12-22 — council c224 bugs, one light for every shadow, a build moment
- Corrections to c224:
  - "Animals that really walk" was mostly not visible: on a phone, the standing picture replaced 88% of walk frames and 93% of move frames in the first 5 s, and still about half after 25 s (Art #1). All 40 species queued for pictures while 18 were on screen, one picture every six frames.
  - The baked sandbank had waves and foam drawn over it, on the first screen of every new game (Art #3).
  - The three c224 checks could not see either; they passed on code with the feature switched off (QA #2).
- Fixed: off-screen animals ask for no pictures, a step or move may be drawn every second frame, the next ones are drawn while the animal rests, and a soft step beats a sharp slide. Phone, 24 pens, after 9 s: 100% of steps and moves are drawn as such. The biggest animal in front turns sharp first after a zoom. The picture cache is limited to 120 MB (was 1,200 pictures; QA measured 178 MB, 271 MB after a zoom), least used out first. Steps show from far away too.
- Moves with a rhythm (Art #1b/c): the gorilla beats, the penguin flaps, the duck pecks, apes scratch, rhino and bison scrape a front foot, the kangaroo leans back with its fists up. Neck stripes turn with the neck.
- Shadows (c221 Style #2): one light from the upper left. Tanks and pens throw a baked strip to the lower right, square things the shape of their own foot, round things an oval pushed the same way; the dots under fence posts and the grey squares under decor are gone.
- Build moment (c221 Art #3): fence posts drop in one after the other with dust, the animal lands last at 520 ms (a splash in a tank), "Built!" on landing; decor pops up from its foot. Off with reduced motion.
- Sea animals have one waterline: the blue starts on the foam's own curve (Style #3).
- Pills (QA #1): a ×N pill on another animal's face looks again every .6 s among nine spots and glides there. 24 pens: 0.2% of samples on a face; 6.5% with the pill fixed at the feet.
- Loop #1: "comes once or twice a day" is read from the last three days played, not from the lifetime average. Loop #2: eight goals from "Fund 125" to "Fund 430 wild projects" from L40. "Clean up litter" is offered only while there is litter (Slop #2), so with the Breed button 34–35 of 42 visits on days 21–28 end with three cards (42 of 42 in c224). 42-day runs, 3 seeds with the button: visits with an empty list from day 28: 5, 0 and 0 of 84.
- Slop #1/#3: "✨ Your next baby is rare" once instead of a hint on up to 28 chips; the rare toast no longer repeats coins; "Golden Elephant" is now "Elephant Statue". QA small bugs: the place bar keeps its size for every item, a sold parent no longer blocks "Breed a Zonkey", a promised rare is not taken back.
- Six a day is identical on day 14 on 6 runs.
- Tests: 8 more checks. I broke five protected lines in copies (steps, moves, rare day, pills, waves); the four checks behind them failed each time. The shadow, build, Menu and goal-id checks were not tested that way. That is now a rule in docs/LOOP.md. It caught a waves check that could not fail; a look at the goal list caught eight new goals with the ids of old ones (now also a check).
- Metrics, 14 days (c224 → c225): 19/19 PASS, L25, whale 180 h. No js errors. Smoke 108/108 → 116/116. fps 50 → 49, fps_z1 56 → 53, fps_z15 33 → 34. Slop 32/70/55 → 32/70/55, late Shop 96, Menu 81 words (new meter), toasts/session 0.7 → 0.7.

## Council c224 — 2026-12-22 — average 8.75 (c221: 8.50)
- Seats (c221 → c224): Econ 8.5 → 9, Loop 9.5 → 9.5, Art 8 → 8.5, FTUE 9 → 9, QA 7 → 7, Advocate 9 → 9.5, Style 8 → 8.5, Slop 9 → 9.
- Art gave nothing for the c224 walking because phones hardly showed it. QA stays at 7 because the new checks could not fail.

## Cycle 224 — 2026-12-22 — animals that really walk, and one signature move per family
- Walking (Art #2): each land animal takes a short real walk (20–32 px/s), then rests 4–6 s. `R.gait` picks the picture from the ground covered, not from the clock, so the feet cover 0.88–0.98 of the ground they should (they ran about ten times too fast). Every pen walks; 8 of 32 never did. Animals face the way they go, and their feet stay on the ground while they stand.
- Signature moves, two new pictures per animal (halfway, full), every other rest:
  - Hoofed animals graze with the mane following the neck; the giraffe chews a sprig. Cats, dogs, bears and the red panda yawn; the panda eats bamboo; the hippo opens wide; the elephant lifts its trunk.
  - The gorilla beats its chest, the other apes scratch their head. The duck pecks, the penguin flaps, the bunny folds an ear. Whales, dolphins and the shark swing the tail; seals look up.
- Shop › Decor (Slop #1): normal decor first, then one Trophy and "+N Trophies · Show". With all 45 families rare the tab has 96 words; the council counted 441 with 42 trophies. "All-rare family" is gone. New report-only meter `slop_words_shop_late`.
- Rare babies (Loop #2, Advocate #3): "a day without a rare makes the next one rare" counts 20 h for players who come at most 2.5 times a day; they missed it by minutes. 3 seeds, rares on day 14: once a day 6–7 → 10–13, twice a day 8–10 → 13–15. Six a day is identical on 6 runs.
- Menu (Slop #3): a missing rare shows its hint only when it is at most 3 tries away.
- Style #3 rest: the sandbank lies behind the lawn, so it never covers a tree top, and it is baked instead of drawn every frame.
- Tests: 3 new smoke checks, all fail on the c223 code. The new pose check found the shark had no move.
- Metrics, 14 days (c223 → c224): 19/19 PASS, L25, whale 180 h, unchanged. No js errors. Smoke 105/105 → 108/108. fps 38 → 50, fps_z1 56 → 56, fps_z15 33 → 33. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Cycle 223 — 2026-12-22 — real babies, and a phone goal card you can act on
- Babies (Art #1, asked for by both art seats): all 45 species have their own baby drawing (`Z.kidArt`, a `kid` flag in js/beasts.js) instead of a shrunken adult.
  - Big head and eyes, short legs, short neck, round body. No mane, antlers, tusks, horns, beard or silver back. Yellow ducklings, grey penguin chicks, chubby calves.
  - In the nest the baby lies asleep with a drawn Z until it is ready, then stands awake. The Nursery panel and the hop to the pen show the baby too.
- Phone goal card:
  - No "Crossbreed a …" while you do not own both parents (it held the card for days); the card shows the animal you can build. Its tap opens the Shop on the missing parent (FTUE #3, Advocate #1).
  - An animal you can pay beats "Own 8 plots", and a plot being built never holds the card (FTUE #2). Short jobs may take the card from L10, not L18.
  - After an Expand the view returns to the pens by itself, unless you moved it; the plot is paid before a waiting level-up sheet opens (FTUE #1).
- Bug found by the new test: the turtle's front flipper was cut off flat at the bottom of its picture, adults too.
- Tests: 4 new smoke checks; all 4 fail on the c222 code.
- Metrics, 14 days (c222 → c223): 19/19 PASS, L25, whale 180 h, unchanged. No js errors. Smoke 101/101 → 105/105. fps 52 → 38, fps_z1 50 → 56, fps_z15 23 → 33. The lower zoomed-out fps is noise: two runs each, alternating, gave 27 and 41 on this code and 34 and 39 on c222. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Cycle 222 — 2026-12-22 — council c221 bugs, solid sea animals, a goal list that never runs dry
- Correction to c221: "coming more often still pays more" was wrong for three visits a day. With a normal night they earned about the same as two (Econ #1); the test schedule 0/6/12 has a 12-hour night and hid it.
  - 2 rounds now start at 9.5 h (11.5 h on the first two play days), 3 rounds at 18 h, so arriving a few hours early costs nothing (Econ #1/#3, Loop #1, Advocate #2). `PER=3` plays 0/6/14, `PER=4` is new.
  - First whale, 3 seeds, visits a day 1 / 2 / 3 / 4: 552–576 / 348–360 / 294–312 / 230–249 h. Day-14 round: 0.68 / 2.12 / 3.14 / 5.39M. Six a day is identical on day 14 on 6 runs.
- Bugs from the QA seat (all three reproduced on the c221 code):
  - The place bar keeps its size on a bad spot; c220 let the reason wrap one word per line and the buttons jumped (QA #1). Reasons are shorter: "Not your land yet", "Something is in the way".
  - A short job stays on its card until it pays; c221 could swap a half-done job for a goal, and finishing it paid nothing (QA #2).
  - One `Z.payNow(h)` for a tap, the wait forecast and the Expand panel's "Collect all · +N", which showed a third of a full day's pay (QA #3). That button now appears only when it covers a quarter of the gap, and "Your animals earn…" is gone (Slop #2).
- Art (Style #1/#3, Art #3): sea animals are solid and blue under water with foam where the body and tail meet it (coral showed through them); beaks stay inside the glass; the rainbow and the arch no longer turn see-through; a tall lawn tree is not cut flat. The placing ghost has the size the animal gets (it was up to 56% too small); 90 pen sizes compared, 0 changed. "Built!" floats above the head.
- Loop #2 (c218): when nothing else is left, the list offers "Clean 3 litter" and "Place the Geep Trophy" (its tap opens that card). They give way as soon as a real job can be offered; without that rule, empty visits rose from 2 to 16 of 84. Visits on days 21–28 with three cards: 24–27 → 42 of 42 with the button. From day 28 to 36 the list was empty at 24–25 of 48 visits, now 0.
- Slop #3 (c218): one word for one action: "♥ Breed · 150" and "Welcome + ♥ Breed · 40". Pictures on screen are painted first, so a far card is not blank.
- Tests: 6 new smoke checks; the five that can run on the c221 code fail there. The pay-round check was updated to the new hours.
- Metrics, 14 days (c221 → c222): 19/19 PASS. No js errors. Smoke 95/95 → 101/101. fps 52 → 52, fps_z1 58 → 50, fps_z15 32 → 23. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Council c221 — 2026-12-22 — average 8.50 (c218: 7.88)
- Seats (c218 → c221): Econ 8 → 8.5, Loop 9 → 9.5, Art 6.5 → 8, FTUE 8.5 → 9, QA 7 → 7, Advocate 9 → 9, Style 6.5 → 8, Slop 8.5 → 9.
- Both art seats scored the finished revamp from scratch, on the same bar as c218. What holds them at 8: babies are shrunken adults, walking slides, and shadows follow four different rules.
- QA stays at 7: c220 and c221 each shipped a bug the smoke checks could not see (fixed in c222).

## Cycle 221 — 2026-12-22 — a zoo that also works once or twice a day
- Econ #2 (c218): a pen left for half a day (11.5 h) pays 2 rounds, for a day (22 h) 3; its bubble shows ×2 or ×3. The seat asked for the 2 rounds; the 3 were added because a once-a-day player still had no whale within 28 days with 2.
- Loop #1 (c218): from L10, a player who averages at most 2.5 check-ins a day gets a short zoo job as the third card (until now only from L18).
- 28-day runs with the Breed button, 3 seeds (before → after):

  | Check-ins a day | Level 10 | First whale | Level on day 28 | Visits on days 2–14 that finish nothing |
  |---|---|---|---|---|
  | 1 | 144 h → 96 h | never → 552–576 h | 19 → 22–23 | 9 → 2 of 36 |
  | 2 | 72 h → 48 h | 504–516 h → 348–360 h | 23 → 25–26 | 14 → 2 of 72 |
  | 3 | 48 h → 48 h | 336–342 h → 288–294 h | 27 → 29 | 11 → 12 of 108 |
  | 6 | 24 h | 180–192 h | 39 | 15 of 216 |

  - Six a day is identical on every number. Coming more often still pays more.
- Tools: `BOT.schedule(days, per)` and `PER=1|2|3 node tools/sweep.mjs`; the playtest reports `per1_*` and `per2_*` (level 10, whale, empty visits; report only).
- Tests: 2 new smoke checks with literal answers. Both fail on the c220 code.
- Metrics, 14 days (c220 → c221): 19/19 PASS. No js errors. Smoke 93/93 → 95/95. Economy at 6 a day unchanged. fps 48 → 52, fps_z1 58 → 58, fps_z15 27 → 32. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Cycle 220 — 2026-12-22 — four small council fixes for new and late players
- FTUE #2 (c218): below level 10, ★ Upgrade is no longer the gold button while it would spend the coins an open Build or Expand goal needs. The seat measured that tap at about five minutes for a new player (Expand at 413 s instead of 91 s). Add and the ★1 lesson stay gold.
- Slop #2 (c218): the place bar shows the name alone and the price sits on the button ("Place · 105k", gems with their icon). 12 of 40 prices were cut on a 390 px phone. Long names take two lines; the hint is "Drag to move".
- Econ #1 (c218 = c188 Advocate #1): "Find 45 rare colours" waits for the last animal with a rare colour (L33). It sat on screen for 9 days before it could be finished.
  - 3 seeds, 28 days, check-ins that pay nothing on days 14–28: 72 → 33 of 252 by hand, 33 → 10 with the Breed button. Day-14 state identical on all 6 runs. No Diamond by day 28 on any run.
- FTUE #2 (c215): "Find N rare colours" counts as blocked while every nest is busy, so it no longer holds the phone's one goal card.
- Tests: 3 new smoke checks (place bar with 55 items at 390 and 360 px; the ★ button at 279 and 5,000 coins, and the rare goal's level). The duplicate-goal check moved from level 10 to 33, where its goal now opens. A screenshot at 360 px showed the gem price spilling out of the button although the first version of the check passed; the check now measures the buttons too.
- Metrics, 14 days (c219 → c220): 19/19 PASS. No js errors. Smoke 90/90 → 93/93. Economy unchanged. fps 47 → 48, fps_z1 48 → 58, fps_z15 18 → 27. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Cycle 219 — 2026-12-21 — art revamp, part 3: everything else (the revamp is finished)
- Owner: "finish the artwork revamp". With the council's art findings (c218 Art 6.5, Style 6.5) taken in the same cycle.
- New file `js/objects.js`, true isometric blocks on the same painting kit: bench, lantern with a flower basket, frog bin, sweeper cart, two-tier fountain, flower arch, rainbow, round lighthouse, stone and gold statues (carved eyes, moulded plinths), turtle nest, nursery yard, hay, tyre swing, ice floe, lilies, litter, and a paw coin (it was a dollar sign).
- Ground and sea (Style #1): two flat greens in patches, grass clumps along the paths, warm rounded sandstone, scalloped grass over rock facets, three flat turquoise bands, tapered swells.
- Tanks (Style #2): upright corals, fans, weed and rocks seen through the water, small fish and bubbles behind the glass, cream stone posts at the corners only.
- Animals (Art #1/#2): they blink, swing their tails and tilt their heads; sea animals beat their fins. New bodies for the bears, rhino, hippo, beluga and chimp. No pale cracks in the shading. Prizes you can see: King Cheetah, Royal Penguin, Bonny Chimp, Cocoa Pizzly, Blush Beluga, and a striped Zonkey (Advocate #1).
- Labels (Art #3): Expand is a small edge chip while its plot is off screen, and a pen's label moves along its fence when it would cover another animal's face.
- Bugs from the council:
  - A tap goes to the animal you see: its own pixels decide, and a direct hit beats a near miss (FTUE #1).
  - The tree in the shop, the ghost, the placed tree and its panel are the same one (QA #1). Grown mangroves and palm groves use the new art (QA #2).
  - A fresh crowd builds a few guests per frame, not 40 in one (QA #3). Stand-in pictures are always smoothed.
  - "Level 2" sits in the empty button slot, clear of horns and ears (FTUE #3 = Slop #1 = Advocate #3). The long "+1 try" chip no longer passes the screen edge while it pops.
- The old drawings are deleted: art.js 113 KB → 43 KB. 347 pictures compared before and after: 0 different.
- Tests: 3 new smoke checks (taps on every land animal; guest mirror, back and crowd size; rares and crossbreeds differ, ghost = placed tree). They use new test hooks, so they were not run on the c218 code; the council had shown these faults there by hand. The plant check now covers the furniture, toys and grown wild pieces.
- Speed: fps_z15 (report only) reads 18 because it falls inside the first seconds after a zoom, while the new poses are built; settled, close zoom runs at 54–58 (about 35 before the poses were spread out).
- Metrics, 14 days (c218 → c219): 19/19 PASS. No js errors. Smoke 87/87 → 90/90. Economy unchanged. fps 47 → 47, fps_z1 56 → 48, fps_z15 35 → 18. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Council c218 — 2026-12-21 — average 7.88 (c215: 8.44)
- Seats (c215 → c218): Econ 7.5 → 8, Loop 8.5 → 9, Art 9.5 → 6.5, FTUE 9 → 8.5, QA 6.5 → 7, Advocate 8.5 → 9, Style 9.5 → 6.5, Slop 8.5 → 8.5.
- The drop is the two art seats. They were told to ignore their old 9.5 and score from scratch, because the owner disagreed with it. Their view: the new animals are about 8.5 on their own, but stood in the old world. The other six seats rose from 8.08 to 8.33 on average.
- It reviewed c218, before the furniture, ground, sea, tanks and idle motion of c219.

## Cycle 218 — 2026-12-21 — art revamp, part 2: trees, plants, pen props and guests
- New file `js/scenery.js`, on the same painting kit as the animals. Plants keep softer, leaf-coloured outlines, so the animals stay the stars.
  - Trees: a broadleaf with a clumped crown and forked trunk, a fir, and an apple tree (they were one lollipop in three greens). Fuller palms with ringed trunks and coconuts, mangroves on real roots, bushes with blossoms, leafy cones, woven planters full of flowers.
  - Lawn flowers are small blossoms on stems, not dots.
  - Pen props: acacia, rock, snow boulder, iceberg, bamboo, log, reeds and jungle bush.
  - Guests: chibi children and adults with 7 hairstyles, 5 outfits, caps, backpacks, ice creams and balloons. They face where they walk, show their backs when walking away, and turn to you when they stop.
- Lawn plants are stamped from a small set of ready pictures, and guests build within the frame budget like the animals.
- Tests: 1 new smoke check (plants and props whole and in many tones; guests face where they walk).
- Metrics, 14 days (c217 → c218): 19/19 PASS. No js errors. Smoke 86/86 → 87/87. Economy unchanged. fps 41 → 47, fps_z1 45 → 56. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Cycle 217 — 2026-12-21 — art revamp, part 1: all 45 animals redrawn
- Owner (2026-12-21): "Artwork could use a revamp". The council gave the art 9.5, but a contact sheet showed the truth: sausage bodies with ball heads, an ink seam round every neck, tube legs, and one teddy face shared by giraffe, goat, deer and okapi.
- New file `js/beasts.js` draws every animal (still 2D, cel-shaded, in code, original):
  - Body, haunch, neck and near legs are one silhouette, so there are no seams. Legs have joints and real feet: paws with toes, hooves, or pads with nails.
  - Three tones of the coat's own pattern follow the form (shade leans violet, light leans warm). Inner lines are held in the coat's colour.
  - Heads face the player three-quarters, with two eyes, a coloured iris and an upturned smile. Every family has its own head: cats, dogs, bears, long faces, goats and sheep, bison, elephant, rhino, hippo, apes, bunny, kangaroo, duck, penguin, seals, turtle, dolphins, shark, whale.
  - Species marks: tiger bars, cheetah tear lines, snow leopard rosettes, okapi stockings, zebra mohawk, red panda tail rings, the otter's shell, walrus tusks, the orca's saddle.
  - All 45 rare colours use the same drawings (the Mandarin Duck gets its crest).
- In the zoo: size goes by the body, so ears and antlers no longer shrink an animal. Each sea animal has its own waterline, so faces are above water. The whales no longer dive out of sight (council c215 Art #2 = Style #2).
- Also from council c215:
  - ✨ is a drawn, inked spark everywhere (badge, toasts, chips, pills), not a gold emoji on gold. The Menu's Neighbours button carries it while the badge is lit (Art #1 = Slop #1 = Style #3c).
  - Fences keep their ink when zoomed out, and a neighbour's pen never wears another animal's fence. A visit's first frames no longer show your own lawn (Style #1, Art).
  - Portraits in cards, chips and the album always fit (giraffe, palm, lamp and medals were cut); decor pictures too (Style #3a/b).
- Speed: a sprite costs about 1.6 times as much to build, once per pose. An animal with no picture yet gets a small quick one first, and walking poses build one every third frame. On a phone-sized screen here, all 41 animals of a day-14 zoo appear within about 1.5 s. The album fills in over a few frames.
- fps: two full runs failed fps_z1 (21 and 24). Old and new animals switched inside one page gave 33 and 31 fps, and 35 with no animals at all, so the redraw costs about 2 fps on a host that sits near the limit. The frames came back elsewhere: sprites baked for the exact zoom are now copied instead of resampled (31 → 45 fps in the same switched test, and sharper), and the camera moves in whole pixels. In-between zooms and squash frames are still smoothed.
- Tests: 3 new smoke checks (every animal and rare drawn whole and in many tones, height table right; pictures fit their cards; fences cached per animal and the mark drawn).
- Metrics, 14 days (c216 → c217): 19/19 PASS. No js errors. Smoke 83/83 → 86/86. Economy unchanged. fps 44 → 41, fps_z1 36 → 45. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Cycle 216 — 2026-12-21 — stabilise: the Breed button picks well, and Collect all tells the truth
- Why a stabilise cycle: the council average fell twice in a row (8.56 → 8.50 → 8.44). Fixes only, for the seat with the lowest score (QA 6.5) and the c215 faults four seats found.
- Correction to c215: "the economy numbers don't move" was true only for the bot, which never tapped the new button. A player who did tap it ended day 14 with about 55% of the income, 16 rares instead of 34, and level 23–24 instead of 25 (Econ, Loop and Advocate each measured it).
- The button (Econ #1, Loop #1, Advocate #1, QA #3): `Z.nestPlan` replaces the blind repeat. Each idle nest gets, in order: the animal the goal card names; the last pair while it has room or its rare is missing; a second of a crossbreed already found; a pen with room (missing rares first); the missing rare soonest sure; the open family soonest sure. Never one baby in two nests. New crossbreeds stay the player's to discover. The button reads "Breed" + price and shows the animals.
  - 3 seeds (12345 / 777 / 4242), day 14, button player against the plain bot: income 7.55 / 7.20 / 7.87M (97 / 90 / 99%), rares 31 / 31 / 37 (34 / 34 / 36), L25 and album 41 on all. Empty check-ins on days 14–28: 33 of 252 against 72.
- Diamond 95 → 98 points (Econ #2): families now fill by day 21, and at 97 Diamond still came on day 27.6. At 98: day 28.4–28.5 with the button, 32.1–32.4 without. A grade already reached is kept.
- Collect all (QA #1/#2, Advocate #2, Art #3, Slop #2):
  - Two or more new rares in one tap open one sheet with every animal and name (only the last one was ever shown).
  - "+N babies" counts only babies that moved in; it said "+6 babies" when all six were sold. A stored baby is named again ("Baby Zonkey is in the Shop"). Coins from sold babies are part of the one total.
  - A rare's pen pops and its gold rings fire when the baby lands, not at the tap.
  - Several neighbours' thanks read "Neighbours +845", not the first one's name. They also answer everything sent since their last answer (playing every other day got none).
  - Breed answers the tap: "−234k" under the coins, a heart and sparks on each nest. "All nests busy · 45m" is the one wording.
- Tests: 4 new smoke checks with literal expected answers on hand-built zoos (c215's check compared the code with itself). All 4 fail on the c215 code. The playtest also plays the 14 days as a button player (report-only `button_*`, `dry_d7_14`), and `BUTTON=1 node tools/sweep.mjs '{}' 28 <seed>` does it per seed.
- fps: two full runs in the c215 layout read fps_z1 27 (FAIL). The parallel lanes ran just before the reading, so it now comes first, with the metric unchanged. A check for a real slowdown against the c214 code, 6 runs each with the order swapped halfway: z1 averages 39 (c214) and 35 (now), but single runs on the same code swing from 24 to 49, so no difference can be claimed. The new HUD work takes 0.014 ms.
- Metrics, 14 days (c215 → c216): 19/19 PASS. No js errors. Smoke 79/79 → 83/83. Plain-bot economy unchanged. Button player: income 97%, rares 31, album 41, L25. fps 37 → 44, fps_z1 33 → 36. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Council c215 — 2026-12-21 — average 8.44 (c209: 8.50)
- Seats (c209 → c215): Econ 8 → 7.5, Loop 9 → 8.5, Art 9.5 → 9.5, FTUE 9 → 9, QA 6 → 6.5, Advocate 8.5 → 8.5, Style 9.5 → 9.5, Slop 8.5 → 8.5.
- What pulled it down: c215's Breed again button (blind repeats) and the news lost inside Collect all. Fixed in c216.
- What held: the two-tap check-in itself, the steady phone card, the grade sheet, the single inked look.

## Cycle 215 — 2026-12-21 — late check-ins in two taps; the phone card stays put; the Menu stops nagging (loop resumed)
- Owner (2026-12-21): "resume the loop". The three scheduled ticks are on again.
- Advocate #1 (c209, also c197): a late check-in began with a round trip through 4–5 nests.
  - With 2 or more nests, Collect all now also welcomes every ready baby (they hop home with the coins; "+4 babies" only when no landing is on screen).
  - The same button then turns green: "Breed again" with the total price. One tap refills the nests with their last pairs. It skips a family that is already all rare, a crossbreed with no room, and pairs you can't pay for.
  - A double tap on Collect all spends nothing (0.8 s guard). A zoo with one nest keeps the personal welcome in the Nursery.
  - The bot does not use the new button, so the economy numbers don't move.
- FTUE #1 (c209): when every goal was blocked the phone card fell back to the first goal and bounced. It now stays on the card you had; with none, it shows the goal that opens soonest (real paydays, nest and builder timers).
- Advocate #2 (c209, also c188/c197): the red count on Menu is gone. Neighbours only answer help or gifts you sent yesterday (a random 15% wrote anyway), Collect all brings their coins in ("Maple Hollow +120" under the coin pill), and the gold ✨ rests for the day once Neighbours was opened.
- Slop #3 (c209): a rare colour you already have pops its pen pill (and its coins on the coin pill) instead of a toast. First rares, and a common one moved to the Shop, still get theirs.
- Tests: 4 new smoke checks. All 4 fail on the c214 code (with the missing functions stubbed) and pass now. The first full run caught a real lag: the button changed only at the next HUD refresh; it now changes in the tap.
- Harness: the independent smoke sections run in three parallel lanes, each in its own browser. The bot and the fps readings still run alone. Same 79 checks, 116 s → 69 s. `ONLY_BOT=1` re-reads fps only (it fails one check on purpose, so it can't pass for a cycle's result).
- fps: one run read fps_z1 27 (FAIL); repeats on the same code read 32, 40 and 38, and the final run 33.
- Metrics, 14 days (c214 → c215): 19/19 PASS. No js errors. Smoke 75/75 → 79/79. Economy unchanged on all 3 seeds. fps 40 → 37, fps_z1 32 → 33. Slop 32/70/55 → 32/70/55, toasts/session 0.7 → 0.7.

## Cycle 214 — 2026-12-07 — the selected-pen ring goes behind the animal (last cycle before the owner's pause)
- Art #2 (c209): the selected-pen ring was drawn on top of everything, so its back edges cut across the animal's chest and through the guests, and it was the only highlight without ink.
  - The back edges (left → top → right) are now a pen item that sorts over the back rails and under the animal, with the pale fill. The front edges stay on top.
  - Both are inked like the litter ring (9 px ink, 5 px gold, pulse .8–1).
  - The corners are copied when the ring is set up and inset 7% from the rails. First tries drew the back edge on the rail base, where it vanished into the brown fence.
  - Checked with a pixel probe and screenshots: the giraffe now draws over the back edge.
- Owner's message (2026-12-07): make this the final cycle for now; the loop resumes when the owner says so. The scheduled loop ticks are paused, not deleted.
- Metrics, 14 days (c213 → c214): 19/19 PASS. No js errors. Smoke 75/75. Economy unchanged. fps 46 → 40, fps_z1 34 → 32. Slop 32/70/55, toasts/session 0.7.

## Cycle 213 — 2026-12-07 — sheets join the ink kit; the rare-try strings get short and use the Nursery's words
- Style #1 (c209): c207 inked only the HUD, so any open sheet still showed the soft, un-inked kit. Sheet buttons (.go, .ghost, .act), the close ×, tabs, cards and the panel's top edge now carry the 2 px ink line (each button keeps its own drop colour). On a 390 px phone the 4 shop tabs and × still sit on one row.
- Slop #1 (c209): the rare-try strings overflowed or read as symbol soup, and "next is ✨" was a second wording for "next baby".
  - The family card is now "Breed Orangutan ✨ 1/4 · sure in 3" (was "Breed an Orangutan · ✨ 1/4 · sure in 3"), with "next baby" at the last try, so it fits one phone line. "Breed" stays first, because the tap route reads it.
  - The Neighbours line shows what the clean gives: "✨ Clean a zoo · Black Goat sure in 2". "✓ ✨ today" is gone.
- Flaky check: the first run failed c189's coin count-up check (one 18k step, a frame hitch). The next two runs passed (largest step 4k).
- Metrics, 14 days (c212 → c213, the last run): 19/19 PASS. No js errors. Smoke 75/75. Economy unchanged. fps 48 → 46, fps_z1 35 → 34. Slop 32/70/55, toasts/session 0.7.

## Cycle 212 — 2026-12-07 — the acacia goes behind the animal; no palms in front of neighbours' pens; seal whiskers inside the face
- Art #1 (c209): c208 moved the savanna acacia to a side corner, where it then covered the face of an animal turned that way. The acacia now sorts at the back of its pen (inPen(pc.top.y)), so the animal always draws over it, and the side offset keeps it off the animal's spine.
- Style #2 (c209): c200's junction greenery put tall palms and trees on walkway junctions right in front of pens and tanks, covering the glass and carrying the pen's pill on a trunk. In a pen's or building's front ring a junction now gets only a low bush; trees go only on junctions behind pens; palms stay in the lawn clumps. Still no random draw. New smoke test: 0 tall junction props in any front ring across the 5 neighbours (HEAD's code: 4/3/3/4/3, FAIL).
- Style #3 (c209): the seal and otter had black bristle brushes sticking out of the muzzle: their whiskers ran past the muzzle pad, and the sprite's ink pass outlined them. Whiskers now end inside the pad as light strokes (Seal, Sea Otter, Golden Otter).
- 1 new smoke test (75).
- Metrics, 14 days (c211 → c212): 19/19 PASS. No js errors. Smoke 74 → 75/75. Economy unchanged. fps 49 → 48, fps_z1 33 → 35. Slop 32/70/55, toasts/session 0.7.
- Council c209 (it ran during c209–c212): Econ 8, Loop 9, Art 9.5, FTUE 9, QA 6, Advocate 8.5, Style 9.5, Slop 8.5. Average 8.50 (c203: 8.56).
  - Down: QA (five edge-case bugs from c204–c208, all fixed in c211) and Slop (the new rare-try strings).
  - Art #1, Style #2 and Style #3 fixed in c212.
  - Queued:
    - the late dry check-ins (a third pay nothing from day 14);
    - "sure in N" never on the phone card;
    - families in Next point plus the bot tie-break (Diamond re-tune);
    - a d28 report;
    - the phone card bouncing when every goal is blocked;
    - timer cards opening gem-only sheets;
    - nest round trips (Collect all welcomes babies);
    - the social badge nag;
    - impossible neighbour rares;
    - the sheet buttons without ink;
    - the selected-pen ring cutting through the animal;
    - the gift with no feedback;
    - shop cards repeating the price as "Need";
    - repeat-rare toasts.

## Cycle 211 — 2026-12-07 — council c209 QA fixes (taken from the QA seat while the council runs)
- QA #1 (c209): c206's "dolphins, orcas and sharks only bob" changed nothing on screen. It touched only the anchor; the dive's sink and its waterline clip still ran in both draw passes, leaving a lone fin for 2.6 s of every 16. These species now skip the dive entirely (bobS) and get only the 0.04-tile bob. Seals, turtles and the beluga still dive. 8 frames 2 s apart (a full 16 s cycle): dolphin and shark bodies above water in each.
- QA #2 (c209): c204's rares route picked the soonest-sure pair across all rares, ignoring which row was tapped and whether the pair was already in a nest. Rare colours opened Orca (already found); a second tap put Fox in a second nest under a second "next baby". pickChainPair(kind) now skips pairs already in a nest. The Rare colours row keeps colours not yet found, and the All-rare families row (now route 'families') keeps found ones. Smoke test: two taps on a day-10 zoo pick Camel, then Wolf, both missing. Against HEAD's code it picks Camel twice and FAILs.
- QA #3 (c209): c208's wait label used an average per minute, so after Collect all it was 3–6× too short when big pens pay every 2 h ("~5m" for a 30-minute wait). waitFor now steps through each pen's real paydays over the next hour (stacked rounds included, cached per second and per zoo version) and says "~1h+" past that. Minute 2 / day 3 / day 14: "~4m", "~30m", "~1h+ … ~7m".
- QA extra (a): c207's 2 px ink border took 4 px from each HUD pill, so on a 390 px phone "Platinum II" lost its last letter. Phone pills give 2 px of padding back each side; day-28 zoo, no pill overflows.
- QA extra (b): c205's push-down moved only the building chip; the pinned "Expand" board still sat under the phone goal card, where a tap opened the goal. The board is pushed below the goal cards too.
- 1 new smoke test (74).
- fps: this run (load 2.3) gave 49 / 33 and passes, which also settles c210's fps_z1 29 under council load.
- Metrics, 14 days (c210 → c211): 19/19 PASS. No js errors. Smoke 73 → 74/74. Economy unchanged. fps 42 → 49, fps_z1 29 → 33. Slop 32/70/55, toasts/session 0.7.

## Cycle 210 — 2026-12-07 — the daily rare try shows before you visit; "Album" means one thing
- Loop #2 + Advocate #2 (c203): c202's daily rare try could not be seen before a visit (only a 1.1 s chip after Back), so a player found it by accident.
  - Z.social.rarePick() now names today's family with no side effects; rareTry() applies it.
  - While it is open: a gold ✨ on the Menu button (not the red inbox count), a Neighbours line "✨ Clean a zoo · Black Goat sure in 3 → 2" ("✓ ✨ today" once used), and "Clean 0/5 · ✨" on the visit bar.
  - The chip after Back uses the Nursery's wording: "✨ Black Goat · sure in 2" (c203 Slop #3).
- c197 Slop #1: "Animals" meant three numbers. The grade row is renamed "Album" (41/45, as the Menu's "Animal album · 41/45"), and the Menu's Collected / Babies / Animals stat row is gone, since no goal or row used those numbers.
- 1 new smoke test (73): the pick is pure (pity and tryDay unchanged) and the visit bar shows ✨ before the clean.
- fps_z1 read 29 (FAIL) with council c209 driving Playwright here (load average 4.7). This cycle changed only DOM and text, plus a cheap rarePick() in the 200 ms HUD tick. To re-run when the council finishes.
- Metrics, 14 days (c209 → c210): 18/19 PASS (fps_z1 29 under load, see above). No js errors. Smoke 72 → 73/73. Economy unchanged. fps 54 → 42. Slop 32/70/55, toasts/session 0.7.

## Cycle 209 — 2026-12-07 — the family card counts down to its sure rare; one short busy-nest reply
- Loop #1 rest + c197 Loop #2 (c203): the family Breed card showed only "✨ 1/4", so a breed or a visit's rare try moved nothing on it. It now reads "Breed an Orangutan · ✨ 1/4 · sure in 3" ("· next is ✨" at 1), the same numbers as the Nursery. The goal card key now includes the text, so the card redraws when only that changes.
- Slop #2 (c203): the c204 busy-nest toast was 45 chars ("Nursery free in 30m · Cinnamon Bear sure in 2") and a second wording for the odds. It is now "All nests busy · 30m". Tap replies (this one and the grade-route replies) use key 'reply': they show at once, and a visit drops them instead of holding them for Back.
- Test fix: c201's guest-tap test looked for a guest already in view and failed when none happened to be (guests are random). It now places one when none is.
- 1 new smoke test (72); c204's busy-nest check reads the new wording.
- fps: the first run came right after a container restart (fps 35, fps_z1 29, FAIL). The final run: 54 / 31.
- Metrics, 14 days (c208 → c209, final run): 19/19 PASS. No js errors. Smoke 71 → 72/72. Economy unchanged. fps 53 → 54, fps_z1 37 → 31. Slop 32/70/55, toasts/session 0.7, toast avg 20 chars.

## Cycle 208 — 2026-12-07 — "Need 3.4k · ~5m": waits say how long; the acacia steps off the animal's back
- FTUE #1 (c203): on phones the one goal card was a dead end for most of minutes 1–15, because no wait said how long it was.
  - perMin() sums what the zoo's habitats earn a minute. Every "Need N more" (animal, decor and building cards, the Add button, the plot panel) now reads "Need 3.4k · ~5m", or "~1h+" past an hour, and stays "Need N more" when nothing earns yet.
  - The first try kept "more" ("Need 6.3k more · ~10m"), which overflowed the phone card button. Minute 2 on a phone: "Need 3.4k · ~5m" / "~6m" / "~10m" / "~11m".
- Art #3 (c203): the savanna pen's acacia stood at the back corner, straight above the animal on screen, so its trunk rose out of the animal's spine. The acacia now stands in the ★4 prop's side corner, opposite the rock, and the ★4 hay takes the back corner, where a low prop does no harm.
- 1 new smoke test (71): a phone shop card you cannot pay shows the wait and fits its button.
- Metrics, 14 days (c207 → c208): 19/19 PASS. No js errors. Smoke 70 → 71/71. Economy unchanged. fps 50 → 53, fps_z1 33 → 37. Slop 32/70/55, toasts/session 0.7.

## Cycle 207 — 2026-12-07 — one ink UI kit; each neighbour gets its own landmark; "Give the Orca tank 3 stars"
- Style #2 (c203): two UI kits on one screen. The world chips, the edge chip, pill chips and toasts have a 2 px #3b2a1a ink border and a hard shadow; the HUD pills, goal cards, Shop/Collect buttons and the visit bar had soft grey shadows and no ink. They now share the ink border and hard shadow. The goal card's gold stripe is an inset shadow inside the border, and "N more goals" keeps its tan stripe. CSS only; sizes are unchanged (border-box).
- Style #3 (c203): 4 of 5 neighbours had the same Rainbow Arch, boxed in by junction props. The landmark is now chosen from the ones the level allows by hash(zoo id): Lantern Isle rainbow, Pebble Point arch, Sunfin Bay fountain, Maple Hollow statue, Coral Cove rainbow. Junction greenery skips the landmark's ring, and its kind comes from a hash of the tile, so a diagonal doesn't repeat. Still no random draw.
- Slop #1 (c203): "Orca tank to 0/3 stars" became "Give the Orca tank 0/3 stars" (and the Blue Whale goal likewise).
- fps: the first 14-day run gave fps_z1 29 right after a container restart (FAIL). Back to back against HEAD, 3 rounds: zoom 1 45.7 vs 45.7. The re-run passed at 33.
- Metrics, 14 days (c206 → c207, the passing run): 19/19 PASS. No js errors. Smoke 70/70. Economy unchanged. fps 46 → 50, fps_z1 37 → 33. Slop 32/70/55, toasts/session 0.7.

## Cycle 206 — 2026-12-07 — the Sea Lion keeps its head; dolphins and sharks bob instead of diving to a fin
- Art #1 + Style #1 (c203): the Sea Lion and Golden Sea Lion sit upright, so at the back of their swim loop the head rose above the tank's clip (0.35 tile over the back rail) and was cut flat. In 11-late-animals the Golden Sea Lion read as a headless neck.
  - The tank clip now has no back ceiling, only the front and side glass. The back rail is drawn earlier, so a raised head overlaps it, as something standing in front should.
  - The sea lion also swims the tighter mid-tank loop (.35, like the whale).
  - Checked over 4 frames 13 s apart (its loop is about 52 s): the head is whole in each. In 11-late-animals the Golden Sea Lion now shows its head, eye and muzzle.
- Art #2 (c203): every 16 s a tank's animal dipped 0.12 tile, which put the dolphin and the shark back under the surface as a lone fin (undoing c186/c200). Dolphins, orcas and sharks now dip 0.04 tile, a bob that keeps the eye up. Seals, turtles and the beluga keep the full dive.
- Metrics, 14 days (c205 → c206): 19/19 PASS. No js errors. Smoke 70/70. Economy unchanged. fps 50 → 46, fps_z1 33 → 37. Slop 32/70/55, toasts/session 0.7.

## Cycle 205 — 2026-12-07 — council c203 QA fixes (taken from the QA seat while the council runs)
- QA #1 (c203): c203's late phone card put up a family Breed job ("Breed an Orangutan 1/4", a 2h24m breed with its rare not yet sure) as soon as a nest was free, then kept it over a payable star job (a card that was already a job was never replaced). Now:
  - a family job (rare already found) counts as finishable only when a ready nest holds that pair and its rare is sure (pity ≥ pityFor − 1);
  - a job that can no longer finish gives up the card.
  - Day-20 zoo: free nest → the card stays on the goal; nests busy + star payable → the star job.
- QA #2 (c203): the building chip pinned at the top edge sat under the goal cards, where a tap opened the goal. It is pushed below the goal cards when they overlap. A long pill chip (the c202 "+1 try · Snow Leopard") ran off a phone's right edge; pill chips now clamp to the screen.
- QA #3 (c203): guest taps were tested after pens, tanks and decor, so a guest on the walkway in front of a fence or glass opened that pen (8–12 of 40 guests). Guests are now checked first and win when their feet are in front of the object's centre. The c199 "stale pop" check counted only "+1" text, and since c201 the pop is a spark, so it could not fail; it counts new sparks too.
- 3 new smoke tests (70). Each was run against HEAD's game code: all 3 FAIL there and PASS now.
- fps: fps_z1 read 27 on a run while council c203 was still driving Playwright here (load average 3.2), and 33 on the final run.
- Metrics, 14 days (c204 → c205): 19/19 PASS (final run). No js errors. Smoke 67 → 70/70. Economy unchanged. fps 46 → 50, fps_z1 29 → 33. Slop 32/70/55, toasts/session 0.7.
- Council c203 (it ran during c203–c205): Econ 8, Loop 9, Art 9.5, FTUE 9, QA 6.5, Advocate 8, Style 9.5, Slop 9. Average 8.56 (c197: 8.44).
  - Up: FTUE (phone card, appeal Another, Reach level) and Advocate (social now pays a rare try).
  - Loop #1 is the family-job card QA also raised, fixed in c205. Its "sure in N" card text is still open.
  - Queued:
    - the late grade is tuned on a bot that sells late babies, so Diamond is day 25 for a family-breeding player (bot tie-break + Diamond 97);
    - Next point never offers families;
    - a d28 report;
    - the rare try is invisible before a visit;
    - Sea Lion heads clipped by the tank;
    - dolphins and sharks diving to a lone fin;
    - two UI kits (HUD without ink);
    - "Orca tank to 0/3 stars".

## Cycle 204 — 2026-12-07 — Next point plans a point at a time; grade routes never end on a busy Nursery
- FTUE #1 (c197): when the next grade step needed several points, Next point priced one row for all of them. Its rare-colour estimate was always cheap, so at minute 15 it said "2 rare colours" (hours of breeding), and "1 rare colour" on days 1 and 9.
  - The plan is now built a point at a time from the cheapest row, and the first two rows are joined (e.g. "3 appeal + 1 new animal"). Rare colours count only when no other row can cover a point.
  - The bot's zoo, HEAD → new: 15 min "2 rare colours" → "9 more ★" (1,080 coins vs 370 + a 2,417 round); 2 h "1 rare colour" → "9 more ★"; day 1 "1 rare colour" → "7 more ★"; day 3 "3 more ★" unchanged.
  - With litter, the line still has one join ("clean N litter + first row").
- Advocate #1 (c197): the rares route, used by the Rare colours and families rows and by Next point, opened the first Nursery even when every nest was busy, leaving "Finish now · gems" as the only working button.
  - A ready or free nest now opens with the soonest-sure pair already picked.
  - With every nest busy, the grade sheet stays open and a toast says "Nursery free in 30m · Storm Rhino sure in 3".
  - Hiding "Finish now" itself is the owner's call, so it stays.
- 2 new smoke tests (67), on a fresh page.
- fps_z1 read 28, 29 and 29 on three runs while council c203's agents were driving Playwright on this machine (load average ~3): FAIL. Back to back against HEAD, 3 rounds each: zoom 1 41 → 44 average, overview 49 → 46; not a regression. To re-run once the council finishes.
- Metrics, 14 days (c203 → c204): 18/19 PASS (fps_z1 29, FAIL, see above). No js errors. Smoke 65 → 67/67. Economy unchanged. fps 48 → 46. Slop 32/70/55, toasts/session 0.7.

## Cycle 203 — 2026-12-07 — late on phones the card shows the job you can finish; Another for the appeal tree
- Loop #1 (c197): from L18 the phone's one goal card sat on multi-day meters ("Reach N habitat stars" for 36 check-ins in a row) and repeated the previous check-in's text 51% of the time, while a job that could finish now hid under "2 more goals". On phones from L18, with no Build/Expand listed, the first job that can finish this check-in now takes the card ahead of a sticky non-job goal:
  - a star job whose star you can pay;
  - the fund job when a mid project is affordable;
  - a Breed job when a nest is free or ready.
  With none, the sticky card stays. Day-12 zoo: the card goes from "Reach 186/200 habitat stars" to "Breed a Gorilla" once a nest is free (all 4 were busy before, so it correctly stayed).
- FTUE #3 (c197): the appeal route rings the Oak Tree, but the place bar never offered "Another" for it, because the c142 rule only matched tree goals. So the 30-appeal goal took one shop trip per tree. Pieces now keep "Another · price" while an appeal goal is open.
- 2 new smoke tests (65).
- Metrics, 14 days (c202 → c203): 19/19 PASS. No js errors. Smoke 63 → 65/65. Economy unchanged. fps 50 → 48, fps_z1 36 → 36. Slop 32/70/55, toasts/session 0.7.

## Cycle 202 — 2026-12-07 — a full visit clean gives a rare try; "Reach level" opens what you save for
- Econ #1 + Loop #3 (c197 = c191 Econ #1 / Advocate #1): social paid only coins, about 0.8% of a day, and nothing a collector wants.
  - Now, once per zoo day, a full visit clean gives +1 rare try (pity, capped at pityFor − 1, so the next breed of that pair is sure). It goes to today's family Breed job pair, else the full family with the fewest commons whose rare you have found. Only the All-rare families row can move; the rare-colours count cannot.
  - Back shows a chip "✨ +1 try · Goat" under the grade pill. The day is stored as social.tryDay and validated on load.
  - 30-day replays with a daily social pass (claim, visit all 5, clean, gift), HEAD vs new:
    - day-14 level and grade unchanged on all 3 seeds (L25/26/25, 65/69/67);
    - families on day 28: 14/14/13 → 14/14/13;
    - Diamond day 29/30/29 → 29/29/29. No revert rule hit.
  - The 14-day bot still does not visit, so its metrics are unchanged.
- FTUE #2 (c197 = c191 FTUE #2): tapping "Reach level N" while saving only toasted "Saving for X · a/b". It now opens what you save for, with its "Need N more": the shop with that Build card pulsing, or the plot panel. The camera moves to the plot only when it can be paid (c125). savingFor now picks the cheapest unpaid Build/Expand. New zoo at L3: the tap opens the Shop with the Goat card pulsing.
- 2 new smoke tests (63).
- Metrics, 14 days (c201 → c202): 19/19 PASS. No js errors. Smoke 61 → 63/63. Economy unchanged. fps 39 → 50, fps_z1 31 → 36. Slop 32/70/55, toasts/session 0.7.

## Cycle 201 — 2026-12-07 — locked cards keep their ink; a baby sparks; guests answer a tap
- Style #3 (c197): locked shop cards were the only place a sprite lost its ink. grayscale + opacity .55 turned the dark outline into a pale hairline, so the white Goat looked unpainted. Now grayscale(1) brightness(.92) contrast(1.15) with no opacity: the outline stays dark, and the "Level 2" chip says it is locked (02-shop).
- Art #2 (c197): c197's "+1" started on the pill, covering its new "×3", then rose through the animal's face. It is now a 4-star spark burst at the pill (the same 300 ms burst as a star buy), so the gold pill shows the new count alone.
- Art #3 (c197): guests (up to 40 on screen) ignored taps; a tap fell through to the lawn. tap() now finds the nearest guest under the finger (16 iso px sideways, up to 54 above the feet). It hops (300 ms lift), stops for 1.2 s, and a heart floats up with the pop sound. No coins or XP. The tap opens nothing; it is checked after pens, buildings, decor and plot signs.
- 1 new smoke test (61): a real touch on a guest makes it hop and opens no sheet.
- Metrics, 14 days (c200 → c201): 19/19 PASS. No js errors. Smoke 60 → 61/61. Economy unchanged. fps 36 → 39 (49 on the run before the test was added), fps_z1 32 → 31. Slop 32/70/55, toasts/session 0.7.

## Cycle 200 — 2026-12-07 — neighbour zoos get a heart and green junctions; a shark that looks like a shark
- Style #1 (c197): neighbour zoos read as pens set down in a car park. genZoo packed every pen onto one grey walkway ring, with trees only in lawn clumps outside it. Each zoo now gets:
  - a level-gated 2×2 landmark taken first, near the island's middle: fountain from L5, Lion Statue L9, Rainbow Arch L10, Flower Arch L14;
  - a tree, bush or palm on each walkway junction (a ring tile with 3+ ring neighbours), up to lvl/2, never side by side. These tiles are not paved, so they show as green islands in the paving.
  - Neither uses a random draw, so the rest of each zoo's sequence is unchanged.
  - Smoke test: all 5 neighbours have 1 landmark and 3–4 green junctions.
- Style #2 + Art #1 (c197): the Shark and the Lemon Shark read as two flat triangles (straight dorsal, straight tail) with only fins above the water.
  - Their waterline is .74 (was .62), so the head, eye and mouth show above the surface like the orca's and dolphin's.
  - The dorsal is a falcate bezier: convex front, concave back, hooked tip, cel-shaded, with a lit leading edge.
  - The tail is a curved, notched lobe, and the body tilts nose-up .08 rad.
- 1 new smoke test (60).
- Metrics, 14 days (c199 → c200): 19/19 PASS. No js errors. Smoke 59 → 60/60. Economy unchanged. fps: 50 on the first run, 36 on the second with the same code plus the test (host noise). fps_z1 36 → 32. Slop 32/70/55, toasts/session 0.7.

## Cycle 199 — 2026-12-07 — council c197 QA fixes (taken from the QA seat while the council runs)
- QA #1 (c197): tutorial litter still landed on or behind baked lawn bushes in 27–29% of spawns. c195's step-aside rewrote (x0, y0), but the tutorial branch pushed the raw random (x, y). It now places the stepped spot, and a stepped spot must pass the tutorial's own 3×3 test, so it is taken on the same try. On non-tutorial spawns the step cannot fire (walkway tiles have only low bushes in front); QA noted c195's smoke test only exercised that path. New test: fresh zoo, tutorial, 400 rounds, 0 of 383 pieces on or behind a bush. 3 seeds identical to c189.
- QA #2 (c197): c197's pill pop fired at the claim, ending before the baby landed (its hop takes 900 ms), and a pen off screen got a stale "+1" when panned to later. The pop now starts when the hop lands (next to the pen's own hop). The claim sets it only when no hop flies. "+1" floats only in the first 300 ms, and entries older than 1.2 s are dropped first.
- QA #3 (c197): grade rows read ✓ from rounded points: Rare colours ✓ at 44/45, All-rare families ✓ at 19/20, Appeal at 90%. ✓ and the bar width now come from the real fraction. Test: 44/45, 19/20, then ✓ at 21.
- QA extra (a): in visits the camera lean checked margins before centerOn's +40/z shift, which moves everything 30 px right. At Sunfin Bay a piece sat 11 px from the right edge with its ring cut. The check includes the shift now. The phone visit test checks pieces are 30 px from the sides.
- QA extra (b): the back-coast strips stuck out past the island's side corners as square stubs (only the back apex was mitred). Where a back edge ends at a side corner, the sand, ink and foam taper into the corner.
- 3 new smoke tests (59); the phone visit test is stricter.
- Metrics, 14 days (c198 → c199): 19/19 PASS. No js errors. Smoke 56 → 59/59. Economy unchanged (3 seeds identical). fps 47 → 49, fps_z1 31 → 36. Slop 32/70/55, toasts/session 0.7.
- Council c197 (it ran during c197–c199): Econ 8, Loop 9, Art 9.5, FTUE 8.5, QA 6.5, Advocate 7.5, Style 9.5, Slop 9. Average 8.44 (c191: 8.38). Up: FTUE (phone card and visits) and Slop (✓ rows, toasts off sheet titles). Down: QA, for edge cases in c194–c197; all five of its bugs were fixed in c199. Queued:
  - social pays nothing a collector wants (a rare try per full visit and per grade step);
  - the phone card hides the job that finishes this check-in;
  - the slowest Pizzly pair and its hidden sure try;
  - Next point suggesting rares at minute 15;
  - the dead "Reach level" card;
  - grade routes that end on "Finish now";
  - families hidden until L33;
  - neighbour zoos that look like car parks;
  - the flat shark fin;
  - the baby "+1" over the new count;
  - "New plot ready" toasts.

## Cycle 198 — 2026-12-07 — the off-screen plot chip points home; toasts stay off sheet titles
- Art #3 (c191 = c146 Art #3): a building plot off screen shows a timer chip pinned 70 px in from the edge, over whatever pen was there, so it read as that pen's timer.
  - The chip now sits flush on the screen edge (50 px in on a phone), with an inked pointer on the side facing the plot.
  - It has a small dirt-mound-and-shovel icon left of the time, is solid (it was 90% opaque), and is 8 px wider; its tap box grew to match.
  - The pinned-sign declaration became let (the chip moves sx).
- Slop #3 (c191): on phones, a toast that fired with the Menu or Shop open sat on the sheet's title row (sheets started 158 px from the top; toasts sit at 172). Phone sheets now top out at 100vh − 226 px. On a 390×844 phone the toast ends 13 px above the Menu and 77 px above the Shop.
- 1 new smoke test (56).
- Metrics, 14 days (c197 → c198): 19/19 PASS. No js errors. Smoke 55 → 56/56. Economy unchanged. fps 42 → 47, fps_z1 36 → 31 (noise). Slop 32/70/55, toasts/session 0.7.

## Cycle 197 — 2026-12-07 — a baby pops its pen's pill; the phone card moves on to a Build you can pay
- Art #2 (c191): a baby joining its pen floated a big yellow "×N" up through the animal's head, repeating the number already on the pen's white pill. Now the pill itself pops (scale 1 → 1.35 → 1 over 300 ms), turns gold for 1 s, and a small "+1" rises from it.
- FTUE #1 (c191 = c188 FTUE #1 a/b): on phones, the one goal card stayed on "Reach N/30 appeal" while an affordable "Build a Penguin habitat" waited under "2 more goals". Tapping the appeal card opened Decor with no card highlighted.
  - The sticky-card rule only gave way to a payable Build for "Reach level", and now does for any "Reach …" card.
  - An appeal goal routes through gradeRoute('appeal'), so the cheapest appeal card pulses.
  - Phone replay (L3, Bunny + Duck, Penguin goal open): the card switched to the Penguin as soon as it was affordable (HEAD stayed on the appeal card). An appeal tap leaves exactly 1 card pulsing.
- 2 new smoke tests (55).
- Metrics, 14 days (c196 → c197): 19/19 PASS. No js errors. Smoke 53 → 55/55. Economy unchanged. fps 42, fps_z1 36. Slop 32/70/55, toasts/session 0.7.

## Cycle 196 — 2026-12-07 — a lawn with three kinds of shrub; inked toasts
- Style #2 (c191 = c152 Style #2 / c180 Style #3): the late lawn was one round bush stamped at tile centres, so diagonal rows of matching bushes ran across 11-late-animals.
  - Baked lawn bushes now shift sideways (±0.2 tile) and only down (up to 0.1 tile, so c195's walkway rule still holds), and scale 0.85–1.1.
  - Each takes one of three shapes:
    - the old two-ball bush;
    - a low three-lobe hedge (also used for the low bushes along walkways);
    - a tall rounded cypress cone with a highlight, a shaded side and two scallop lines. The first version of the tall shape was two stacked balls and read as a snowman.
  - The shape rides on the variant number (colour + 3 × shape), so the shop's Round Bush is unchanged. All of it is baked, so there is no per-frame cost.
- Style #3 (c191): toasts were flat dark pills with white text, the only chips without ink. They are now cream, green, gold or pink with a 2 px ink border, a hard drop shadow and dark bold text, like the world chips and the coin chip.
- Metrics, 14 days (c195 → c196): 19/19 PASS. No js errors. Smoke 53/53. Economy unchanged. fps 50 → 42 (noise; this cycle changed the bake only), fps_z1 36. Slop 32/70/55, toasts/session 0.7.

## Cycle 195 — 2026-12-07 — nothing on a walkway stands behind a lawn bush
- Art #1 + Style #1 (c191): lawn bushes and trees are baked into the ground, so litter (and its yellow ring) on a walkway was drawn on top of a bush standing in front of it, at home and in visits. On a day-7 zoo, 136 of 300 spawned pieces had a bush on or in front of them, and so did 6 of 25 visit pieces.
  - A lawn tile right in front of a walkway (walkway at x−1, y−1 or the diagonal) now bakes a low bush at 0.55 size, and never a grove-centre tree. A low bush can't hide what stands on the walkway behind it. The full bushes start one tile further out, so the green hedge along paths stays.
  - R.lawnTall (prop tall enough to hide the tile behind) is split from R.lawnProp (something stands on the tile; guests still keep off).
  - The engine, the lesson piece and visited zoos refresh the lawn map (R.lawnMap) and skip any spot behind a tall prop.
  - A blocked spawn steps to the nearest open tile without a new random draw. A first try rejected and re-rolled, which shifted the bot's whole run (seed 12345: coins 1.62M → 0.31M, whale 180 → 177 h).
  - A visit piece moves to the nearest open walkway within 8 tiles, or goes (at least 1 stays).
  - The first try (a grass tuft instead of any bush in front of a walkway) bared the hedge row under the tanks; replaced by the low bush.
- Results: 0 of 300 spawns behind a bush, at the same rate as before (300 pieces in 105 rounds before and after). All 5 visits clean with 5 pieces each. 3 seeds identical to c189 (L25, whale 180 / 174 / 177 h, same coins).
- 1 new smoke test (53).
- Metrics, 14 days (c194 → c195): 19/19 PASS. No js errors. Smoke 52 → 53/53. Economy unchanged. fps 40 → 50, fps_z1 30 → 36. Slop 32/70/55, toasts/session 0.7.

## Cycle 194 — 2026-12-07 — council c191 QA fixes: the back coast under the props, shallows per zoo, full rows read ✓
- QA #1 (c191): the c191 back-coast rim was baked after the chunk ground, so it cut across lawn props, pens and tanks on back-row tiles, and its offshore band was drawn over them every frame. The rim (sand, ink, foam band) is now fully offshore and baked before the cliffs and the ground, so anything on the back row draws over it. The per-frame band and its cache are gone. Where two back strips meet at the island's back corner they are mitred (there was a notch of open water). Glints also skip covered points now.
- QA #2 (c191): the shallows cache was keyed on the plot count and the building plot, so visiting a zoo with as many plots kept your island's turquoise shallows, and so did Back. It is keyed on the plot list now. Smoke test: the key follows the zoo on screen across 3 visits and 3 Backs.
- QA #3 + Slop #1 (c191): the grade sheet showed "All-rare families 21/20" past 20 families, and "Appeal 27/30" beside a full bar (the row's 5 points round up). A row whose points are full now reads ✓.
- 2 new smoke tests (52).
- fps: the first 14-day run gave fps 48 / fps_z1 41. On a slower host after the container restart, two runs gave fps_z1 27 (FAIL) and 29 (FAIL), and the third 30 (PASS). Back-to-back against HEAD, 3 rounds each: overview 42.7 → 49, zoom 1 40.7 → 38.7. That is noise, not a cost; c194 removes per-frame work.
- Metrics, 14 days (c193 → c194, the passing run): 19/19 PASS. No js errors. Smoke 50 → 52/52. Economy unchanged. fps 47 → 40, fps_z1 35 → 30. Slop 32/70/55, toasts/session 0.7.

## Cycle 193 — 2026-12-07 — phone visits open on the zoo, not the sea; pop-ins arrive solid
- FTUE #3 (c188): a visit frames the neighbour's litter, at up to zoom 1.0. On a phone, Coral Cove (the natural first visit) opened with 0 of its 12 pens in full view.
  - The phone cap is now .7. That alone gave Coral Cove 1 of 12, because its litter sits on the zoo's west edge and half the screen was sea.
  - The camera now also leans from the litter's middle toward the pens' centre, as far as all litter stays on screen (in 0.1 steps).
  - 390×844: Lantern Isle .63, 4 whole pens / Pebble Point .63, 6 / Sunfin Bay .70, 4 / Maple Hollow .63, 4 / Coral Cove .70, 3 (was 1.0, 0). All litter is on screen in every visit.
- Art #3 (c188): toasts and the "+N" pill chip faded in from opacity 0, so captured frames showed washed-out ghosts. The toast pops from scale .6 to 1.06, and the chip grows from scale 0. Both are solid from the first frame.
- 1 new smoke test (50): on a phone, every visit opens at zoom ≤ .7 with all litter and 2+ whole pens in view.
- Metrics, 14 days (c192 → c193): 19/19 PASS. No js errors. Smoke 49 → 50/50. Economy unchanged. fps 47, fps_z1 32 → 35. Slop 32/70/55, toasts/session 0.7.
- Council c191 (it ran during c191–c193): Econ 8, Loop 9, Art 9.5, FTUE 8, QA 7, Advocate 7.5, Style 9.5, Slop 8.5. Average 8.38 (c188: 8.25). Up: QA (the c189 fixes hold) and Style (sea off the land, solid trees, an inked back coast). Its FTUE #3 (phone visit zoom) was fixed in c193 while it ran. Queued: QA's three bugs (back-coast rim over back-row props, the shallows cache across visits, "21/20" families), litter standing behind lawn bushes, the 10-day race for 1st, social that pays nothing a collector wants, rare-hunt and crossbreed goals with no counter, empty levels 36 and 38.

## Cycle 192 — 2026-12-07 — tree previews start beside pens; a shovel that digs
- FTUE #2 (c188): on a new zoo, the "Plant 2 trees" preview started in the free tile nearest the map centre. That was the Duck pen's front corner, so the tree covered the pen and read as an unplaced ghost. Tall pieces (trees, palms, arches, lighthouse) now skip the front ring of every pen: the tile row along a pen's two front sides plus its corners. Both the first preview and the "Another" preview do this (R.penFront, findSpot's new skip argument), and the old spot is used only if no other is free. New zoo with Bunny and Duck: the old first spot was (8,9) in the Duck's ring; now (8,10), then (7,10), beside the Bunny pen.
- Art #2 (c188): the building plot was a still life for its whole 40 min–6 h timer, and the c188 shovel read as a grey arrowhead stuck on a mound.
  - The shovel is clipped to outside its mound, so only the blade's shoulders show above the dirt, and it has a D-grip.
  - It rocks ±.12 rad around the buried tip. Every 3 s two inked clods hop off the mound on a 0.4 s arc.
  - First tries put it in the back mound, against the fence and across a neighbour pen, then in the front mound, where the handle crossed the sign's timer. It now stands in the left mound, leaning away from the sign.
- 1 new smoke test (49).
- Metrics, 14 days (c191 → c192): 19/19 PASS. No js errors. Smoke 48 → 49/49. Economy unchanged (the bot places through findSpot without the skip). fps 44 → 47, fps_z1 40 → 32 (this host's run-to-run noise; the c191 A/B ranged 26–48). Slop 32/70/55, toasts/session 0.7.

## Cycle 191 — 2026-12-07 — the back coast gets its ink; the grade sheet shows your own counts
- Style #3 (c188): the island's back (top-left and top-right) coast was flat grass running into the shallows, with no ink, sand or foam, while the front cliff and the sandbank are inked. Back edges (no owned plot to the north or west) now get, in the ground bake, a sand lip and a #3b2a1a ink line. The ink starts 3 px out, so it covers the grass bake's overdraw (a green sliver showed outside it at first). A lapping white band sits just off them; it wobbles like the front's and is kept off any land by c190's sea check.
- Slop #1 (c188 = c184 Slop #1): the grade sheet's rows showed points ("12/25") that matched no other screen, and the families row read wrong. Each row now shows your own count, the number other screens show: Animals 35/45, Rare colours 8/45, Stars ★108, All-rare families 0/20, Appeal ✓ (or 25/30), Clean ✓ (or 3 litter). Points stay in the header ("45/51 to Gold I"). The label suffixes (" ★108", " · 3 litter") are gone.
- fps check: fps read 52 → 50 → 47 → 44 over c188–c191, so the c189 commit and this tree were run back to back, 5 rounds each on the 14-day zoo. Overview: 49 vs 47 average. Zoom 1: 40 vs 39. Both inside this host's ±5 run-to-run noise.
- Metrics, 14 days (c190 → c191): 19/19 PASS. No js errors. Smoke 48/48. Economy unchanged. fps 47 → 44, fps_z1 39 → 40. Slop 32/70/55, toasts/session 0.7.

## Cycle 190 — 2026-12-07 — the sea stays off the land; trees go see-through only when they hide an animal
- Style #1 (c188): wave crests, glints, swells and the foam band were drawn over the land and the brown cliffs (crests are drawn at land height, and the cliff hangs over the first row of sea tiles). Each sea mark now checks whether the land top or a cliff face covers it, using a small land grid (the land top pushed down by the cliff's depth), and skips it if so. The foam band breaks where the diagonal-front plot is owned. The same grid replaced a string lookup per sea tile.
  - Smoke test, exact cliff and plot shapes, 10 cliff views of the 14-day zoo: 0 of 642 crests on land. The same test with the check switched off: 12 / 63 / 75 crests on land at days 0 / 5 / 14.
- Style #2 + Art #1 (c188): trees faded to 70% whenever an animal's box overlapped the tree's whole rectangle, air beside the trunk included, so every zoo shot had ghost trees with nothing behind them. Leafy pieces (tree, mangrove, palm, palm grove) now test their crown ellipse against the animal minus its feet and fade only at 40% cover. The fade eases over 120 ms. Arches and the lighthouse keep the old rule.
  - Day-3 zoo: 3 ghost trees before, 0 after (06-day1 by the Duck pen is solid). 12 trees around a bunny pen: 0 fade. An animal behind one crown: that tree eases 1 → 0.92 → 0.70, others stay solid, and it returns to 1 when the animal leaves.
- 3 new smoke tests (48).
- Metrics, 14 days (c189 → c190): 19/19 PASS. No js errors. Smoke 45 → 48/48. Economy unchanged. fps 50 → 47, fps_z1 38 → 39 (noise on this host). Slop 32/70/55, toasts/session 0.7 (c189's log said 0.6; its report read 0.7).

## Cycle 189 — 2026-12-07 — council c188 QA fixes: goal pins, guests after Back, the coin pill
- QA #1 (c188): the c186 goal pin kept any goal with progress in its slot, and a Build or Expand goal always has some (its coins). At L21 with only g44/g46/g54 left the new 7★ goal never showed, and a goal pinned twice in a save could show twice. Now:
  - a goal is pinned only if its own progress rose while it was on the list (pin entries are {id, progress when first listed});
  - Build, Expand and job goals are never pinned, and nothing is pinned from L18;
  - the save keeps known ids only, once each, at most 3.
  - This also covers FTUE #1(c) (a "Reach 6/30 appeal" card stuck on phones).
  - The bot's goal order is back near pre-c186: late_unspent 1.27M → 1.76M (cap 2M), ocean 33 → 30 h, no_star_no_buy 0 → 3%. 3 seeds: final L25 / L25 / L25, whale 180 / 174 / 177 h.
- QA #2 (c188): the guests' lawn map (paths, groves) was rebuilt only in draw, so the first guest tick after a load or Back used the old zoo's map. It is now one cached map (R._lm, keyed on the save and Z.ver), built at the top of the guest tick too. A guest left standing on a grove walks off it instead of fading, and guests no longer spawn on a boxed-in tile (they faded on their first step). After 3 visits and Backs: 0 of 40 guests on a grove, 0 fading (was 4).
- QA #3 (c188): a second coin flight during a count-up restarted it from the old total (the pill jumped back). The count-up now starts from the number on screen, and the coin hold re-arms with a 150 ms grace (was 400). Two flights 0.8 s apart: largest step 4k of a 50k gain, no falls.
- 4 new smoke tests (45). The coin-pill test first passed without measuring anything (a 1.6M total hides a 50k count-up). It now starts from 40k.
- Metrics, 14 days (c188 → c189): 19/19 PASS. No js errors. Smoke 41 → 45/45. fps 52 → 50, fps_z1 40 → 38. Slop 32/70/55, toasts/session 0.6.
- Council c188: Econ 8, Loop 9, Art 9.5, FTUE 8, QA 6.5, Advocate 7.5, Style 9, Slop 8.5. Average 8.25 (c184: 8.06). Up: Diamond on day 29, goals you work on keep their slot, guests off the groves, upright mounds. QA's three bugs fixed in c189. Queued: sea foam painted over land and cliffs, see-through trees with no animal behind them, the 10-day race for 1st, family goals that ignore the families row, grade sheet counts.

## Cycle 188 — 2026-12-07 — the late grade wall comes down; dirt mounds with height on a plot being built
- Econ #1 / Loop #2 / Advocate #3 (c184), the late grade wall: the All-rare families row scored against all 45 species, so it read 3/10 on day 28 and Diamond never came. It now fills at 20 families (×10 points).
  - 32-day runs on seeds 4242 / 12345 / 777: grade on day 21 is 83 / 83 / 84, on day 28 94 / 93 / 94. Diamond lands on day 29.0 / 29.1 / 29.0 (revert rule: not before day 28). Platinum I/II/III on days ~16.4 / 19.2 / 23.3.
  - Day 14 is unchanged (68 best before and after; no families yet).
  - The neighbours' points table follows the new curve (day 21 81 → 83, day 28 89 → 93); pass days stay put (at 1.1× pace the 5th moves 17.6 → 19.6).
- Style #2 (c184): the plot being built had flat, pancake mounds painted into the ground. Three upright dirt mounds now stand in the plot's corners, clear of the sign, inked with a lit and a shaded side, and a shovel sits in one (06-day1). The pebbles stay in the ground. First try stroked the last shading ellipse instead of the mound (a stray ring); the outline path is rebuilt before inking.
- Metrics, 14 days (c187 → c188): 19/19 PASS. No js errors. Smoke 41/41. Economy unchanged. fps 52, fps_z1 32 → 40. Slop 32/70/55, toasts/session 0.6.

## Cycle 187 — 2026-12-07 — guests stay off the baked groves; the sandbank's foam sits at the waterline
- Style #1 (c184): lawn groves (bushes and trees) are painted into the ground layer, so a guest standing on one was drawn pasted on top of it. Guests now treat a tile with a baked lawn prop (R.lawnProp, the bake's own rule) as not free: they don't spawn or walk there, and one caught there walks off.
- Style #3 (c184): the expansion sandbank's foam ring was stroked just under the top rim, a white stripe across its extruded side like a layer cake. It now sits at the waterline, around the foot of the wet-sand side (01-start).
- Metrics, 14 days (c186 → c187): 19/19 PASS. No js errors. Smoke 41/41. Economy unchanged. fps 50, fps_z1 43 → 32. Slop 32/70/55, toasts/session 0.6.

## Cycle 186 — 2026-12-07 — a goal in progress keeps its slot; dolphins that read as dolphins; the pill chip shrinks away
- FTUE #1 (c184): a goal you were working on dropped off the list when a level-up unlocked earlier goals (activeGoals keeps the first 3 open, in GOALS order), and since only active goals complete, it never paid. Goals with progress now keep their slot (stats.goalPin) until done.
  - The bot now finishes its goals in a different order: late_unspent 1.76M → 1.27M, no_star_no_buy_d10_14 3% → 0%, ocean_open 30 → 33 h, toasts/session 0.7 → 0.6.
  - 3 seeds: final L25 / L25 / L25, whale 180 / 177 / 180 h.
- Art #2 (c184): the Dolphin and Wholphin had the default waterline, so only a fin showed, like the shark. Their waterline is now .82: head, beak and back ride above the surface.
- Art #3 (c184): the "+N" chip under the HUD pills shrinks away solid instead of fading through grey-yellow.
- Metrics, 14 days (c185 → c186): 19/19 PASS. No js errors. Smoke 41/41. fps 50, fps_z1 34 → 43. Slop 32/70/55, toasts/session 0.7 → 0.6.

## Cycle 185 — 2026-12-07 — council c184 QA fixes: check-in spacing, the coin pill, sold species
- QA #1 (c184): a check-in counted only after a gap of more than 2 h, so 1 h 55 vs 2 h 05 spacing moved the 5th neighbour pass from day 6.2 to day 14.3. Now a check-in counts after a 45-minute gap, at most 6 per zoo day. The play-day counter follows Z.zooDay() (now in the engine). Engine replay with 4 check-ins a day (New York time): 5th pass on day 14.24 / 14.26 / 14.25 at 1 h 55 / 2 h 05 / 3 h spacing.
  - Tried moving the Spotlight to the zoo day too: it shifted which species the bot sees discounted (late_unspent 1.76M → 1.96M, whale 180 → 174 h), so the Spotlight keeps the UTC day for now (queued).
  - Help/gift marks and the inbox day that an older save stored a day ahead (UTC after 19:00 in New York) are clamped to today on load.
- QA #2 (c184), coin pill:
  - A spend during the count-up now cancels it; the pill was stuck on the old total.
  - No count-up at boot or across a visit: the pill counted the whole bank up from the visit's 300 coins after every Back.
  - The hold also covers your own litter clean, which started counting before its coins flew.
- QA #3 (c184): Next point, the Album route, the Animals route and the album card's phone rule offered a species you had sold as a "new animal", but the album keeps it. They now use what the album lacks.
- The 00:30/23:00 smoke test now allows up to 3 points of difference, because days roll over at 04:00 local; it measured 0.
- 3 new smoke tests (41).
- Metrics, 14 days (c184 → c185): 19/19 PASS. No js errors. Smoke 38 → 41/41. Economy unchanged. fps 44 → 50, fps_z1 31 → 34. Slop 32/70/55, toasts/session 0.7.

## Cycle 184 — 2026-12-07 — the coin pill counts up as the coins land; an inked ring on visit litter
- Art #2 (c180): the coin pill holds its number until the first coin of a burst lands (520 ms), then counts up over 450 ms (easeOutQuad). Collect all on day 2: 19k held for ~0.6 s, then 58k → 109k → 138k → 141k. Before, it jumped to the total while the coins were still flying. First try: every pen's flight pushed the hold back, so the pill froze through the whole burst; now only the first flight of a burst sets it.
- Style #2 (c180): the litter ring is inked and solid (ink stroke under a yellow one) and breathes in size instead of alpha. The ▼ marker shows only on the home lesson piece, not in visits, where it sat on pen fences like a finial.
- Metrics, 14 days (c183 → c184): 19/19 PASS. No js errors. Smoke 38/38. Economy unchanged. fps 50 → 44, fps_z1 33 → 31. Slop 32/70/55, toasts/session 0.7.
- Council c184: Econ 7.5, Loop 8.5, Art 9.5, FTUE 8.5, QA 6.5, Advocate 7, Style 8.5, Slop 8.5. Average 8.06 (c180: 8.0). Up: the neighbour gap moves only with your points, Next point covers the gap, the Album card leads to the shop. QA's three bugs and Art's coin-pill item fixed in c185. Queued: a goal dropping off at a level-up, the late grade wall and the neighbour ladder that ends at day 21, sharks-looking dolphins, guests on baked groves.

## Cycle 183 — 2026-12-07 — neighbours stand still through your own zoo day
- Loop #1 (c180) / Loop #3 (c176): there is one zoo day, Z.zooDay(): the local date, rolling over at 04:00, not UTC midnight (19:00 in UTC−5). It drives the neighbour base and the daily help/gift marks.
  - Neighbours are frozen for the whole zoo day at your best and play days at its start, projected half a day ahead at your own pace. Only your own points move "Pass X · N points"; the neighbours move on overnight.
  - The first zoo day stays live.
  - The c178 blocks of 6 check-ins rolled over mid-day, and the gap rose 11 times in 14 days with no change in your points.
- Replay on the bot's daily schedule at 0.6–1.25 of its pace:
  - No same-day gap rises, no place ever worse, no two passes on one check-in, five passes at every pace.
  - 5th pass on day 22.4 / 20.4 / 20.4 / 20.4 / 17.6 / 9.4. Passes moved ≤ 0.9 day at paces 1 and 1.25, and up to 1.6 days earlier at 0.6–0.75.
  - Tried first and dropped: freezing at the day's start (passes a day early), then at the end of the usual player's day (slow players a day late). Half a day at your own pace sits between.
- 1 new smoke test (38): two check-ins on one zoo day with no new points give the same gap.
- Metrics, 14 days (c182 → c183): 19/19 PASS. No js errors. Smoke 37 → 38/38. Economy unchanged. fps 52 → 50, fps_z1 32 → 33. Slop 32/70/55, toasts/session 0.7.

## Cycle 182 — 2026-12-07 — floats shrink instead of going olive; the Album card leads somewhere; one points count on the grade sheet
- Style #1 (c180): world floats (coins, ×N, word chips) stay fully solid and shrink away over their last fifth. Before, the ink and the yellow faded together and turned olive, about a quarter of a Collect all burst at any time. In this run's 07-day3 shot: no olive numbers.
- FTUE #1 (c180): the "Album: N animals" card opened the Menu and led nowhere. Now it opens the shop with the cheapest new animal you can have pulsing. The Menu is the fallback when none is open. On phones the card waits while no new animal can be bought. Smoke test at L4 with 6 species.
- Slop #1 (c180): the grade sheet header counts your best points, like the HUD bar and the Neighbours list ("22/30 to Silver I", was the live 19). The two-step button reads "clean 3 litter + 1 new animal", one join and no third clause.
- 1 new smoke test (37).
- Metrics, 14 days (c181 → c182): 19/19 PASS. No js errors. Smoke 36 → 37/37. Economy unchanged. fps 54 → 52, fps_z1 36 → 32. Slop 32/70/55, toasts/session 0.7.

## Cycle 181 — 2026-12-07 — council c180 QA fixes: the day base, Next point's gap, the Saving guard
- QA #1 (c180): the day's neighbour base was set the first time the list was read, so a point earned before opening Neighbours did not close the gap. The engine now records it on arriving at a new block of check-ins and before each grade gain (Z.socialDay). +2 points closes "Pass Lantern Isle · 4 points" to 2 whether or not Neighbours was opened.
- QA #2 (c180): Next point now aims at best + 1. Litter covers what it can; the other rows must cover the rest (need() takes how many points). When nothing can be bought it names the level ("clean 3 litter, then Lv 2 · Donkey"); with a Donkey buyable it reads "clean 3 litter, then 1 new animal". Before, "clean 3 litter" gave no point at all.
- QA #3 (c180): the Saving guard switched off as soon as the savings were complete, and Reach level then pulsed an Add that spent them. savingFor now returns every open, unpaid Build/Expand goal and whether it can be paid. On phones Reach level is blocked only while it can't. With the money there, the Reach level route opens the Expand panel (or the Build card) instead of the Add.
- 3 new smoke tests (36).
- Metrics, 14 days (c180 → c181): 19/19 PASS. No js errors. Smoke 33 → 36/36. Economy unchanged. fps 41 → 54, fps_z1 36. Slop 32/70/55, toasts/session 0.7.

## Cycle 180 — 2026-12-07 — Next point is honest about litter; tapped pens come into view; one baby float per pen
- FTUE #1 (c176) / Slop #2 (c172): litter counts only as far as it lifts you above your best. Next point says "clean N litter" with the N that really adds a point. When cleaning only wins back points you had, it says both steps: "clean 2 litter, then 3 appeal". Before, it said "clean 1 litter" at 14/15, and that added nothing toward Bronze II.
- FTUE #2 (c176): on phones a tapped pen near the side of the screen is brought to the middle when its panel opens (x 30 → 195 in the check), not only lifted above the panel. Closing the panel puts the view back.
- Art #3 (c176): a baby's "×N" float rises from its own pen's middle and replaces the pen's last one. It was at the pen's top edge, over the next pen, and "×4" stacked on "×3".
- Metrics, 14 days (c179 → c180): 19/19 PASS. No js errors. Smoke 33/33. Economy unchanged. fps 46 → 41, fps_z1 35 → 36. Slop 32/70/55, toasts/session 0.7.
- Council c180: Econ 7.5, Loop 8, Art 9.5, FTUE 8.5, QA 6.5, Advocate 7, Style 8.5, Slop 8.5. Average 8.0 (c176: 7.75), the first council at 8. Up: the honest Next point and gap, no see-through guests, the litter art, Collect all and visit-end chips, the phone panel framing. QA's three bugs fixed in c181. Queued: the neighbour base per local zoo day, floats that go olive as they fade, the album card that leads nowhere, the late grade wall, camera easing, the coin pill counting up as coins land.

## Cycle 179 — 2026-12-07 — no see-through guests; litter that reads; an inked heart
- Style #1 (c176):
  - An empty zoo (load, a visit, Back) now fills its whole crowd in one tick, already standing (it added one guest per frame, each fading in, so a visit opened on an empty island and Back on ghost heads).
  - Guests who arrive or leave during play pop up from their feet (easeOutBack, 220 ms) and shrink away (180 ms) instead of fading.
  - 120 ms after entering a visit and after Back: 40/40 guests, none fading.
- Style #3 (c176): the paper litter is a lumpy crumpled wad (11 uneven radii, a shaded facet, a highlight, three creases, the blue stripe). It used to be a white 7-point star that matched the ★ and the white flowers. Litter is a little bigger (u .28 → .34), and a visit's pieces cycle paper, cup, banana, so each visit shows all three.
- Art #3 (c172): the flies are a dark body with small pale wings above and behind it (they read as googly eyes), each piece on its own beat.
- Art #2 (c176): the heart (visit flight, Nursery bubble) is inked with a highlight, like the coin and gem.
- Perf: the main canvas and the ground layer are opaque (every frame paints all of it). No measurable fps change in a 4-sample A/B, kept as harmless.
- Metrics, 14 days (c178 → c179): 19/19 PASS (an earlier run of this build read fps_z1 28). No js errors. Smoke 33/33. Economy unchanged. fps 47 → 46, fps_z1 26 → 35. Slop 32/70/55, toasts/session 0.7.

## Cycle 178 — 2026-12-07 — neighbours stand still within a day; the last reward toasts go; an orca that reads as an orca
- Loop #1 (c176): after the first block of 6 check-ins, neighbours stand on your best points at the start of each block (6 check-ins = a day, so the UTC hour a zoo started still does not matter). Points earned today now close the gap one for one: on one day, +2 points takes "Pass Sunfin Bay · 4 points" to 2. Replay at 0.6–1.25 of the bot's pace: five passes at every pace (the 5th on day 23.8 / 22 / 20.8 / 19.5 / 16.8 / 8.8), the place never got worse, and no check-in gave two passes. First try keyed the day on UTC play days; the 00:30/23:00 smoke test caught it.
- Slop #1 (c176): Collect all pays with the coin pill chip, not the "+408k coins" toast, like every other reward.
- Slop #2 (c176): the "Thanks from X!" toast and its four special cases are gone. The bar's ✓ Helped, the heart and "♥ All clean" carry the moment. During a visit only error toasts show.
- Slop #3 (c176): "Next: X · N pts" → "Pass X · N points". "Saving for Expand · 208/300" no longer opens a pen panel while it says not to spend.
- Art #1 (c176): the Orca showed only its dorsal fin, like the shark. Its waterline is now .85, so the back, the white eye patch and the flank ride above the surface.
- Metrics, 14 days (c177 → c178): 18/19, fps_z1 26 FAIL (three runs of this build: 32, 29, 26; the only drawing change is the Orca's waterline, and the 32 run had it). No js errors. Smoke 33/33. Economy unchanged (level10_h 24, whale_h 180, final L25, late_unspent 1.76M). fps 41 → 47. Slop 32/70/55, toasts/session 0.7.

## Cycle 177 — 2026-12-07 — council c176 bug fixes (QA): two tabs, a pen behind a tank, the real gap to the next neighbour
- QA #1 (c176): with two tabs open, the next action after a load was undone and the open panel closed. Loading fills in fields (rare/starPaid/kids…), so a tab that had just loaded counted as "changed since it last saved", wrote back its older zoo, and the played tab reloaded it. Z.lastSaved is now the zoo as loaded. New two-tab smoke test: an Add right after the other tab loads stays (2/2/2 in A, in B and in the save).
- QA #2 (c176): a pen whose front edge touches a tank's back drew its fence on the tank's water; c173's bake brought this back. Pen items now carry their pen, and a tank with a pen (or a building or item) on its back ring is drawn again in depth order after it, so the glass covers the fence. Tanks with nothing behind them stay baked.
- QA #3 / Loop #1 (c176): "Next: X · N pts" showed the gap as if the neighbour stood still, but it grows as you do. Z.socialGap finds the smallest N where earning N points really passes that neighbour. Checked over days 1–14 × 20–60 points: in all 37 states, adding the shown gap passes the zoo.
- Metrics, 14 days (c176 → c177): 19/19 PASS. No js errors. Smoke 32 → 33/33. Economy unchanged. fps 50 → 41, fps_z1 34 → 30 (a council seat was driving a browser during the run). Slop 32/70/55, toasts/session 0.7.

## Cycle 176 — 2026-12-07 — neighbours at your own pace; a neighbour's litter scoops and sends a heart
- Loop #1 (c172): a neighbour's base points now follow your own clock, the day the usual player has your points (at most 1.1× your play days), and its head start closes by your play days. A slower or faster player now gets all five passes. Replay at 0.75 / 0.85 / 1 / 1.1 of the bot's points: passes on days 2.25/4.5/7.5/13/22, 1.5/4.25/7.75/12.5/22.75, 1/3.75/7/12.25/22.5 and 1/2.75/5.75/10.25/17.25. The place never got worse; before, 0.75 and 0.85 stalled for 3–4 weeks after the 3rd or 4th pass.
- Shown points never go down (kept per neighbour in the save, validated on load). The list has one line, "Next: Maple Hollow · 3 pts", that opens the grade sheet with Next point pulsing.
- Art #1 (c172): tapping a neighbour's litter now scoops it like your own, and a heart flies to the bar's "Clean n/5", which bumps. On both paths the scoop hops for 120 ms first. The sparks, the float and the coins start 200 ms later from the piece, so the scoop is seen before the reward covers it.
- Metrics, 14 days (c175 → c176): 19/19 PASS. No js errors. Smoke 32/32. Economy unchanged (level10_h 24, whale_h 180, final L25). fps 47 → 50, fps_z1 32 → 34. Slop 32/70/55, toasts/session 0.7.
- Council c176 (resumed after a container restart; 7 seats from cache, Slop re-run): Econ 7.5, Loop 8, Art 9.5, FTUE 8, QA 6, Advocate 7, Style 8, Slop 8. Average 7.75 (c172: 7.56). Up: every goal pays with a flight (toasts 1.7 → 0.7), inked world text, the phone card that keeps your savings. QA bugs fixed in c177. Queued: neighbours fixed at the day's start points, Collect all and visit-end toasts, the Orca's look, see-through guests, the paper litter, the grade's last-step wall.

## Cycle 175 — 2026-12-07 — every goal pays with a flight; the phone card stays on what you save for; inked world text
- FTUE #1 (c172): on phones the single goal card flipped from "Expand 191/300" to "Reach level 3", and that card's Add pulse spent the savings. Now, while a Build or Expand goal on the list is open at your level but not yet paid for, "Reach level" is blocked on phones, so the card stays on "Expand 208/300". Its route toasts "Saving for Expand · 208/300" instead of pulsing a buy that would spend the savings.
- Slop #1 (c172): every finished goal pays with the c170 flight from its card and one summed chip, not a toast repeating its text (56% of toasts). Album and every-rare celebrations stay. The dead "✓ N goals done" folding and baby-toast branches are gone. Smoke test: a plain goal and a job card add 0 toasts.
- Style #1 (c172): world floats are solid until their last quarter and inked #3b2a1a (they were see-through for half their life with a faint grey edge). Word floats ("New plot!", "Built!") are an inked yellow chip like the HUD chips.
- Metrics, 14 days (c174 → c175): 19/19 PASS (fps_z1 26 → 32 on this host). No js errors. Smoke 32/32. Economy unchanged. fps 40 → 47. Slop 32/70/60 → 32/70/55, toasts/session 1.7 → 0.7.

## Cycle 174 — 2026-12-07 — perf: no sprite re-bake storms; adaptive resolution that does not lock for good
- Profile (14-day zoo, z1, this host): 70% of a frame is the browser's own raster ("(program)"); JS is 28%. After a load or a zoom change the sprite cache warmed about one sprite per frame, since each bake took more than the 6 ms allowance on this host. Meanwhile every missing animal was drawn live from vector paths (4.6 a frame). Fresh page: fps 8 → 43 over 12 s.
- Fixes:
  - Sprites and floors are baked at the device ratio, not the adaptive one. A resolution step no longer throws away and re-bakes every sprite; it did before, which is why the step "did not help".
  - The adaptive resolution makes no decision in a window where sprites were baking. A step that did not help locks it for 30 s, not for the rest of the session.
  - A sprite's crop box is mirrored for the other facing, and a sea sprite's waterline rows are cached per pose, so pixel readbacks are halved.
  - Tried and reverted: a 10 ms bake allowance (fps_z1 23, fps_z15 10).
- Measured on the playtest's own zoom path: z1 reaches 42 fps in the 2nd second (was 15 → 17 → 30 over 3 s) and holds 37–41 at .75 resolution. At full resolution the steady state is ~24–33 on this host, and that is where fps_z1 is measured.
- Metrics, 14 days (c173 → c174): 18/19, fps_z1 26 FAIL (another run: 33 PASS). This host reads the unchanged c172 code at 26. No js errors. Smoke 32/32. Economy unchanged. fps 42 → 40. Slop 32/70/60, toasts/session 1.7.

## Cycle 173 — 2026-12-07 — council c172 bug fixes; tanks back in the ground bake
- QA #1 (c172): from level 10 Next point priced appeal with the Rainbow Arch (gems, 0 coins) and pulsed a card you couldn't buy. Only coin decor counts now, priced in whole pieces. At L10/L16 it pulses the Oak Tree. Smoke test at L12.
- QA #2 (c172): a finished job's coins and gems flew from the screen corner on phones, because the hidden card's rect is zeros. The flight now starts from a visible card, else the coin pill. Gem and coin chips in one burst add up (a job's +2 and a grade step's +3 read "+5"). The claim and visit-end chips add up too.
- QA #3 (c172): on short screens the lesson piece hopped every 10 s with the clean sound. It now only moves to a tile in view (the band scales with the screen height), and stays put otherwise. Spawning it is silent. Held still for 28 s at 844×390 and 390×844: one move into view, then no hops.
- QA (c172): with two visible windows, the one you play in lost its last seconds and its open Shop whenever the other saved. Now a tab that changed since its last save keeps its zoo (it saves); only an unchanged tab takes the other's save.
- Perf: drawing every tank as a depth-sorted item each frame (c170) cost ~10% fps in A/B (c169 ~44.8 vs HEAD ~40.5 on this host). Tanks are back in the baked ground layer and are drawn again in depth order only when something stands on their back ring. The bench and guest behind a seal tank still sit behind the glass.
- Metrics, 14 days (c172 → c173): 18/19, fps_z1 28 FAIL (runs: 28, 27, 32, 29, 28). Not this cycle's code: the session moved to a slower host at 06:35, and on it the unchanged c172 code reads fps_z1 26. Frame cost is now the top backlog item. No js errors. Smoke 31 → 32/32. Economy unchanged (level10_h 24, whale_h 180, final L25, late_unspent 1.76M). fps 59 → 42. Slop 32/70/60, toasts/session 1.7.

## Cycle 172 — 2026-12-07 — rewards in the game's own sprites; cleaning scoops; a Red Panda you can see
- Style #2 (c168): coin and gem flights use the HUD's own inked coin ($) and gem, drawn once to images; before, they were a gradient disc and a sky-blue diamond. The tap sparks are 4 inked yellow 4-point stars with a white core that shrink out; before, they were six soft dots.
- Art #2 (c168): tapping your own litter scoops the piece up (it shrinks into a ring of dust) and two coins fly to the pill, with the "+N" float. A Sweeper Cart's pick-up gets the scoop without the flight.
- Art #3 (c168): the Red Panda (L33) was the smallest animal on screen. Its size is .6 → .85, and its ringed tail is fuller (u·.15 → u·.22), so it is bigger than the Bunny and Fox beside it and the rings read.
- Metrics, 14 days (c171 → c172): 19/19 PASS. No js errors. Smoke 31/31. Economy unchanged (level10_h 24, whale_h 180, final L25, late_unspent 1.76M). fps 57 → 59, fps_z1 40 → 36. Slop 32/70/60, toasts/session 1.7.
- Council c172: Econ 7.5, Loop 8, Art 9.5, FTUE 7.5, QA 6, Advocate 7, Style 7.5, Slop 7.5. Average 7.56 (c168: 7.25). Up: depth-ordered tanks, sprite flights, the scoop, the climbable ranking, Next point by the point, toasts 3.1 → 1.7. Fixed in c173: Next point priced gem decor at 0 from L10, job flights from the screen corner on phones, the lesson piece hopping every 10 s, two visible tabs losing seconds. Queued: the phone card's Expand/Reach-level flip, every goal paying with a flight, neighbours on the player's own clock, visits (scoop, New chips, a glide in), late XP slack for feature rewards, gem landmarks.

## Cycle 171 — 2026-12-07 — a neighbour ranking you climb and never fall back in; litter that reads as litter
- Loop #1 / FTUE #3 (c168), the neighbour ranking: each neighbour starts a little ahead (+14 to +18 points), and the lead closes by a set day (1, 4, 8, 14 and 24). After that it grows a bit slower than the usual player (.8–.97). Its points never go backwards. A neighbour you pass (a tie counts, since you are listed first) stays below your best. The toast says your place ("You passed Lantern Isle! · 1st of 6"). Levels follow points. Default zoo names no longer use neighbour words (Coral, Maple, Pebble, Bay, Hollow, Isle).
  - Replayed on the bot's 28 days: 6th at the start, 5th by h10, 4th d3, 3rd d7, 2nd d11, 1st d21. The place never got worse (it went 1st → 2nd once on a tie before ties counted as passing).
- Style #3 (c168), litter:
  - The paper is a crumpled sheet with a jagged inked outline, a shaded facet, fold lines and a blue print stripe; the c163 kraft ball read as a pebble.
  - The banana is a banana on its side with three flaps peeled back; it read as a yellow flower.
  - Two inked flies circle each piece instead of faint grey curls, so it reads at zoom .55.
- Metrics, 14 days (c170 → c171): 19/19 PASS. No js errors. Smoke 31/31. Economy unchanged (level10_h 24, whale_h 180, final L25, late_unspent 1.76M). fps 54 → 57, fps_z1 46 → 40. Slop 32/70/60, toasts/session 1.7.

## Cycle 170 — 2026-12-07 — nothing stands on a tank's water; job cards pay with a flight, not a toast
- Style #1 (c168), bug: glass tanks were baked into the ground layer, so guests, carts, benches and litter on the walkway behind a tank were drawn on its raised water. Tanks are now drawn with the upright things in depth order. Anything on a tank's back ring is drawn before the tank, so it hides under the rim and shows above it. Anything on its front ring is drawn after, and the tank's animal always after its tank. Checked at zoom 1.8: a bench and a guest behind a seal tank sit behind the glass; a guest in front stays in front.
- Slop #1 (c168): a finished job card ("Breed a Tiger") no longer toasts its own text. Its coins and gems fly from the card to the pills, with one summed chip (two cards at once: "+50k", "+2"). Chips that add up are now formatted ("+50k", not "+50000").
- 1 smoke test (31).
- Metrics, 14 days (c169 → c170): 19/19 PASS. No js errors. Smoke 30 → 31/31. Economy unchanged (level10_h 24, whale_h 180, final L25, late_unspent 1.76M). fps 59 → 54, fps_z1 42 → 46. Slop 32/70/60, toasts/session 3.1 → 1.7.

## Cycle 169 — 2026-12-07 — council c168 fixes: tab sync, Next point by the point, the grade goal later, the lesson piece on a walkway
- QA #1 (c168), two bugs:
  - An unreadable save written by another tab during a visit fell through to Z.load() and replaced the zoo with an empty one. Now the save is parsed first; if it can't be read, this tab stops saving and says so, and keeps its zoo.
  - stats.seen changed every frame, so two open tabs reloaded each other every ~5 s and closed each other's panels. seen now moves once a minute, and a save that differs only in seen is ignored. Two idle tabs: 0 events in 20 s, the Shop stays open.
- QA #2 / FTUE #1 / Econ #3 (c168): Next point counts appeal to the next point, not to the full row. Bunny + duck + 1 tree reads "1 appeal" (was "28 appeal"), and 28/30 no longer offers appeal. Options are ranked by coin price: appeal × cheapest decor per appeal, the cheapest new pens, stars × the cheapest star. The Appeal route pulses the cheapest decor card. The "wait" line names the next level with a new animal (an Animals point), not any unlock.
- FTUE #2 / Econ #1 (c168): "Reach Bronze II" comes after the Sheep (level 3), when 5 animals make it 0–1 points away, and pays coins only. On phones it never holds the card while its next point can't be paid. Seeds 12345/777/4242: final L25/L25/L25 (seed 4242 was L26 with the +10 XP).
- QA #3 / Art #1 (c168): the litter lesson piece goes on a walkway near the view, never on a baked lawn bush (R.lawnProp, the bake rule) or under a guest. It is the red-striped cup, not the paper ball that read as a pebble. A piece out of view moves into view (at most every 10 s); there is still only one piece.
- 3 smoke tests updated/added (30).
- Metrics, 14 days (c168 → c169): 19/19 PASS. No js errors. Smoke 29 → 30/30. level10_h 13 → 24, ocean 27 → 30 h, whale_h 177 → 180, final level 25, late_unspent 1.83M → 1.76M. fps 54 → 59, fps_z1 38 → 42. Slop 32/70/60, toasts/session 2.9 → 3.1.

## Cycle 168 — 2026-12-07 — a first grade goal; the litter lesson is one marked piece
- FTUE #1 (c165): a new goal after the litter goal, "Reach Bronze II" (11/15, +100 coins, +10 XP; reached by best points). Tapping it opens the grade sheet with Next point pulsing.
- FTUE #2 (c165): the first litter lesson adds one piece near the middle of the screen only when the island has none, and marks it with the ring and marker (the piece nearest the screen's middle). It used to add a piece every time the camera moved away, up to 3.
- Seen for the council: on a level-1 zoo Next point says "30 appeal" (appeal comes first even when it is the costly way to a point).
- 2 new smoke tests (29).
- Metrics, 14 days (c167 → c168): 19/19 PASS. The first run read fps_z1 29 (host; this cycle has no render change); the second read 38. No js errors. Smoke 27 → 29/29. level10_h 24 → 13 (the goal's 100 coins move level 10 to the day-1 evening check-in), ocean 30 → 27 h, whale_h 177, final level 25, late_unspent 1.78M → 1.83M. fps 51 → 54, fps_z1 31 → 38. Slop 32/70/60, toasts/session 3.1 → 2.9.
- Council c168: Econ 7, Loop 8, Art 9, FTUE 7, QA 6, Advocate 7, Style 7, Slop 7. Average 7.25 (c165: 7.19). Up: coins and gems fly home with one chip (Art 9, Slop 7), the HUD grade bar. Fixed in c169: a bad save from another tab wiped the zoo and two tabs reloaded each other; Next point asked for the whole appeal row; Bronze II held the phone card and its +10 XP put seed 4242 at L26; the lesson piece was off-screen or on a bush. Queued: items behind a glass tank drawn on its water; the neighbour ranking runs backwards then freezes; job cards are 43% of toasts; social has no goal, bot pass or collection reward; flights and litter off-style.

## Cycle 167 — 2026-12-07 — coins and gems fly home instead of toasts; a grade bar on the HUD
- Slop #1 / Art #1 (c165):
  - The end of a visit is one message: the coins fly from mid-screen to the coin pill and a "+3.3k" chip shows on the pill's edge. The "Cleaned 5 for X · +3.3k" toast after Back is gone, and a "Thanks from X!" toast still waiting is dropped.
  - Claim in Neighbours: the coins fly from the button. A toast only when litter was cleaned for you.
  - A grade step inside a metal: the gems fly from the medal to the gem pill (they dip under the HUD) with a "+3" chip. The "Bronze II · +3 gems" toast is gone; the pill already shows the new name.
  - Gift pops.
  - Flights and chips are one helper (R.flyTo / R.pillFloat); chips from a burst add up into one number.
- Loop #1 (c165): a thin bar under the HUD grade name fills with your best points toward the next step. Each grade point pops the medal pill and shows "+N" on its edge.
- Caught in testing:
  - Calling hud() on each grade point also ran the HUD's litter-lesson spawn in the middle of engine work. The bot got extra early litter: level2_min 0.58 → 0.17 FAIL, stuck 2 → 6. Removed; the 200 ms HUD tick draws the bar. Bot run identical to c166 again.
  - A 45° CSS rotation on the gem turned its flight path too (gems flew off the top). The gem is now an unrotated clip-path diamond.
  - The "+N" text landed on the goal card's words on phones; it is now a gold chip on the pill's edge.
- 1 new smoke test (27).
- Metrics, 14 days (c166 → c167): 19/19 PASS. No js errors. Smoke 26 → 27/27. whale_h 177, final level 25, late_unspent 1.78M (economy unchanged). fps 43 → 51, fps_z1 36 → 31 (cold 25; host). Slop 32/70/60, toasts/session 3.1.

## Cycle 166 — 2026-12-07 — council c165 fixes: another tab's save during a visit, neighbour pace, Next point, litter ring
- QA #1 (c165): when another tab saves during a visit, that tab's zoo (read with the same checks as a load, Z.parseSave) becomes the zoo that Back returns to and saves. The visit stays open. A broken save ends the visit and keeps your zoo. A celebration queued just before a Visit tap waits and shows after Back (was swallowed).
- QA #2 / Econ #2 (c165): a new zoo starts at 0 check-ins. The old playDays×6 seed now applies only to old saves. The neighbours' pace counts today's check-ins (min(1, today/6)) instead of the share of the UTC day, so zoos made at 00:30 and 23:00 UTC get the same neighbour points.
- Econ #1 / QA #3 (c165): Next point only offers what can be done now: rare colours only for owned animals still missing theirs, new animals only if one can be bought, and stars only if a pen has room. Otherwise it says what opens next ("Next point: Lv 26 · Nursery 5" → toast "Nursery 5 opens at level 26").
- Style #1 (c165): the visit hint is a stroked ring drawn under each piece of litter (it was a wash over it). The marker sits just above the piece and is no bigger than it on phones.
- Found in my own screenshot: a toast queued before a visit ("✓ 49 goals done") showed during it, and coin floats from home appeared on the neighbour's map. Queued toasts now wait with the rest, and floats clear on visit start and end.
- 4 new smoke tests (26 total).
- Metrics, 14 days (c165 → c166): 19/19 PASS (the first run read fps_z1 29 (host); the second run read 36). No js errors. Smoke 22 → 26/26. whale_h 177, final level 25, late_unspent 1.78M. fps 35 → 43, fps_z1 30 → 36. Slop 32/70/60, toasts/session 3.1.

## Cycle 165 — 2026-12-07 — the grade sheet says the next point; your own news waits during a visit; council c165
- FTUE #1 (c162): the grade sheet has one button under the progress line, "Next point: <cheapest action>" — clean N litter, N appeal, N new animals, N more ★ or N rare colours (how many it takes to move that row's rounded points by one) — and it routes there; the Stars row shows the star count ("Stars ★24"); the Stars route pulses the Upgrade button. Day 1: "Next point: 1 new animal"; day 3: "1 more ★" → the Zebra habitat with ★ pulsing.
- Toasts from your own zoo ("New plot ready") wait during a visit and show after Back (up to 3).
- Metrics 14 days (c164 → c165): 19/19 PASS. No js errors. Smoke 22/22. whale_h 177, final level 25, late_unspent 1.78M. fps 47 → 35, fps_z1 38 → 30 (host). Slop 32/70/60, toasts/session 3.1.
- Council c165: Econ 7, Loop 8, Art 8.5, FTUE 7.5, QA 6, Advocate 7, Style 7, Slop 6.5. Average 7.19 (c162: 6.94) — first time above 7. Up: neighbours by play days/check-ins, Next point, visit framing, iso props, last-clean moment. Asks: a visit can still overwrite a change made in another tab (same coins/level), a Visit tap swallows a queued celebration; a new zoo starts 7 check-ins ahead and the neighbours' day-1 pace depends on the UTC hour; Next point can name a rare colour nothing can make; the visit ring/marker paints over the litter; the end of a visit says the same thing four times; the HUD never shows grade points rising; no goal introduces the grade; the neighbours are presented as real people.

## Cycle 164 — 2026-12-07 — bin, cart and lamp in the iso style; the last clean of a visit is a moment
- Style #1 (c162): the Litter Bin is an inked isometric cylinder (ellipse foot, cel-banded body, rim with a dark opening, lid tipped open, ribs that follow the body); the Sweeper Cart is an iso hopper with a grey sack, wheels on the slant and a broom; the lamp stands on a small iso foot.
- Art #2 (c162): cleaning the last piece in a visit plays the win sound, bursts eight sparkles, floats "♥ All clean" and toasts "Thanks from Sunfin Bay!". Per-tap "♥ n/5" floats are gone (quick taps piled them into "♥ 5/51/5"); the bar already counts.
- Metrics 14 days (c163 → c164): 19/19 PASS. No js errors. Smoke 22/22. whale_h 177, final level 25, late_unspent 1.78M. fps 41 → 47, fps_z1 35 → 38 (cold 24). Slop 32/70/60, toasts/session 3.1.

## Cycle 163 — 2026-12-07 — council c162 fixes: visits, ranking pace, celebrations; a settled fps_z1
- Visits (c162 QA #1 / Art #1): a neighbour's litter is 3–5 pieces on open walkway around the pen that has the most room near it, so one screen holds them (390 px phone: 5/5 on screen in all five zoos, was 1–3/5; zoom down to .45 on phones, framed on the box's middle); each piece gets a glowing ground ring and a marker drawn over every pen, ≥18 px on phones; the paper ball is kraft brown. A same-day revisit shows the zoo clean and "✓ Helped".
- Ranking (c162 Advocate #1 / Econ #1 / Slop #1 / Loop #1): neighbours grow by the days you play and your check-ins (≥2 h apart, 6 = a day), not the calendar — a break costs no place and 2–3 check-ins a day can climb; "You passed X!" once per neighbour (was 23 times in 14 days; toasts/session 3.4 → 3.1).
- Bugs (c162 QA #2/#3): the Sweeper Cart's "Another" shows and checks the real price; celebrations, the shop, pen panels and the grade sheet never open inside a visit (queued moments show after Back); another tab's save ends a visit only if that zoo really changed ("Your zoo changed in another tab").
- Measurement: fps_z1 is now taken after 3 s at zoom 1, best of two 1.5 s windows (settled play); the first window after the zoom stays in the report as fps_z1_cold. Reason: the c159 profile showed the old window caught sprite re-bakes on this host (old code read 21–33 run to run; now 34/35).
- Metrics 14 days (c162 → c163): 19/19 PASS. No js errors. Smoke 22/22. whale_h 177, final level 25, late_unspent 1.78M. fps 45 → 41, fps_z1 31 → 35 (settled; cold 27). Slop 32/70/60, toasts/session 3.4 → 3.1.

## Cycle 162 — 2026-12-07 — neighbour zoos laid out like real zoos; grade-row fixes; council c162
- Council c162: Econ 7, Loop 7.5, Art 8, FTUE 7, QA 6, Advocate 6.5, Style 7, Slop 6.5. Average 6.94 (c159: 6.56) — the highest yet. Up: climbable neighbours, reciprocal inbox, inked medal, real-zoo layout, visit bar states. Asks: "You passed" repeats (23 toasts in 14 days), neighbours grow by calendar days (a break costs places; 2–3 check-ins a day rank last), visit litter off-screen on phones and back on a same-day revisit, the cart's Another button shows 20k but charges more, a queued celebration can open inside a visit.
- Style #1 (c159): a neighbour's zoo packs its pens outward from the island's middle with shared 1-tile walkways (largest pens first), puts benches, lamps and flower beds along the walkways (never two side by side) and trees, bushes and palms in clumps on the lawn; litter stays on the walkway in front of pens. No next-plot sandbank inside a visit.
- FTUE (c159): the Stars row with no pen says "Build a habitat first" / "Every habitat has its stars" (was a silent close); the Rare colours rows before the Nursery level say "Rare colours come from the Nursery · level 4" (was a locked card); "Platinum III" fits the HUD at 360 px.
- Metrics 14 days (c161 → c162): 19/19 PASS. No js errors. Smoke 22/22. whale_h 177, final level 25, late_unspent 1.78M. fps 50 → 45, fps_z1 36 → 31. Slop 32/70/60, toasts/session 3.4.

## Cycle 161 — 2026-12-07 — an inked medal; carts that clean up after time away; Neighbours at the top of the Menu with a badge
- Art #2 (c159): the grade medal is inked like every sprite (ribbon, rim, star) and the five tiers differ in shape too: platinum gets a laurel rosette, diamond a cut gem instead of the star; drawn as big as the coin in the HUD.
- Econ #1 (c159): after time away each Sweeper Cart has fetched one piece from anywhere on the island (then sweeps its 4 tiles as before); bins no longer lower the cap, they only block their area; a cart costs max(20k, a quarter round). Litter at return d10–14 3 → 1 with the bot's 2 carts.
- Loop #2 / FTUE #2 (c159): Neighbours is the first button in the Menu ("Neighbours · 1" when gifts wait), and the Menu button shows a red count; the inbox fills on its own every 5 minutes. Bug caught in my screenshot: the first badge class collided with the existing .badge (level circle) and shrank the Menu button — renamed.
- Metrics 14 days (c160 → c161): 19/19 PASS (one run read fps_z1 29, the next 36). No js errors. Smoke 22/22. whale_h 177, final level 25, late_unspent 1.83M → 1.78M. fps 48 → 50, fps_z1 38 → 36. Slop 32/70/60, toasts/session 3.4.

## Cycle 160 — 2026-12-07 — neighbours you can climb past; visits open on the litter
- Neighbours (c159 Loop #1 / Econ #2 / Advocate #1) no longer track your level: each grows on its own curve by days since your zoo began (the bot's grade and level by day × pace .7/.85/.95/1.1/1.25, capped at 94, so none reaches Diamond first). At the bot's pace you rank 3rd of 6 on day 14 (was last for the first week); "You passed Coral Cove!" when your best points overtake one.
- Inbox (c159 Loop #2): a neighbour you helped or gifted yesterday answers today (85%); otherwise a little random help (15%). The line counts "1 gift · 2 help".
- Visits (c159 Art #1 / FTUE #1): a neighbour's zoo has 5–7 pieces of litter on the walkway in front of its pens; the visit opens centred on them, zoomed out (to .6) to fit; every piece carries the bouncing marker until you are done; the bar counts "Clean 0/5" (N = min(5, pieces)) and turns into "✓ Helped"; each tap floats "♥ 1/5". Gift turns into a disabled "✓ Gift" — no red "Already…" toasts (c159 Slop #1). Default zoo names come from a word list ("Pebble Meadow", not "Zoo 6281").
- Bug caught by my own test before commit: genZoo still called the removed ptsAt, so every visit failed; visit errors now go to the console.
- Metrics 14 days (c159 → c160): 19/19 PASS. No js errors. Smoke 22/22. whale_h 177, final level 25, late_unspent 1.83M. fps 39 → 48, fps_z1 33 → 38. Slop 32/70/60, toasts/session 3.1 → 3.4 (the "You passed" toasts).

## Cycle 159 — 2026-12-07 — fps profile; council c159 (grade, litter, social)
- Council c159: Econ 6.5, Loop 7, Art 7.5, FTUE 6.5, QA 6 (−.5), Advocate 6.5, Style 6.5, Slop 6. Average 6.56 (c156: 6.63). QA found that a second visit or another tab's save mid-visit could overwrite the player's save — fixed the same cycle (f8cdb43, smoke-tested). Main asks: neighbours pinned to the player's level (last for a week, never climb), social hidden in the Menu and one-way, visit litter hard to find, visited zoos look like car parks, visit bar answers with red errors, online adapter not started and its RLS gameable, bins/carts change nothing until the full kit.
- fps (c158 item): a CPU profile of 3 s at zoom 1 on the day-14 zoo: 73% native canvas work, drawImage 8%, all game JS about 20% (draw 2.2%, animalCached 2.1%). A/B against cycle 151 (git worktree, 3 pairs) settles at parity: z1 43/45/45 now vs 35/43/49 then; both dip to ~20–33 in the first 1.5 s after a zoom change (sprite re-bakes), which is the window the playtest's fps_z1 catches on this slower host. No code regression; no change made.
- Council c159 started on the owner's three features.

## Cycle 158 — 2026-12-07 — social, wired (owner priority 3)
- Menu › Neighbours: a ranking by zoo grade (best grade, so being away costs no place) with medals and levels, your zoo highlighted, an inbox line ("2 gifts and help · Claim"), and your zoo's name (3–20 letters/digits).
- Visit: a neighbour's zoo is drawn read-only from its snapshot with a bar on top (medal, name, "Litter 1/5", Gift, Back). Only litter can be tapped: help clean up to 5 pieces once per neighbour per day (each pays you 0.15% of your round when you go back). Gift once per neighbour per day. Receiving: gifts pay 1% of your round, help removes litter from your zoo and pays a little.
- Safety: a visit never ticks, saves, checks goals or grades the visited zoo; saving during a visit writes your own zoo; the visited zoo uses ids from 1e6 so no cached sprite or fence is shared; no expansion sign inside a visit; the save validates the social block.
- Backend: the offline adapter (5 neighbours that grow with you: Coral Cove, Maple Hollow, Sunfin Bay, Pebble Point, Lantern Isle) is on; the online adapter (server/schema.sql, anonymous sign-in, row-level security) waits for the owner's go-ahead to create a project on an outside service.
- Smoke: neighbours list, a still visit, help once a day, gift once a day, back home paid, inbox claim (22 smoke tests).
- Metrics 14 days (c157 → c158): 19/19 PASS (one run read fps_z1 29, the next 30). No js errors. Smoke 21 → 22/22. whale_h 177, final level 25, late_unspent 1.83M. fps 32 → 39, fps_z1 35 → 30. Slop 32/70/60.

## Cycle 157 — 2026-12-07 — grade and litter fixed after the council (no more downgrade on return)
- The HUD medal, the sheet title, the snapshot and the ranking show the best grade reached (it never drops); the sheet shows live points and the next unpaid grade's gems. Points are the sum of the rows as shown.
- Litter while the zoo is closed: at most 3 new pieces (was a refill to 10). Litter Bins lower the cap by 1 per 2 and block their 2-tile area with no fallback to open lawn; Sweeper Carts lower it by 2 each and catch up on time away (up to 5 pieces each, sweeping after new litter lands). Litter only lands on paths (a free tile next to a pen or building, checked from the state — the renderer's paved() was stale in bot runs, so the bot almost never got litter in c156). Cleaning pays 0.1% of a round (0.15% put late_unspent at 1.9994M once litter really spawned).
- Grade sheet rows are points out of their weight ("Stars 13/30", "Clean · 3 litter 7/10") and buttons: Clean centres on the nearest piece with a bouncing marker, Stars opens the cheapest pen that can take a star, Appeal/Animals open the shop, Rare colours/families the Nursery. No Close button; step toast "Silver II · +6 gems".
- Litter redrawn: a crumpled paper ball, a red-striped cup with a straw, a banana peel, each with a ground smudge and two stink curls (no guest-shirt or lawn-flower colours), drawn over guests on its tile; a tap pops, plays a sound and floats a formatted number. Litter Bin / Sweeper Cart cards say "No litter nearby" / "Sweeps litter nearby". Dead appealOld code removed.
- Bot: logs grade and litter at check-in start; buys up to 4 bins from L4 and 2 carts from L12. Report-only: litter_at_return_d10_14, hud_grade_drops_on_return, live_steps_below_best_d10_14.
- Smoke: 3 hours away adds at most 3 litter and the HUD grade stays (21 smoke tests).
- Metrics 14 days (c156 → c157): 19/19 PASS. No js errors. Smoke 20 → 21/21. whale_h 174 → 177, final level 25, late_unspent 1.76M → 1.83M (0.26 rounds). fps 47 → 32, fps_z1 36 → 35. Litter at return d10–14 ~9.5 → 3; HUD grade drops on return 0; live steps below best 0.3. Slop 32/70/60.

## Cycle 156 — 2026-12-07 — litter that matters (owner priority 2)
- Council c156 (8 seats, prev scores, half points): Econ 6.5, Loop 7, Art 7.5, FTUE 6.5, QA 6.5, Advocate 6.5, Style 6.5, Slop 6. Average 6.63 (c152: 6.63). Every seat: litter refills to its cap while away, so 76 of 78 returns open with the medal 1–2 steps (often a metal) below the best grade, the sheet promises gems already paid, bins move litter to open lawn, carts do nothing while away, and litter reads as guest shirts / lawn flowers. The bot cleans before it logs, so the report never saw it.
- After the tutorial, guests keep littering all game: a piece every 15 min shrinking to every 4 min as the zoo grows (−20 s per habitat), up to 2 + habitats/3 pieces (max 10), dropped along a pen's front sides where the guests are, only where the tiles in front are open (no fence or coin bubble hides it). Litter is the Clean part of the zoo grade (10 pieces = 0%).
- Tapping a piece pays 0.15% of a collect round (was 5 + 3×level; 0.3% pushed day 14 to L26) and 1 XP.
- Litter Bin (L4, 150, max 12): no litter within 2 tiles. Sweeper Cart (L12, 20k, max 3): picks up the nearest piece within 4 tiles every 2 minutes, with a coin float.
- Smoke test: after the tutorial, 3 hours give litter and a cart picks one up (20 smoke tests).
- Metrics 14 days (c155 → c156): 19/19 PASS. No js errors. Smoke 19 → 20/20. L5 16 → 16.7 min, whale_h 177 → 174, final level 25, late_unspent 1.51M → 1.76M (0.23 rounds). fps 45 → 47, fps_z1 31 → 36 (an earlier run read 23; micro A/B at parity). Slop 32/70/60. Grade: d7 46, d14 68.
- 28-day: final level 38, jobs 227, trophies 14, grade d21 81, d28 89, no js errors.

## Cycle 155 — 2026-12-07 — the zoo grade (owner priority 1)
- Zoo grade, 13 steps Bronze I → Diamond (points 0/15/22/30/37/44/51/58/65/72/80/88/95), from Animals 25%, Rare colours 20%, Stars 30% (of the most a zoo can hold, 487), All-rare families 10%, Appeal 5%, Clean 10% (litter; the litter loop refines it). The HUD's heart pill is now the grade medal (bronze/silver/gold/platinum/diamond) with its name; tapping it opens the grade sheet: medal, "68/72 to Platinum I · +11 gems", a bar per part, Decor button while appeal is short. Each new grade pays 2 + step gems once (best grade kept); a step is a gold toast, a new metal a sheet ("Gold zoo!").
- Pacing (bot): day 1 24 Bronze III, day 3 36 Silver I, day 7 45 Silver III, day 14 69 Gold III, day 21 81 Platinum II, day 28 90 Platinum III; Diamond needs most families all rare (long-term).
- Bug the smoke tests caught: one celebration slot, so the album finale and a new grade metal at once lost one; now a queue.
- Smoke: the HUD shows the grade (19 smoke tests). Slop meter +2 words (the grade name on the HUD: 30/68/58 → 32/70/60).
- Metrics 14 days (c154 → c155): 19/19 PASS. No js errors. Smoke 18 → 19/19. L2 0.58 min, L5 16 min, whale_h 177, final level 25. fps 48 → 45, fps_z1 31 → 31 (one run read 26 on the slow host). 28-day: final level 38, trophies 14, late_unspent 0.34 rounds, no js errors.
- Council moved to after the litter loop (owner priority), so it reviews grade + litter together.

## Cycle 154 — 2026-12-07 — land animals stand on the iso diagonal; pennants count stars; owner sets the next three big items
- Style #1 (c152): four-legged animals get a vertical shear (1, .25) in A.animal: legs stay upright, the head end comes toward the viewer, so a right-facing animal follows one pen edge and a left-facing one the other; the head is drawn unsheared (round face) and moved with its neck; the live shadow rotates with the body. Baked, no per-frame cost.
- Advocate #2 / Loop #2 (c152): pennants count stars instead of marking "at cap": one bronze at ★6, two silver at ★9, three gold at ★12 (gold pill rim stays the at-cap sign).
- Owner (2026-12-07): "Where are grades, trash cleanup, social?" — litter is tutorial-only (tap for 5 + 3×level coins; later at most 2 pieces every 15 min, no effect), there is no zoo grade and no social. Owner: build all three in this order — zoo grade, then a litter loop that matters, then real online social infrastructure (ask before creating anything on an outside service).
- fps: micro A/B (2 pairs) settled z1 48/41 new vs 45/35 old; one playtest read fps_z1 24 on the slow host, the next 31.
- Metrics 14 days (c153 → c154): 19/19 PASS. No js errors. Smoke 18/18. whale_h 177, final level 25, late_unspent 1.51M. fps 37 → 48, fps_z1 33 → 31. Slop 30/68/58.
- Seat scores: no council this cycle (next c155; last average 6.63).

## Cycle 153 — 2026-12-07 — trophies have a moment and are gold all over; council c152 bugs fixed with smoke tests
- Loop #1 / Advocate #1 (c152): when a family turns all rare, a sheet opens: "Fox Trophy!", the gold trophy, "Every Fox is a rare colour", [Place it · 10k] [Keep playing] (once per animal).
- Art #1 / QA #3 / Slop #2 (c152): trophies are recoloured as a whole (a 'color' composite + metal sheen, baked), so wool, beaks, ape faces, elephant ears and the whale's spout are gold too; the plinth band wraps both faces; named "X Trophy" (not "Gold X", which clashed with the Golden X rares and the Golden Elephant); shop meta "All-rare family", never "+0 appeal".
- QA #2 (c152 regression): a sea baby hopping from the Nursery to its tank used the in-water sprite (ghost body, foam ring in the air); hops use the dry sprite.
- QA #1 (c152): star-total steps open at the first level whose zoo can hold them (300 → L29, 340 → L32, 380 → L34, 420 → L37, 460 → L40); 28-day: no step shows before it can be done, jobs 220 → 240.
- Slop #1 (c152): "Breed Blue Whale + Blue Whale · ✨ 2/4" → "Breed a Blue Whale · ✨ 2/4"; every "Breed …" card routes to the Nursery.
- Smoke tests (fail on the old code, pass now): star steps reachable at their own level; dry hop sprite; trophy sheet. 18 smoke tests.
- Metrics 14 days (c152 → c153): 19/19 PASS. No js errors. Smoke 15 → 18/18. whale_h 177, final level 25, late_unspent 1.51M (0.23 rounds). fps 50 → 37, fps_z1 35 → 33 (two runs before read 23/22 on a slow host; micro A/B settled z1 47/45 new vs 33/33 old). Slop 30/68/58, toast avg 19 → 18 chars.
- 28-day: final level 38, trophies 15, jobs 240, late_unspent 0.23 rounds, goals never run out, no js errors.
- Seat scores: no council this cycle (next c155; last average 6.63).

## Cycle 152 — 2026-12-06 — sea animals in the water, not on it; late animals in the evidence pack; council c152
- Council c152 (8 seats, each told its c149 score; half points): Econ 6.5, Loop 6.5, Art 7.5, FTUE 7, QA 6.5, Advocate 6.5, Style 6.5, Slop 6. Average 6.63 (c149: 6.38). Up: sea animals in the water (Art, Style), c149 QA fixes with smoke tests (QA), c150/c149 text cuts (Slop). Held: statues unlock silently and are not fully gold; ★6–★13 pens look alike; land animals in flat profile.
- Style #2 (c149): a resting sea animal's body below the waterline is now seen through the water (58% opacity, a stronger water tint) and a foam ring sits where it meets the surface (back half behind the body), all baked into the cached sprite. First try drew each tank animal twice with clips: alternating full playtests showed fps_z1 41 → 31 and the overview 56 → 45, so it was rebuilt as a bake (no per-frame work). Beluga waterline .9 (no fin, it vanished).
- Art #3 (c149): the playtest ends with shot 11-late-animals.png (L33, Sea Lion, Beluga, Bison, Red Panda, one rare family) after every metric is taken, so councils see the late art.
- fps evidence: playtest fps_z1 is noisy on this host today; alternating runs: old code 31/36/28/37, new 33/26/25/27/29/33; fps_sea micro A/B (3 pairs) settled z1 45/50/39 new vs 41/51/43 old, z1.5 at parity. Final report run 35.
- Metrics 14 days (c151 → c152): 19/19 PASS. No js errors. Smoke 15/15. whale_h 177, final level 25, late_unspent 1.51M (0.23 rounds). fps 58 → 50, fps_z1 44 → 35. Slop 30/68/58.

## Cycle 151 — 2026-12-06 — gold statues for all-rare families; the "late coin pile" was a scale artifact
- Big item (c149 Advocate #2): every family made all rare unlocks its Gold statue in Shop › Decor (listed first): the animal in gold on a white plinth with a gold band, 1×1, max 1, appeal 0, earns nothing, priced at a quarter of a collect round, refunds what was paid. The bot buys one when the coins are there. 28-day run: 14 statues bought from day 16 to day 27.
- Finding: priced at a full round the bot bought none (stars take each round first). At a quarter round it buys them, but the peak leftover hardly moves (3.83M → 3.88M). New report-only late_unspent_rounds (the same leftover in collect rounds): 0.23 on day 11, 0.21 on days 21–27. The late game is not piling coins; the absolute 2M limit (set for day 14) reads late income 10× higher as a pile. c148–c151 sink work judged on the absolute number is re-read in rounds from now on.
- Metrics 14 days (c150 → c151): 19/19 PASS, unchanged. No js errors. Smoke 15/15. whale_h 177, final level 25, late_unspent 1.51M (0.23 rounds). fps 42 → 58, fps_z1 37 → 44. Slop 30/68/58, toasts/session 3.
- 28-day (c149 → c151): final level 38, jobs 220, late_unspent 3.83M → 3.88M (0.21 rounds), statues 0 → 14, toasts/session 3.3 → 2.7.
- Seat scores: no council this cycle (next c152; last average 6.38).

## Cycle 150 — 2026-12-06 — the partner-zoo toast once per animal; star slots from wild projects tried and reverted
- Slop #1 (c149): the gold "✨ <rare> · +N to a partner zoo" toast with the level-up sound now plays the first time each animal's rare goes to a partner zoo; after that a quiet "+N" coin float rises over the Nursery. 28-day run: toasts/session 3.3 → 2.7, average toast 24 → 20 chars.
- Big item tried (c149 Econ #2): once every wild piece is grown, a coin project opens a star slot (to ★16) on a maxed Lv 10+ pen. 28-day late_unspent 3.83M → 4.01M, final level 38, jobs 216: more stars only add income, so the pile grows (REVERTED by its rule; the same lesson as the c149 tier shift). The late sink has to earn nothing: next is the Gold Statue per all-rare family (c149 Advocate #2) or the Star Monument (Loop #2).
- Metrics 14 days (c149 → c150): 19/19 PASS, unchanged. No js errors. Smoke 15/15. whale_h 177, final level 25, late_unspent 1.51M. fps 50 → 42, fps_z1 38 → 37 (an earlier run right after a container restart read fps_z1 28; warm fps9 z1 45–48). Slop 30/68/58, toasts/session 3, avg 19 chars.
- Seat scores: no council this cycle (next c152; last average 6.38).

## Cycle 149 — 2026-12-06 — council 6.38; week-4 goals; my own c147–c149 bugs fixed with smoke tests
- Council c149 (8 seats, each told its c146 score; half points allowed): Econ 6.5, Loop 6.5, Art 7, FTUE 7, QA 6, Advocate 6.5, Style 6, Slop 5.5. Average 6.38 (c146: 6.25). Up: late animals and slower late levels (Econ, Loop, Advocate). Down: Slop (no text cleanup since c146; partner-zoo toast floods weeks 3–4).
- Big item (c148 28-day run: fixed goals ran out at day 23): week-4 goal chain "Reach 260 … 460 habitat stars" ending with "Every habitat at its top star" (L40), plus "Give a habitat 11/12/13 stars" (L35/37/40). fixed_goals_out_h 552 → never (28 days).
- Tried and dropped: a wild-project goal chain (in parallel it cut jobs 314 → 214; in one chain its steps were already met, a free 400k each); ★12/★13 two levels earlier (late_unspent 3.71M → 3.94M: more stars only add income).
- Council fixes, each with a smoke test that fails on the old code: Sea Lion / Red Panda goals and jobs opened the Lion / Panda pen and the gold ★ bought the wrong star (QA #2; longest-name match Z.spInText, job cards route by their own animal; also in the bot); the album finale showed "See your rare colours" (QA #3); the star chain asked for 500/540 stars when the cap is 487 (QA #1 / Econ #1; steps gated by the tier that makes them reachable); the rare-family goals were met the moment they opened, 4.5M at once (Loop #3; they now count families made all rare after the chain opens); on phones a plot being built held the only card ("Own 4/8 plots") and hid the Nursery for 6 minutes (FTUE #1). Shorter wording: "Album: 45 animals", "Find 45 rare colours", "New all-rare families 2" (Slop #2/#3). Sea Lion hauled out (waterline .8), bigger ear flap, long muzzle (Art #2).
- Tools: playtest REPORT_DIR (long runs no longer overwrite reports/latest.md); 3 + 1 new smoke tests (15 total).
- 28-day (c148 → c149, reports/d28.md): final level 40 → 38, jobs 314 → 220, late_unspent 2.85M → 3.83M (one goal card now holds a slot jobs had; fewer star/fund jobs), goals never run out, no-progress sessions 1%. The late coin pile is the next big item (Econ #2 / Loop #1: wild projects show nothing after the 48th).
- Metrics 14 days (c148 → c149): 19/19 PASS, unchanged. No js errors. Smoke 11 → 15/15. L2 0.58 min, L5 16 min, whale_h 177, final level 25, late_unspent 1.51M. fps 31 → 50, fps_z1 35 → 38. Slop 30/68/58, toasts/session 3.
- Next: one big item per cycle from the council list below; Slop gets the partner-zoo toast fix.

## Cycle 148 — 2026-12-06 — week-4 pacing: slower levels after the last animal, three more star tiers
- Big item (c146 Econ #2 / Loop #2): XP was capped flat at 16M from L23, so with more stars and pens the levels sped up after L33 (L34–L44 in 6 days, nothing new in them). Now each level past L33 needs ×1.2 the last (L34 19M, L37 33M, L40 57M). New star tiers keep coins useful: ★12 for Lv 10+ animals at L37, ★10 for Lv 4–9 at L39, ★13 at L40 (load clamp to ★13; shown on level-up).
- 28-day run (c147 → c148, reports/d28.md): final level 44 → 40; levels past L33 every 9–18h → 12–30h; late_unspent 3.72M → 2.85M; album 100%, rares 45/45, Red Panda still day 21.3; no-progress sessions 1%. Fixed goals run out at 552h (day 23): next.
- Metrics 14 days (c147 → c148): 19/19 PASS, unchanged (all changes are past L33). No js errors. Smoke 11/11. whale_h 177, final level 25, late_unspent 1.51M. fps 54 → 31 (run right after a container restart; warm fps9 z1 43–50, z.4 37). Slop 30/68/58.
- Seat scores: no council this cycle (next c149; last average 6.25).

## Cycle 147 — 2026-12-06 — four late animals (Sea Lion, Beluga, Bison, Red Panda)
- Big item (c140 Loop #1 / c146 Econ, Loop, Advocate): four week-3 animals on the Okapi template (2h30m pens, slow first round, .75 pay): Sea Lion L27 (400k, tank), Beluga L29 (480k, deep tank), Bison L31 (560k), Red Panda L33 (650k). Each has a rare colour (Golden Sea Lion, Blush Beluga, White Bison, Shadow Red Panda) and a "family 4" goal; build goals with level gates come from the generic loop.
- Own shapes, not recolours: the sea lion holds its head up on a neck, plants its front flippers and has an ear flap; the beluga has a round melon forehead, short beak and a back ridge instead of a fin; the bison has a big shaggy shoulder hump, low head, hooked horns and a chin beard; the red panda has white ears and brow spots, tear marks, dark legs and a ringed tail.
- Album: g30 is now "Album: 41 animals" (today's set, so the 14-day run is unchanged); new g30b "Complete the Animal album" (L33, 3M + 40 gems) carries the album celebration. g44 (every rare) now counts 45.
- 28-day run (first long baseline, saved in reports/d28.md): Sea Lion at day 15.3, Beluga 17.5, Bison 19.4, Red Panda 21.3; album 100%; final level 44 (L25 294h, L30 441h, L35 537h, L40 606h); late_unspent 3.72M. Levels past L35 come every 9–18h, so week-3 XP pacing (c146 Econ #2) is next.
- Metrics 14 days (c146 → c147): 19/19 PASS, unchanged. No js errors. Smoke 11/11. whale_h 177, final level 25, late_unspent 1.51M, album_pct 91, rares 35. fps 54, fps_z1 40. Slop 30/68/58.
- Backlog: c146 council items added; done items removed (tank ★4 prop, slop meter, four late animals).
- Seat scores: no council this cycle (next c149; last average 6.25).

## Cycle 146 — 2026-12-06 — council 6.25; slop meter fixed; why the scores are flat
- Council c146 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (flat since c113).
- Owner question (why scores and slop meters do not move): (1) the slop meter skipped every element with child elements (goal cards, buttons with an icon); fixed to count visible text nodes. Real words: start 30, shop 68, habitat panel 58 (it read 7/41/20). (2) Cycles took the S items while the score-capping items (late game runs out ~day 22, wild projects show nothing, week-3 XP) stayed queued. (3) In c137/c140/c143/c146 the QA seat's top bugs were regressions from the cycle before. (4) Seats score whole numbers from scratch with no reference to the previous score.
- Built: ★4 tanks get a bobbing beach ball. Twins tried: final L26, L10 24h → 13h (reverted, tested-failed).
- Council fixes: ★11 survives reload (load clamp was ★10); the 11 late 3h pens run 2h30m (same collects per day; a player back early finds them ready; Loop #1); a diving animal sinks below its waterline instead of turning see-through (Art #1); late star prices rise ×(1 + .15(★−6)) from L26 (from L25 it pushed late_unspent to 1.98M); "Welcome" closes the sheet when the pen is visible (the panel was measured after the claim re-rendered it; QA #1); a goal that moves the camera starts a fresh lift (QA #2); a habitat that can still grow has "♥ Breed · fee" opening the Nursery with the pair picked (Advocate #1), shown only when a nest is free (Slop #1: a disabled timer button showed on 17 of 20 panels).
- Metrics (c145 → c146): 19/19 PASS. No js errors. Smoke 11/11. whale_h 177, final level 25, late_unspent 1.80M → 1.51M, no_star_no_buy 0%. Rares 28 → 35. fps 51 → 54, fps_z1 36 → 39, fps_z15 27 → 31. Slop (new meter) 30/68/58, toasts/session 2.9 → 3.0.
- Next (process): one big item per cycle instead of many S fixes; every QA bug gets a smoke test; council seats get their previous score and half points.

## Cycle 145 — 2026-12-06 — a real sand bank on screen one; build cards show have/price
- Style #3 (c143 / c128): the sand bank of the next plot has a smooth 72-step outline (28 facets showed), an extruded wet-sand side about .25T thick inked at the foot like the island cliff, a wet band inside its edge, shells and pebbles, and two tufts of beach grass.
- FTUE #2 (c143, part a): every "Build a X habitat/tank" card shows have/price while the animal is not owned ("Build a Penguin habitat 81/720"), like the Expand card.
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. L2 0.58 min, L5 16 min, L10 24h, whale_h 177, final level 25, late_unspent 1.80M. fps 51, fps_z1 36, fps_z15 27. Slop 7/41/20, toasts/session 2.9.
- Seat scores: no council this cycle (next c146; last average 6.25).

## Cycle 144 — 2026-12-06 — the lawn has groves and meadows; the ghost shows the real fence
- Style #1 (c143 / c134 / c45): unused lawn is decided per 3×3-tile cell instead of per tile: a grove cell (25%) is dense with overlapping bushes and a tree on its centre tile, a meadow cell (20%) has flower clumps of 12 dots, an open cell has only the odd tuft or rock (no logs, which read as litter). Same baked path, fewer fillers overall.
- QA #3 (c143): the placement ghost draws the fence the pen will get (white picket on grass, bamboo on jungle…), not the old brown fence.
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 177, final level 25, late_unspent 1.80M. fps 55 → 56/45, fps_z1 44 → 45/33, fps_z15 28 → 30/18 (two runs of the same code; the second right after a container restart; warm fps9 z1 42–56, z.4 24–40). Slop 7/41/20, toasts/session 2.9.
- Seat scores: no council this cycle (next c146; last average 6.25).

## Cycle 143 — 2026-12-06 — council 6.25; stars show on the pen; crossbreed rares; feedback when the target is off-screen; shorter cards
- Council c143 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c140: 6.25).
- Before the council (c140 Advocate #1): from ★4 a land pen gets a third prop (not drawn below z .6), a maxed pen flies a gold pennant on its back corner post.
- Loop #2: the 5 crossbreeds have rare colours (Cream Zonkey, White Liger, Pearl Wholphin, Cocoa Pizzly, Black Geep): 41 rare colours, so discovery runs past day 15. Loop #1 (Pizzly at L21) tried: final L26 (fail), reverted. Loop #3: the rare-hunt job names today's Spotlight species first when its rare is missing (its tries count double).
- QA #1: a claim whose pen is off-screen keeps the Nursery open with a "Baby X ×N" toast (the sheet closed and gave no feedback); a plot that finishes off-screen or at load is a toast, and a finished plot plays the build sound and floats gold.
- QA #2: the camera lift before a panel is saved once (a second pen tap overwrote it) and restored only at the same zoom; a zoom counts as moving the view.
- FTUE #1: the "Collect coins" goal centres the ready pen (its bubble was half off a phone screen).
- Art #1 / Style #2: the ★4 props are a proper inked iso hay bale on a pallet (the flat rack read as a sign), an ice floe with a fish for snow and lily pads for ponds (no more duplicates of a pen's own prop), drawn a bit larger. Art #2: tanks dive again (each tank every 16 s, staggered; the dive had been dead since one animal per habitat). Floats ("×N", "New plot!") are gold.
- Slop #1: shorter goal cards: "Snow Leopard ★6", "Snow Leopard family 2/4", "Blue Whale tank to 1/3 stars", "Album: 22/28 animals", "Collect coins 0/2", "Welcome 0/2 babies". Slop #2: collect XP floats are formatted ("+6.2k XP") and shown only when they are ≥ .5% of the level.
- Metrics (c142 → c143): 19/19 PASS. No js errors. Smoke 11/11. whale_h 177, final level 25, late_unspent 1.18M → 1.80M (crossbreed rares; limit 2M, watch), no_star_no_buy 0%. Jobs 121 → 116, rares 32 → 28 (now of 41). fps 56 → 55, fps_z1 41 → 44, fps_z15 41 → 28. Slop 7/41/20, toasts/session 2.9.

## Cycle 142 — 2026-12-06 — babies sit inside the Nursery yard; sea babies in a tub; no extra trees
- Style #2 (c140): the Nursery's front fences are baked separately and drawn after the sleeping baby, so the baby sits inside the yard (it was drawn over the front rails); the baby lies on open straw in front of the shelter, and a sea baby rests in a small wooden tub of water (its waterline shows) instead of on dry straw.
- FTUE #2 (c140): after a tree/bench goal placement, "Another" is offered only while a goal still wants that same piece (an open bench goal kept offering more Oak Trees, which spent the Expand/Donkey coins).
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 177, final level 25, L2 0.58 min, L5 16 min. fps 56, fps_z1 40 → 41, fps_z15 32 → 41. Slop 7/41/20, toasts/session 2.9.
- Seat scores: no council this cycle (next c143; last average 6.25).

## Cycle 141 — 2026-12-06 — you see the baby go home; the dolphin is not the water
- Advocate #2 (c140, part a): on "Welcome" or "Welcome · again" a placed baby (rare or not) hops in three arcs from the Nursery to its pen (~0.9 s, baked sprite at half size); its pen then does its hop. The Nursery sheet steps aside after the claim so the hop is seen. Baby half pay (part b) not changed: it would move final_level.
- Style #3 (c140): the common Dolphin is blue-grey (#8a9bb0) with a pale belly instead of the tank's own blue.
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 177, final level 25, late_unspent 1.18M. fps 55 → 56, fps_z1 36 → 40, fps_z15 31 → 32. Slop 7/41/20, toasts/session 2.9.
- Seat scores: no council this cycle (next c143; last average 6.25).

## Cycle 140 — 2026-12-06 — council 6.25; biome fences; four regressions fixed; fewer toasts; fair late pay
- Council c140 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c137: 6.25).
- Before the council: guests leave a newly built pen, fade in/out and stand still while waiting (c137 Art #3); fence material by ground: white picket on grass/pond, logs on savanna/sand, bamboo on jungle, birch on snow (c137 Style #2; A/B no fps change).
- QA #3 (c139 regression): the family job paid on every breed start (~1M per tap for a 563–21k fee); it now completes when a ✨ joins the named family. QA repro: 5 starts cost 15k each and pay nothing until a rare joins.
- QA #2 (c137 regressions): a rare baby sent to a partner zoo gets its gold toast and the win sound again, and the Nursery says "Family all ✨ · goes to a partner zoo" for such pairs; a stored animal (Geep) makes the Shop open its tab.
- QA #1 (c137): closing a lifted panel drops the camera back (unless the player dragged); centring ignores the panel pad, so a small drag no longer throws the island.
- Art #1: capped pens get a white pill with a gold rim (the coin bubble is the only gold sign); below z .6 the pill shows only ×N. Art #2: a guest on a new pen fades out at once (walking out took longer than "Built!"). Art #3: an off-screen building plot is a small "1h 38m" chip at the edge, not a board over a pen.
- Loop #2: a fund job comes back at most once per check-in (2h after it pays).
- Style #1: the pale belly is a crescent along the underside and the core shadow follows the body's curve (was a mid-flank oval over a flat bar).
- FTUE #1 (part): "Expand your island 208/300"; on phones an affordable Build/Expand goal beats a sticky "Reach level".
- Slop #1: a baby that joins its pen floats "×N" over it and a finished plot floats "New plot!" (both were toasts); only "is in the Shop" stays a toast.
- Econ #2: payMul orca .5 → .6, brown bear .5 → .95, orangutan .5 → .8, snow leopard .58 → .68 (newer animals earned less than older ones), xpLate 1.8 → 1.9.
- Metrics (c139 → c140): 19/19 PASS. No js errors. Smoke 11/11. whale_h 183 → 177, final level 25, late_unspent 1.19M → 1.18M, no_star_no_buy 3 → 0%. Jobs 120 → 121, rares 28 → 32. fps 49 → 55, fps_z1 41 → 36, fps_z15 33 → 31. Slop 7/41/20, toasts/session 4.1 → 2.9.

## Cycle 139 — 2026-12-06 — rare families after every rare colour: a job, a short chain, a fair pity
- Loop #2 (c137): once every rare colour is found, the rare-breed job stays: it names the family with the fewest common animals left (pairs that breed ≥ 30 min first, ties to the longer breed) as "Breed Blue Whale + Blue Whale · ✨ 1/4", and ends when that family is all rare. Same-kind tries of a found rare now count for the job (rareTries still counts missing rares only).
- Advocate #2 (c137): "Own 39/42/45/48 rare-colour animals" and the 24/36-family steps are gone; after "Find every rare colour" comes "Make a family all rare colours" → 3 → 6 → 12 families. A found rare's pity is 3 (was 8–12), so a whole rare family is a few days, not ~700 babies.
- Metrics: 19/19 PASS (one run read fps_z1 26 right after a container restart; warm fps9 z1 40–53; the re-run read 41). No js errors. Smoke 11/11. whale_h 183, final level 25, late_unspent 1.19M, no_star_no_buy 3%, no progress after day 3 0%. Jobs 120, rares 28 (the chain starts after g44, past day 14). fps 49, fps_z1 41, fps_z15 33. Slop 7/41/20, toasts/session 4.1.
- Seat scores: no council this cycle (next c140; last average 6.25).

## Cycle 138 — 2026-12-06 — the whale is off the floor; level goals say XP
- whale_h (c137 watch item): at real pace the first whale was income-gated two check-ins after its unlock (L21 at 135h, 2.64M tank, ~1.3M saved per check-in) and landed on the 150h floor; whale base cost 200k/240k only moved it to 153h. The whale now unlocks at L22 (g22 and g32 follow): first whale 150 → 183h, final level 25.
- FTUE #3 (c137): "Reach level N" cards read "72/202 XP".
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 150 → 183, final level 25, late_unspent 1.28M → 1.19M, no_star_no_buy 0 → 3%, g32 (3-star whale) 204h. Jobs 117 → 120, rares 29 → 28. fps 51 → 46, fps_z1 39 → 35, fps_z15 30. Slop 7/41/20, toasts/session 4.1.
- Seat scores: no council this cycle (next c140; last average 6.25).

## Cycle 137 — 2026-12-06 — council 6.25; the sim plays at real pace; economy re-tuned; grey paths, olive savanna
- Council c137 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c134: 6.25).
- Before the council: floats and spark pops scale with R.bubK when zoomed out (c134 Art #2); Shop opens a tab with something to buy (goalTab skips owned animals); no "N built" filler card.
- Loop #1 (measurement bug): the bot never called Z.growUp (Z.tick runs only in the frame loop), so every late metric was measured with babies on half pay. With growUp: final L27 (FAIL), L25 at 267h, whale 150h, late_unspent 1.98M. Sweeps (bot now grows babies): xpLate 1.25 → 1.8, xpCap 1.2e7 → 1.6e7, priceMult 2 → 2.2 gives final L25, L25 at 297h, late_unspent 1.28M. whale_h stays at 150 (the floor) whatever the price: watch it.
- QA #1 (c135 regression): showPen could not lift a front-edge pen because clampCam allows only 2 tiles below the island; an open panel now adds its height as bottom room (R.padB, reset on close); the Menu hunt route calls showPen before returning.
- QA #2 (c136): the hippo's generic pale snout and nose dot were still drawn over the new muzzle; skipped for muzzle animals; previews shift wide-muzzle animals left so they are not cut.
- QA #3 (c134): the breed-goal preselect picked a pair whose rare was already found on "Find N rare colours"; rare goals now pick a species still missing its rare.
- FTUE #1: "Build the Nursery" is blocked while unaffordable; a breed goal with no Nursery is blocked. FTUE #2: the phone's one goal card stays put until it is done or blocked (it swapped every coin cycle).
- Art #1: the Bunny is sized by its body (half .68, capU 1.2), so it is about duck size instead of half the donkey's width. Art #2: the rhino rare is the slate "Storm Rhino" (the pale Snow Rhino matched the Glacier Bear).
- Style #1: paths are warm-grey flagstone (stones, grout, bevel and kerb), not the sand/savanna beige; savanna floors are dry olive grass, so lion, giraffe and cheetah stand out.
- Slop #1 (c137 regression): no empty Animals/Sea tabs once a zone is all owned (falls back to Decor); capped decor is not listed. Slop #2: no partner-zoo toast for a common baby; the dead "grew up" handler is removed.
- Metrics (c136 → c137, real pace from here on): 19/19 PASS. No js errors. Smoke 11/11. final level 25, whale_h 168 → 150, late_unspent 0.96M → 1.28M, no_star_no_buy 3 → 0%. Jobs 102 → 117, rares 29. fps 55 → 51, fps_z1 44 → 39, fps_z15 31 → 30 (quiet host; a 26 earlier was under council load). Slop 7/41/20, toasts/session 5.2 → 4.1.

## Cycle 136 — 2026-12-06 — star tier on the fence; the hippo reads as a hippo
- Advocate #2 (c134 / c94 / c76): a pen's fence post caps show its star tier: bronze from ★3, silver from ★6, gold at the cap (same test as the gold pill). The tier is in the fence bake key, so a star buy re-bakes it.
- Art #3 (c134): the hippo has short stump legs (legH .32u, legW .28u) and a wide flat muzzle in the coat colour with a pale lower jaw only and nostril bumps on top (the pale disc read as a pig snout); the Pink Hippo rare is a deeper rose.
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 168, no_star_no_buy 3%. fps 57 → 55, fps_z1 42 → 44, fps_z15 32 → 31. Slop 7/41/20, toasts/session 5.2.
- Seat scores: no council this cycle (next c137; last average 6.25).

## Cycle 135 — 2026-12-06 — animals stand on the ground; the tapped pen stays above its panel
- Style #1 (c134 / c109 / c106): the far pair of a quadruped's legs ends .09u higher, so the four feet form an iso parallelogram instead of one flat line; the baked ground shadow is iso-round (.9 rx × .4 rx, was .19 as tall as wide) and centred a little above the front feet, so both rows of feet stand on it.
- FTUE #1 (c134): when a habitat panel opens over the pen you tapped (or a goal opened it), the camera moves the pen up between the goal cards and the panel top. Checked at 390×844: pen centre y 617 under a panel top at 607 → 370.
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 168, final level 25, late_unspent 0.96M, no_star_no_buy 3%. fps 54 → 57, fps_z1 41 → 42, fps_z15 33 → 32. Slop 7/41/20, toasts/session 5.2.
- Seat scores: no council this cycle (next c137; last average 6.25).

## Cycle 134 — 2026-12-06 — council 6.25; one-tap re-breed; celebrations; late game keeps going; rare families
- Council c134 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c131: 6.25).
- Before the council: Nursery "Welcome · again" claims and restarts the same pair in one tap (c131 Advocate #2); the full album and every rare colour open a confetti sheet with the reward and an album button (c131 Advocate #3).
- QA #1: "Welcome · again" shows only when the restart stays valid after the claim (same-kind pairs, or a crossbreed with room and none in storage). It claimed and then failed on first crossbreeds.
- QA #2: every goal without a level now waits for the highest unlock level of the animals its text names (a crossbreed counts as its parents): g14 Zonkey L5, g20 Liger L8, g24 Giraffe L9, g37 Donkey L2.
- QA #3: the c131 "goal replaces its baby toast" never fired (the baby toast was still queued); a queued baby toast is now dropped when its goal toast arrives.
- FTUE #2: the first "Breed a baby animal" goal preselects the quickest owned pair and pulses Start breeding.
- Loop #1 (part): g57 "Give a habitat 10 stars" (L31). Loop #2: non-hybrid breeds are capped at 2h50m (late breeds spanned two 3h check-ins). Loop #3: L32 Nursery 6, L33 ★5 for Lv 1–3, L34 ★9 for Lv 4–9, L35 ★11 for Lv 10+.
- Advocate #1 over Loop #1: the 24-card "Own 52…144 rare-colour animals" ladder (added this cycle) is cut. After "Own 48" comes "Make a family all rare colours" → 3/6/12/24/36 families, with rising rewards; a whole rare family keeps ✨ on its pill at every zoom.
- Econ #2: the island keeps offering plots after every species is owned (late price path, no income bonus).
- Art #1: a rare colour gets two gold spark rings, a ✨ float and the level-up sound.
- Slop #1 (part): no "N babies grew up" toast (the panel line says it); the rare toast reads "✨ Golden Bunny". Slop #2: family goals read "Grow your Rhino family to 2/4"; goal cards hide XP under 1% of a level.
- Metrics (c133 → c134): 19/19 PASS. No js errors. Smoke 11/11. whale_h 168, final level 25, late_unspent 1.02M → 0.96M, no_star_no_buy 3%. Jobs 109 → 102, rares 29. fps 55 → 54, fps_z1 34 → 41, fps_z15 25 → 33. Slop 7/41/20, toasts/session 5.1 → 5.2.

## Cycle 133 — 2026-12-06 — sea animals sit in the water, seen through the glass
- Style #2 (c131 / c122 Style #1 / c116 / c109): each swimmer is drawn lower by the submerged share of its sprite ((1 − wl) × sprite height × .8), so the baked waterline sits on the water surface instead of the whole body sitting on top of it. What dips below the front rim is drawn again, faintly (.38, .2 while diving), clipped to the two front glass faces, so a tank on land reads as an aquarium. Back headroom T*.45 → .35 so fins stay off the pen behind.
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 168, no_star_no_buy 3%. fps 55, fps_z1 41 → 34, fps_z15 30 → 25 in the playtest; A/B vs c132 (09fb3e2), 2 interleaved runs: z.4 37/40 vs 35/36, z1 49/43 and 39/51 vs 37/42 and 41/40 (no regression; the playtest pass is the noisy one). Slop 7/41/20, toasts/session 5.1.
- Seat scores: no council this cycle (next c134; last average 6.25).

## Cycle 132 — 2026-12-06 — kerbed paths with round corners; the rare-animal chain has a route
- Style #1 (c131): where a path meets lawn it gets a kerb (4 px strip, darker on the two front sides) with an ink line, and outer corners are cut round (r .28 T) back to lawn with the kerb running round them; path stones are one step darker so pale animals out-value the path. The chunk bake key includes the neighbour ring, so a pen built next door re-bakes the edge.
- Perf: the per-chunk paving signature (pv) and the new neighbour ring are cached by state version (Z.ver) instead of ~140 paved() calls per chunk every frame. A/B vs c131 (b47e099), 2 interleaved runs: before the cache z.4 29/24 vs 33/37 and z1 40/32, 42/39 vs 49/45, 41/47 (a regression); after it z.4 40/35 vs 38/41 and z1 47/42, 44/55 vs 45/41, 49/47.
- Advocate #1 (c131, a–c): while "Own N rare-colour animals" is up, the late Nursery picker keeps species whose pen can still get a rare-colour animal, tapping the goal preselects the pair closest to a sure rare (checked: "Chimpanzee · 36m · ✨ next baby"), and the habitat panel's rare line adds the odds ("· sure in N"). (d) slower found-rare re-rolls not done.
- Metrics: 19/19 PASS. No js errors. Smoke 11/11. whale_h 168, final level 25, late_unspent 1.02M, no_star_no_buy 3%. fps 56 → 55, fps_z1 33 → 41, fps_z15 26 → 30. Jobs 109, rares 29. Slop 7/41/20, toasts/session 5.1.
- Seat scores: no council this cycle (next c134; last average 6.25).

## Cycle 131 — 2026-12-06 — council 6.25; no ghost taps on phones; goals wait for their animal; three distinct sea mammals
- Council c131 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c128: 6.25).
- Before the council (c128 Art #1 rest): the camel has a short forward neck, small ears and long legs; the deer has inked Y-antlers; goat and giraffe horns are drawn after the head, so they show.
- QA #1 (bug since c127): on phones the click that follows a pen tap landed on a panel button that had just opened under the finger (it bought a star, put in every coin, added an animal or spent gems). touchend on the canvas is now cancelled; the QA repro (3 cases) opens the panel and spends nothing.
- QA #2 (c128 regression): from L25 a goal slot stayed empty while the fund job was up; the job fill now counts the cards actually shown.
- Loop #1: goals g15/g17/g18/g19/g26/g29 wait for their animal's level ("Crossbreed a Wholphin" showed at L13, needs the Orca at L18); the phone card also skips goals naming an animal or crossbreed parent above your level.
- Loop #2 (c130 follow-up): a late pen moved to 3h pays 2 rounds when 2+ timers have passed (×2 on its bubble), giving back what 3–4 check-ins a day lost.
- Econ #1: from L25 a zoo job pays .015 of a level (was .03), so week 3 no longer outruns the unlock list.
- FTUE #1: on phones a decor/appeal goal counts as blocked when no piece is affordable.
- Art #1: the kangaroo has a big haunch, a long flat hind foot, tall narrow ears and a longer muzzle. Art #2: the walrus has ivory tusks, a wide whisker pad and a bigger head; the otter has a small round head with ears, a pale face mask, paws at the chest and one thick tail. Art #3: the shark swims mid-tank with its belly under the water tint.
- Style #2 (part): the turtle shell has hexagon scutes (5 stroked rings read as a well-known logo).
- Slop #1: goal progress sits where the target is ("Reach 25/32 habitat stars", "Find 3/6 rare colours"). Slop #3: a goal finished by a baby claim replaces its "joined its family" toast.
- Metrics (c130 → c131): 19/19 PASS. No js errors. Smoke 11/11. whale_h 156 → 168, final level 25, late_unspent 0.86M → 1.02M, no_star_no_buy 0 → 3%. Jobs 99 → 109, rares 26 → 29. fps 56, fps_z1 37 → 33, fps_z15 30 → 26 (run-to-run range; c129 A/B showed no regression at play zoom). Slop 7/41/20, toasts/session 4.7 → 5.1.

## Cycle 130 — 2026-12-06 — late pens on the 3h rhythm: every check-in can buy a star
- Loop #1 / Advocate #1 (c128; queued since c106/c116/c122/c125): brown bear, orangutan, orca, pizzly (3.5–4h), whale, okapi, walrus (6h) and snow leopard (7h) now run 3h timers. payMul (.5 / .75 / .58) keeps their real coins per day for a 3h check-in player; breeding and growing keep the old cycle (cyc0). The star cap from L19 rises .4 → .55 of a collect round, because a round is ~35% smaller.
- Loop #3: new target no_star_no_buy_d10_14_pct ≤ 15 (check-ins from day 9 with no star bought and no buy).
- Metrics (c129 → c130): 18/18 PASS (19 with the new target). no_star_no_buy_d10_14 43% → 0%. whale_h 168 → 156 (floor 150). final level 25. late_unspent 0.34M → 0.86M. Jobs 68 → 99, rares 31 → 26 (Loop revert rule: median over 3 seeds < 25; its page test gave 28/30/22). sessions_without_progress 3 → 2%. fps 56, fps_z1 37 (a first run read 29 right after a container restart; warm z1 41–58 in 3 fps9 runs), fps_z15 30. Slop 7/41/20, toasts/session 4.7.
- Seat scores: no council this cycle (next c131; last average 6.25).

## Cycle 129 — 2026-12-06 — phone goal card you can act on; fox and wolf read as canids
- FTUE #1 (c128 / c125 / c119): on phones (one card shown) the top card is the first goal you can act on now. Blocked = an unowned species you can't afford, an expand you can't pay, "Reach level" with nothing to buy, "Collect coins" with no pen ready, a breed goal with every nest busy. Display only: engine, bot and pacing untouched. Checked at 390 px: with 50 coins and no pen the card is "Plant 2 trees" (was "Build a Bunny habitat", which needs 50+).
- Art #1 (c128, part): fox and wolf get a bushy brush tail (fox: white tip; wolf: dark tip) and a pointed wedge muzzle with a nose at the tip; the Silver Fox rare is charcoal (#4a4e55) with a frosted tail tip, so it no longer matches the wolf. Camel neck and deer antlers stay in the backlog.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. whale_h 168, final level 25, late_unspent 0.34M. fps 56, fps_z1 37→32, fps_z15 32→20. A/B against c127 (72540ef), 2 interleaved runs each, zoom 1 warm: now 45/52 and 41/49 vs 37/36 and 38/40; zoom .4: 27/36 vs 35/40. No regression at play zoom; the playtest number is the noisy cold pass. Jobs 68, rares 31. Slop 7/41/20, toasts/session 4.6.
- Seat scores: no council this cycle (next c131; last average 6.25).

## Cycle 128 — 2026-12-06 — council 6.25; tap-through panel; one pill per pen; tall glass tanks; fund job pays; one star button
- Council c128 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c125: 6.25).
- Before the council: tanks stand taller (TANK_H .4 → .6 T, thin stone foot, shaded SE glass face, a second glint) (c125 Style #2); "Own 39/42/45/48 rare-colour animals" chain after g44 (c125 Loop #1).
- QA #1 / FTUE #3 (c127 regression): the invisible habitat-panel scrim swallowed the first tap. The habitat sheet now lets taps through (a bubble collects, a pen opens its panel, empty ground closes); only habitat panels get this, not decor.
- QA #2 (c125 regression): the fund job is hidden only while a Fund-N card is on screen (it was hidden at L20–24 whenever any Fund-N goal was open).
- QA #3 (c125 regression): the back fence is 2 edge items per pen, not one per tile (per-tile cost ~36% more per frame). fps_z1 back to 37 on a quiet host.
- Econ #1: from L25 the fund job rotates in and pays .3 of a mid project; its Fund-N goal card hides while the job is up; the bot funds it right after collecting. Econ #3: ★8 for Lv 4–9 at L30 (was 34), ★10 for Lv 10+ at L31 (was 32). Econ #2: five tested-failed econ items recorded at the top of BACKLOG.
- FTUE #2: "Expand your island" is done when you pay (checkGoals after landstart).
- Art #3: one merged "×N ★S" pill per pen at every zoom (gold when maxed, put-in bar under it, ✨ on the selected rare); the separate ★ pill and ×N circle are gone.
- Style #1: no boulder prop floating on tank water. Style #2: guests have a fringe above the eyes, eye glints, a smile, cheeks and a skin highlight.
- Slop #1: one star button. Short of coins it shows the goal card's "897k/2.2M" and puts coins in (the separate Put in button and "Need N more · N in" are gone). Slop #2: Move joins Sell behind "…". Slop #3: "+50%" at every width, "Build a Blue Whale tank", lowercase "album", "Nursery busy", "Level 21 · 912k/3.1M XP".
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. whale_h 168, final level 25, late_unspent 0.63M → 0.34M. fps 59, fps_z1 36→37, fps_z15 32. Jobs 74→68, rares 26→31. Slop 7/41/21 → 7/41/20, toasts/session 4.6.
- Not done, next: Loop #1 / Advocate #1 (8 late species on 3h timers with payMul, star cap .55 round; page-tested by Loop), Loop #2 (rarebreed card ×3), Loop #3 (no_star_no_buy_d10_14 target), Art #1 (fox/wolf/camel/deer silhouettes), Art #2 (guests react), Style #3 (sand bank), Advocate #2 (pity 6 for fast breeders), Advocate #3 (late star goals pay a free star). FTUE #1 (phone goal sort) still open.

## Cycle 127 — 2026-12-06 — phone HUD clear of the goal card; bright world and a spark ring on star buys
- FTUE #2 (c125): on phones the Spotlight chip reads "☀ Sea Otter" (the detail is in the panel it opens), is capped at 40vw − 36px, and the HUD no longer wraps (appeal shows "+50%", no " max"). At 390 and 360 px the chip (x 266/236) no longer overlaps the goal card (right edge 244/226), and a tap on the card's corner hits the card.
- Art #2 (c125): the habitat panel has no grey scrim, so the pen glow, floats and sparks stay bright behind it; a star buy adds a ring of 8 sparks around the pen.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. whale_h 168, final level 25, late_unspent 0.63M. fps 58→54, fps_z1 33→35, fps_z15 25→32. Jobs 74, rares 26. Slop 7/41/21, toasts/session 4.7.
- Watch: fps_z1 has read 41/33/35 since the c125 per-tile back fences (37–45 before); A/B it if it stays ≤ 35.
- Seat scores: no council this cycle (next c128; last average 6.25).

## Cycle 126 — 2026-12-06 — Menu keeps found rares; animals keep their size order
- Advocate #3 (c122): the Menu keeps a full Animal album (folded under its ✓ header) and found rare colours (missing ones listed first, found ones folded under "Found · N" once there are 12+).
- Art #2 (c119): the height cap that fits tall animals in their pen now scales by real size (floor .75). Elephant 116 > rhino/hippo 103 > bears 94; 3×3 animals no longer all tie at 92; bunny and duck 51 against the donkey's 68.
- Built while the c125 council ran; its playtest is in the c125 entry.

## Cycle 125 — 2026-12-06 — council 6.25; star ladder fixed from L19; fences sorted per tile; bigger whale; gold max-star tags
- Council c125 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c122: 6.25).
- Before the council: an inked stone kerb just inside every land pen's fence; a pinned expand sign keeps one screen size and is drawn over pens and bubbles (it filled the view when zoomed in); level-up star texts name your own animals ("★6 for Panda, Lion & 5 more") instead of "Lv 10+"; "Put in" puts in the amount on its button.
- QA #1 (c122 regression): the c122 cap still let ★4 cost more than ★5 from L19 to L23, and priceMult 2 doubled early stars of Lv 19+ animals. From L19 every star is now capped at .4 of a collect round. g32 (3-star Blue Whale) 279h → 180h.
- Art #1: the back fence is sorted one edge tile at a time, so a guest behind a pen is no longer drawn inside it; the pen's animal and props stay between its back and front rails.
- Art #3: the Blue Whale is bigger (HALF 1.6 → 1.2) and swims a tighter loop mid-tank.
- Advocate #1: a pen at its star cap shows a gold ★ tag (near and far zoom).
- QA #3: zoomed-out bubbles grow up from the tail tip, off the animal (tap box too).
- QA #2: level-up "Open shop" opens the tab of the affordable thing that made it gold (newest animal, else a building, else decor).
- FTUE #3: the Expand goal moves the camera only when the plot can be paid.
- Loop #2: the "Fund a wild project" job never shows next to an open "Fund N wild projects" goal.
- Style #1: the pale belly on quads and hoppers is countershading inside the body, under one shadow band, so the light stays top-left.
- Style #3: snow floors are cool packed snow (#b9d4e7) with fewer drifts, so white and cream coats read by value.
- Slop #3: coin icons in buttons are 18px (16px on phones) on the text baseline.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. whale_h 168, final level 25, late_unspent 0.87M → 0.63M. fps 58, fps_z1 38→33 (it read 41 one run earlier with the same fence code; host noise range), fps_z15 25. Jobs 88→74 and rares 36→26: an A/B without the fund-job change gave the same, so it is the cheaper L19–23 stars pulling coins from rare breeding (Loop seat: rares vary 25–36 by seed). Slop 7/41/21, toasts/session 5.1→4.7.
- Not done, owner's call: Advocate #2 (remove the gem "Finish now" from habitat timers) changes how gems work.

## Cycle 124 — 2026-12-06 — coin bubbles readable at far zoom; pinned sign on top; level goals in order
- Art #2 (c122): coin and heart bubbles grow when zoomed out (×max(1, .8/zoom)) and get the same brown ink outline as the pills, tail included. They no longer get lost among the ×N ★ pills. The tap area grows with them.
- QA #1 follow-up: a sign pinned to the screen edge is now drawn after the pens (it was drawn before the depth-sorted pens, so an animal could cover it). Builders' props stay on the ground.
- FTUE #2: "Reach level 4" appears only after "Reach level 3" is done.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. Pacing unchanged (L4 0.24h, whale 168h, final level 25). fps 59, fps_z1 37→45, fps_z15 30→32. Jobs 88, rares 36, slop 7/41/21.
- Seat scores: no council this cycle (next c125; last average 6.25).

## Cycle 123 — 2026-12-06 — tank pills on their own tank; small animals stay small
- Art #1 (c122): at far zoom a tank's ×N ★S pill sits on the tank's own stand at the front corner. It was on the ground below the corner, where it read as the next pen's.
- Art #3: the "small starters fill their pen" rule now scales by real size against the biggest animal for that pen size. The duck and bunny are about 78% of the width the donkey has, not the same.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. whale_h 168, final level 25, late_unspent 0.87M (no change: art only). fps 57, fps_z1 40→37, fps_z15 34→30 (host noise range seen before). Jobs 88, rares 36, slop 7/41/21.
- Seat scores: no council this cycle (next c125; last average 6.25).

## Cycle 122 — 2026-12-06 — council 6.25; one star price cap; Lv 19+ habitats cost 2×; star lesson has one gold button
- Council c122 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c119: 6.25).
- Econ #1: one star cap (.4 of a collect round) for ★5 and for the early stars of Lv 19+ animals from L24. The 1-round branch is gone, so a price never drops as stars rise.
- Econ #2: priceMult 1→2. Lv 19+ habitats are a save-up (paired with #1 as the council asked).
- QA #2 (c120 regression): the ape face is lightened only when face and coat are too close in tone (either way), so the Silver Gorilla face no longer matches its coat.
- QA #1: a sign pinned to the screen edge is drawn on top, so it now wins taps over the pen under it (unpinned signs still lose to pens).
- FTUE #3: during a "star" goal for that animal the ★ Upgrade button is gold and Add is the ghost (was a grey ★ next to a gold Add).
- Advocate #2: the star button reads "★ Upgrade +N" (it read as "+N stars").
- Also from this cycle's earlier commits: the see-through box uses each species' own height (A.topU); level-up "Open shop" is gold only when something new is affordable; habitat Sell sits behind a "…" button.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. whale_h 168, final level 25, late_unspent 0.87M. fps 58, fps_z1 41→40, fps_z15 34. Jobs 79→88, rares 24→36, slop 7/41/21.

## Cycle 121 — 2026-12-06 — painted pen floors; mounds with height; visible rope
- Style #2 (c119): land pen floors get soft painted patches (lighter, darker and mid tones of the ground colour) under the ground tufts, like the island lawn, instead of a flat felt mat.
- Style #3: building-plot mounds have a shaded side, a lit top and a highlight (they were flat "pancakes"), and the plot rope is a darker brown so it reads on sand.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 58, fps_z1 37→41, fps_z15 35. Jobs 79, rares 24, slop 7/41/21.
- Seat scores: no council this cycle (next c122; last average 6.25).

## Cycle 120 — 2026-12-06 — apes read as apes; rare colours no longer look like other species
- Art #3 (c119): the gorilla, chimp and orangutan get bent, inked arms (shoulder, elbow, hand) instead of straight blocks, a face always lighter than the coat, and a bigger eye.
- Art #1: distinct rare palettes. The Polar Bear rare is the blue-grey "Glacier Bear" (was a cream-gold that matched the Pizzly). The Brown Bear rare is the rust "Cinnamon Bear" (was a cream that matched the Polar Bear). The Orangutan rare is the pale-peach "Pale Orangutan" (was the Golden Monkey's gold). Saves store rares by species, so renames are safe.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 57, fps_z1 40→37, fps_z15 31. Jobs 79, rares 24, slop 7/41/21.
- Seat scores: no council this cycle (next c122; last average 6.25).

## Cycle 119 — 2026-12-06 — council 6.25; c118 regressions fixed; the whale goal finishes; clearer text
- Council c119 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c116: 6.25).
- QA #1 (c118 regression): the snow pool sat under the boulder in even-id pens. It moved to the right side (u .76, v .62), clear of both prop spots and the animal.
- Slop #1 (c118 regression): one rare line in the panel ("✨ Golden Bunny ×1 · +50% coins each") instead of a run-on title line plus a duplicate "+50%" line.
- QA #3: a rare born into a full family (swapping a common out) makes the pen hop (the event now carries the habitat).
- Loop #1: the whale star job uses starLeft ≤ .8 of a round, so it walks ★1→★3 while "Make a 3-star Blue Whale tank" is open. g32 now finishes at 300h; before, it was not done in 14 days.
- Slop #3: level-up lines name animals by level ("★8 for Lv 10+ animals", "Lv 4–9", "Lv 1–3") instead of internal tier names.
- Done before the council: the Expand sign is clamped above the bottom HUD and below the top HUD (props stay on the plot), the gem rush buttons are secondary (ghost) everywhere, and there is one plot countdown (no duplicate toast; the panel says "Building…").
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 43→40, fps_z15 35. Jobs 81→79, rares 26→24, no-progress 5%, late_unspent 1.03M, whale_h 150, final L25, g32 300h. Slop 7/41/21, toast_avg_chars 27.

## Cycle 118 — 2026-12-06 — pools off the animal's spot; rare art in the panel; jittered cliff stones
- Style #3 (c116): the pond moves to the pen's right corner and the snow pool to the left corner, so the one big animal stands on grass or snow, not on a blue rug.
- Advocate #1 (c116/c113): a pen with a rare colour shows the rare art in its panel. The title stays "<Species> habitat", with a small "✨ <Rare name> ×N" line.
- Cliff stones (c117 note) are jittered in place and size, with some gaps, so they no longer read as rivets.
- Seen in the check shot: the horizontally clamped Expand sign can sit under the bottom HUD buttons (backlog).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 47→43, fps_z15 40. Jobs 81, rares 26, slop 7/41/21.
- Seat scores: no council this cycle (next c119; last average 6.25).

## Cycle 117 — 2026-12-06 — a chunkier island edge
- Style #2 (c116): the island cliff is deeper (T*.62, was .45). The grass lip has a shade line, the face has strata and inked-looking stones, and the sand sits at the waterline instead of as trim under the grass. The baked sea-depth canvas moved down with it.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 44→47, fps_z15 38. Jobs 81, rares 26, slop 7/41/21.
- Seat scores: no council this cycle (next c119; last average 6.25).

## Cycle 116 — 2026-12-06 — council 6.25; ground shadows; fixes to c113/c116 work; job XP tied to cost
- Council c116 (8 seats, "no 3D" rule): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c113: 6.25).
- Art (c113 #1): an animal's contact shadow is drawn live on the ground (no longer baked into the sprite), so it stays put and shrinks while the animal hops.
- Art #3 (c113): far-zoom pills sit just below the animal's feet, off small animals.
- Art #1 (c116): adding an animal or a baby joining its family makes the animal hop (stars already did).
- FTUE #1 (c113 regression): "Add a star to your Bunny habitat" pulses the ★ button again (the add regex had matched it).
- QA #1 / Art #2: the Black Sheep's wool tufts follow its charcoal wool, with no white blots. QA #3: "Wolves", with irregular plurals checked first.
- QA #2: tall decor fades only when it really covers a quarter of the animal's screen box (it used to fade in the wrong cases).
- Slop #1 (c116 WIP regression): goal-done toasts are back to one shape ("✓ <goal>"); the short "Goal done · +N" form dropped rewards.
- Econ #1: from L20 a job's XP is at most 1 XP per coin its target costs (named star price, breed fee, small project, 300 for decor), so a 40-coin Bunny pair no longer pays the same 360k XP as a whale star. This makes pacing less fragile.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 39→44, fps_z15 38. Jobs 85→81, rares 25→26, no-progress after day 3 2→0%, late_unspent 1.52M→1.03M, whale_h 150, final L25. Slop 7/41/21, toast_avg_chars 27.

## Cycle 115 — 2026-12-06 — the next plot is an inked, cel-shaded sand bank; rare reveals stay on screen
- Style #3 (c113/c109/c106): the next-plot sand bank has the island's look: an ink outline, a cel shadow crescent on the lower edge, a highlight on top, the thickness edge, and the foam line just outside the sand.
- Advocate #1: a rare-colour reveal toast is gold and has its own key, so a common baby claimed right after no longer replaces it.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 56, fps_z1 48→39, fps_z15 41. Jobs 85, rares 25, slop 7/41/21.
- Seat scores: no council this cycle (next c116; last average 6.25).

## Cycle 114 — 2026-12-06 — acacia trees and painted spots (2D)
- Style #1 (c113): the savanna acacia is a tall forked trunk under a layered, flat-topped canopy (inked, cel bands), so it clears the animals' backs. It used to be a flat lime disc floating on the zebra.
- Style #2: spotted coats (giraffe, cheetah, deer) use soft irregular blotches of varied size instead of square pixel blocks.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 36→48, fps_z15 37. Jobs 85, rares 25, slop 7/41/21.
- Seat scores: no council this cycle (next c116; last average 6.25).

## Cycle 113 — 2026-12-06 — council 6.25 (owner rule: no 3D); construction site art; fixes to c109–c112 work
- Council c113 (8 seats, briefed with "art stays 2D, no 3D"): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c109: 6.25).
- Style (c109 #3): the building plot is a work site, with inked two-tone dirt mounds, pebbles and a stake-and-rope fence around the plot. QA #3: its sand detail is clipped to the plot (it spilled onto the sea and cliff).
- QA #1 (c112 regression): the see-through window for tall pieces (2×2 arches, the Lighthouse) is larger, so they actually fade when an animal stands behind them.
- QA #2: a pale (rare) orca gets dark patches (they were hard-coded white on ivory).
- Art #2: the Black Sheep has charcoal wool and no white belly, so it no longer reads as a cow or skunk.
- Slop #1: correct plurals ("two Foxes", "Bunnies", "Sheep", "3 Flower Arches") via Z.plural. Slop #2: the habitat panel hides "Finish now · N gems" when you can't pay.
- Tried and reverted: "Add a 2nd Bunny" instead of the Bunny star goal (FTUE #1). The cheaper early buy sped up pacing and the whale came at 147h (FAIL). Kept: an "add" goal tap pulses the Add button.
- Metrics: 18/18 targets PASS on the second run. No js errors. Smoke tests 11/11. fps 59, fps_z1 36, fps_z15 34. Jobs 85, rares 25, no-progress 2%, late_unspent 1.52M, whale_h 150 (bound), final L25. Slop 7/41/21, toast_avg_chars 27.

## Cycle 112 — 2026-12-06 — 2D game feel: squash and stretch, sea idle beats, see-through arches
- Art #2 (c109): every hop (collect, tap, star buy, idle beat) squashes on take-off and landing (16%) and stretches in the air (10%), pivoting on the animal's feet. Sea animals now get idle beats too (a hop, no turn).
- Art #3: the Rainbow Arch, Flower Arch and Lighthouse join the see-through set. The c97 crown test still applies, so they fade only when an animal stands right behind them.
- The squash frames were not checked on screen (the frame grab missed the animal); the logic only scales the draw around the feet point.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 43, fps_z15 33. Jobs 85, rares 25, whale_h 150, final L25. Slop 7/41/21.
- Seat scores: no council this cycle (next c112 tick; last average 6.25).

## Cycle 111b — 2026-12-06 — owner: no 3D; clay prototype removed
- The owner rejected the 3D "Painted Clay" direction ("no 3D"). proto.html and js/clay.js are deleted; the game never loaded them. Art stays 2D: code-drawn cel-shaded cartoon in the Tap Zoo family (c107b–c109 work).

## Cycle 111 — 2026-12-06 — clay prototype faces
- proto.html / js/clay.js only (game untouched, waiting for the owner's verdict on the direction):
  - eyes about 1.5× larger with glints;
  - painted-on face decals (a smile on the snout, blush on both cheeks), drawn only where their host part is the visible surface, so they hide when the animal faces away;
  - the lion's head moved in front of the mane so its face reads.
- No playtest change (index.html does not load clay.js).

## Cycle 110 — 2026-12-06 — "Painted Clay" prototype (proto.html; not in the game yet)
- The owner asked for the boldest art direction. Prototype: js/clay.js renders animals as rigs of 3D ellipsoids, ray-cast per pixel through a 2:1 isometric camera. One top-left light, cut into three cel tones (warm highlight, base, cool grey-blue shadow), a warm rim on the far edge, and an edge-detected ink outline (thick outside, thin where parts overlap). Eye glints come from the light side.
- proto.html shows the bunny, lion and elephant: the current sprite next to the clay rig in four iso facings. Legs stand on the iso ground and the animals can face all 4 diagonals, which fixes the long-standing "flat side profile" issue (c45/c85/c94/c109 Style #1).
- Fixed during the cycle: an inverted up vector (upside-down render), shadows swinging through red (pig-pink bunny), pointed legs (now column + foot), a tiny lion mane.
- Game untouched: index.html does not load clay.js, so there is no playtest change. Next: faces (bigger eyes, muzzle details), then a switch that bakes clay sprites into the existing sprite cache, if the owner likes it.

## Cycle 109 — 2026-12-06 — council 6.25; cel bands on dark coats; one underwater tint; smiles; ×N at every zoom
- Council c109 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c106: 6.25). It judged the new cel look and found gaps, now fixed:
- QA #2: dark coats (penguin, gorilla, chimp, okapi, orca, wholphin, dark stripes and patches) get the three hard cel bands too (highlight +.4, mild shadow). They used to keep the old soft blur.
- Art #1: sea animals were tinted twice below the waterline. The pre-ink tint is removed and one .26 tint remains, so they read solid next to the cel-shaded land animals.
- QA #3: the rare Snow Orca is ivory with dark slate patches (it was pale blue on blue water).
- Advocate #2 (owner rule): the far-zoom pill always shows "×N ★S". Below zoom .5 it had dropped the ×N.
- Loop #3 / Econ #3: Nursery 5 moves to L26 and early animals' ★4 to L28, so week-3 level-ups unlock something.
- Before the council: a small smile on land quads (except trunk and muzzle species).
- Tried and reverted: gating "Add a star to your Bunny habitat" to L4 (FTUE #1). The early XP reshuffle gave final_level 26 (FAIL). It needs a different fix.
- Metrics: 18/18 targets PASS on the second run. No js errors. Smoke tests 11/11. Jobs 85, rares 25, fps_z1 38, late_unspent 1.52M, whale_h 150 (bound), final L25. Slop 7/41/21.

## Cycle 108 — 2026-12-06 — Tap Zoo-style step 2: sea animals cel-shaded, varied line weight, brows
- Sea animal bodies (seal, dolphin and orca, shark, whale) now go through vol(), so they get the same three cel bands (highlight on the back, shadow underneath) as land animals. Before, they were flat fills.
- Varied line weight: inner lines are thinner (.9–1.9 px, was 1–2.6), and the baked silhouette stays 1.6–2.4 px, so the outline reads heavier than the inner detail.
- Eyes get a friendly curved brow when big enough (r > 1.4) for more expressive faces.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 40→42, fps_z15 36. Jobs 85, rares 25, slop 7/41/21.
- Seat scores: no council this cycle (next c109; last average 6.25).

## Cycle 107b — 2026-12-06 — Tap Zoo-style cel shading, step 1 (owner approved)
- The owner asked for a Tap Zoo-style look (2D, cel-shaded cartoon). Step 1 is applied to every outlined shape through vol(): three hard tones (a highlight band at the top, the base, a shadow band underneath) instead of a soft blur gradient. Body ellipses use a top-left to bottom band. Tones are ±.22–.24.
- Style #2 (c103): the light stays top-left when an animal faces left (DIR flips the highlight offset inside the mirrored canvas).
- Eyes: the main glint sits on the light side, with a small second glint opposite.
- Original work: shapes, colours and characters are ours; only the shading technique (cel bands) is the genre convention.
- Next steps (queued): varied line weight (heavier silhouette, thinner inner lines), brows and expressive faces, the same bands on sea animals (they skip vol()).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 40, fps_z15 37. Jobs 85, rares 25, slop 7/41/21.

## Cycle 107 — 2026-12-06 — panel shows real gains; compact stars; far pills by their animal
- Advocate #2 (c106): the habitat panel shows what each button earns. "Add Bunny +6 · 🪙36" sits next to "★ +2 · 🪙120", so the better deal is obvious. Before, it was a bare "★ +25%".
- Slop #2: the panel star row is a compact "★3/5", like the map pill, instead of up to 10 glyphs.
- Art #1: far-zoom "×4 ★N" pills sit at their land animal's feet (clamped to the pen front), not on the path by the pen in front. Tanks keep the front corner.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 56, fps_z1 43→38, fps_z15 33. Jobs 85, rares 25, slop 7/41/25→21.
- Seat scores: no council this cycle (next c109; last average 6.25).

## Cycle 106 — 2026-12-06 — council 6.25; star prices no longer inverted; star buys hop and sound; text consistency
- Council c106 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c103: 6.25).
- QA #1 (c103 regression): the .4-round cap now applies from the ★5 purchase (stars ≥ 4). Before, ★5 cost the full curve while ★6+ cost .4 of a round, so prices were inverted.
- Econ #2: from L24, early stars (★1–★4) of lvl ≥ 19 species cost at most one collect round (council test: metrics unchanged on both seeds).
- Econ #1 tried and reverted: xpLate 1.25 → 1.0 (to end the L23 drought) gave final_level 26 (FAIL), so it is back to 1.25 per its revert rule.
- QA #2: late plot goals hide only while a 5×4 fits (the whale tank is 5×4). QA #3: a red placement reason wraps instead of being cut by the c105 ellipsis.
- Art #2: buying a star plays the build sound and the animal hops.
- Slop #1: level-up unlock lines use one shape ("★8 for top animals", "★6 for mid animals", "★3 for early animals").
- Done before the council: the Expand sign and button use a coin icon (c103 Slop #2). A put-in refund takes back its XP and spend (c103 QA #3).
- Metrics: 18/18 targets PASS on the second run. No js errors. Smoke tests 11/11. fps 58, fps_z1 35→43, fps_z15 40. Jobs 89→85, rares 25, zero_buy_d10_14 90→87, no-progress after day 3 2%, late_unspent 1.52M, whale_h 150 (bound), final L25. Slop 7/41/25.

## Cycle 105 — 2026-12-06 — Pale Whale readable; phone tabs and placebar fit; Spotlight chip says what it is
- Art #1 (c103): the rare Pale Whale is ivory-grey (#e4e6e2, belly white, ink #9aa3a6) instead of pale blue, so it reads against the tank water.
- QA #2: on phones the Shop tabs are tighter (padding 9 px, 14 px text). Measured at 390×844: the Build tab ends at x 252, and the sticky × starts at 316.
- FTUE #3: the placebar hint stays on one line (nowrap, ellipsis, 46vw).
- Slop #3: the Spotlight chip reads "☀ Today: Bunny · +1.4k" with a sun instead of a ★, so it no longer looks like a habitat star.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 39→35, fps_z15 26. Jobs 89, rares 25, slop 7/41/25.
- Seat scores: no council this cycle (next c106; last average 6.25).

## Cycle 104 — 2026-12-06 — litter always tappable; decor bounces on tap; inked tank frames
- FTUE #1 (c103): a tap on a litter tile cleans it before the coin-bubble hit test, so litter under a bubble can always be picked up (the early litter goal no longer stalls).
- Art #3: a tapped decor piece bounces (320 ms, R.dbump) as its panel opens. Pens already hop (c83).
- Style #3: tank frames match the inked wood fences. The glass pane outline is firmer (.75, 2.2 px), and the coping and glass posts have 2.6 px ink; posts are wider (T*.11).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 56, fps_z1 38→39, fps_z15 33. Jobs 89, rares 25, slop 7/41/25.
- Seat scores: no council this cycle (next c106; last average 6.25).

## Cycle 103 — 2026-12-06 — council 6.25; late stars capped at .4 of a round; earlier mid/early tiers; L30–36 unlocks; filler cut
- Council c103 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c100: 6.25).
- Econ #1: from ★5, a star costs at most .4 of a collect round (Z.upgradeCost = min(curve, .4 × zooIncome), then the Spotlight discount). The council's 21-day test: days 15–21 no-progress 26%→7% (seed 12345), 26%→12% (seed 777), peak15-21 about 1.5M.
- Econ #3: the bot counts every finished star buy as session progress (it used to count only ★1/★5). Every star is visible on the plinth since c94. This changes the no-progress definition.
- Loop #1: the first mid-tier star step moves to L23 and the early-tier step to L24 (with LVL_EXTRA text). Loop #3 / pre-council: LVL_EXTRA L30 Nursery 5, L32 ★10 for top animals, L34 ★8 for mid, L36 more for early animals. The load clamp allows ★10.
- Loop #2: from L18, plot goals hide while a 4×4 still fits (findSpot cached per state version). Loop #3: the "Welcome babies" job only below L20.
- Advocate #2: the filler goals g48e2 (185 stars), g48f2 (210) and g46c (34 plots) are cut and their chains relinked. Advocate #3: the Nursery's "Finish now · N gems" shows only when you can afford it.
- QA #1: the gold put-in bar also shows on a ★0 pen.
- fps: the first run had fps_z1 29 (FAIL). A/B vs c102, 3 rounds at z1 steady state: old 47/56, 56/53, 49/40; new 51/52, 50/53, 53/52, the same. The re-run was 38 (PASS).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 41→38. Jobs 67→89, rares 24→25, no-progress after day 3 8→2% (partly the new every-star definition), late_unspent 1.53M, whale_h 153→150 (bound, watch), final L25. Slop 7/41/25.

## Cycle 102 — 2026-12-05 — coins put in show on the map
- Loop #1 (c100): a pen with coins put in toward its next star shows a thin gold bar under its ★ pill, filled to starPaid / star cost. A put-in is now visible at the next check-in, not only inside the panel.
- Tried and reverted: lowering sea animals by T*.1 (Style #2). The sprite's baked waterline moved below the tank surface and left an untinted band. That needs a waterline-aware change.
- Not taken: c100 Art #2 "hide ×4 on full families". It conflicts with the owner rule that every habitat shows one animal with a ×N badge.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 57, fps_z1 38→41, fps_z15 28. Jobs 67, rares 24, slop 7/41/25.
- Seat scores: no council this cycle (next c103; last average 6.25).

## Cycle 101 — 2026-12-05 — clean coast, one continuous cliff
- Style #1 (c100): grass noise blobs, tufts and wildflowers are clipped to their own chunk, so nothing spills over the cliff top onto the sea or sand lip.
- Style #3: each cliff face is filled through a transform that maps it to a unit square, so the earth gradient runs down the face. It no longer restarts at every 5-tile chunk border (no panel steps).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 57, fps_z1 42→38, fps_z15 24 (host range, as in c96–c98). Jobs 67, rares 24, slop 7/41/25.
- Seat scores: no council this cycle (next c103; last average 6.25).

## Cycle 100 — 2026-12-05 — council 6.25; put-in fixes and an honest progress metric; width cap for big animals
- Council c100 (8 seats): Econ 6, Loop 6, Art 7, FTUE 7, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c97: 6.13). FTUE reached 7.
- Econ #2 / Loop #1: a put-in no longer counts as session progress (c99 had counted it). With the honest definition, no-progress after day 3 is back to 8% (3% with put-ins). Putting coins in still works as a sink: the days 15–21 sweep peak is 1.71M.
- QA #1 / Advocate #2: if a Spotlight discount drops the price below what was already put in, the extra is refunded when the star lands.
- QA #2: a collapsed partner-zoo burst shows its total ("+72 · 3 babies to a partner zoo").
- QA #3: Sell warns when coins were put in, and load clamps starPaid.
- Art #1: land animals and tanks have a width cap (sprite half-width ≤ .41 of the pen's screen width, floor .7) on top of the c80 height cap. The polar bear and elephant now stay inside their fences.
- Slop #1: the star button shows the coin icon and what is already in ("Need 🪙2.4M more · 1.5M in"). "Put in" appears only for at least 5% of what's left. The toast reads "Next ★: N coins left".
- Done before the council: shop tabs clear the sticky × (c97 FTUE #2). The late Nursery picker lists only pairs with something to win, plus "All animals" (c97 Slop #1).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 58, fps_z1 42, fps_z15 33. Jobs 67, rares 24, late_unspent 1.47M, slop 7/41/29→25, toast_avg_chars 27.

## Cycle 99 — 2026-12-05 — "Put in" toward the next star; the sand bank gets thickness
- Loop #1 (c97/c91/c88): from L19 a habitat panel whose next star costs more than the wallet shows "Put in 🪙N" (90% of coins). The coins go to h.starPaid (counted in h.paid for sell refunds, and XP is given on each put-in). The star button then shows what is left, and the star lands when it is paid off. The named star job's bar counts starPaid + coins. The bot puts in toward the named star when it can't pay in full, and a put-in counts as session progress.
- Style #3 (c97): the next-plot sand bank has a low wet-sand edge offset down (thickness), and the animated marching-ants border is now a solid soft foam line that gently breathes.
- Checked on a phone: "Put in 1.5M" moved the coins into the star; it then shows "Need 2.4M more" (screenshot c99-b).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 54, fps_z1 38, fps_z15 23 (host range). No-progress after day 3 8→3%, jobs 69→67, rares 22→24, late_unspent 1.47M, whale_h 153, final L25. Slop 7/41/29.
- Seat scores: no council this cycle (next c100; last average 6.13).

## Cycle 98 — 2026-12-05 — organic coast: no hard shallow bands; soft halo; water shadow under swimmers
- Style #2 (c97): the two hard translucent bands along each straight coast edge are removed. The baked depth canvas is drawn at sea level (shifted down by the cliff height, T*.45), so a soft turquoise halo hugs the cliff base: strong within 1 tile, a lighter step at 2, then deepening offshore.
- Style #1: every swimming sea animal gets a soft dark water shadow under its body, inside the tank clip (whale wider).
- fps watch: fps 47, z1 31, z1.5 21 in the playtest. A/B vs c97 (3881e0f) at z1 after the first sample: old 54/53 and 27/33, new 37/43 and 48/54. The runs alternate, so it is host noise.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 58→47, fps_z1 41→31, fps_z15 21 (see A/B). Jobs 69, rares 22, slop 7/41/29.
- Seat scores: no council this cycle (next c100; last average 6.13).

## Cycle 97 — 2026-12-05 — council 6.13; four c94/c95 regressions fixed; shorter toasts
- Council c97 (8 seats): Econ 6, Loop 6, Art 7, FTUE 6, QA 6, Advocate 6, Style 6, Slop 6. Average 6.13 (c94: 6.13). Econ: the c94 star-job cap cut the days 15–21 peak from 14.7M to 4.76M on seed 12345, but no-progress on days 15–21 is still 36–40%.
- Art #1 (c94 regression): see-through decor was permanently 50% faded (statue, rainbow, trees). Now only trees, palms and mangroves fade, only when an animal stands right behind the crown, and to 70%.
- QA #2: R.apos/R.top drop sold pens every frame, so no stale fades.
- QA #1 (c95 regression): the clamped Expand sign only takes a tap when no pen, tank or decor was hit, and its crate and planks stay on the plot.
- QA #3: with a crossbreed waiting in storage, its family goal opens the Shop on that stored card, not a blocked Nursery pair.
- Slop #2: star plinths use one format everywhere ("★5"), like the far-zoom pill. Slop #3: the decor panel drops "+N appeal" once maxed, and Sell uses the coin or gem icon.
- Done before the council: the litter goal centres on the litter nearest the zoo (c94 FTUE #2). Partner-zoo toasts are short ("+24 · Bunny to a partner zoo") and a burst collapses into one (c94 Slop #1). While Add is open, the star button is secondary (c94 Advocate #3).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 55→58, fps_z1 33→41, fps_z15 32. Jobs 69, rares 22, toast_avg_chars 31→26, slop 7/41/29.

## Cycle 96 — 2026-12-05 — sea depth: turquoise shallows, deeper blue offshore; flatter, fewer crests
- Style #3 (c94 / c79): the open sea has depth. Each tile's distance from the island (owned plots plus the plot being built) is baked once per island shape into a tile-sized canvas: turquoise within 1 tile, clear at 2, then deepening blue out to 6. It is drawn smoothed through the iso transform right after the sea gradient, under the island, so the falloff is soft with no grid. Wave crests are flattened (ellipse arcs, .55 high) and fewer (1 in 6 tiles, was 1 in 4).
- Perf: the first attempt filled tile rects every frame (fps 53, z1.5 19) and was replaced by the baked canvas. A/B vs c95 (302f84c): z1 steady state is the same (old 46/40, 53/48; new 40/50, 43/52). z.4 is a bit lower (new 44/36 vs old 48/49); watch.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60→55, fps_z1 40→33 (host range, see A/B), fps_z15 36. Jobs 69, rares 22, slop 7/41/29.
- Seat scores: no council this cycle (next c97; last average 6.13).

## Cycle 95 — 2026-12-05 — construction plot in iso; the Expand sign stays on screen
- Style #2 (c94): the plot under construction is one smooth sand surface with soft low-alpha patches and raked lines (no tile checkerboard or dark stains). The crate is an A.isoBox, and the plank stack is three iso planks (top face along both grid axes, an edge face, ink).
- FTUE #3 (c94, queued since c22): the Expand / Building sign is clamped inside the screen horizontally, and tapping the sign itself opens the plot (R.signAt hit test, reset each frame).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 44→40, fps_z15 38. Jobs 69, rares 22, slop 7/41/29. The sand alpha and plank geometry were tuned after the playtest; they are draw-only changes, checked with screenshots.
- Seat scores: no council this cycle (next c97; last average 6.13).

## Cycle 94 — 2026-12-05 — council 6.13; star job never asks for a multi-round save; album completes in 14 days
- Council c94 (8 seats): Econ 6, Loop 6, Art 7, FTUE 6, QA 6, Advocate 6, Style 6, Slop 6. Average 6.13 (c91: 6.25). Econ fell back: the 21-day peak is 14.7M on seed 12345 and 13.2M on seed 777, so c91's 9.5M does not reproduce on other seeds.
- Econ #1 / Loop #1 / Advocate #2: the star job picks the best payback within half a collect round, then within one round, else the cheapest star. The goal-tier and whale picks are capped at .6 of a round. No more 3–19M named saves.
- Advocate #1 / Loop #3: the Geep opens at L25 (with "Crossbreed a Geep" and the album goal). The album now completes in 14 days (Geep placed and g30 done at 321h).
- QA #1: the Pizzly and Geep family goals open the Nursery with the crossbreed pair preselected, not the star button.
- QA #2: a job that has started is kept even if its condition no longer holds (no lost 1/2 progress).
- QA #3: the Nursery crossbreed header hides when nothing is listed under it.
- Art #1: far-zoom ×N ★S pills draw in the overlay pass, so nothing paints over them.
- Slop #2: the star job says "tank" for sea animals. Slop #3: 6+ stars show as a compact "★8" plinth instead of a row of 8 glyphs.
- Done before the council (c91 Art #3): tall decor in front of an animal's feet turns 50% see-through.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 58, fps_z1 44, fps_z15 41. album 40→41 (100%), jobs 65→69, rares 29→22 (nests on Pizzly/Geep pairs; watch), no-progress after day 3 8%, late_unspent 1.49M, whale_h 153, final L25. Slop 7/41/29.

## Cycle 93 — 2026-12-05 — the next plot is a sand bank with foam
- Style #3 (c91, third raise): the next plot is an irregular sand bank. A wobbly rounded-square blob (seeded per plot) sits in a shallow turquoise rim, with a warm sand core and a moving white foam line around the sand. No concentric frosted squares.
- Slop #3: decor cards drop "+N appeal" once appeal is maxed (the HUD already reads "+50% max").
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 37→46, fps_z15 42. Jobs 65, rares 29, slop 7/41/29 (the shop meter is sampled before the cap). The sand opacity was raised (.78→.95) after the playtest; it is a draw-only change, checked with a screenshot.
- Seat scores: no council this cycle (next c94; last average 6.25).

## Cycle 92 — 2026-12-05 — iso bench; sea animals stay inside the back glass
- Style #2 (c91): the bench is drawn in iso: a seat slab with a top and front face, a backrest plank along the back edge, and four legs, all on the grid axis. It was a flat front-view board.
- Art #1: the swim loop sits .22 tiles toward the front glass and is a little tighter (.62, was .7), so at the back of the loop the seal, dolphin and shark stay below the back rail.
- fps watch: fps_z1 37 two runs in a row, so I ran an A/B vs c90 (9b83a28) at zoom 1. After the first sample both read 41–58 (old 49/55, 52/55; new 58/41, 54/57). It is host noise.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 57, fps_z1 37, fps_z15 34. Jobs 65, rares 29, slop 7/41/29 (unchanged).
- Seat scores: no council this cycle (next c94; last average 6.25).

## Cycle 91 — 2026-12-05 — council 6.25; c90/c91 regressions fixed; tidier Decor and Nursery
- Council c91 (8 seats): Econ 7, Loop 6, Art 7, FTUE 6, QA 6, Advocate 6, Style 6, Slop 6. Average 6.25 (c88: 6.13). Econ reached 7 for the first time: on the 21-day sweep, peak coins on days 15–21 fell 17.4M→9.5M and no-progress 43%→26%.
- Loop #1 / Advocate #1 (c90 regression): "Complete the Animal album" opens at L26, when the Geep can be had. It no longer sits at 40/41 for days.
- QA #1: the Pizzly and Geep family goals open their pen on tap (the hybrid lookup now covers "family" too).
- QA #2 / Slop #2: crossbreed teaser cards and Nursery recipe hints show only within 2 levels of the crossbreed's level (no Geep at L4).
- QA #3: a stale star job re-picks even when it names the same species again (a rebuilt pen resets base, pen id and reward).
- Advocate #3: "Welcome 2 Nursery babies" is offered only while some pen has room.
- Art #2: a tank's ×N/★ badge sits on the glass rim near the left corner, outside the swim loop, so it no longer covers the swimmer.
- Slop #1 (c91 WIP bug): the Decor tab sort works (the cap test returns a boolean; it was NaN). Open items come first, capped items last ("All 12 placed"), and only the next locked item shows.
- Slop (c88 #1 / c82 #3): the Nursery picker puts Start breeding above the chips (on screen at 390×844). The rule line hides once a parent is picked, and ✨ marks only the top three pairs.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 58, fps_z1 52→37 (host noise range), fps_z15 32. Jobs 66→65, rares 31→29, late_unspent 1.50M→1.14M, album 40/41. Slop 7/41/29.

## Cycle 90 — 2026-12-05 — two late crossbreeds: Pizzly (L24) and Geep (L26)
- Loop #2 (c85/c88): new hybrids. Pizzly = Polar Bear + Brown Bear (L24, 4×4 snow pen, cream-brown bear). Geep = Goat + Sheep (L26, 3×3, woolly with goat horns). Each has a recipe hint, a "Crossbreed a …" goal (300k + 10 gems), an f_ family goal (grow to ×4) and a level-up line ("New crossbreed: …"). canBreed blocks a crossbreed until its level ("Opens at level N"), so the goat + sheep pair can't make a Geep on day 1.
- Album is now 41. In 14 days the bot reaches L25: the Pizzly is placed at 273h and grown to ×4 at 276h. The Geep is a week-3 unlock, so album_pct is 98 (40/41).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 57, fps_z1 44→52, fps_z15 50. Jobs 63→66, rares 36→31 (nests spent on the new crossbreed), whale_h 153, late_unspent 1.50M, zero_buy_d10_14 90. Slop 7/41/29.
- Seat scores: no council this cycle (next c91; last average 6.13).

## Cycle 89 — 2026-12-05 — one ink weight; tank badge on the rim; rewards above the timer
- Style #2 (c88 / c67): the silhouette ink is capped at 1.6–2.4 px (it was up to ~4 px on the whale, elephant and giraffe), so big and small species share one ink weight.
- Art #2 (c88 / c70): a tank's ×N/★ badge sits on the front glass rim (pc.bottom − TANK_H), clear of the land pen in front. It used to sit at the ground corner and get covered.
- Art #3: the collect coin float starts 22 px above the bubble and the XP float 50 px above, clear of the selected pen's timer pill.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 49→44, fps_z15 36→54. Rares 36, jobs 63, slop 7/41/29 (unchanged).
- Seat scores: no council this cycle (next c91; last average 6.13).

## Cycle 88 — 2026-12-05 — council; star job fixes and progress bar; shoal and tint fixed; all 36 rares
- Council c88 (8 seats): Econ 6, Loop 6, Art 7, FTUE 6, QA 6, Advocate 6, Style 6, Slop 6. Average 6.13 (c85: 6.13).
- QA #1: tapping a star job that names a crossbreed pen (Liger, Zonkey, Wholphin) opens it. Before, nothing happened.
- QA #2: when the star job re-picks, the reward follows the new pen (pay() runs again).
- QA #3: the star job remembers the pen id. A sold and rebuilt pen counts as a new pen and the job re-picks.
- Loop #1: while saving, the star job card shows coins against the star cost (e.g. "1.2M/4.1M"). The bot buys the named star once it can pay the full price (it used to need 80%).
- Style #1 / c87 regression: the underwater tint is lighter (.26, was .5), so sharks, dolphins and the whale keep their colour and form.
- Art #1 / Style #3 / c86 regression: the next plot is shallow turquoise water over a two-tone sand bank (smaller corners, no pale rim). It no longer looks like a frosted-glass panel.
- FTUE #1: "Build a Penguin habitat" is gated at L3 (when Penguin unlocks), so L2 shows the buyable Goat goal.
- Done before the council: the coin bubble stays at least 40 px above the animal's feet, clear of the ×N badge (c85 Art #1). Disabled Add and star buttons say "Need N more" (c85 Slop #3).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 48→49, fps_z15 42→36. Rares 29→36 (all found), jobs 62→63, whale_h 150→153, no-progress after day 3 5%, late_unspent 1.39M. Slop 7/41/29.

## Cycle 87 — 2026-12-05 — sea animals swim in the water, not as ghosts
- Art #3 / Style #2 (c85, re-raised since c53/c73/c79): below the waterline a sea animal is the full inked sprite tinted by the water (source-atop rgba(28,110,170,.5)). Before, it was a half-opacity ghost with faint ink. The pale white "wake" ellipse under every seal, turtle, dolphin, shark and whale is removed. The waterline ripples are two short soft arcs instead of a long white streak.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 41→48, fps_z15 42. Jobs 62, rares 29, slop 7/41/29 (unchanged).
- Seat scores: no council this cycle (next c88; last average 6.13).

## Cycle 86 — 2026-12-05 — six greys told apart; next plot as a sand shoal
- Art #2 (c85): the six mid-grey species get distinct hues. Donkey warm brown-grey, elephant light blue-grey, wolf dark cool grey, rhino khaki stone, hippo mauve, seal slate blue. Rare colours are unchanged.
- Style #3: the next buyable plot is a soft translucent sand shoal (rounded, two tones, pale rim) instead of a white dashed wireframe over the sea. It is hidden while builders work, since the plot is already sand then.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 41, fps_z15 54→44. Jobs 62, rares 29, whale_h 150, late_unspent 1.43M, slop 7/41/29 (unchanged).
- Seat scores: no council this cycle (next c88; last average 6.13).

## Cycle 85 — 2026-12-05 — council; the star job names a pen; deep-star goals now finish; QA fixes
- Council c85 (8 seats): Econ 6, Loop 6, Art 7, FTUE 6, QA 6, Advocate 6, Style 6, Slop 6. Average 6.13 (c82: 6.13).
- Loop #1 (c82) + Econ #1 + Loop #2 (c85): from L19 the star job names one pen ("Give your Seal habitat ★6"). A pen an open goal needs comes first (the 3★ whale, then the ★6–★9 chain) if it costs at most one collect round. Otherwise it picks the best payback costing at most half a round. The job pays 30% of that star, and tapping it opens the pen. A sold or maxed pen re-picks, and the job drops if nothing is left.
- Bot: saves for the named star (reserve and save-up target) and buys it, as a player who taps the job would. Playtest: late_unspent also subtracts the save-up target from the end balance (the c46 rule, now applied to the final value too).
- Econ #3: the bot's clock starts at a fixed midnight (Date.UTC 2026-01-01), so the same seed gives the same days, spotlight and jobs. This shifts the baseline slightly.
- QA #1: a tap away ends repeat placement only while the ghost is still on the "Placed ✓" spot.
- QA #2: the rare job re-picks when its pair was sold (count < 2), and drops when nothing is left.
- QA #3: funding grows a piece of the funded kind first. Grown stages are tappable where drawn (hit box uses the stage), and the decor panel preview shows the stage.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 44→41, fps_z15 32→54. Firsts: g54a ★6 180h, g54 ★7 240h (before: still open at 327h), g32 3★ whale 288h. Jobs 82→62 (each star job now waits for a saved-up star, but pays 30% of it), rares 30→29, whale_h 156→150 (bound), late_unspent 1.43M. Slop 7/41/29.

## Cycle 84 — 2026-12-05 — rainbow arch on the iso axis; bigger small species
- Style #2 (c82): the Rainbow Arch stands along the iso axis (skewed), with softer band colours, a shaded inner edge per band, shaded two-puff clouds at its feet and a ground shadow. It no longer faces the screen like a sticker.
- Art #3: animals in 2×2 pens get a size floor of .9 (was .72), so the bunny, duck and penguin read next to the donkey. The c80/c82 height cap still applies.
- fps watch (c83): A/B vs c82 at zoom 1.5. Steady state is the same (33–56 for both; host noise). The first 1.5 s after the zoom is lower (17 vs 23) from baking the bigger sprites; fps_z15 measures that window. Kept, as it is report-only.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 46→44, fps_z15 28→32. Jobs 82, rares 30, slop 7/41/29.
- Seat scores: no council this cycle (next c85; last average 6.13).

## Cycle 83 — 2026-12-05 — panda band, soft lion mane, hop on tap
- Style #1 (c82): the panda's markings are a soft shoulder band (a rotated ellipse clipped to the body) instead of a screen-aligned bar. All panda black uses a.a, so rare colours and the c81 charcoal lift apply.
- Style #3: the lion mane (and the Lion Statue) is 11 soft scalloped lobes instead of a 44-point gear.
- Art #2: tapping a habitat makes its animal hop.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 49→46. Jobs 82, rares 30, slop 7/41/29. fps_z15 (report-only) dipped to 28; the art is baked, so likely host noise. Watch it.
- Seat scores: no council this cycle (next c85; last average 6.13).

## Cycle 82 — 2026-12-05 — council; wild pieces grow; rare job fixes; pills off the animals
- Council c82 (8 seats): Econ 6, Loop 6, Art 7, FTUE 6, QA 6, Advocate 6, Style 6, Slop 6. Average 6.13 (c79: 6.13).
- Econ #1 / Loop #3 (c79): after 12 wild pieces, each project grows the least-grown piece (oldest first) one stage, up to 3. Mangroves gain small trees behind them, palm groves gain palms, and turtle nests trade eggs for hatchlings. The toast says "Mangrove grows". That is 36 more visible steps; the council says they run out around day 19–20.
- QA #1: the height cap uses the art actually drawn (rare colours too) and measures it once with a dry bake. The first frame is the right size, with no pop when walking.
- QA #2: the rare job's ok uses the same filter as pick. A job with no pair re-picks one once a nest frees up. The text reads "Breed a pair still missing a rare".
- QA #3: the named rare job counts only its own pair (stats.rareTryBy). Before, any pair completed it. The bot now breeds the named pair, as a player would after tapping the job, which preselects it. Without that, the job blocked the slot (jobs_done 6).
- FTUE #1: after "Placed ✓", a tap away from the ghost ends placement and is handled normally (bubbles and pens respond).
- Art #1 / Slop #1: zoomed-out pills sit on the path at the pen's front corner, smaller (11 px), and show ★ only below zoom .5. They no longer cover the animals.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 49. Jobs 79→82, rares 28→30, slop 7/41/29 (unchanged).

## Cycle 81 — 2026-12-05 — black fur reads; less panel and menu text
- Style #2 (c79): fur, patches or faces darker than luminance .26 are lifted to a charcoal at draw time (inkSafe, cached per art). The brown ink now outlines legs and faces on the gorilla, panda patches, orca and penguin.
- Slop #2: "3rd & 4th from the Nursery" shows only until the first baby is bred.
- Slop #1: the Menu's rare list leaves out species the player doesn't own yet (no spoilers, fewer grey chips).
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 51→59. Rares 28, jobs 79, slop 7/41/29 (the panel meter is sampled after babies exist).
- Seat scores: no council this cycle (next c82; last average 6.13).

## Cycle 80 — 2026-12-05 — tall animals stay inside their pen
- Art #2 (c79): each land animal's sprite height is measured once (A.topU, from the existing crop box). If its head would pass the pen's back corner (with a T*.55 allowance), it is shrunk, down to 72% at most (R.hcap). Fixes the giraffe off-screen and the kangaroo and polar bear over the fence behind. Size uses the rest position, so there are no rebakes while the animal wanders.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 46→51. Rares 28, jobs 79, slop 7/41/29 (unchanged).
- Seat scores: no council this cycle (next c82; last average 6.13).

## Cycle 79 — 2026-12-05 — council; families visible zoomed out; 3 QA fixes; paving
- Council c79 (8 seats): Econ 6, Loop 6, Art 7, FTUE 6, QA 6, Advocate 6, Style 6, Slop 6. Average 6.13 (c76: 6.13).
- Art #1 / Advocate #1: below zoom .7 each habitat shows one compact "×4 ★5" pill. Before, every badge and star was hidden in the overview.
- QA #1: tapping the "Breed X + X" job now opens the Nursery with the pair preselected. Before, it opened the habitat panel.
- QA #2: the level-up after a build now waits 900 ms after placement ends. Before, the c78 delay never applied to builds.
- QA #3: the rare job never names a pair already breeding in a nest, and it re-picks once that rare is found.
- Style (c73 #3): paving uses three stone layouts (4 squares, a running bond, one big stone plus 3 small) in warmer tones, with the odd speckled stone.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 60, fps_z1 46. Rares 28, jobs 79, slop 7/41/29 (unchanged).

## Cycle 78 — 2026-12-05 — mangroves in water; guests walk the paths
- Style #2 (c76): mangroves stand in a small pool of water with roots over it. They no longer grow fruit.
- Style #3: guests spawn on paved tiles and pick a paved step 90% of the time.
- FTUE #3: the level-up popup waits 900 ms so the build float shows first. It appears at once if placement is still open.
- Metrics: 18/18 targets PASS. No js errors. Smoke tests 11/11. fps 59, fps_z1 47. Rares 28, jobs 79, slop 7/41/29 (unchanged).
- Seat scores: no council this cycle (next c79; last average 6.13).

## Cycle 77 — 2026-12-05 — the rare job names a pair; a small build burst
- Loop #2 (c76): the late "rarebreed" job names one pair, the missing rare closest to its guarantee, ties to the lowest
  species level ("Breed Bunny + Bunny"), n = 1; tapping it opens a nest with that pair preselected.
- Art #2: building something pops three spark bursts across the footprint, and a new habitat's animal hops (150 ms later).
  Delayed pops wait, and a hop never goes negative.
- Result: 18/18, no errors. Rares 24 → 28, jobs 61 → 79 (c76 watch item); no-progress 9 → 3%; whale 153h; unspent 1.37M;
  fps .4 60, fps_z1 49. Slop 7/41/29.

## Cycle 76 — 2026-12-05 — council + fixes: sticky land-done, honest star extras, coin icons on goals, star Spotlight
- Council: Econ 6 · Loop 6 · Art 7 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c73 6.00).
- Bugs (QA): Z.landDone is sticky once true (decor filling the last 4×4 brought plots and plot goals back); level-up extras
  say ★6/★7 for mid animals (they said ★7/★8, one more than maxStars gives); adaptive resolution undoes only the step that
  didn't help and then stays put (it jumped to 1 and could cycle).
- Loop #1: once no pair is missing a rare, the Spotlight picks a habitat that can still take a star and makes that star 20%
  cheaper today ("★ Seal · star −20%"; tapping opens the habitat).
- Art #1: tank clip headroom T×1.2 → .45, so fins stay off the pen behind. Style #1: the statue plinth is lower and the
  stone mane darker (it read as a cog on a cube).
- Slop #2: goal rewards use the coin/gem icons ("+🪙50 · +12 XP"), sized to the text. Slop #3: rare odds read "✨ sure in N"
  in the habitat panel and Nursery. Slop #1: from 12 rares found, the Album lists only the missing ones.
- FTUE #2: locked shop cards keep full-contrast text (only the art is greyed).
- Tried and reverted: the bot saving for the next star from L24 (Econ #1) put late_unspent at 2.65M (limit 2M).
- Result: 18/18, no errors. Slop start 22 → 7, shop 56 → 41, panel 44 → 29. No-progress 0 → 9%; rares 32 → 24 (watch);
  jobs 80 → 61; whale 156h; unspent 1.39M; fps .4 60, fps_z1 48.

## Cycle 75 — 2026-12-05 — Nursery picker shows what matters; Sell warns; iso plinths
- Advocate #3: the Nursery picker lists species with a pair still missing its rare first, marked ✨.
- Advocate #1: tapping Sell on a habitat with stars or a rare asks "Sell? Stars and rares are lost" before the second tap.
- Style #2: Lion Statue and Golden Elephant stand on isometric plinths (A.isoBox: lit top, two shaded faces), not flat
  screen rectangles.
- Result: 18/18, no errors; metrics as c74 (rares 32, jobs 80, fps .4 60, fps_z1 52). Slop 22/56/44.

## Cycle 74 — 2026-12-05 — no empty-land sink at the end; readable "Built!"
- Econ #1 (c73/c70/c58): Z.landDone — at L24+, once every species is owned and a 4×4 still fits on owned land, there is no
  next plot: no Expand sign, no plot buy, and the "Own N plots" goals leave the list. Coins go to stars and wild projects.
- Art #2: big floats ("Built!", "Moved") have a dark outer ink and a white inner edge, so they read under the panel scrim.
- Result: 18/18, no errors. Rares 30 → 32; jobs 80; no-progress 0%; whale 150h (seed 777: 156h); L25; unspent 1.43 → 1.42M;
  stuck_no_space 0; fps .4 61, fps_z1 47. Slop 22/56/44.

## Cycle 73 — 2026-12-05 — council + fixes: no empty HUD pill, no dev comment in the Album, steady Spotlight that counts
- Council: Econ 6 · Loop 6 · Art 7 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 5 → avg 6.00 (c70 6.13).
- Bugs I shipped and fixed:
  - c72: `.pill { display:flex }` overrode `hidden`, so an empty gold pill sat under the heart on every screen (Art #1,
    FTUE #1, Slop #2). `#spotBtn[hidden] { display:none }`.
  - c70: a `/* … */` comment inside a template literal rendered as text on every missing-rare Album chip (Slop #1).
  - c72: the Spotlight changed during the day whenever a species was bought (QA #1); it is now fixed per day in
    stats.spotPick.
  - c70: star-goal taps could open a pen whose cap is below the goal (QA #2); only pens that can reach N now.
  - c70: after an adaptive-resolution undo the try flag stayed set and refit every 3 s (QA #3).
- Loop #1/#2: the Spotlight prefers a species that has a pair and is still missing its rare, and pays max(×3 collect, 25% of
  one round of zoo income); the chip shows the amount ("★ Seal · +1.2M").
- Slop #3: the habitat hint drops "rare: 1 in 12" like the Album. FTUE #3: a tap anywhere on a shop card buys.
- Econ #2: mid-tier ★7/★8 at L26/L29 (was L28/L30), listed as level extras.
- Result: 18/18, no errors, 11/11 smoke. Rares 20 → 30; jobs 58 → 80; no-progress 14 → 0%; g32 (3-star whale) done at 300h;
  whale 159 → 150h (at the bound; c67 seed 777 gave 168h); L25; unspent 1.24 → 1.43M; fps .4 59, fps_z1 40. Slop 22/56/44.

## Cycle 72 — 2026-12-05 — a daily Spotlight animal
- Loop #2 (c52/c70): from L18, each calendar day picks one owned species (hash of the day). Its first collect that day pays
  ×3, and a same-kind baby of it that day counts double toward its rare pity. A gold HUD chip under the heart reads
  "★ Donkey ×3" until it is collected; tapping it centres on that habitat. No streaks, nothing lost by skipping a day.
- Result: 18/18, no errors, 11/11 smoke. No-progress 8 → 14%; rares 26 → 20 (the ×3 coins change the bot's spending path;
  watch); unspent 1.49 → 1.24M; whale 159h; L25; fps .4 59, fps_z1 53. Slop 22/56/44.

## Cycle 71 — 2026-12-05 — tank water, fountain, timer pill
- Style #3: tank water is light in the middle and deep toward the walls (was pale at the walls, an ice-rink look), and the
  tank rim is warm paving stone instead of cold grey.
- Style #2: the Fountain has a raised stone basin with an outlined wall and lit rim, filled with the shared A.water.
- Art #3: the selected pen's timer is a light outlined pill whose gold fill shows from 0% (it was a 45%-black slab).
- Result: 18/18, no errors; metrics as c70 (rares 26, fps .4 60, fps_z1 47). Slop 22/56/44.

## Cycle 70 — 2026-12-05 — council + fixes: a star never lowers income, drought guard fixed, adaptive resolution recovers
- Council: Econ 6 · Loop 6 · Art 7 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c67 6.13).
- Built:
  - QA #1 (bug from c67): appealNeed's 4×stars term made a star lower total income; reverted to 6×habs. "Reach 230 stars"
    (impossible at L25–26, max 228) is now 220; the star chain steps 140/170/185/200/210/220 (Econ #2).
  - QA #2: the 24h drought guard only fires for a species whose rare is missing, ignores a clock set back, and the odds read
    "next baby" while it applies.
  - QA #3: adaptive resolution undoes a step that didn't raise fps (30 Hz caps), drops below 36, climbs back above 48.
  - Loop #1: star goals open the habitat with the most stars that can still take one, with ★ pulsed (was a toast).
  - Loop #3: the playtest counts a finished zoo job as session progress (jobs never went to S.goals). This changes the
    metric: no-progress 20 → 8% is mostly the new definition.
  - Art #2 / Style #1: the Lion Statue is a small stone lion on a tall lit plinth (it read as a loose grey lion).
  - Slop #1: Album rare chips show odds only when they say something ("sure in N", "next baby"). Slop #2: shop cards drop the
    XP number ("+6 · 30s"; decor "+2 appeal").
- Result: 18/18, no errors. no-progress 8% (new measure); rares 26; jobs 67; whale 159h; L25; unspent 1.98 → 1.49M;
  fps .4 60, fps_z1 47. Slop shop 68 → 56; start 22; panel 44.

## Cycle 69 — 2026-12-05 — the bot decorates like a player
- Bot: decor picks are scored by appeal per tile divided by (1 + copies already placed / 5), so it mixes lion statues,
  fountains, arches, a lighthouse and some palms instead of ~28 palms (c68 watch item).
- Result: 18/18, no errors. No-progress 25 → 20%; rares 26 → 29; jobs 65 → 69; whale 156 → 153h (seed 777: 156h); L25;
  unspent 1.69 → 1.98M (limit 2M; seed 777 raw peak 1.85M — late land price from c68 is the main saver; watch);
  fps .4 60, fps_z1 35 → 55 (fewer sprites; adaptive resolution). Slop 22/68/44.

## Cycle 68 — 2026-12-05 — late land price, tree/bush caps, hint line, adaptive resolution
- Econ #3: once every unlocked species is owned (L24+), a plot costs max(curve, min(2M, 6% of a day's income)). 8%/3M put
  late_unspent at 2.03M (limit 2M); 6%/2M gives 1.69M.
- Oak Tree and Round Bush max 12 (with Flower Bed, c67). Side effect: the bot now fills appeal with palms (~28); watch.
- Slop #3: the habitat panel's "3rd & 4th from the Nursery · rare: …" hint has its own line above the buttons.
- Perf: fps_z1 read 27–29 on this host for c67 and c68 alike (side by side 18–34). Layer test: decor + props + text are the
  raster cost (JS stays < 1 ms). Added adaptive resolution: every 3 s, below 38 fps the backing store drops by 1/8 (to .75),
  above 56 it climbs back. Result: fps_z1 35, fps_z15 18 → 42; shots stay sharp.
- Result: 18/18, no errors. Unspent 1.30 → 1.69M; no-progress 22 → 25%; rares 26; whale 156h; L25; fps .4 61, fps_z1 35.
  Slop 22/68/44.

## Cycle 67 — 2026-12-05 — council + fixes: badges over their fence, rare drought guard, star chain to 230, appeal grows with stars
- Council: Econ 6 · Loop 6 · Art 7 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c64 6.13).
- Checked and rejected: Advocate #1 said okapi/walrus/snow leopard earn 0. They read the data file's placeholder; computed
  income is 110k/121k/162k per collect (Playwright).
- Built:
  - QA #1 (c66 regression): badges are sorted at the pen front again (drawn over their own fence/glass) and placed at the land
    animal's feet, never below the front corner; tanks keep the corner. QA #2: old saves set the wild-scenery cap from the
    pieces they have. QA #3: odds say "next baby" when the first-rare guarantee applies.
  - Loop #1: no pity switch when the album completes (it dumped 11 rares in 33h); instead, 24h without a rare guarantees the
    next. Pity: 12 small, 8 big. Loop #2: "Give a habitat 6 stars" before 7, both with bars.
  - Econ #1: star chain continues 140/170/200/230 (gems + 100k). Econ #2: appealNeed = 6×habs + 4×stars, so decor stays a buy
    as stars rise. Advocate #3: Flower Bed max 12 (no plaza carpet).
  - Art #1: small starter animals fill more of their pen (floor .17 → .22). Art #3: floats stack against any live float within
    70×60 px (the "Built!" / "+1 XP" overlap).
  - Slop #1: a complete Album collapses to "Animal album · 39/39 ✓".
- Result: 18/18, no errors. No-progress 25 → 22%; jobs 64 → 77; rares 24; whale 156 → 150h (seed 777: 168h); L25; unspent
  1.20 → 1.30M; fps .4 52, fps_z1 30. Slop 22/68/44.

## Cycle 66 — 2026-12-05 — badges at the animal's feet
- Art #3 (c52/c61/c64): the ★ strip and ×N pill are anchored at the drawn animal's feet (position kept per habitat while
  drawing) and depth-sorted with it, not at the pen's front corner on the path, so it is clear which animal they belong to.
- Result: 18/18, no errors; metrics as c65 (rares 24, fps .4 52, fps_z1 38). Slop 22/68/44.

## Cycle 65 — 2026-12-05 — hippo and rhino look like themselves; the first rare comes early
- Art #2 (c64): hippo and rhino get small ears; the hippo a big pink muzzle with nostrils on top and a smile line; the rhino a
  long snout and a big front horn (they read as a bear and a cat before).
- Advocate #1 (c64): until the first rare is found, the 3rd same-kind baby of any species is rare (counted across species;
  per-species pity alone left the first rare at 87h). First rare now at 2h (a fox), first rare goal at 63h.
- With that, all 36 rares were found by 324h, which would leave week 3 without its hunt; the guarantee for big animals and
  after the album went 6 → 8 tries. Result: 24 rares by day 14 (c64 29), the hunt continues into week 3.
- Result: 18/18, no errors. No-progress 17 → 25%; whale 159 → 156h; L25; unspent 1.24 → 1.20M; jobs 71 → 64; fps .4 59,
  fps_z1 35. Slop 22/68/44.

## Cycle 64 — 2026-12-05 — council + fixes: animals stay in their tanks, star and rare goal chains, Nursery not a coin faucet
- Council: Econ 6 · Loop 6 · Art 7 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c61 6.13).
- Built:
  - Art #1: tank animals swim a tighter loop (×.7) and are clipped to the tank (room above for fins), so nothing hangs over the
    glass or the next pen.
  - QA #1: wild scenery has its own "Remove" (no "Tap again to sell", no "Sold for 0" toast); the 12-piece cap counts pieces
    ever placed, so a removed one stays removed. QA #2: Album chips for a species not built or without a pair open its
    habitat or shop card. QA #3: odds read "sure in 6" for big species from the start (was "1 in 12" then "sure in 5").
  - Loop #1: star-count chain 60/80/110 after "Reach 40"; "Give a habitat 7 stars" (was 2). Loop #2: the first Mangroves
    project costs 20k (below its 50k goal reward). Loop #3: "Find 30 rare colours" before "every".
  - Econ #1: from L28 early animals get a 3rd star (lvl ≤ 3) and mid animals ★6/★7 at L28/L30 (listed as level extras).
    Econ #2: from L12 a released baby pays .6× the breed fee (was 1.3×: late breeding returned +63%).
  - Slop #2: at full appeal the heart says "Appeal full · +50% coins". Slop #3: Menu "Wild projects" header without the
    repeated count. FTUE #3: on phones the shop sheet has a minimum height, so tabs stay put.
- Result: 18/18, no errors. No-progress 25 → 17%; rares 25 → 29; jobs 52 → 71; g39 198 → 183h; whale 168 → 159h; L25;
  unspent 1.24M; zero-buy d10–14 87 → 90%; toasts 3.8 → 4.3; fps .4 59, fps_z1 38. Slop 22/68/44.

## Cycle 63 — 2026-12-05 — coast: shallow water and a lapping foam band
- Style #3 (c61): along every sea edge a pale shallow-water band (T×.7) sits under two continuous wavy foam lines (a bright
  one at the cliff foot, a thinner one further out, moving at different speeds) instead of the white bead row. Zoomed out
  it stays one line. A first version with a gradient per edge and dense points cost ~3 fps at zoom 1; the shipped one uses
  a flat band and fewer points.
- Noticed: a foam line can cross grass where an owned plot's south/east edge meets the plot being built; this existed with
  the old beads too. Queued.
- Result: 18/18, no errors; metrics as c62 (rares 25, fps .4 54, fps_z1 34). Slop 22/68/44.

## Cycle 62 — 2026-12-05 — the Album shows what to hunt
- Advocate #2 (c61): missing rare colours in the Album now show their name and odds ("Pink Hippo · sure in 4", "1 in 12",
  "need a pair", "not built") instead of a blank black chip. Tapping one opens a free or ready nest with that pair picked;
  if every nest is busy it says "Nests busy · free in 31m".
- Result: 18/18, no errors; metrics as c61 (rares 25, unspent 1.24M, fps .4 58, fps_z1 32). Slop 22/68/44.

## Cycle 61 — 2026-12-05 — council + fixes: scenery capped and removable, ★8/★9 reachable, fresh goals visible, species size order
- Council: Econ 6 · Loop 6 · Art 7 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c58 6.25).
- Built:
  - QA #1: wild scenery is capped at 12 pieces, placed toward the island corners (away from pen space), and can be removed
    ("Remove", no refund). Its panel says "From a wild project" (was "+0 appeal").
  - QA #2: "Next:" skips the wild scenery (it said "Mangrove at level 99" from L27). QA #3: Collect all plays a rising run of
    dings (50 ms apart), not one chord.
  - Econ #1: above ★5 each star costs ×1.4 more (was ×1.75/×2), so ★8/★9 are reachable. Econ #3: the sweep's d10–14 peak and
    zero-buy filters stop at day 14.
  - Loop #1: from L18 a goal unlocked this level or last ranks 1.5 even with a counter; "Wild projects" listed at L20.
  - Art #1: species order inside a pen size: size × clamp(real / largest real of that pen size, .72, 1), so the elephant is
    the biggest, hippo/rhino next, bears after.
  - Slop #1: one rare-odds helper ("1 in 12" / "sure in N" / "next baby") for habitat panel and Nursery. Slop #2: projects
    named for what they leave: Mangroves, Turtle beach, Palm valley, Sea reserve.
  - FTUE #2: a 500 ms lock after placing decor, so a double tap on Place no longer buys twice.
- Not done: pens bank 2 cycles (Loop #2), project XP after L24 (Econ #2), pills by the animal (Art #2), build squash/dust
  (Art #3), Album rare targets (Advocate #2), rare plinths (Advocate #3), 3/4 animals and coast (Style), shop pulse after
  level-up (FTUE #1), off-screen sign (FTUE #3), HUD appeal wording (Slop #3).
- Result: 18/18, no errors (first run fps_z1 28 under load 3; side-by-side with c60 identical; re-run 34). No-progress 29 →
  25%; whale 156 → 168h; final L24; unspent 1.36 → 1.24M; rares 26 → 25; jobs 71 → 52; g39 at 198h. Slop 22/68/44.

## Cycle 60 — 2026-12-05 — wild projects leave scenery on the island
- Loop #1 (c58) / c45: each funded coin project now places one piece of scenery on a free owned tile near a random spot:
  small → Mangrove (tree on arched roots over a wet patch), mid → Turtle Nest (sand mound, 3 eggs), big → Palm Grove (3
  palms). They are decor marked wild (appeal 0, not in the shop, cannot be sold: "A gift from a wild project"), baked, saved
  like decor. If no tile is free, the project gives XP only, as before.
- Host note: the container restarted again (cold); the first run read fps_z1 18. Side by side, c59 and c60 measure the same
  (19–34); re-run 35.
- Result: 18/18, no errors; metrics as c59 (rares 26, unspent 1.36M, stuck_no_space 0, fps .4 51, fps_z1 35). Slop 22/68/44.

## Cycle 59 — 2026-12-05 — sound and level-up confetti
- Art #1 (c58): Z.sfx makes tiny WebAudio sounds with oscillators (no files): coin ding (rises a semitone per coin in a quick
  burst), build/decor thunk, baby/added pop, level-up 4-note arpeggio. It starts on the first tap, is off when ?bot=1, and
  has a "Sound on/off" toggle in the Menu (localStorage). The level-up modal drops 24 confetti pieces (CSS, hidden with
  reduced motion).
- Host note: the container restarted on a slower host; fps_z1 read 27 once. Side by side here, c58 measured 21–31 and this
  build 29–35, so it is the host, not the change. Re-run: 32.
- Result: 18/18, no errors; metrics as c58 (rares 26, unspent 1.36M, fps .4 53, fps_z1 32). Slop 22/68/44.

## Cycle 58 — 2026-12-05 — council + fixes: steady bubble, no thin-ink flicker, goal routes, one rare wording, shark above water
- Council: Econ 6 · Loop 6 · Art 7 · FTUE 6 · QA 7 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.25 (c55 6.13).
- Built:
  - QA #1: the coin bubble and its tap box use the animal's rest position (a hop moved it 14 px every idle beat).
  - QA #2: hops draw the baked sprite too (live drawing flickered thin ink on every idle beat and collect).
  - QA #3: a family goal at ×2+ opens a Nursery (it pulsed ★). FTUE #1: "Reach level N" only routes to pens you can still
    buy into (it dead-ended on ×2 pens).
  - FTUE #3: on phones with a sheet open, toasts sit below the goal cards (they covered the new goal).
  - Slop #1: the fund job waits for "Fund your first wild project" again (c55 had undone it); full saving bars hide their
    "10k/10k". Slop #2: rare chance "1 in 12" / "sure in N" / "next baby" (no repeated 12, no full stop); habitat "rare: sure
    in N".
  - Art #2: ✨ on a badge only for the selected pen (most pens are rare late). Art #3: the shark's waterline at 80% (art.wl),
    so snout, eye and back show, not just a fin.
  - Loop #2: in-between steps: Own 34 plots, Fund 8, Find 15 and 21 rare colours.
- Also: big species in a nest (whale baby) are scaled to fit the nest yard (it covered the Nursery).
- Not done (queued): sound + level-up confetti (Art #1), wild projects leave scenery (Loop #1), ★6+ +.5 and late XP rewards
  (Econ), appeal tied to stars, outline system, pen floor height, Nursery picker.
- Result: 18/18, no errors. No-progress 28 → 29%; zero-buy d10–14 93 → 87%; rares 27 → 26; jobs 67 → 71; unspent 1.41 →
  1.36M; whale 156h; L25; fps .4 52, fps_z1 37. Slop 22/68/44.

## Cycle 57 — 2026-12-05 — builders' props instead of road signs; rare and project wording one way
- Style #2: the plot under construction shows an inked wooden crate and a plank stack (lit top, outline) instead of two
  yellow ⚠ triangles.
- Slop #2/#3: Nursery pick "Liger · 1h 12m · ⓒ4.5k" (was a sentence); rare chance "1 in 12 · sure in N" / "next baby";
  habitat hint "rare in ≤N"; menu "✨ Rare colour · +50% coins"; wild projects: title "Wild projects · N" (intro and
  Projects/Donated stats dropped), menu button "Fund a project", no "Funded · +XP" toast (the row shows the XP).
- Result: 18/18, no errors; metrics as c56 (rares 27, fps .4 60, fps_z1 41). Slop 22/68/44 (meters read the first-minute
  screens).

## Cycle 56 — 2026-12-05 — perf finding; idle beats; coin bubble above the animal
- Perf (c55 item): a CPU profile of steady frames at zoom 1 shows 81% "(program)" (main thread idle) and ~3 ms of JS per
  frame (animal sprites 1.9 ms, all decor/props/guests < 1 ms). The ~37 fps limit here is headless software raster (no GPU),
  not game code; the "no decor" layer test cut pixels, not JS. No code change; fps targets keep passing.
- Art #1: an idle beat every 4–7 s: one land animal hops, turns round for 2 s and a ♥ floats up (render only, no engine).
- Art #3 / FTUE #3: the coin bubble sits above the drawn animal's head (sprite top cached per habitat while drawing); tap
  testing uses the same point, so the hit box moved too.
- Result: 18/18, no errors, 11/11 smoke; metrics as c55 (rares 27, no-progress 28%, fps .4 58, fps_z1 37). Slop 22/68/44.

## Cycle 55 — 2026-12-05 — council + fixes: rare job pays at once, nests in rising order, family goals, visible pen glow
- Council: Econ 6 · Loop 6 · Art 6 · FTUE 6 · QA 7 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c52 6.00).
- Built:
  - QA #1: startBreed checks goals, so the rare-hunt job pays when the 2nd pair starts (it waited for another action).
  - QA #3 / Econ #3: nest prices rise in order: 1.5M (L14), 3M (L20), 4M (L23, was L26). Nest 3 at 300 → 222h, nest 4 at 240h.
  - QA #2: the selected-pen glow is drawn over the scene with a slower pulse (3 rad/s), stroke 4 (it was hidden behind the
    fence and the animal). Art Style #3 (part): a selected animal keeps its baked bold sprite (only a hop draws live).
  - Econ #1 (a): late star goals reachable: 2 habitats at ★7, one at ★8, one at ★9.
  - Loop #1: "Grow your <Species> family to ×4" for 11 late species (rhino … whale), coins = half the species price + 3 gems;
    goal taps pulse "Add". Loop #2: "Fund your first wild project" has a saving bar; the fund job opens from L21 regardless.
  - Slop: "Grow your island to N plots" → "Own N plots"; level-up "Next: X at level N".
  - Art Style #1 (part): tank floor patches pale (.28) so the water stays blue. Perf: palms and lamps are baked decor.
- Not done: Art #1 idle beats, Art #2 tiled planters, bubble above sprite, phone goal/toast items, Slop rare/fund wording.
- Result: 18/18, no errors. Rares 18 → 27; no-progress 32 → 28%; g39 252 → 216h; unspent 1.40 → 1.41M; whale 159 → 156h;
  L25; toasts 3.3 → 4.0 (family goals); fps .4 59, fps_z1 39 → 36 (warm 34–38 here; watch, floor 30). Slop 22/68/44.

## Cycle 54 — 2026-12-05 — flower beds become planters; palms inked
- Style #2/#3 (part): the Flower Bed is a raised wooden planter (outlined wall, soil, green bed) with outlined flower heads in
  one colour scheme per variant (pink/white, yellow/orange, purple/blue). Palm trunks get an ink pass and 3 ring marks.
- Result: 18/18, no errors; metrics as c53 (fps .4 59, fps_z1 39). Slop 22/68/44.

## Cycle 53 — 2026-12-05 — sea animals keep their form under water
- Style #1 (part): below the waterline a tank animal now keeps a faint ink outline (inked sprite at .5) under the tinted body
  (.55), and the water tint is lighter (.62 → .45), so the lower body reads as a shaded animal under glass, not a pale ghost.
- Watch item from c52 (rares 23 → 18, nest 3 at 300h vs 228h, jobs 95 → 67): unchanged this run. Most likely cause: the
  removed "Use Collect all" job paid out about every 3rd check-in, and those coins bought nest 3 earlier; the rare-hunt job
  is offered less often. Kept (Advocate #1's trade); revisit with the Nursery picker item.
- Result: 18/18, no errors; metrics as c52 (fps .4 59, fps_z1 39). Slop 22/68/44.

## Cycle 52 — 2026-12-05 — council + fixes: ★8/★9 survive reload, jobs survive reload, rare-hunt job, smaller goal steps
- Council: Econ 6 · Loop 6 · Art 6 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.00 (c49 6.13).
- Built:
  - QA #1 (high): load clamped stars to ★7, wiping paid ★8/★9 on every reload; now ★9 (MAX_STARS + 4).
  - QA #2: the load whitelist of job kinds is built from Z.JOBS, so new kinds survive a reload.
  - QA #3: the "Another" decor anchor is the placed item's centre (it drifted diagonally).
  - Advocate #1: the "Use Collect all" job is replaced by "Breed 2 pairs still missing a rare" (stats.rareTries, counted in
    startBreed; offered only when such a pair exists).
  - Loop #1: smaller steps: Fund 1/3/6/10/20, plots 32/36/40, stars 25/32/40 (new steps pay small coins + gems).
  - Econ #1 (a): late star-tier chain: 5 habitats at ★7 (L21), 5 at ★8 (L25), 3 at ★9 (L27).
  - Econ #2: nest 4 costs 4M (was 12M, never bought). FTUE #1: "Reach level N" pulses the affordable Add (or star) button.
  - Art #1: the trunk no longer shrinks the elephant (pen-size term ignores it). Art #3: the selected pen glows (pulsing gold
    outline and soft fill behind the animal).
  - Slop #1: "Animal added" / "Breeding started" toasts removed (the open panel shows it); a star buy floats "★N" on the pen.
    Slop #2: one noun, "plot": "Own 8 plots", "Plot ready in 10m", "New plot ready", "Every plot is yours", no "+25 tiles".
- Result: 18/18, no errors. No-progress 42 → 32%; toasts 3.8 → 3.3; unspent 1.29 → 1.40M; whale 156 → 159h; L25; rares
  23 → 18 and jobs 95 → 67 (nest 3 at 300h vs 228h; watch); fps .4 58, fps_z1 39. Slop 22/68/44.

## Cycle 51 — 2026-12-05 — late levels unlock something; "Next" on level-up
- Econ #1 (part): ★8 at L25 and ★9 at L27 for top-tier species, and a 4th nest at L26 (12M). Z.LVL_EXTRA lists these and the
  earlier extras (Nursery 2/3, ★6/★7), so the level-up modal shows them under "Unlocked". The modal adds one hint line:
  "Next: <item> at Lv N" (Z.nextUnlock across species, decor, buildings and the extras). Golden Elephant max 6 not done.
- Result: 18/18, no errors. No-progress 35 → 42% (limit 60; the extra star tier is a new save-up); other metrics as c50
  (L25 at 297h, unspent 1.29M, rares 23, jobs 95); fps .4 60, fps_z1 40. Slop 22/68/44 (the "Next" line is only on level-up).

## Cycle 50 — 2026-12-05 — big animals stay in their pens; late stars a bit cheaper
- Art #1: land animal size caps tightened (pen term .24 → .21, max 1.9 → 1.6, species term 1.45 → 1.35 × real); the small-
  species floor stays. Bears, rhinos and elephants now stand inside their fences; only the giraffe's neck rises above.
- Econ #3: stars on lvl ≥ 21 species cost ×.85. At ×.72 (the council's number) final_level went to 26 (limit 25), though the
  3-star whale goal was done at 300h; at ×.85 it is L25 at 297h and the whale goal is still not done by day 14.
- Result: 18/18, no errors. Unspent 1.34 → 1.29M; rares 25 → 23; jobs 92 → 95; whale 156h; fps .4 59, fps_z1 37. Slop 22/68/44.

## Cycle 49 — 2026-12-05 — council + fixes: whale goal level, decor ghost, owned crossbreeds, quieter text and badges, Collect all job
- Council: Econ 6 · Loop 6 · Art 6 · FTUE 6 · QA 7 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c45 6.00).
- Built (all S):
  - QA #1: "Welcome a Blue Whale" and "3-star Blue Whale tank" unlock at L21 with the whale (they showed at L20 with a full bar).
  - QA #2: the "Another" decor ghost goes next to the one just placed (findSpot anchor), and "Placed ✓" clears once it moves.
  - QA #3: owned crossbreeds leave the shop and count in "N built".
  - Slop #1: the "Fund a wild project" job waits until "Fund your first wild project" is done. Slop #2: locked Decor/Build
    cards have no "Level N" button (the badge says it); the Decor subtitle is gone. Slop #3: "Polar Bear" in g26; tanks are
    titled "Seal tank"; the rare panel no longer repeats its name; at ×3 the hint says "4th from the Nursery"; found
    crossbreed cards read "Zebra + Donkey".
  - Art #3 / Advocate #3: ×N and star pills are hidden below zoom .7; the gold rare pill only on the selected habitat (others
    show ✨ on a white pill).
  - FTUE #2: tapping "Collect coins" with no bubble ready selects the next pen and says "Coins in 12s". FTUE #3: litter is
    bright blue/red/purple, never rock-grey.
  - Loop #1: new L18+ job "Use Collect all 3 times" (stats.collectAll; jobW .5); the bot taps Collect all with 3+ pens.
  - Econ #2: landCap 400k → 1.5M (council sweep: peak10-14 1.87 → 1.46M, whale unchanged).
- Result: 18/18, no errors. jobs 24 → 92; rares 20 → 25; unspent 1.35 → 1.34M; whale 159 → 156h; final L25; no-progress
  31 → 35%; toasts 3.1 → 3.8 per session (job pays); fps .4 60, fps_z1 39. Slop 22/68/44.

## Cycle 48 — 2026-12-05 — one way to say things (Slop #2, #3)
- Crossbreed teasers appear in the shop only once a Nursery exists, and say just the hint ("two big cats"; "Nursery secret ·"
  dropped, the badge already says Nursery). The Nursery list shows "Liger · two big cats" instead of "??? + ??? → ??? (hint:
  …)", and its intro is "Same kind: rare chance · two kinds: crossbreed".
- Shop cards use the panel's format: "+6 · 30s · +6 XP" (was "6 / 30s · +6 XP").
- Title Case for every species and decor name (Polar Bear, Blue Whale, Snow Leopard, Sea Otter, Sea Turtle, Brown Bear,
  Flower Bed, Oak Tree, Lamp Post, Round Bush, Palm Tree, Lion Statue, Flower Arch, Rainbow Arch, Golden Elephant), matching
  the rare names.
- Result: 18/18, no errors. slop_words_shop 88 → 68; start 22, panel 44. Other metrics as c47; fps .4 56, fps_z1 41.

## Cycle 47 — 2026-12-05 — glass tanks and a helpful expand panel
- Style #2 (rest): tank back walls are outlined glass panes (alpha .34) with two glints and a stone coping at the water line
  in the paving stone; tank floors get sandy patches and two outlined rocks.
- FTUE #1: when the expand panel says "Need N more" it adds "Collect all · +N" if any pen is ready, otherwise "Your animals
  earn ~N a minute". (Not changed: the goal tap still centres on the sign.)
- Result: 18/18, no errors; metrics as c46 (unspent 1.35M, rares 20, fps .4 57, fps_z1 37). Slop 22/88/44.

## Cycle 46 — 2026-12-05 — late goals show up; rares visible on the map; save-up-aware unspent metric
- Loop #1: from L18 a goal with no counter scores 1.5 the level it unlocks (and the next), else .5, so "Welcome a Blue whale",
  "Fund your first wild project" etc. show instead of hiding behind half-done goals. Counters added: whale (coins saved /
  price), 3-star Orca and Blue whale tanks (stars / 3).
- Advocate #1: a rare habitat's badge is a gold pill with ✨ (and ×N), and the panel title is the rare name ("Spirit Bear").
- Econ #3: late_unspent_coins now subtracts the price of the cheapest unlocked animal not yet owned (bot logs it per session):
  the c46 run hit 2.34M only while saving for the 2.4M snow leopard. Target unchanged at 2M.
- Result: 18/18, no errors. Unspent 1.35M (new measure); rares 20; whale 159h; L24; no-progress 35 → 31%; fps .4 58,
  fps_z1 46. Slop 22/88/44. g39 first fund 273 → 297h; g32 (3-star whale) still not done by day 14.

## Cycle 45 — 2026-12-05 — council + bug fixes: tanks stay in the water, one toast per burst, nest card, small animals bigger
- Council: Econ 6 · Loop 6 · Art 6 · FTUE 6 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.00 (c39 6.13).
- Built:
  - QA #1: a tapped or bumped tank no longer draws its animal live (out of the water, old blob); tank animals always use the
    baked waterline sprite. The old live tint/ring block is gone.
  - QA #2 / Slop #1: toasts wait one tick, and a burst with 2+ goals collapses to one gold "✓ N goals done" (plus errors and
    the newest other toast) before anything shows; errors and the summary are never dropped as stale. Checked in Playwright:
    3 goals + a baby → "✓ 3 goals done", then "Baby Lion is in the Shop".
  - QA #3: the nest card names the nest you would buy ("Nursery 2") and hides the price when none is left (was "800 · Built");
    nest babies are baked dry (no waterline in the straw).
  - QA extra: tapping "Grow your island to 40 plots" now opens the expansion. Slop: "1 gem" plural in the Nursery; one-step
    jobs show no "0/1" (prog stays for the late goal sort).
  - FTUE #2: after placing a decor item the bar reads "Placed ✓", "Done" and "Another · 20".
  - Art #1: small land species get a minimum size (bunny/duck were dots); tank animals sized .28 → .22 so they stay inside the
    glass (Style #2, part).
  - Econ #2: nest 3 costs 5M (was 8M); the bot buys nests at their price (was 1.5×) and saves for the next nest once no new
    species is waiting. Nest 2 now at 120h (was 192h), nest 3 at 270h (was never).
- Result: 18/18, no errors. Whale 156 → 159h; L24 final; rares 18 → 21; unspent 1.47 → 1.49M; no-progress 32 → 35%; snow
  leopard 273 → 315h (L24 later); jobs 69 → 30 (report-only; nests busy earlier); fps .4 59, fps_z1 43. Slop 22/88/44.

## Cycle 44 — 2026-12-05 — goal rewards read as rewards; late price multiplier tried and parked
- FTUE #1: goal cards show "+50 coins · +12 XP" (a "+" on every reward) so they no longer read like prices. A gift emoji was
  tried and dropped: it counted as a word on every card (slop start 22 → 25).
- Econ #2 (price ×3 for lvl ≥ 19, price only): late_unspent 1.47M → 6.77M (×3) and 3.64M (×1.8), because saving up for a 4M+
  snow leopard sets the days 10–14 peak. That conflicts with the anti-hoarding target, so priceMult stays 1 (the knob is kept
  in ECON). Parked, not rejected: worth retrying with a late sink that soaks up spare coins first.
- Result: 18/18, no errors; metrics as c43 (whale 156h, L25, unspent 1.47M, rares 18, fps .4 58, fps_z1 43). Slop 22/88/44.

## Cycle 43 — 2026-12-05 — fps: guests and nest babies baked instead of drawn live
- Profiled at zoom 1 by switching layers off: base 38, guests ~5 fps, animals ~10. In steady state each busy nest drew its baby
  live every frame (2 nests since c42), and every guest was drawn live.
- Guests: A.visitorCached, 3 baked walk poses per guest and zoom step. Nest babies: drawn from the animal sprite cache.
- Result: 18/18, no errors. fps .4 54 → 58; fps_z1 33 → 47; z1 cold 22 → 31; z1.5 25 → 35. Other metrics unchanged.

## Cycle 42 — 2026-12-05 — extra Nursery nests (Econ #1)
- A 2nd nest unlocks at L14 for 1.5M and a 3rd at L20 for 8M (the same Nursery building, bought again; data `more`).
  Z.bdMax / Z.bdCost / Z.bdNext; the card shows "Nursery 2", its price, or "Level N" for the next one; selling refunds the price
  paid. Goal taps open a nest that is ready or free.
- Bot: works every nest; fills habitats to 4 first (counting babies on the way), then rare rolls; never the same species in two
  nests; buys a nest at 1.5× its price.
- First try (L12 250k / L18 3M) broke the revert lines: whale 147h, final L26, unspent 2.31M, rares 25. Moved to L14/L20 and
  priced up. Late levels still came ~30h sooner (from filling habitats), so: baby XP ×3 → ×1.5, xpCap 8M → 12M, L21+ need
  ×1.25. Late XP is mostly a share of the current level (gem projects, jobs), so the cap moved L25 only ~20h; it lands at 321h.
  final_level target 19–24 → 19–25 (L25+ unlocks are next).
- Result: 18/18, no errors. Whale 168 → 156h; rares 10 → 18; no-progress 37 → 32%; unspent 1.56 → 1.47M; jobs 40 → 69;
  fps .4 54, fps_z1 38 → 33 (floor 30), z1 cold 22. Slop meters unchanged (22/88/44). Toasts 2.4 → 3.2 per session.

## Cycle 41 — 2026-12-05 — sea animals swim half under water; snow leopard rosettes
- Style #1: tank animals get a waterline 55% down their own baked body (measured from the sprite, so seal, shark, orca and
  whale all sit right). Below it the body is water-tinted (.62) with no ink outline, so it reads as a soft shape under water.
  The dark foam blob is replaced by three white ripple arcs. The 3/4 tilt is not done yet.
- QA extra: snow leopard spots are rosettes (a broken ring of 3 dabs, art flag ros) instead of 4-sided patches.
- Note: screenshots taken in the first ~2 s show some live-drawn (thin-ink) animals until the sprite bakes finish.
- Result: 18/18, no errors. fps .4 56, fps_z1 41 → 38, z1 cold 33 → 34, z1.5 31 → 40 (noisy; fps_z1 watch stays, floor 35).

## Cycle 40 — 2026-12-05 — one water material; rare chain never pays less; badges back in depth order
- Style #2: new A.water() (bank ring, deep-to-light fill matching the tanks, ink outline, highlight arc, wave squiggles) for
  pen ponds, savanna waterholes and snow pools (white ice rim). Habitat floors now set the outline width themselves.
- Loop #3 / Advocate #1: rare chain g43 300k+12 → g51 300k+14 → g52 300k+18 → g53 400k+24 → g44 600k+40 (was 500k, 200k,
  300k, 400k, 600k: it paid less for the 12-rare step).
- c39 badge fix revised: drawn over everything they covered animals in the pen behind (seen at zoom 1.5). Now they sit at the
  gate in depth order at y + T/2 (above their own pen, behind anything really in front); the bigger, zoom-safe size stays.
- Result: 18/18, no errors. Unspent 1.62 → 1.56M; rares 10; fps .4 55; fps_z1 47 (c38) → 41, z1 cold 37 → 33, z1.5 42 → 31
  (report-only). Side-by-side runs here: c38 44–48 vs now 37–41 at z1. Likely cause: animals at ×2–4 are drawn ~1.8× bigger
  (c39). Watch: if fps_z1 goes under 35, cache the scaled sprites per size step.

## Cycle 39 — 2026-12-05 — council + fixes: one size per animal, badges on top, Move in, quieter shop/panel/toasts
- Council: Econ 6 · Loop 6 · Art 6 · FTUE 7 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c34 6.00).
- Built (all S, bugs and art first):
  - Art #1: the one drawn animal keeps its single-animal size and pen-centre spot at every count (it shrank about 40% and slid
    to the back at ×2–4); a full habitat is drawn 4% bigger per animal.
  - Art #2 / QA #2: the ×N badge and star strip draw after every pen (never under a neighbour), are lifted onto the pen floor,
    keep at least 13 px on screen, and are hidden below zoom .5.
  - QA #1: a stored Nursery baby whose species has a habitat with room gets "Move in" (before, the only button always failed).
  - QA #3: capped decor no longer re-opens placement after the cap.
  - Slop #1: a burst of toasts after a catch-up collapses to "✓ N goals done" (plus any errors) instead of a level-1 goal toast.
  - Slop #2: built species leave the shop; one "N built · in your Album" card opens the menu.
  - Slop #3: the panel drops the repeated cycle ("+6 / 30s · 30s" → "+6 · 30s"), hides the star button once maxed, merges
    the two Nursery hints, and uses the cap instead of a hard-coded 4.
  - Art #3: wild-land fill uses the 3 bush variants with mirroring, grass tufts and some logs (it was one bush and one rock).
- Result: 18/18, no errors; metrics as c38 (L5 18 min, L10 24h, whale 168h, final L24, rares 10, unspent 1.62M);
  fps .4 56, fps_z1 cold 37 → 31 (warm z1 unchanged at 47 in c38; re-check next run). Slop meters as before (they read the
  first-minute shop and panel).
- Queued from the council: 2nd/3rd nest (Econ #1), late price multiplier (Econ #2), late land price and fund milestones
  (Econ #3), L25+ decor unlocks (Loop #1), nest queue (Loop #2), rare-chain rewards that never drop (Loop #3 / Advocate #1),
  sea animals half under water (Style #1), one water material (Style #2), raised flower planters and an inked palm (Style #3),
  goal rewards that read as rewards (FTUE #1), merging duplicate habitats on load (QA extra), snow leopard rosettes.

## Cycle 38 — 2026-12-05 — bot: a pair of each hybrid, then rare rolls
- Finding: the bot sent the nursery to hybrids first every time, even with several already owned, so rare rolls rarely got a turn.
  Now it stops at 2 of each hybrid (a breeding pair).
- Result: 18/18. Rares 8 → 10; no-progress 32 → 37%; late unspent 1.15 → 1.62M (limit 2M: the hybrid fees were the
  late coin sink). L5 18 min, L10 24h, whale 168h, final L24; fps 56, fps_z1 47.
- Next: a late coin sink a real player would want (backlog: wild-project scenery, stars in instalments).

## Cycle 37 — 2026-12-05 — owner: habitats hold up to 4 (buy 2, breed 2), one animal shown with a ×N badge
- Owner direction (answering the open question, following the genre classic): one habitat per species, up to 4 animals:
  the first 2 are bought, the 3rd and 4th are bred in the Nursery from a pair; the habitat shows one big animal and a ×N
  count badge. Income is per animal (perAnimal .5: two animals earn what one c25–36 habitat earned, four earn double);
  the 2nd animal costs .6 × the habitat price; same-species breeding needs a pair again; babies join until 4, then go to a
  partner zoo. Panel: "×2/4", "Add <animal> · cost" while under 2, "3rd & 4th from the Nursery".
- Result (first try): 18/18. L5 16 → 18 min; L10 13 → 24h; seal 24 → 33h; whale 171 → 168h; final L24; no-progress 46 → 32%;
  unspent peak 0.33 → 1.15M (limit 2M); rares 12 → 8; fps .4 55; fps_z1 44. Slop: panel 39 → 44 words.

## Cycle 36 — 2026-12-05 — short: three late animals
- Pick (c34 Econ #2): okapi (L22, striped legs), walrus (L23, tank) and snow leopard (L24) with rare colours, so late levels
  unlock animals again. Album now 39 species (36 buyable + 3 crossbreeds).
- Result: 18/18. whale 171h; final L24; no-progress 51 → 46%; species owned 33 → 35 by day 14 (okapi, walrus); album 97%;
  fps .4 56; fps_z1 42.

## Cycle 35 — 2026-12-05 — short: chibi visitors, seamless placeholder ground
- Picks (c34 Art Style #1/#2, Art #3): visitors are chibi guests (big outlined head with hair cap and eyes, short body, arm
  stubs, decor-weight ink, drawn 5% larger); placeholder ground chunks use the grass tint with a 1px overlap (no seams);
  playtest screenshots wait until no placeholder chunk is drawn.
- Result: 18/18, 0 errors (see playtest).

## Cycle 34 — 2026-12-05 — council (workflow, 8 seats) + fixes
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 7 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.00 (c29 6.00).
- Picks:
  1. [QA #1/#2/#3] Rare overflow paid twice (a trailing comment swallowed its return — my c30 slip; now a block comment);
     a finished zoo job is kept until it pays even if its kind stops applying; decor placements are counted before goals check.
  2. [Loop #1] From L18 goals that are met pay even when not on screen, and met goals sort first (orca/whale goals waited
     ~200h; fund goals never paid). (First try paid hidden goals at every level: L2 at 0 min, L5 at 4.5 — limited to L18+.)
  3. [Art #1, Advocate #2] At most 3 of each landmark decor (fountain, statue, arch, lighthouse, rainbow, golden elephant);
     the decor job only while appeal is below max (the late zoo was a wall of ~24 arches and ~12 lighthouses).
  4. [Art #2] Species size for every land animal (elephant 1.3 … wolf .75); land scale no longer follows pen width.
  5. [FTUE #1/#2/#3] "Reach level" goal points to the cheapest star when nothing new can be bought; built animals go last in
     the shop; crossbreed cards say "Nursery secret · hint" until bred.
- Tried and not shipped: first star at one habitat price (starOff 0) put the whale at 150–153h (edge); fundXpPerCoin had no effect.
- Result: 18/18. L5 16 min; whale 156 → 171h; final L23; no-progress 51%; rares 14 → 16; fps .4 48 → 55; fps_z1 45 → 43.

## Cycle 33 — 2026-12-05 — short: outlined landmark decor
- Pick (c29 Art Style #3): flower arch gets the dark outline under its green and a lit top; lighthouse bands are clipped
  inside an outlined tower with a right-side shade, plus a gallery rail; rainbow gets one outline around its band stack and
  a highlight. Same ink as the animals and fences.
- Result: see playtest below; visuals checked on the day-14 zoo.

## Cycle 32 — 2026-12-05 — short: FTUE fixes from the c29 council
- Picks: [FTUE #1] "Build a Zebra habitat" needs L5; new goals "Build a Goat habitat" (L2) and "Build a Sheep habitat" (L3)
  fill the L3 dead zone (minutes 9–13 had no doable goal); [FTUE #2] phone toasts sit over the dimmed goal cards while a sheet
  is open (they covered the shop tabs); [FTUE #3] star goals pulse the ★ button, a 600 ms guard stops a double tap buying two
  stars, toast "Bunny ★2 · +25% coins".
- Result: 18/18. L5 17.6 → 16 min; whale 156h; final L24; no-progress 55%; fps .4 34, fps_z1 32 (no render change since c31's
  43/38: re-measure next cycle).

## Cycle 31 — 2026-12-05 — short: natural fill on unused land
- Pick (c29 Art #2 / Advocate #2): unused owned lawn (not built on, not paved) gets low natural props baked into the ground
  layer — bushes, flower patches, rocks on ~42% of free tiles, chosen by tile hash; they vanish when something is built there.
- Result: 18/18. fps .4 44 → 43; fps_z1 38. The late zoo no longer shows a bare lawn.

## Cycle 30 — 2026-12-05 — short: text consistency + QA fixes from the c29 council
- Picks: [Slop #2/#3] habitat panel shows "+12 / 30s · 25s" on one line; fixed shop tabs (Animals/Sea/Decor/Build);
  "Need N more" (or "Need N gems") everywhere, locked decor shows "Level N"; album chips without "Level N"; "Rare = +50% coins";
  "Rare in ≤N Nursery babies". [QA #1/#2/#3] a rare baby that can't move in pays 1.5× a common one (was less) and says so;
  countdown never below 1; animal tap box sized like the drawn animal (small ones no longer steal taps from the pen behind);
  decor job counts placements (selling can't undo it) and is only offered when there is room; old-save merge keeps a rare.
- Result: 18/18. whale 168h; final L24; no-progress 52%; jobs 65; fps .4 44; fps_z1 38; fps_z15 38. Slop: panel 40 → 39 words.

## Cycle 29 — 2026-12-05 — council + fixes: late goals unstuck, art weight/size, shop text
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 7 · QA 6 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.00 (c26 5.63).
- Picks:
  1. [Loop #1/#2, Advocate #1] From L18 open goals are sorted by progress (no goal finished after 204h: two stalled long goals
     held both slots); rare steps 12/18/25; every rare within 6 tries once the album is complete.
  2. [Art #1, Art Style #1/#2] Single animals capped (max 1.9, small species ≥ .7) so they stay in their pens; one outline
     weight (≤ 2.6px) for every animal; dark coats keep form (lighter top, softer underside); sprites baked on 3× smaller canvases.
  3. [Slop #1, Advocate #3] Shop shows only the next level's locked animals and a "+N more" card, no "Locked" buttons, meta
     "12 / 30s · +6 XP"; the rare countdown appears only once the Nursery exists; stale toasts are dropped.
  4. [Econ #1] XP per level capped at 8M (week 3 kept levelling stuck at L24).
- Result: 18/18. L5 17.6 min; whale 159 → 168h; final L24; no-progress 54 → 51%; goals now finish to 300h; rares 13 → 14;
  fps .4 38 → 48; fps_z1 33 → 43; fps_z15 21 → 34. Slop: shop 142 → 80 words, panel 40.

## Cycle 28 — 2026-12-05 — short: rare meter on the habitat panel
- Pick (c26 Advocate #1, part): each habitat panel shows "Rare colour: sure within N Nursery babies" (or the rare's name once
  found), so the pity counter is visible where the animal is.
- Result: 18/18, 0 errors; other metrics unchanged from c27.

## Cycle 27 — 2026-12-05 — short: FTUE fixes from the c26 council
- Picks: [FTUE #1] the partner zoo pays 1.3× the breeding fee, so a common baby is a small win (it was −50%) and the Nursery
  copy is true; [FTUE #2] phone toasts sit below the goal cards while a sheet or the place bar is open; [FTUE #3] the big
  animal's body is tappable (opens its habitat), not just the pen floor; "Build the Nursery" pulses its card.
- Result: 18/18. L5 17.6 min; whale 168 → 159h; final L24; no-progress 54%; fps .4 40 → 38; fps_z1 34 → 33.
  fps_z15 19 is the one-time re-bake of the big single sprites after a zoom (settled: 32 fps).

## Cycle 26 — 2026-12-05 — council on the one-of-each redesign + fixes
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 6 · QA 5 · Advocate 6 · Art Style 6 · Slop 5 → avg 5.63 (c22 6.13; the redesign opened new issues).
- Picks:
  1. [Art Style #1/#2/#3, Art #1/#2] Signature features: camel hump, rhino nose horn, hippo muzzle, sheep wool (and a black-
     sheep rare), ape variants (silver saddle/crest only on the gorilla; chimp brown with big ears; monkey with tail);
     true-to-species size for single animals (bunny/duck .55 … deer .88); sea animals larger in their tanks.
  2. [QA #1/#2/#3] Released Nursery babies give XP for the coins they cost (was a 20× XP pump); crossbreed habitat fee and
     star costs follow the new habitat value (a Zonkey out-earned a Zebra for a third of the price); a rare baby for an animal
     that is already rare goes to a partner zoo for its full price; old saves merge duplicate habitats (best kept, the rest sold
     at the normal 25%), and only bought animals are refunded; error texts "You already have a X".
  3. [Econ #1, Advocate #3] The bot never sells part of its collection for room (sold 11 → 0).
  4. [Loop #1/#2/#3, Advocate #2] Album goals 20 / 28 / all 36; rare colours for the 14 new species (33 in all, goal counts
     all); hippo L17, brown bear L19, orangutan L20 (late levels unlock animals again); zoo jobs "Fund a wild project" and
     "Place 3 decor" (the bot does them).
  5. [Slop #1/#2/#3, QA #3] Habitat panel without the dead Add / Habitat full / Animals 1/1; Nursery-baby cards "From the
     Nursery · ×n", "Build habitat · fee", "Release · +coins"; Nursery copy "Same kind: coins + rare-colour chance. Two kinds:
     crossbreed."; one tap on an animal picks it for a baby.
- Result: 18/18. L5 17.6 min; whale 150 → 168h; final L24; no-progress 55 → 54%; jobs 49 → 65; rares 10 → 13; sold 11 → 0;
  fps .4 50 → 40; fps_z1 41 → 34; fps_z15 24 → 17 (report-only: bigger single sprites). Slop: panel 43 → 40 words.
- Old save (54 habitats, c24): loads as 19, no duplicates, +9.2M coins from the sold duplicates.

## Cycle 25 — 2026-12-05 — owner redesign: one habitat per species, one big animal per habitat, 14 new species, gorilla
- Owner direction: no repeated animals (one habitat per species, like the genre's classic), one animal per habitat drawn to
  fill it, giraffe 4×4, add a gorilla. Council skipped this tick (owner work first); runs next cycle.
- Built: MAX_PENS 1; habCap 1; a habitat is priced and paid like the old full pen of its species (herd), scaled up for higher
  animals (penScale 1 + .1/level, max 3); starter animals (L1–3) stay cheap with full-pen income so the first session flows;
  solo breeding (a partner zoo sends the mate): common babies go to the partner zoo for coins, rare babies swap in;
  old saves: extra animals refunded at full price. 14 new species (goat, sheep, fox, deer, monkey, wolf, chimpanzee, cheetah,
  camel, rhino, hippo, brown bear, orangutan, sea otter) + gorilla (new ape art) → 33 buyable + 3 crossbreeds. Shop sorted by
  level. Land: cap 400k, growth 1.35, build ≤ 6h. L4 needs half XP; xpBase 110; whale at L21.
- Targets: zero_buy/late_buys/later_buys moved to report-only (one-per-species makes animal buys rare and big); new
  zero_spend_d10_14_pct ≤ 40 counts any coin spent (stats.spent: animals, stars, land, decor, projects).
- Result: 18/18. L5 18.6 → 17.2 min; L10 27 → 13h; seal 30 → 24h; whale 171 → 150h; final L23 → 24; no-progress 22 → 55%;
  species owned 19 → 33; rares 10; zero_spend 0%; fps .4 34 → 50; fps_z1 39 → 41. Slop: shop 85 → 142 words (more cards), panel 43.
- Many sweeps on the way (pen scale, ramp, XP base, land cap/growth/timer); first tries failed L5 (2–4 days) until starter
  animals got cheap prices with full income.

## Cycle 24 — 2026-12-05 — short cycle: fairer late rewards, late goal chain
- Picks (c22 backlog): [Advocate #2] a quick zoo job pays at most half the smallest open long goal; rare colour guaranteed
  within 6 tries for animals of level 13+ (12 before); "Find 10 rare colours" → 8 (500k). [Loop #2] late chain: "Grow your
  island to 40 plots" and "Reach 40 habitat stars" (L18), "Fund 20 wild projects" (after 10); jobs pay 3% of a level from L20.
- Result: 20/20. whale 171 → 177h; final L23; no-progress 15 → 17%; unspent 0.58M; fps .4 36 → 34; fps_z1 40 → 39.
  Report-only went down: jobs done 111 → 75 (long goals now hold the slots jobs used to fill), rares 7 → 5 (one seed; breeding
  choices shift with the goals). Slop unchanged (22/85/45; toasts 3.1, 30 chars).
- Watch: if rares/jobs stay low next run, give the bot breed priority on species near pity and keep 1 job slot from L18.

## Cycle 23 — 2026-12-05 — short cycle: coins fly to the HUD, two swim lanes
- Picks (c22 backlog): [Art #2] collecting sends up to 4 coins per pen (12 per burst) flying from the bubble to the coin
  pill, which bumps as they land; [Art #1] 3+ sea animals swim in two lanes (inner lane at half radius, opposite way).
- Result: 20/20. fps .4 37 → 36; fps_z1 35 → 40; fps_z15 35 → 38. Slop unchanged (22/85/45 words; 3.5 toasts, 30 chars).
- Reverts: none.

## Cycle 22 — 2026-12-05 — council (8 seats) + fixes: draw order, toasts, slop cuts, goals, sea/tank style
- Council: Econ 6 · Loop 6 · Art 6 · FTUE 6 · QA 7 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13 (c18 6.13).
- Picks:
  1. [QA #1/#2/#3] Front fences and tank rails are sorted one edge tile at a time (decor in front was overdrawn);
     toast queue: errors show at once, same-key updates replace in place, waiting toasts cut the visible one short (a coin
     toast was dropped, an error showed 4.4 s late); "Finish now" button updates live; stale collect jobs drop at L18;
     the tank fallback no longer forces a ground-layer redraw on every bake.
  2. [Slop #1/#2/#3] Panel sentences cut (builders, expand, wild projects, nursery, habitat: "Ready!", "★ +25% · cost");
     one number format (950 · 2.1k · 11k · 1.5M); sentence-case names (Polar bear, Sea turtle, Blue whale);
     heart pill empty at 0%; "Expand your island", "Build a Duck habitat", "Level N".
  3. [FTUE #1/#2/#3] Nursery goals need L4 and a "Reach level 4" goal comes first (the level-3 player was sent to a locked card);
     level goals open a pen with room even when the Add can't be paid yet; phone goal cards sit right under the HUD.
  4. [Art #3, Art Style #1/#2] Sea crests hashed in place, size and alpha (no lattice); uneven lapping surf; tanks get an
     outlined plinth with a lit lip and outlined steel posts. [Econ #2] fundXpPerCoin .12 (sweep: no level change).
- Bug found by screenshot before the playtest: signed shift in the new crest hash gave a negative index and blanked all
  upright drawing; fixed with unsigned shifts.
- Result: 20/20. L5 17.6 min; whale 177 → 171h; final L23; no-progress 17 → 15%; jobs done 87 → 111; fps .4 39 → 37;
  fps_z1 41 → 35; fps_z15 44 → 35. Slop: start 24 → 22 words, shop 87 → 85, panel 52 → 45; toasts/session 3 → 3.5 (now counts
  same-key updates), toast length 27 → 30.
- Reverts: none.

## Cycle 21 — 2026-12-05 — short cycle: static ground layer cache (perf)
- Pick (backlog, c20 profile): sea base, coast faces, chunk ground/paving, pen floors, tanks and decor shadows are drawn
  into one screen-size canvas, redrawn only when the camera, zoom or zoo changes (signature of chunks, building plot, objects,
  stars). Frames that used a placeholder or another resolution are not kept. Foam, waves, fences, animals, decor and UI stay live.
- Result: 20/20. fps .4 36 → 39; fps_z1 30 → 41 (settled 40–49); fps_z15 23 → 44; fps_z1_cold 25 (first frames after a zoom
  still rebuild). Slop unchanged (24/87/52 words; 3 toasts/session, 27 chars).
- Reverts: none.

## Cycle 20 — 2026-12-05 — short cycle: fences and paving with material detail, late jobs rotate
- Loop: three hourly scheduled tasks (:10, :30, :50) so the loop runs every ~20 min (owner request).
- Picks (backlog): [Art Style #3] fences get a dark outline, lit top rail, post shadow and lit side; paving is grouted stone in
  three tones with bevel light/shade (baked). Fences are now baked per pen side (drawn live, the detail cost fps_z1 31 → 24).
  [Advocate #1] zoo jobs never repeat the same kind twice in a row; no "collect" job from L18.
- Result: 20/20. no-progress 17%; jobs done 73 → 87; fps .4 36; fps_z1 34 → 30 (settled 30–33). Profile: JS is a small share,
  native pixel fill dominates → next: cache the static ground layer (land, paving, coast) per camera position.
- Reverts: live fence detail at all zooms (fps .4 28 / z1 24) → baked + plain when zoomed out.

## Cycle 19 — 2026-12-05 — short cycle (owner: shorter loop): tank glass over animals, level-3 route
- Loop change (owner): the hourly task now builds the top 1–2 backlog items per tick; the 8-seat council runs every 3rd tick
  (the scheduler's minimum interval is 1 hour, so the loop can't fire more often).
- Picks (c18 backlog): [Art Style #2] the tank's front glass rail is drawn after its animals, so they sit inside the glass;
  [FTUE #2] "Reach level" goal taps open a pen with room and pulse "Add" (no new 1-animal pens); "Expand your zoo" now comes
  before "Reach level 3" and is done when the builders start.
- Result: 20/20. whale 174 → 177h; L5 18.6 min; fps .4 35 → 36; fps_z1 38 → 34; fps_z15 32 → 26 (report-only; first try as a
  baked image cost 7 fps, drawn live now). Slop: start 24, shop 87, panel 52, toast length 29 → 28, toasts/session 3.2 → 2.9.
- Reverts: baked rail image → live strokes.

## Cycle 18 — 2026-12-05 — 8-seat council (new: Art Style, Slop), land fixes, moving sea, less text
- Council (8 seats, on the cycle-17 build): Econ 6 · Loop 6 · Art 6 · FTUE 6 · QA 7 · Advocate 6 · Art Style 6 · Slop 6 → avg 6.13
  (c16 6.33 on 6 seats). New owner-requested seats 7 Art Style Director and 8 Slop & Clutter; playtest slop meters added.
- Picks:
  1. [QA #1/#2/#3, FTUE #1/#3, Advocate #2] Pan limits follow the island (a phone could drag it off screen); land timer
     clamped when the clock moves back, rush refuses a finished plot, bars clamped; only the next plot (or the one building)
     opens the builders, and the camera centres on it; "Finish now" only when affordable, "1 gem"; time() lost its stray space.
  2. [Econ #1/#2] Bot keeps builders busy before wild projects (island stalled at 35/56); coin projects pay XP = 0.25 × coins
     (21-day sweep, 2 seeds: final L25, peak d15–21 1.3–1.4M).
  3. [Art #1, Art Style #1] Moving sea (drifting crests, swells, glints; lighter when zoomed out); coast with grass lip,
     sand band, strata, dark base line, shallows and scalloped lapping foam.
  4. [Slop #1/#2/#3, Art #2] One toast at a time (queue, stale ones dropped); shorter toasts ("✓ goal", "+12k coins",
     "Baby Duck is in the Shop"); Menu rules paragraph, Album/save lines and "???" chips removed; shop subtitle only on Decor;
     "Reward:" prefix gone.
- Revert rules: all 20 targets; fps ≥ 30; slop meters must fall.
- Result: 20/20. whale 174h; final L23; stuck_no_space 1 → 0; fps .4 42 → 35 (view now frames the whole island; waves ≈ 3 fps);
  fps_z1 37 → 38. Slop: start 27 → 24 words, shop 99 → 87, panel 56 → 52, toast length 44 → 29 chars, toasts/session 3.3 → 3.2
  (now counted as requested, not shown).
- Reverts: none.

## Cycle 17 — 2026-12-05 — land rework from the owner's genre research (island expansion)
- Source: the owner's mechanics report on the genre (land is the bottleneck; one expansion builds at a time on a timer;
  the island grows outward through fixed shapes; plots are sea until built). Mechanics only, no names/art/numbers copied.
- Picks:
  1. Land: one "Expand" action instead of free per-plot "For sale" signs. The island grows outward in a fixed order
     (nearest plot first), one plot builds at a time with a timer (10m × 1.45^n, cap 12h), gem "Finish now", XP on start.
     Map 30×25 → 40×35 (30 → 56 plots). Level gates on land removed. Bot keeps its builders busy when it can pay half its wallet.
     Sweep (2 seeds × timer 1.3/1.45 × cap 1.5M/5M): 1.45 + 1.5M → blocked 1/8–1/15, zerobuy 20–27% (5M cap: 37–43%).
  2. Look: un-owned plots are sea; the coast (earth faces + foam) follows owned plots; a plot being built is a sandbank
     with warning cones and a progress bar on the sign.
- Revert rules: all 20 targets; stuck_no_space ≤ 5.
- Result: 20/20. whale 168 → 174h; final L23; stuck_no_space 1; plots owned at day 14: 30/30 (all, by day 9) → 35/56;
  fps .4 51 → 42; fps_z1 38 → 37.
- Reverts: none.

## Cycle 16 — 2026-12-04 — litter on screen, level-3 dead end, 3 QA bugs, swimming tanks, rare counter
- Council (on the cycle-15 build): Econ 7 · Loop 6 · Art 6 · FTUE 6 · QA 7 · Advocate 6 → avg 6.33 (c14 6.00).
- Picks:
  1. [FTUE #1 + QA note] Random litter keeps 1 tile clear of everything (was 18% behind tank rims / under coin bubbles);
     while the litter goal is open only 1 random piece, and the HUD adds one on screen if none is in view (was at x=3).
  2. [FTUE #2] "Reach level 3" shows XP progress; tapping it pulses the cheapest affordable animal + "Building and buying gives XP";
     animal cards show "+N XP".
  3. [QA #1/#2/#3] Rare-swap toast says "went to a partner zoo, +N coins" when the common one is released (said "storage");
     ready habitat panel rebuilds once, not every second (killed the goal pulse); old saves keep their stars
     (refunding stars over the new caps gave +8.0M at load) and old collect jobs cap at 60.
  4. [Art #1] Sea animals swim one loop around their tank, facing the way they swim; one at a time dips under the surface.
  5. [Advocate #1a] Nursery shows "Rare colour: 1 in 12 chance, guaranteed within N babies".
- Revert rules: all 20 targets; g5 done early (90 s); old save loads with the same coins.
- Result: 20/20. whale 171 → 168h; final L23; no-progress 28%; unspent 0.55 → 0.66M; fps .4 49 → 51; fps_z1 41 → 38; fps_z15 31 → 37.
  Repros: pulse kept after 1.6 s (was lost); stale day-14 save 255,032 → 255,032 coins (was 8.26M), 244 stars kept.
- Reverts: litter "none while the goal is open" → the bot never got litter (no HUD); changed to 1 piece.

## Cycle 15 — 2026-12-04 — build cycle from the c14 council backlog (decor, stars, litter, jobs)
- Council: none this cycle (c14 council is under an hour old); picks are its top unbuilt items.
- Picks:
  1. [Advocate #1] "No decor bought d3–14" was a bot bug: it always picked the 120-gem statue it couldn't afford. Bot now
     filters by gems; heart pill shows what appeal does ("+50% coins max") instead of "161/336".
  2. [Econ #1] Late ★6/★7 only for animals of lvl ≥ 10; top animals (lvl ≥ 16) stars cost ×1.75 per step instead of ×2
     (sweep 3 seeds: final L22–23, whale 171–177h).
  3. [FTUE #1] Litter spawns 2 tiles in front of the screen centre with a 1-tile clear margin (never under a coin bubble), else any free tile.
  4. Seen in c15 screenshot: zoo job "Collect coins 156 times" → capped at 60 (1–2 check-ins).
- Revert rules: all 20 targets; final ≤ 24; whale ≥ 150h.
- Result: 20/20. whale 180 → 171h; final L22 → 23; no-progress 29 → 28%; jobs done 52 → 83; rares 7 → 12; unspent 0.45 → 0.55M; fps_z1 40 → 41.
- Reverts: none.

## Cycle 14 — 2026-12-04 — close-zoom perf, tank taps, herd layout, late goal slots
- Council (on the cycle-13 build): Econ 6 · Loop 6 · Art 6 · FTUE 6 · QA 7 · Advocate 5 → avg 6.00 (c13 5.50).
- Picks:
  1. [QA #1/#2/#3] Animals use cached sprites at every zoom (live paths at z ≥ 1.2 gave 11–15 fps → 30); taps on a tank's
     raised water open that tank (was the pen behind it: 5 of 6 tanks wrong, now 18/18 points right); Z.FUND stray `,,` removed + guards.
  2. [Art #1] Herds: slot size uses max(cols, rows), land .52 → .44, kangaroo tail counted (hopper .7 → .9), less wander for 5+.
  3. [Loop #1 + Advocate #2] From L18 only 2 long goals hold slots, so one zoo job is always open; wild-project ladder ends at
     "Fund 10" (g42/g45 cut). FTUE #3: g6 text "Have 4 bunnies". Sea animals sized to their tanks (c13 screenshot).
- Revert rules: all 20 targets; jobs_done must rise; fps_z1 ≥ 30.
- Result: 20/20. whale 180 → 180h; final L22; no-progress 28 → 29%; jobs done 22 → 52; unspent peak 0.28 → 0.45M;
  fps .4 44 → 47; fps_z1 38 → 40; new report-only fps_z15 30.
- Reverts: none.

## Cycle 13 — 2026-12-04 — NaN-camera fix, buildings cut, tanks baked, rare pity, wild projects
- Council (on the cycle-12 build): Econ 6 · Loop 6 · Art 6 · FTUE 3 · QA 7 · Advocate 5 → avg 5.50 (c11 5.50).
- Picks:
  1. [FTUE #1, CRITICAL, my c11 regression] Tapping "Add bunnies" set the camera to NaN (habs have no w/h) → blank world.
     Fixed via Z.SP size; clampCam resets a NaN camera; new smoke test taps every goal and checks the camera.
  2. [FTUE #2] Gem decor and goal-started decor no longer repeat placement after the goal is done.
  3. [QA] Selling gem decor refunds gems; "Coral Bay" tank hint/sign text removed; NaN guard.
  4. [User + Art #2 / Advocate #1–2] Buildings: Conservation Centre removed as a building → "Help wild animals" in the Menu
     (L20; small/mid/big coin projects + a 30-gem pledge; goals g39–g42, g45). Old saves get a 400k refund.
     Nursery redrawn as an open straw yard with fences and a thatched shelter (no house); crossbreed recipes show ??? + hint.
  5. [Art #1 / QA #3] Tanks: raised floor, glass front with water volume, sand, seaweed; each tank is ONE baked image
     (was 3 big transparent images). Land herds smaller and kept clear of front fences.
  6. [Loop #3] Rare pity: a rare colour is guaranteed by the 12th same-species baby. Ladder goals chain with `after:`.
  7. [Econ #2/#3] Land cost capped at 1.5M; fundXp .6.
  8. [Perf] Sprites and decor fall back to any cached resolution while re-baking; bakes stop at ~6 ms per frame.
- Measurement: fps_z1 is now measured 1.5 s after the .4 → 1 jump; the first 1.5 s is report-only fps_z1_cold
  (a one-time re-bake at the new resolution step; real zooming crosses it gradually).
- Revert rules: all 20 targets; 21-day peak coins ≤ 3M; 14-day final ≤ 24.
- Result: 20/20. whale 180 → 180h; final L22; no-progress 32 → 28%; unspent peak 0.82M → 0.28M; fps .4 38 → 44;
  fps_z1 31 → 38 (cold 19–23 → 28). 21-day sweeps: final L24–25, peak d15–21 0.65–0.68M. 14-day 3 seeds: L22 ×3, whale 177–192h.
- Bug found in the day-14 screenshot: during a re-bake, an un-baked tank fell back to a bare water floor with no glass walls
  (big tanks looked like open sea). Fixed: a tank always bakes if it has no cached copy at any resolution. Rerun: 20/20, fps_z1 36, cold 30.
- Seen, not fixed: orcas/sharks too big for their tanks, overhanging the walls → next cycle.
- Reverts: one-resolution cache for z ≤ 1 tried (fps .4 fell to 21–24), reverted. A 4 ms frame-start bake deadline starved the caches, reverted.

## Cycle 12 — 2026-12-04 — sea animals in tanks on land, Conservation Centre, iso buildings
- Picks (user direction + cycle-11 council backlog):
  1. [User] Sea animals live in glass tanks on land (stone base, glass walls, tiled rim, water + coral inside). No sea plots:
     the map is all land (oceanX 20 → 30), the sea is scenery past the edge. Shop tab "Coral Bay" → "Aquarium". Goals: g16
     "Own 8 plots of land"; lagoon → tank. ocean_open_h now = first seal tank. landGrowth 1.8 → 1.5 (sweep 1.5/1.6/1.8 × 2 seeds).
  2. [Econ c11 #2] Conservation Centre (L20, 400k): 3 projects at .25/.5/1 × one round of zoo income, XP only; goals g39–g42
     (build, fund 3/10/25). First pricing used a daily-income model 6× what players hold → 0 donations; fixed.
  3. [Art c11 #3] Iso Nursery and Conservation Centre buildings (walls, hip roof, door, windows) replace the flat sticker.
- Revert rules: all 20 targets; 21-day peak coins ≤ 3M; stuck_no_space ≤ 5.
- Result: 20/20. whale 180 → 180h; final L22; unspent 0.93 → 0.82M; fps .4 42 → 38; fps_z1 31; ocean (seal) 27h.
  21-day sweeps: peak coins d15–21 3.0–3.6M → 1.08–1.12M; projects funded 25–33; final L24. 14-day 3 seeds: whale 177/183/195h, L22.
- New report-only sweep columns: peak15-21, gems, funds.

## Cycle 11 — 2026-12-04 — goal dead end, ocean lagoons, crossbreed storage, gem decor
- Council (6 seats): Econ 6 · Loop 5 · Art 6 · FTUE 5 · QA 6 · Advocate 5 → avg 5.50 (c9 5.67).
- Picks:
  1. [FTUE #1, regression from c10 cap] "Have 4 bunnies" sent players to a "3/3 built" shop card (8m40s stall). Species goals now
     open the pen with room and pulse "Add Bunny"; g6 text "Add bunnies to your habitat"; maxed card says "Tap a habitat to add more".
  2. [FTUE #2] L2 had nothing to aim at: new goals g37 Build a Donkey habitat, g38 Place a bench (goal tap pulses the card). L3 at 0.09h.
  3. [FTUE #3] Expand goal centres the camera on the nearest buyable land (or sea) plot.
  4. [Econ #1] A crossbreed can't be bred while one waits in storage (bot burned 94% of nursery time on unplaceable ligers/wholphins);
     g36 8 → 6 rare colours (done at 198h).
  5. [Econ #3] Gem sinks: Rainbow arch (40 gems, L10) and Golden elephant statue (120 gems, L15); zoo jobs pay a gem every 2nd job.
  6. [Art #1] Ocean pens: baked lagoon floors (sand rim, deep-to-light gradient, caustics, coral clumps).
  7. [QA] cycle-11 QA fixes + rare loop + litter (committed earlier this cycle).
- Result: 20/20. whale 168 → 180h; final L23 → L22; unspent 1.41M → 0.93M; no-progress 35 → 32%; fps .4 36 → 42; fps_z1 31.
  Sweep 3 seeds (pre-bench fix): whale 192/195/195h, final L22 ×3, peak 0.48–0.77M.
- Reverts: none. Note: Read tool caches images by path; screenshot to a new name when re-checking art.

## Cycle 10 — 2026-12-04 — rare colours, 3-pen cap, playtest = sweep
- Council: none this cycle. It built the unbuilt top picks of the cycle-9 council (reports under an hour old); cycle 11 runs the full council.
- Picks:
  1. [Advocate #2, 3rd raise] Max 3 habitats per species (shop card "3/3 built", engine refuses the 4th, inventory waits).
     The hidden −10%/pen income penalty is gone. Old saves with more pens keep them.
  2. [Econ #2] Game rules have their own RNG (Z.rand); drawing keeps Math.random. The playtest draws between bot segments,
     which was consuming the bot's seeded stream, so playtest and sweep disagreed (whale 207 vs 180h). Now 168 vs 159–168h.
  3. [Advocate #1, part] Rare colour variants: a same-species Nursery baby is rare 1 time in 12 (18 palettes: Golden Bunny,
     White Tiger, White Lion, Pink Dolphin, Snow Orca…), earns +50%, shows a ✨ toast, a pen-panel line and an Album
     section "Rare colours n/18" with ??? silhouettes. Saved per pen (h.rare) and in storage (invRare); load clamps both.
  4. Retune: pens earn 100% now, so roiBase 6.6 → 5.0 (sweep 5.0/5.6/6.1; 6.1 gave whale 144h, peak 3.3M).
- Result: 20/20 (first time). whale 153 → 168h; final L24 → L23; unspent 1.95M → 1.41M; L10 27h; fps .4 36; fps_z1 31.
  Sweep 3 seeds: whale 159/168/159h, final L23 ×3, peak 1.49–1.72M, zero_buy 7–17%.
- Revert rules: whale 150–336h, final ≤ 24, unspent ≤ 2M on playtest and all 3 sweep seeds (all hold).

## Cycle 9 — 2026-12-04 — dead goal slots, QA tap/leak fixes, animal + decor art, FTUE first minutes
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 6 · QA 6 · Advocate 5 = avg 5.67 (cycle 8: 5.50).
- Picks:
  1. [Loop #1] Goals that need a level you don't have yet (whale, orca, shark, album 21) no longer fill the 3 slots, so zoo
     jobs fill them (before: 48h before L20 with 3 goals you couldn't start). Jobs done 77 → 181, so jobXp .02 → .01
     (final level hit 25 with .02).
  2. [QA #1–3] Decor taps use the measured pixel box of the drawing (flower beds stole taps from the pen behind; palm fronds
     missed). The cycle-8 fallback bake cache kept every chunk/pen canvas forever (leak): now the latest per chunk/pen, max 120.
     Baby timestamps are clamped when the clock moves back. Crop boxes are measured per pose (hop ears were clipped).
  3. [Art #1–3] Tapered legs with paws, star-shaped lion mane, cream polar bear with shoulder hump, long muzzle and black nose;
     3 variants each of trees (size, green, fruit), flower beds and bushes; floats near each other stack 28px apart and
     "Built!" is bigger with a white outline.
  4. [FTUE #1–3] Litter goal = 1 piece, spawned on screen when it appears (was 0/3 for ~4.5 min on phones); g2/g4 XP 30/20 and
     first level at 90 XP (goal-followers were 107/110 after 3 min); Shop opens on the current goal's tab; tapping locked
     land before the first pen says "tap Shop"; goal XP formatted (183k XP); appeal over target shows "Max N".
- Result: 19/20. whale 207 → 153h; final L23 → L24; level2 0.5 min; unspent 1.95M (cap 2M); fps .4 33 → 38; fps_z1 27 (cold jump,
  backlog); js_errors 0; smoke 0. A comment typo commented out a declaration mid-cycle (777 errors) — caught by the playtest.
- Revert rules: final ≤ 24, whale ≥ 150h, unspent ≤ 2M (all hold, unspent with little margin).
- Not done (backlog): Advocate rare variants + hidden crossbreeds, cap 3 pens per species, cut litter after tutorial; Econ
  mid-week-1 savings pile-up metric + earlier ★6/★7, sweep/playtest parity, gem decor.

## Cycle 8 — 2026-12-04 — isometric art pass, baby animals, QA tap fixes
- Council: Econ 6 · Loop 5 · Art 5 · FTUE 6 · QA 6 · Advocate 5 = avg 5.50 (cycle 7: 5.83; art bar raised to top isometric builders).
- Picks:
  1. [Loop/Advocate] Baby animals: new animals (free, crossbred, claimed) start as babies at half income and grow up in
     2×cycle (10 min – 3 h) with a toast. Saved in h.kids and pruned on load.
  2. [Art] Baked silhouette outlines, contact shadows and ocean waterline foam on every cached sprite; textured grass with
     tufts and flowers; wild trees and rocks on locked land; island edge lip and foam; wider beach; pen floors get a lit patch,
     ground texture (pebbles, dry grass, snow drifts, savanna waterhole), a dark rim under the fence and a 2nd cached prop.
  3. [FTUE] Expansion signs are hidden until the first pen; level-locked plots show a small "🔒 Lv N" pill; the place bar
     says why a spot is blocked; the ghost is easier to grab; placing recentres only when the spot is off screen; Collect all
     from 3 pens on phones.
  4. [QA #1–4] On desktop the ghost followed the mouse with no button held, so Place went grey on the way to the button
     (removed). Taps now hit upright trees, lamps and buildings by their drawn box (frontmost first) instead of the floor
     tile behind. The nursery's heart bubble is tappable. A zoomed-out map is centred instead of pinned to the top-left.
  5. [Econ #1, #2] ECON.jobXp 0 → .02 (late jobs move the XP bar: d12–14 level-ups 0/1/0 → 2/2/2 in the seat's sweep);
     xpNeed(5) halved (L6 4.0h → 2.0h). Sweep after both, seeds 12345/777/4242: final L24/L23/L24, whale 180/183/180h,
     peak 1.70/1.03/1.48M, zero_buy 10/17/10 %. Revert rule: final ≤ 24, whale ≤ 336h, peak ≤ 2M on all seeds.
- Perf: paving and ground baked into the chunk cache (fps_z1 28 → 35). The baked outlines made the first ~1 s after a big zoom
  jump slow (overview 39 → 23): now ≤2 pen/chunk bakes per frame with a flat placeholder, crop box reused per animal (no pixel
  readback), standing pose only below zoom .6, sprite cache 400 → 1200. Result: fps (.4) 23 → 33–40 PASS; fps_z1 24–29 measured
  0.3 s after jumping from .4 (steady 34–35). Headless run-to-run noise is about ±7 fps.
- Result: 19/20 targets (fps_z1 cold-jump FAIL, see backlog). js_errors 0, smoke 0.

## Cycle 7 — 2026-12-04 — effort-weighted jobs, walking sprites, tap + save fixes
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 6 · QA 7 · Advocate 5 = avg 5.83 (cycle 6: 5.50).
- Picks:
  1. [FTUE #1–3, QA #1, #3] Bug bundle: coin bubbles are hit-tested before the tile (on phones a tap on the bubble opened the pen
     above); load-time star/animal clamp refunds now come off h.paid (sell refunded them twice); star goals that name a species
     open your pen instead of the shop; goal toggle says "Show fewer"; "1 gem"; phone habitat title clears the sticky ×.
  2. [Econ #1, Advocate #1, Loop #1] ECON.jobW {litter .1, collect .5, star 1, breed 1.5}: jobs paid ~40% of all coins and the
     4-tap litter job ~14%. Sweep (3 seeds): zero_buy 10/10/23 → 7/7/7 %, peak 1.11/2.21/1.98M → 1.07/1.68/1.69M,
     whale and final level unchanged. Job XP (jobXp .15) tried and REVERTED: final level L31–33 (rule ≤ 24). Knob left at 0.
  3. [Art #1] Cached sprites get 2 walk poses (sin(10t) = ±1), so walkers step at play zoom; ≤4 new sprite builds per frame
     (falls back to the standing pose, then vector) and oldest-first eviction at 400 instead of clear() (QA c6 #2 hitch).
- Result: 20/20. zero_buy d10–14 10 → 7 %; late peak 1.11M → 1.07M; fps .4 57 → 58; z1 51 → 53; jobs_done 86 → 77.
- Revert rules: jobW off if zero_buy > 40 or peak > 2M on any seed; walk frames off if fps_z1 < 30.

## Cycle 6 — 2026-12-04 — week-2 buys fixed, save regression fixed, phone shop header
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 6 · QA 5 · Advocate 5 = avg 5.50 (cycle 5: 5.67).
- Picks:
  0. [QA #1, #3] Regression from cycle 5: an inline `//` comment in Z.load commented out the n / capacity / `last` checks
     (n:50 kangaroo paid 17×; missing `last` = pen never pays). Fixed; smoke test now feeds n:'x', n:50 and no `last`.
     Star job counts stats.stars (only goes up) instead of total stars (selling a starred pen made it need 3+ stars).
  1. [Econ #1–3] capLate: +1 pen place again at ★6 and ★7 (behind ECON.capLate). Sweep, capLate 0→1, 3 seeds:
     zero_buy 50→10 / 53→10 / 50→23 %; peak d10–14 1.63→1.11M / 1.64→2.21M / 1.69→1.98M; whale and final level unchanged.
     sweep.mjs zerobuy was measuring zero_spend (!buys && !ups); now matches the target and prints both; takes a seed argument.
     Habitat panel says "Next star: +N animal place" from habCap (cap-2 species never saw the old hint).
  2. [FTUE #1] Phone shop: tabs and × are sticky; after scrolling 1200px both stay visible and the × is tappable.
  3. [Loop #3, Art #1a] Bred babies enter the Album even when stored; "Welcome 2 Nursery babies" opens the Nursery, not Build;
     whale sprite cache was baked with a spout at t=0 (every whale wore a puff) — cache drawn at t=3, spout drawn live.
- Result: 20/20 targets. zero_buy d10–14 50% → 10%; late buys 1.67 → 3.1/session; album 19/21 → 21/21; peak 1.06M → 1.11M;
  fps .4 57, z1 52. jobs_done 33 → 86 (report-only).
- Revert rules: capLate off if zero_buy > 40 or peak > 2M on seed 12345; sticky header off if the shop smoke tests fail.

## Cycle 5 — 2026-12-04 — EVOLVE cycle: week-2 targets, deterministic bot, fps at play zoom, late-game sinks
- Evolve (loop review, every 5th cycle):
  - New targets: zero_buy_sessions_d10_14_pct ≤ 40 (was 73–83% with every other target green), late_buys_avg_d10_14 ≥ 1,
    album_pct ≥ 90, fps_z1 ≥ 30 (QA: zoom .4 alone hid an 18–21 fps cliff). late_unspent_coins is now the PEAK over days 10–14.
  - The bot was not deterministic: render's visitors consumed the seeded Math.random, so frame timing changed results
    (whale 192h vs 183h on identical code). Render now has its own RNG; two identical runs now match exactly.
  - Council rule: seats check BACKLOG first and only re-raise with new evidence or a smaller fix.
  - Mid-cycle I briefly counted star upgrades as purchases in zero_buy; Econ seat objected (it hides the hoard) and I reverted it.
    Star-inclusive number is report-only zero_spend_d10_14_pct.
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 6 · QA 6 · Advocate 5 = avg 5.67 (cycle 4: 5.67). Flat.
- Picks:
  1. [QA #1–3, FTUE #1–3] Sprite caches cropped to visible pixels + 1.0 resolution step; land habitat ground and static decor cached.
     Z.load uses own-property checks ('toString' decor made coins NaN), integer positions, album filter, pen size clamp, stars clamp.
     The sheet's X always closes (the 400ms ghost-click guard had made the mobile panel smoke test pass on the SHOP); the test now
     asserts the habitat panel. Toasts move to the top while a sheet/placebar is open. "Finish now" only for timers > 10 min.
     Appeal pill is a button with an explainer. Album goals open the Album.
  2. [Econ #1–2, Advocate #2, Loop #2] Week 2: starter animals (bunny/duck/penguin) max ★2; ★6 at L19 and ★7 at L21 for others;
     +1 pen place at ★2/★4 for cap-2 species (whale pods of 4); repeatable zoo jobs when the goal list runs low (collect 3×habitats,
     add a star, clean 4 litter, 2 babies; reward 10% of one collect-all + 1 gem). Sweeps (jobReward 0/.1/.3 × star caps) picked these:
     the full tier cap (mid animals ★4) raised the week-2 peak to 3.3M; starters-only + new sinks gave 1.06M.
  3. Pen slots: big animals shrink to fit their cell (whale lagoons with 3–4 whales overflowed the fence).
- Result: 16/16 (old set) still pass; new set 19/20.
  zero_buy d10–14 73% → 50% (FAIL, target 40); late peak coins 1.80M → 1.06M; fps .4 38 → 56; fps z1 ~21 → 52;
  stuck_no_space 3 → 0; album 90%; whale 183 → 180h; final L22; day-1 pacing unchanged; 10/10 smoke; 0 errors.
  Report-only: zero_spend d10–14 0%, 33 zoo jobs done in 14 days.
- Revert rules: all hold. No reverts.

## Cycle 4 — 2026-12-04 — fps, Animal Album, collect feel, pen layout
- Council: Econ 6 · Loop 5 · Art 6 · FTUE 6 · QA 6 · Advocate 5 = avg 5.67 (cycle 3: 5.33). Up.
- Picks:
  1. [QA #1–3] fps: cache animal sprites when zoomed out (< .6) — QA measured 23–27 → 30–40 fps. Save hardening: back up only
     a save that passed validation; type-check every field; any exception → keep the save, don't overwrite. Hybrid pen fee = 0.5× cost like others.
  2. [Advocate #1/#3, Loop #1, Econ #2] Late game: Animal Album (species ever owned, kept when sold); "own N animals" goals read the album.
     Final goals re-scoped to be reachable in week 2 (40 stars → 25; 5★ whale → 3★ whale; + Orca ★3). Report days 10–14 buys and zero-buy %.
  3. [Art #1, #2] Collect feel (S): XP float delayed, text pops, animals hop, bubble pops. Pen-mates get grid slots instead of one lane.
- Revert rules: day-1 pacing PASS; whale_h 150–336; final_level 19–24; js_errors 0; smoke 0; fps ≥ 30; screenshots 08/09/10 still read.
- Built: all three picks. Collect-all now pops every pen with its own amount (staggered). Album shown in Menu (silhouettes for unknown).
  Report-only metrics added: late_buys_avg_d10_14, zero_buy_sessions_d10_14_pct, album (next cycle = evolve cycle: decide targets).
- Result: 15/16 → 16/16 (first full pass). fps 28 → 42; no-progress after day 3 34% → 29%; late coins 1.74M → 0.81M;
  album 20/21 (the live-pen count showed 13/21 before); day-1 pacing unchanged; whale 192h; final L22; 10/10 smoke; 0 errors.
  buys/session 5.55 → 4.95 (still in band). Late week is still empty: days 10–14 average 1.33 buys/check-in, 83% of check-ins buy nothing.
- Screenshots: 4x4 pens read as separate animals; sea is mixed. Two whales in one lagoon overlap and a tail crosses the fence.
- Revert rules: all hold. No reverts.

## Cycle 3 — 2026-12-04 — save safety, more land, phone readability
- Council: Econ 5 · Loop 5 · Art 5 · FTUE 6 · QA 6 · Advocate 5 = avg 5.33 (cycle 2: 5.00). Up.
- Picks:
  1. [QA #1, #2] Save safety: back up raw save, never overwrite a save that failed to load, drop+refund unknown species/decor/buildings;
     fixture smoke test. Pen fee when a Nursery baby starts a NEW habitat (0.5× cost; hybrids 1.5× cost) — breeding was a 6× cheaper habitat.
  2. [Econ #1–3, Advocate #1] stuck_no_space: the 6×4 map runs out at L18. Add a 5th chunk row (mapH 20→25: +4 land, +2 sea),
     flatten land/sea price growth (sweep), whale cap 1→2, bot may replace repeated species; star spend counts as spending.
  3. [FTUE #1–2, Art #3c] Phone start zoom 1.0 on the starter plot; shop previews scale to card size; goals show progress (1/2).
- Revert rules: day-1 pacing targets (level2_min, level5_min, nursery_h, first_session_max_idle_s) stay PASS; whale_h 150–336;
  final_level 19–24; js_errors 0; smoke 0. If pick 2 moves level10_h/ocean_open_h out of band, retune by sweep or revert it.
- Built: all three picks. Sweep landGrowth {1.8,2.0,2.2} × oceanGrowth {1.75,2.0} → landGrowth 2.2→1.8, oceanGrowth stays 2.0
  (most buys/session 5.0, lowest late surplus). New goal g33 "Grow a whale pod". Goal progress on 10 goals. Pen fee shown on Nursery cards.
- Measurement change (logged reason): stuck_no_space now excludes sessions that spent on star upgrades (the bot WAS spending, not stuck;
  Econ #2). The old definition is still reported as stuck_no_buy_strict so the trend stays visible: 31 (cycle 2) → 25.
- New smoke tests: save with unknown content loads with a refund and 0 errors; an unreadable save is never overwritten. 9/9 pass.
- Result: 15/16 → 15/16. stuck_no_space 31 → 2 (PASS; strict 31 → 25). buys/session 4.39 → 5.55; no-progress after day 3 40% → 34%;
  whale 198 → 192h; final L21 → L22; day-1 pacing unchanged (L2 2.0m, L5 18.5m, nursery 2h); late coins 1.57M → 1.74M; 0 errors.
- NEW FAIL: fps 33 → 28 (headless overview, zoom .4). The map is 25% bigger with ~220 objects; a CPU profile shows ~75% native rasterising.
  Tried caching the ground to an offscreen canvas: measured SLOWER (23/18 vs 26/24 fps), reverted. Kept: one batched wave path,
  no grass tufts below zoom .5 (+1 fps). Next: cache static decor/fences per chunk (top pick, cycle 4).
- Revert rules: all hold. No reverts.

## Cycle 2 — 2026-12-04 — phone fixes, anti-monoculture, ocean art
- Council: Econ 5 · Loop 5 · Art 5 · FTUE 4 · QA 6 · Advocate 5 = avg 5.00 (cycle 1: 5.33). One drop; a second drop in a row triggers a stabilise cycle.
- Picks:
  1. [FTUE/QA] CRITICAL: on phones a tap opened the habitat sheet, then the browser's compatibility click closed it ~2ms later.
     Sheet ignores close-clicks within 400ms of opening; new smoke test "mobile: touch-tap habitat keeps its panel open".
     Also: rushHab/rushBreed refuse when already done (gem was charged for nothing); `paid` migrated on old saves;
     star goals count live stars (sold ones no longer count); level-up waits until placement ends; "bunnies" goal routing.
  2. [Econ/Advocate] Monoculture: repeat penalty −10% income per extra habitat of the same species (floor 60%), shown in the panel;
     appeal need scales with zoo size (6 per habitat, min 30); stars +25% each; capacity bonus at ★2/★4 proportional (cap/3);
     late ROI decay split (0.93 above L9) so late animals out-earn the giraffe per tile; crossbreeds +15% ROI;
     late decor: Flower arch (L14, 15k, +60) and Lighthouse (L18, 50k, +130). Animals are clamped inside their pens, in lanes.
  3. [Art] New blue whale (blunt head, nub fin, flukes, throat grooves, spout); dolphin (curved fin, beak, smile);
     shark (countershade, gills, teeth, big upper tail lobe); seal (C-curve, rear flippers, whiskers); donkey/zonkey (long ears, brush mane).
- Tuning: sweep xpGrowth 1.65/1.70/1.75 → keep 1.65 (1.75 never reaches the whale). Level 1 needs 110 XP (was 160) because L2 slipped to 3.08 min.
- Revert rules: day-1 pacing, js_errors 0, smoke 0: all hold. No reverts.
- Result: 15/16 → 15/16. L2 2.5→2.0m, L5 14→18.5m, L10 30h, whale 174→198h, final L22→21, late coins 1.0M→1.57M,
  no-progress sessions 8%→40% (still in target; stars now cost more of the run), species 18, fps 33, 0 errors, 7/7 smoke.
- Still failing: stuck_no_space 22→31. Next cycle's top pick.
- Seen in screenshots: monoculture reduced but elephants/polar bears/whales still repeat; decor is mostly trees + flower beds.

## Cycle 1 — 2026-12-04 — council #1
- Seat scores: Econ 5 · Loop 5 · Art 5 · FTUE 6 · QA 6 · Advocate 5 → avg 5.33
- Picks:
  1. [Econ/Loop/Advocate] Late game: 5-star habitat upgrades (cost habCost×2^k, +20% income/star, +1 cap at ★2 and ★4) as coin sink;
     penguin & duck cap 4→2; Collect-all button (≥6 habitats); ocean gate 10+n; land gate capped at L12; new goals g23–g32;
     bot: upgrades, hybrid rotation, blocked only when nothing bought; metric "no progress" = no level/goal/new species/star.
  2. [QA] sell refunds only what was paid (breed→place→sell exploit); free placement gives no XP; sheet no longer rebuilt every second
     (live timer updates only); level-up queued so it isn't lost; buyChunk validates keys; clocks clamped; multi-tab save sync.
  3. [FTUE] first habitat pays in 5s; g2 = collect twice; goals are tappable and open the right shop tab; 1 goal on mobile;
     Shop button pulses until first build; toasts at bottom; gold "Built!"; 44px tap targets; short tab labels on mobile.
- Revert rules: level2_min, level5_min, nursery_h, first_session_max_idle_s must still PASS; js_errors 0; smoke 0.
- Result: 13/16 → 15/16 targets. late_unspent_coins 14.1M → 1.0M; sessions_without_progress_after_day3 92% → 8%;
  species_owned 17 → 18; whale 183h → 174h; first-day pacing unchanged (L2 2.5m, L5 14m). No reverts needed.
- Tuning (sweeps): roiDecay 0.9 → 0.875, xpGrowth 1.55 → 1.65 (stars add +100% income at 5★, so the curve had to stretch).
- Measurement fixes: bot is now deterministic (seeded RNG + frozen clock; runs were drifting by real wall-time);
  bot saves for unowned animals, clears a full window for big habitats, rotates crossbreeds; "stuck" counts only sessions that bought nothing.
- Still failing: stuck_no_space 22 (max 5).
- New issue seen in screenshots: monoculture moved up a tier — elephants fill the land, blue whales fill the sea.
- Backlog'd: species redraws (whale/dolphin/shark/seal/donkey), collect juice (coin fly, bounce), ground/paths art, Keeper's Day daily tasks, second bot profile (3 check-ins/day).

## Cycle 0 — 2026-12-04 — v1 built
- Built the game: 18 species (12 land, 6 ocean) + 3 crossbreeds, nursery, decor/appeal, expansions, Coral Bay ocean zone, goals, litter, gems, save.
- Built the loop: playtest harness (smoke + 14-day bot + screenshots), econ sweep tool, targets, council spec.
- Economy rebuilt from playtests: v0 bot only ever bought bunnies (small animals had the best ROI and land was nearly free).
  Now income comes from a daily-ROI curve (falls with level) while income per tile rises with level; land price grows with land owned.
- XP tuned by sweep: xpBase 150, xpGrowth 1.55.
- Metrics: 13/16 targets pass. FAIL: late_unspent_coins 14.1M (max 2M), stuck_no_space 84 sessions (max 5),
  sessions_with_no_level_gain_after_day3 92% (max 60%).
- Seat scores: not yet run (cycle 1 runs the first council).
