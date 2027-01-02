# Backlog


Format: [impact/effort] item — source/evidence

Tested-failed, do not retry: one fixed goal instead of two late, and a casual third-card job at L10–17 for three visits a day (c230 Loop #3: helps only the plain bot, Diamond later); all-rare families in Next point (c230: a star is always cheaper, no change in 30 days); Okapi at L21 with xpNeed ×1.10 from L23 (c227: L26 on 2 of 3 seeds, Diamond day 27.5); paying already-met goals in the same pass (c226: L26, Diamond day 27.6); late sinks that add stars (c150: star slots from wild projects, late_unspent 3.83M → 4.01M; c149: ★12/★13 two levels earlier, 3.71M → 3.94M — stars raise income); twins (c146: final L26, L10 24h → 13h, whale 159h); Pizzly at L21 (c143: final L26); (c128 Econ #2, 21 days × 3 seeds): payback star cap from L19 (c125/c109 Econ #1); xpNeed ×1.1^(L−24) (c125 Econ #3); Lv 20+ goals pay ≥ .2 round (c119 Econ #3); late goal coins .3–.5 round (c73/c79/c88/c97/c106). c122 Econ #3 (1.08) is the same mechanism, untested.; animals from level 27 at 3.3 instead of 2.2 (c251 Econ #2, measured by c254 Econ in three games: still bought 0 to 9 h after they unlock, 3/4/2 instead of 2/1/1 of 84 visits without a result); a second Sheep and Fox as steps at level 5 (c253); "Expand your island" only from level 3 (c254 FTUE #2, c256: 16 of 328 instead of 4 visits without a result in week 1). Every faster start moves the gap at levels 11 to 16 (Elephant, Liger, Album) onto a visit; that gap comes first

OWNER PRIORITY (2026-12-07), in this order, before council items:
1. [done c155] Zoo grade (Bronze I → Diamond, HUD medal, sheet, gems per grade)
2. [done c156] Litter all game, cleaning pays, Litter Bin, Sweeper Cart, Clean in the grade
2b. [done c157] Grade and litter on return (best grade on the HUD, ≤3 litter while away, bins/carts that work, rows with routes, litter redrawn)
PERF (from c173; c174 did the bake side): steady z1 at full resolution on this host is ~24–33 fps and raster-bound across every layer (toggling land/sea animals, clips, guests or decor each moves it less than the ±5 run-to-run noise). Left: fewer pixels per frame at full resolution (e.g. bake the static pen fences and props into the ground layer, draw guests only on visible tiles, skip the sea crests under the HUD), each A/B'd on 6+ samples.
ART REVAMP (owner, 2026-12-21): finished in c217–c219 (js/beasts.js, js/scenery.js, js/objects.js). Next council: Art and Style score it from scratch again.

AMBER ISLAND (owner's focus since 2026-12-23; before everything else)
- NAMES (owner, 2026-12-23): real wild species, as specific as Woodpecker or Humpback Whale; no dogs, no farm animals
- [high/L] (c278 Advocate #1) "Open the gate": a golden pen at ★8 loses its front fence and gets two empty plots as its range, in place of its ★9 and ★10. Still one big animal with its badge
- [high/M] (owner, c275 Loop #2, Econ #2b, Advocate #3c) The link between the islands: a baby raised on one for a card on the other, or a crossbreed of Fox and Fennec Fox. Pay always as a share of a round of the island that receives it, once a day. REVERT if the main zoo's day 28 moves by more than .2 of a level
- [med/S] (c275 Loop #1d) Two report-only numbers in the playtest: visits without a finished card and empty goal lists on the island
- [med/S] (c276) Checks that measure time fail by chance when the machine is busy (first pictures of a full zoo, pinch, bubble over a standing animal, tap that starts a move): run their block once more alone before calling it a failure, and say so in the report
- [low/S] (c275 Art) Smallest moves of the main zoo: okapi, wolf, bison, penguin; the Sea Lion's face slides to the rim of its head in its move. Animals still close to their floor: camel 18, snow leopard 19, polar bear 22, lion, rhino 23, liger 24

COUNCIL c347, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8, Advocate 9.5, Style 9.5, Slop 9; bugs and art first; done in c348: QA #1/#2/#3, First-Time #1/#2/#3, Art #1/#2/#3, Style #1/#2/#3, Slop #1/#2/#3, Advocate #2/#3, Economy #1; full reports: the workflow wf_a51182a0-aa6, drafts in scratchpad/keep347k/)
- [high/M] (c347 Advocate #1) One album in place of five lists: a tile for each animal in the coat of its pen on the ground of its pen, four dots for the four of its family (gold = rare), a gold edge for the gold fence, its Trophy and its baby by boat as small pictures; a grey shape with its level where one is missing; a tap opens the pen. Draft for both islands: album.js (4 KB). The Menu of day 50 goes from 171 chips and 4,791 px to 14 chips, 45 tiles and 2,423 px. REVERT if slop_words_menu_d14 > 26
- [high/M] (c347 Economy #2) Wild plots of the main zoo show nothing until their last point (three a day: 68 to 74% of the coins of weeks 8 to 11): the three steps of js/rise.js on the lawn too (ground of its kind at .62 of its size, full size without the old bushes, first plants), and on both islands an empty nest, burrow or stump at half the points of the animal. REVERT if fps_z1 < 30 or a step covers a pen, a path or a piece of the player
- [high/S] (c347 Loop #1) A second ending for each of the five scenes at the waterhole (114 of 128 visits play one of five scripts, in a race the same side always wins); which one plays follows from the letters of the pair. Draft: second_endings.diff. Then: the two of `dive` further apart when the guest is large, a turn for the giraffe instead of a somersault. REVERT if an actor runs on the water or a scene lasts over 7 s
- [med/S] (c347 Loop #2) After 72 hours or more up to ten animals in the picture do their move one after another with a heart, once, no words, no pay (draft: missed.js; wait until they are painted); "Add to Home Screen" as a chip of the Menu from the second day on where the browser offers it. REVERT if it covers a ready nest or the arrival of the season
- [med/S] (c347 Loop #3) After the last wild plot the card falls back to the old count of points ("Fund 2970 wild projects 2406/2970", 23 visits in a row): count the open steps from the points of that moment ("0/170"); on the island the chain goes on after 24 plots. REVERT if an old save is paid more than one step at once
- [med/M] (c347 Economy #3) With the numbers for c296 Econ #3: after the Rainbow (day 36 to 60) 110 to 190 gems a week have nothing to fill. Four looks of both landing places in the row of the pond: Jetty Lamps 200 (island level 32), Flower Tubs 240 (34), Fishing Boat 280 (36), Pennants 320 (39)
- [low/S] (c347, by id) A tuft of grass of the lawn sticks out cut in half under the front edge of the clay heap; the bank at a quarter sits in a pale ring of its own that does not join the shallow water of the coast; on a desktop the cursor is "grab" over everything, a pointer over what answers; at 320x568 the line "Next: Nursery" of the level sheet is cut off; behind "2 more goals" a skeleton could read "Next bone tomorrow"

COUNCIL c344, average 9.06 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 7, Advocate 9.5, Style 9.5, Slop 9; bugs and art first; done in c345: Art #1/#2/#3, Style #1/#2/#3, Slop #1/#2/#3, First-Time #1/#2/#3, Advocate #1/#2/#3, Loop #2, QA #2/#3; QA #1 was repaired at once, between the cycles; in c346: Loop #1, Economy #2; in c347: Economy #1/#3, Loop #3; full reports: the workflow wf_3911d9e0-8c9, copies in scratchpad/k344/<seat>/)
- [low/S] (c344, by id) Green reeds of the free ponds on the lawn in winter; the sea lion moves least now (.37). Bar "Another · 20" after the card's trees are planted

COUNCIL c341, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9, QA 8.5, Advocate 9.5, Style 9.5, Slop 9; bugs and art first; done in c342: QA #1/#2/#3 (c341 part), Style #1/#2/#3, Art #1, First-Time #1/#2/#3, Slop #1/#2/#3a, Economy #2 (with the open pens); in c343: Loop #1/#2, Advocate #1/#2/#3, Art #2/#3; in c344: Economy #1ab, Loop #3; full reports: the workflow wf_6357d223-65d, copies in scratchpad/k341/<seat>/)
- [low/S] (c341 Economy #3, c335) The seven starters get all 21 fences in three moments (levels 24, 28, 33): two animals a level from 24 to 35. REVERT if home moves by more than .3
- [low/S] (c341 QA #3, by id) c340 lines no check notices: "Open pens" in the Menu of the island, the leap painted for both sides, a tank or river pen beside an open pen; the c340 check of the reward line waits a fixed 1.5 s. `.card .tros` in game.css is used by nothing. server/schema.sql still has the A-Z rule for names

COUNCIL c338, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c339: QA #1/#2/#3, the evening (Art #1, Loop #2, First-Time #1, Style #1, Advocate #1), Style #2/#3, Economy #1 (repair), Slop #3c; in c340: Loop #1/#3a, Economy #2/#3, Slop #1/#2/#3, First-Time #3, Art #2/#3; in c341: Advocate #2, First-Time #2; full reports: the workflow wf_a6782086-171, copies in scratchpad/k338/<seat>/)
- [low/S] (c341, measured) By night at zoom 1.5 a frame takes 1.6 ms more script than in c338 (8.8 against 7.2), at zoom 1 nothing: lanterns, or the light cut to an animal before a badge

COUNCIL c335, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c336: QA #1/#2/#3, Style #1/#2/#3, Art #1/#2, First-Time #1/#2/#3, Slop #1/#2/#3, Advocate #1; in c337: Loop #1/#2/#3, Advocate #3; in c338: Economy #1/#2ab/#3, Art #3; in c339: Advocate #2, Art #1; full reports: the workflow wf_3b378054-817, copies in scratchpad/k335/<seat>/)
- [low/S] (c335, by id) At level 33 seven starter pens get their gold fence in one visit: one a level from 28 to 34. The see-through animal reads as lying on top of the Giant Oak's crown (outline at .55). Smallest moves: shark, sealion, chimp, orangutan, seal. Serval behind the Caraval Trophy on a level-33 island. In the picture pack day_evening, film_land, film_sea, greet_a/b and water2 row 1 do not show what their names say

COUNCIL c332, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c333: QA #1/#2/#3, Style #1/#2/#3, Art #1/#2b, Slop #1/#3; in c334: Economy #1/#3, Loop #2, Advocate #1/#3, Slop #2, First-Time #1/#2/#3; in c335: Loop #1, Advocate #2, Art #2a; in c336: Loop #3, Art #3; full reports: the workflow wf_1b65a0a2-76c, copies in scratchpad/k332/<seat>/)
- [low/S] (c332 Art, Style, by id) the Warthog's face lies behind the golden Leopard for 38% of the time on a day-42 island; the bone bed has a third kind of red rock

COUNCIL c329, average 9.25 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 9, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c330: Style #1/#2/#3, Art #1/#3, First-Time #1/#2/#3, QA #1/#2/#3, Advocate #1/#2, Loop #1, Slop #1/#2/#3; in c331: Economy #1/#2/#3, Loop #2/#3; in c332: Advocate #3, Art #2; full reports: the workflow wf_18979a4a-548, copies in scratchpad/k329/<seat>/)
- [low/S] (c329 Slop #1, Art, by id) from 140 points on a neighbour has room for 14 to 17 plots only; greet_a/b.png and half of the film sheets show the island sheet; reports/shots is older than c327

COUNCIL c326, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c327: QA #1/#2/#3, Style #1/#2/#3, Economy #1, Advocate #1/#3a, Art #1, Slop #1/#2/#3a, First-Time #1/#2; in c328: Loop #1/#2, Art #2, Economy #2, First-Time #3; in c329: Advocate #2, Economy #3, Art #3, Slop #3c; in c330: Loop #3, Slop #3b, Advocate #3 as a trim; full reports: the workflow wf_9b8278eb-d05, copies in scratchpad/k326/<seat>/)
- [low/S] (c326 Art, by id) the shark moves only its tail (its dash is made of two pictures), the sea lion only its flippers (its head stays under the ball)

COUNCIL c323, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c324: QA #1/#2/#3, Style #1/#2/#3, Loop #1/#3, First-Time #1, Economy #3, Advocate #2, Art #3, Slop #3 b to f; in c325: Art #1/#2, Economy #1a/#2, Slop #1, First-Time #3; tried and failed: Economy #1b, six a day +.24 on day 14; in c326: Advocate #1, Slop #2/#3a, First-Time #2 (without the split of 'Reach 30 appeal'); full reports: the workflow wf_fb3be187-234, copies in scratchpad/k323/<seat>/)
- [med/M] (c323 Advocate #3) "A walk round the zoo" at the end of a visit: when #nextBtn stands and no finger for 6 s, cards and tags slide away and the view glides from pen to pen, the longest unseen first; any touch ends it. REVERT if fps_z1 < 30 or a tap is lost
- [low/S] (c323 Art, by id) bushes under the weekly parade do not give way; golden Woodpecker, Bushbaby, Tortoise, Crane, Owl as flat as Trophies (keep mask, wing bars, spots); deer: standing, first step and half move almost one picture; chimp: the full move a jump with both arms up
- (c323 QA #3, small) "Place 3 decorations" counts hedges, which go back for their full price: left as it is, the pay is the card's and comes once

COUNCIL c320, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c321: QA #1/#2/#3, Style #1/#2/#3, Art #1/#2/#3, First-Time #1/#2/#3, Advocate #2, Slop #1/#3; in c322: Economy #1/#2, Loop #3; in c323: Slop #2, Loop #2, Advocate #1/#3b; full reports: the workflow wf_1cad6bc4-569)
- [med/S] (c320 Advocate #3a) After a Trophy is placed the bar stays: "Another · 4.7M" with the ghost of the next one beside its pen (nine Trophies 12 taps instead of 36). REVERT if one is bought without being wanted
- [low/S] (c320 Slop) gemdec.png and gemshop.png (1.2 MB, unused, from c11) in the repo root: the owner's word before they go
- [high/S] (c320 Loop #1) Main zoo, days 8 to 28: 62 to 76% of the cards are stars or breeding. The animal of the day as a riddle from level 10 to 40: the pill shows a round close-up of its coat instead of its face; found without the pill, the coat becomes a mark on its album chip. Onager, Kangaroo, Camel, Capuchin, Polar Bear and Goat need a crop of their own. REVERT if home on day 28 moves by more than .1 or the gift is fetched on fewer days
- [med/M] (c320 Econ #3) After the last plot coins buy only XP: a finished plot becomes another landscape (the picker stays, price of the next plot, new animal in its next variant, its family walks to the jetty). REVERT if level 50 comes more than a day earlier, or a plot changes without the player's choice
- [low/S] (c320 Art, by id) sealion (four of six pictures of its move differ in a flipper only), chimp, orangutan and seal (arms only); a lone Stone Wall piece reads as a crate; low bushes should squash under a finger like the trees
- [low/S] (c320 Style) The check "water of one kind: the shower only from a raised trunk" fails now and then

COUNCIL c317, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c317's fix: QA #1; in c318: QA #2/#3, Style #1/#2/#3 and its two small ones, Art #1/#2, Economy #1/#2, First-Time #1/#2, Loop #1, Advocate #1a/b, Slop #1/#2/#3 without 3c; in c319: Art #3, Advocate #3; in c320: First-Time #3, Loop #3, Advocate #2 for two of the four grounds, Slop #3c; full reports: the workflow wf_bf9b138c-54a)
- [med/S] (c317 Loop #2b) Main zoo from day 45: one plinth card per parade set instead of 135. REVERT if a late visit ends without a finished card or home on day 56 moves by more than .1
- [high/M] (c317 Advocate #1c) A gathering place: the flag of the set stands in the open lawn, its animals wait beside it from the day after their birth, the parade sets out from there. A free 4x3 spot was there in both zoos checked. REVERT if fps_z1 < 30 or a first parade is not seen on the day it is ready
- closed (c317 First-Time): "Reach 7 habitat stars" (c308 FTUE #2): measured in a copy, the countdown stood first for 184 s with it, 185 s without

COUNCIL c314, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c317: Art #3, Art by id, Style #2, QA #3c; done in c316: Econ #1, Loop #2, Advocate #1 (parades), Advocate #2a; done in c315: QA #1/#2/#3 without FLAKY in broken.mjs, Loop #1/#3, Style #1/#2 without front views of birds and Meerkat, #3, Art #1/#2, #3 without the Lemur, hay and floe, Slop #1/#2/#3, FTUE #1/#2/#3, Econ #2/#3, Advocate #3; full reports: the workflow wf_56343151-207)
- [med/M] (c314 Advocate #2b) The home animal tapped last is the wish: its face beside the "Next" line of the level sheets, first and largest on its own level, its card first once the purse can pay. Nothing says so on the title. REVERT if level5_min leaves 8 to 25 or empty visits of week1 rise

COUNCIL c311, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c312: QA #1/#2/#3 without broken.mjs printing the failed check, Style #1/#2/#3, Loop #2a/#3, Art #2a, FTUE #1/#3, Slop #2/#3, Advocate #3a/b; in c313: Art #1/#2b, Econ #1/#2, FTUE #2; in c314: Advocate #1, Slop #1, Art #3, QA #3e; full reports: the workflow wf_79449627-46e)
- [med/S] (c311 Econ #3) Amber Island: all golden families come within a week. A found colour returns within 5 tries there instead of 3; three seeds at one, three and six a day first. REVERT if an island visit ends without a finished card, or once a day has fewer than 8 golden families on day 56
- [high/M] (c311 Loop #1) "Days out" begins on day 32 at three a day, its first week is one film: from level 18 Hedgehog, Beaver and Heron of the lawn are hosts too, without a card (copy: k311/loop/proto2). Needs a place rule: no tree in front of either. REVERT if home on day 28 moves by more than .2 over 12 seeds or fps_z1 < 30
- [med/S] (c311 Advocate #3c) The opening view shows the same corner on 11 of 13 visits: 3 points off for a place near the last two openings. REVERT if an egg, a pup or a waiting Mallard is out of the first picture

COUNCIL c308, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c309: QA #1/#2, #3 without some of the broken lines, Art #1a, #2 without the Crocodile, Style #1/#2/#3, Economy #1, FTUE #1, #3c, Slop #1, #3 without the folds; in c310: Advocate #1, Loop #1, Slop #2, #3d, FTUE #3a/b, Art #3; in c311: Advocate #2, Loop #3, the Crocodile of Art #2; in c312: Art #1b/c; Advocate #3 and Loop #2 go on as c311 Advocate #1 and Loop #2b; full reports: the workflow wf_e2e9aa3f-666)
- [med/M] (c308 Econ #3) The Leopon: from home level 38 "African Lion + African Leopard" of Amber Island in the Nursery; the last new home pen had come at level 33. REVERT if home on day 56 at three a day moves by more than .2
- [low/S] (c308 QA #3c) Lines no check watches: fitPens without its .75 limit, faces that stay while placing, faces for a swapped rare, the calf in its pen during a story, a calf given after one drinker is greeted, the heart of a wet calf, a bone on the other island

COUNCIL c305, average 9.19 (Economy 9.5, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 9; bugs and art first; done in c306: QA #1/#2, the checks of #3 named there, Style #1/#2/#3, Art #1/#3, #2 without the place of the baby in small pens, Slop #1/#2/#3, Advocate #2, Econ #3; in c307: Loop #1/#2, FTUE #1/#2/#3; in c308: Advocate #1/#3, Econ #1, #2a, Art #2c; full reports: the workflow wf_a43aae0a-f58)
- [low/S] (c305 Econ #2b) An island level that opens nothing (37, 40 to 43; 31, 33 and 35 have beds since c306) gives 10 points to the next wild plot, with its picture and bar on the level sheet
- [low/S] (c305 Art #2, the rest) A small kick for the young kangaroo, a small beat of the wings for the duckling; the young Crocodile's snout under its own badge; chimp, seal and orangutan move only an arm

COUNCIL c302, average 9.06 (Economy 9, Loop 9.5, Art 9, First-Time 9.5, QA 8.5, Advocate 9.5, Style 9, Slop 8.5; bugs and art first; done in c303: QA #1/#2, the checks of #3 named there, Style #1/#2/#3, Art #1/#2 without the kangaroo's leaps, #3, FTUE #1; in c304: Advocate #1/#2/#3 without the button for Trophies placed before, Slop #1/#2/#3; in c305: Econ #1/#2/#3, Loop #3, FTUE #2 without the words "3 more appeal", #3; in c306: Loop #1; full reports: the workflow wf_7126c8fe-8ca)
- [high/M] (c302 Loop #2) "Five in a row" at home the day after the flight (and in zoos that never had the egg): a nest with five eggs, one hatches each day, the row behind the free Mallard grows and stays. REVERT if empty visits of week1.mjs rise, or fps_z1 < 30
- [low/S] (c302 Art #2, the rest) The kangaroo leaps half a tile twice in its move; dust behind the buffalo; the Red Fox's pounce goes in steps of .48 of its outline (wanted .38)
- [low/S] (c302 QA) At zoom .35 the coins of two pens beside the nest hang on the same spot; lines no check watches: R.holeAt set by the drawing, the idle swap that throws out the pair of an untold story, the gems of a completed star step on the card, "Welcome a baby" at 2%. Another seat or chance picks three of the lines to break in each cycle (docs/LOOP.md)
- closed (c302 Econ): ★13 / ★14 on the island (c299 Econ #3): measured with the three pens, plots on day 42 fall from 12 to 7

COUNCIL c299 (bugs and art first; done in c300: QA #1/#2/#3, Econ #1/#2, Style #1/#2/#3, Loop #1/#2, Slop #1/#2/#3, FTUE #1 without (c), #2, #3 without the close view, Advocate #1a, Art #2; in c301: Art #1, the badge of Art #3, Advocate #1b/#2, Loop #3, three late pens of c296 Econ #2; in c302: the light of Art #3, four of the weak moves; full reports: the workflow wf_c03f1ad8-f14)
- [med/M] (c299 Advocate #3) "Postcard": a camera on the grade sheet paints the island without HUD, 1200x900, with a white edge, the zoo's name and its medal; navigator.share where there is one, else a download. Never by itself, no reward. REVERT if slop_words_menu_d14 > 26
- [low/S] (c299 FTUE #1c, #3) After a purchase that began at "Next point: 5 appeal" the bar says "3 appeal to go"

COUNCIL c296 (bugs and art first; done in c297: Art #1/#2, Style #1/#2, QA #1/#2, most of #3, FTUE #3, Slop #1; in c298: most of Art #3, Style #3, FTUE #1/#2, Slop #3, half of Advocate #3; in c299: Loop #1/#2, Slop #2, Advocate #1, Econ #1, the River Hippo; full reports: the workflow wf_2d715509-d56)
- [low/S] (c296 Advocate #3) OWNER'S CALL: a second tap for "Finish now" on pens ("12 gems for +244k?")
- [high/M] (c296 Advocate #2) "Showtime" at home in place of the one tap on the animal of the day: the view comes close, guests run to the fence, the move, two hearts as encores, a mark in the album. REVERT if fps_z1 < 30, slop_words_menu_d14 > 32, home on day 28 moves by more than .2
- [med/M] (c296 Loop #3) A rain day, one in seven: 40 s of rain on opening, puddles, four animals that enjoy it; on the island the desert blooms for a day. No card, nothing to miss. REVERT if fps_z1 < 30
- [low/S] (c296 QA #3, the rest) Checks that still miss a broken line: landing for a paid look, no growing during a story or a visit, a begun card survives the new guest, what counts as "not quiet" for amber, the rare coat on the boat button, no amber sign during a story

COUNCIL c293 (bugs and art first; done in c294: Style #1/#2/#3, Slop #1/#2/#3, QA #1/#2/#3, FTUE #1/#2, Advocate #1, Art #1a/b/d, #2, the Meerkat's arm of #3, Loop #1, Econ #2/#3; in c295: Advocate #2, FTUE #3, Loop #2/#3, Econ #1 without its rule of one long card, see the log; in c296: the rest of Art #3, Art #1c)
- [med/L] (c293 Advocate #3) Tank to tank, once a day at home from the second tank on: a leaper visits its neighbour (dolphin, orca, wholphin, seal, sea lion, otter, walrus; turtle, shark, beluga, whale as hosts), "Tank friends 3/28". REVERT if fps_z1 falls below 30, slop_words_menu_d14 above 32 or home on day 28 moves by more than .2

COUNCIL c290 (bugs and art first; done in c291: Style #1/#2/#3, Art #1/#2, Slop #1/#2/#3, Advocate #1/#2, the crab of #3, QA #1/#2, most of #3, FTUE #1/#3, #2a, Loop #1, Econ #1; in c292: Loop #2, Art #3 without the Meerkat; in c293: the Meerkat, Econ #3; tried and taken back with numbers in the log: Advocate #3a, Loop #3 as goal cards, FTUE #2b)
- [low/S] (c290 QA #3, the rest) Checks that still miss a broken line: the 1.5 s wait after a tap in wildCame, no badge on the stage, babies hidden during a story, no flowers under rocks, the order of live trees
- [low/S] (c290 FTUE #2b) The island's first quarter of an hour still has waits of over 200 s; finds sooner emptied day 4, so it needs something else

COUNCIL c287 (bugs and art first; done in c288: QA #1/#2/#3, Art #1/#2/#3 without the water, Advocate #1/#2/#3, FTUE #1/#2/#3, Slop #1/#2/#3, Loop #1/#2, Econ #1 in the form of Advocate #1, Econ #2; in c289: Style #1/#2/#3, Loop #3; in c290: Econ #3 with lower prices, the weakest of Art). Nothing of it is left

COUNCIL c284 (bugs and art first; done in c285: Style #1/#2/#3, Art #1/#2/#3, QA #1/#2/#3, FTUE #1/#2/#3, Slop #1/#2, half of #3, Loop #2, Advocate #3, Econ #1/#2; tried and taken back with numbers in the log: Advocate #2, the star card of Slop #3, Econ #3)
- [med/L, M for four] (c284 Loop #3) Ten more stories, each a free animal with a pen animal, after its arrival: Lilac-breasted Roller rides on the Blue Wildebeest, the Dung Beetle's ball rolls into the pond, Shoebill and Crocodile stare each other out, Crowned Crane and Secretary Bird dance; then Tortoise and Gazelle, Hyrax and Hyena, Guineafowl and Caracal, Woodpecker and Fennec Fox, Bushbaby and Lemur, Agama and Meerkat. Goals "See 15 / 20", gems only
- [high/M] (c281 Advocate #2) "Your wish": on the level-2 sheet six portraits from the poster, one tap; its face at the end of the XP bar, "Lion in 3 levels", its card first when it opens. REVERT if slop_words_start or level5_min get worse

COUNCIL c278 (bugs and art first; done in c280: Art #2, Econ #2, Loop #2 by free animals; done in c279: Style #1/#2/#3, Art #1, Art #3, QA #1/#2/#3, FTUE #1/#2/#3, Slop #1/#2/#3, Econ #1, Loop #1, Loop #3 without gems spent on the island, Advocate #2/#3)
- [low/S] (c278 QA) Lines no check watches: celebrations kept across a crossing, the crocodile falling dry when placed, its snap splashes, hay at the back rail
- [low/S] (c278 QA) A level sheet that waits on the other island is gone after a reload
- [low/S] (c278 Art) Three or four rosettes on the Leopard's tail instead of bars; giraffe and deer haunches

COUNCIL c275 (bugs and art first; done in c278: Econ #2 without the boat's cargo, Econ #3; done in c276: Art #1, Art #2, Art #3 without the waterhole, Style #1/#2/#3, QA #1/#2/#3, FTUE #1/#2/#3, Slop #1/#2/#3, Econ #1, Loop #1a/b, Loop #2 the button, Advocate #1 without fewer Nurseries, Advocate #3a/b)


COUNCIL c272 (bugs and art first; done in c273: Econ #1, Advocate #1, QA #1/#2/#3, Style #1/#2/#3, Art #1/#3, Art #2 without the owl's mangrove rule for new pieces, Slop #1/#2, the Back row of Slop #3, FTUE #1/#3, Loop #1 by a card that shows the count; done in c274: Advocate #2, Loop #2/#3, FTUE #2)
- [med/S] (c272 Econ #2) Once a day, levels 23 to 26 are the slowest of the game because card XP halves at level 25. Keep .03 for Z.visits <= 1.5. REVERT if day 56 at one visit a day passes level 33
- [low/S] (c272 Econ #3) From level 49 on XP need grows 1.2 a level while income is flat: level 56 on day 139 at six visits, 255 at three. 1.06 from level 48 on. REVERT if level 50 comes more than a day earlier
- [med/M] (c272 Advocate #3) From day 47 a plinth card on every visit, 135 in all. One card per five Trophies ("Marble plinths 2/5") with a moment at the fifth; the long goal counts "Wild plots 10/12" once land has begun. REVERT if any late visit ends without a finished card
- [low/S] (c272 Slop #3) Two old screenshots (gemdec.png, gemshop.png) and reports/d28.md are tracked and used by nothing


COUNCIL c269 (bugs and art first; done in c270: QA #1/#2/#3, Style #1/#2/#3, Art #1/#3 and the cut flowers of #2, Slop #1/#2/#3, Loop #1/#2, FTUE #1, Advocate #1, the Breed button and the Welcome of #3; done in c271: Advocate #2, Econ #1/#2, Loop #3, Art #2; Econ #3 no longer matters, the gold button gives all; done in c272: FTUE #2, FTUE #3 without the iPhone)
- [med/M] (c272, owner should decide) Carry a zoo to another device or into an iPhone home-screen app: a code to copy in the Menu. It adds one row; without it an iPhone app would start empty, and Safari may delete the save after seven days without a visit
- [low/S] (c271) After the last plot has its animal (six visits a day, about day 80) projects leave nothing again


COUNCIL c266 (bugs and art first; done in c267: Style #1/#2/#3, QA #1/#2/#3, Art #1/#2/#3, Slop #1/#2/#3, Loop #1 for the big pieces/#3, Econ #1/#2/#3, FTUE #1/#3, Advocate #2/#3; done in c268: Advocate #1, Loop #2)
- [low/S] (c266 Loop #1, rest) The first Trophy card still lapses before it can be paid; holding it cost .23 of a level by day 28 (12 seeds, three visits a day)
- [low/M] (c266 Art #2, rest) A guest on the swing, on the bridge or in the maze


COUNCIL c263 (bugs and art first; done in c264: QA #1/#2/#3, Style #1/#2/#3, Slop #1/#2/#3, FTUE #1/#2/#3, Econ #1/#2, Loop #1, Art #3 without the moving Trophies; done in c265: Art #1, Art #2; done in c266: Advocate #2 and three pieces of Advocate #1)
- [low/S] (c265) The price tag of the next plot lies on an animal in 3 of 41 views and on a face in 5 of 41 on a phone, now that animals walk further: weigh the places by how long an animal is there, not by the whole zone (tried in c266: no gain; the tag would have to leave the edge)
- [med/M] (c263 Advocate #3) A greeted animal gets a name from a fixed list ("Leo · Lion"). Owner should like the idea first: it adds words
- [low/M] (c263 Art #3 rest) From the marble plinth on a Trophy shows the animal's own move; the head zones in goldFaces must follow


COUNCIL c260 (bugs and art first; done in c261: QA #1/#2/#3, Art #1/#2, Style #1/#2/#3, Loop #1/#3, Econ #1/#2/#3, Advocate #1/#2/#3, FTUE #1/#2/#3, Slop #1/#2/#3; done in c262: Art #3, Loop #2; done in c263: the small ones of Art)


COUNCIL c257 (bugs and art first; done in c258: QA #1/#2/#3, FTUE #1/#2/#3, Art #1, Slop #1/#2/#3, Style #2/#3, Advocate #3; done in c259: Style #1, Art #2, Art #3; done in c260: Econ #1/#2/#3, Loop #1/#2, Advocate #1/#2)
- [low/S] (c259) The first six frames of a full zoo: about 30 of 48 animals are still missing at frame 4 (27 in c258); four pictures a frame is the limit there
- [low/S] (c257 QA #3, lines nobody watches) the idle heart that stays away from a coin bubble, the end of the greeting ring after 8 s, the glint of the lucky visitors, no in-between picture with reduced motion, the finished tank made ready during the build, `Z.wake` during a visit


COUNCIL c254 (bugs and art first; done in c255: QA #1/#2/#3, Art #1/#2, Style #1/#2/#3, FTUE #1, Slop #1/#2/#3, Advocate #3; done in c256: Econ #1/#2, Loop #1, Advocate #1, Advocate #2 without the photos, FTUE #3, the hearts of Art #3; done in c257: Art #3, Loop #3)


COUNCIL c251 (bugs and art first; done in c252: Style #1/#2/#3, Art #1/#2/#3 without the glass of the tank dropping in, QA #1/#2/#3 + the small ones, Slop #1/#2/#3, FTUE #1, Advocate #1; done in c253: Loop #1/#2/#3, Advocate #2, FTUE #2; FTUE #3 tried and dropped: with a second Sheep and Fox 22 of 328 visits in week 1 ended without a result, without them 4; done in c254: Art #1 rest, Advocate #3, Econ #1)
- [low/S] (c251 QA, lines nobody watches) plinth height in goldFaces, nearest floors first, the 14 ms cap, litter left over when positions changed, a met goal that is also pinned


COUNCIL c248 (bugs and art first; done in c249: QA #1/#2/#3 + both small ones, Loop #1/#2, Advocate #1/#2/#3, Slop #1/#3, Econ #3, Art #1/#2/#3, Style #1/#2; done in c250: FTUE #1/#3, Econ #1/#2, Slop #2, Style #3; done in c251: FTUE #2, Loop #3, the weakest of Art)
- [low/S] (c248 Loop #2 rest) A bot from level 41 that ignores neighbours and one that helps


COUNCIL c245 (bugs and art first; done in c246: Econ #1/#2/#3, Style #1/#3, QA #1/#2, Advocate #1/#3, Art #1/#2/#3, the unit of Slop #2; done in c247: FTUE #1/#2/#3, Loop #1, QA #3, Slop #1/#3, Style #2)
- [low/S] (c245 QA, lines nobody watches) `starTab` order, "payable first", the guard in `tellBabies`, `room()` in the f_ line of `nestPlan`


COUNCIL c242 (bugs and art first; done in c243: QA #1/#2/#3, FTUE #1/#2/#3, Slop #1/#2/#3, Econ #1; done in c244: Art #1/#2/#3, Style #1/#2/#3; done in c245: Loop #1, Advocate #1/#2/#3, Econ #2)
- [low/S] (c242 QA, lines nobody watches) asking the browser to keep the save, the clock fix of the old zoo, the 2 s limit on a waiting tap, an animal turning round in its move


COUNCIL c239 (bugs and art first; done in c240: Style #1, QA #1/#3, FTUE #1/#2/#3, Advocate #1, Slop #1, Econ #1 = Loop #1; done in c241: Art #1/#2, QA #2; done in c242: Style #2/#3, Art #3; done in c243: Advocate #2, Slop #2/#3, Econ #2/#3)
- [low/S] (c239 Advocate #3 rest) A tap on a pen during a visit starts its move and floats "Snow Walrus 4/4 · yours 1/4"
- [low/S] (c239 QA, checks that do not fail; the rest done in c242) limit of the visitor picture cache, half pay of the short jobs

COUNCIL c236 (done in c237: Style #1/#2/#3 + gold sheep, Slop #1/#2/#3, QA #1/#2/#3, FTUE #1/#2, Art #1/#2, Art #3 faces and young, Econ #1/#2/#3, Loop #1, Advocate #1 card, #2; done in c238: Advocate #3, Loop #2; done in c239: Art #3 rest, Loop #3)
- [med/M] (c236 FTUE #3) Phone, after the first baby: all three goals save up for 4 minutes. When every goal is blocked for over 3 minutes, offer an Add that pays itself back in under half that wait ("Zebra: add a 2nd Fox"). REVERT if Zebra comes later or level5_min leaves 8–25
- [low/S] (c236 QA #3 rest) No check that plinths are shown on a visit

COUNCIL c233 (done in c234: Style #1/#2/#3, Art #1/#3, FTUE #1/#2/#3, QA #1/#2/#3 + wild homes, Slop #1/#2/#3, Loop #1/#2/#3, Econ #1/#2, Advocate #1/#2, Advocate #3 without the tap)
- [low/S] (c233 Advocate #3 rest) A tap on a neighbour's rare pen floats "Snow Walrus 4/4 · yours 1/4"
- [low/S] (c234) One neighbour zoo loses one rare when a pen finds no room on its new island; apes, seals and swimmers have no turn picture (they narrow to 75%)

COUNCIL c230 (done in c231: Style #1/#2/#3, Art #1/#3, Art #2 for dolphins and orcas, FTUE #1/#2/#3, QA #1/#2/#3, Advocate #1/#2, Loop #1/#2, Econ #1, Slop #1/#2/#3)

COUNCIL c227 (everything high or med is done in c228 except these)
- [low/M] (c229 measurement) For 1.5 s after zooming out the game still runs at 39–51 fps: about 70 guest pictures and 30 lawn tiles are drawn sharp. Prepare guests off screen like the animals
- [low/S] (c226/c227 measurement) Visits 9 h apart reach L10 at 57 h, 12 h apart at 48 h

COUNCIL c224 (bugs and art first; done in c225: Art #1/#3, Style #2/#3 + stripes + sharp order, QA #1/#2/#3 + the three small bugs, Loop #1/#2, Slop #1/#2/#3)

COUNCIL c221 (bugs and art first; done in c222: QA #1/#2/#3, Econ #1/#3 = Loop #1 = Advocate #2, Style #1, Style #3 without the sandbank, the ghost size of Art #3, Slop #2)
- [low/S] (c221 QA) BOT.schedule starts at 00:00, so the 04:00 day change gives rare visitors an extra play day; start at 08:00. Taps on the empty corner of a palm, bench or nursery box (3%): use solid() on decor too

COUNCIL c218 (bugs first; done in c219: Art #1/#2/#3, Style #1/#2/#3, FTUE #1/#3, QA #1/#2/#3, Slop #1, Advocate #1/#3; done in c220: FTUE #2, Econ #1, Slop #2; done in c221: Econ #2, Loop #1)

COUNCIL c215 (bugs and art first; done in c217: Art #1/#2, Style #1/#2/#3; done in c216: Econ #1 = Loop #1 = Advocate #1 = QA #3 nest plan, Econ #2 Diamond part, Econ #3 = Loop #3 button policy runs, QA #1, QA #2 = Advocate #2 rare reveals, Art #3, Slop #2 b–d, QA extra: answers after a skipped day)
COUNCIL c209 (bugs first; done in c215: FTUE #1 blocked card, Advocate #1 nests in Collect all + Breed again, Advocate #2 Menu badge, Slop #3 repeat rares; done in c211: QA #1 dive, QA #2 pair pick, QA #3 = Econ #1 wait timeline, QA extras pill padding + Expand board; done in c212: Art #1 acacia behind the animal, Style #2 junction props off pen fronts, Style #3 seal whiskers; done in c213: Style #1 sheet ink, Slop #1 rare-try strings; done in c214: Art #2 selected-pen ring):
- [med/S] (c209 Loop #2) "sure in N" never reaches the phone card: a family job whose pair sits in a ready nest takes the card; its tap opens the ready nest holding that pair
- [med/S] (c209 Econ #3 + Loop #3 = c203 Econ #3) playtest plays on to day 28 on the same page: grade_d21/d28, diamond_day, families_d21/d28, dry_checkins_d14_28, np_stars_only_pct, wait_label_ratio; delete the stale reports/d28.md
- [med/S] (c209 FTUE #2) Tapping a card waiting on a timer opens a gem-only sheet: a 'reply' toast ("Plot ready in 14m", "Baby Bunny in 1m 50s"); open the sheet only with a coin action (Finish now stays inside sheets: owner's call)
- [low/S] (c209 FTUE #3) The first baby's screen pushes "Welcome · again": while stats.bred === 0 show only "Welcome the baby"; pulse [data-claim]
- [med/S] (c209 Art #3) Gift in a visit gets no world feedback: a gift-box chip flies to the middle, hearts over 3 nearby guests with a hop
COUNCIL c203 (bugs first; done in c205: QA #1 = Loop #1 family job on the phone card (fin part), QA #2 chips vs HUD, QA #3 guest taps in front of pens + c199 spark check; done in c206: Art #1 + Style #1 sea lion head, Art #2 dolphin/shark dive; done in c207: Style #2 ink UI kit, Style #3 landmark variety, Slop #1 tank goal text; done in c208: FTUE #1 wait times, Art #3 acacia; done in c209: Loop #1 rest 'sure in N', Slop #2 busy toast + reply key; done in c210: Loop #2 + Advocate #2 rare try shown before a visit):
- [med/S] (c203 Econ #3 + Loop #3 = c191/c197 Econ #3) d28 report: playtest 28 writes reports/d28.md/json (3 seeds, family bot + daily social pass), per-day columns, card_same_pct_d14_28, diamond_day, unused_rare_tries; run before each council
- [high/S] (c203 Advocate #1) All-rare families have no card for ~3 weeks: on odd jobN rarePick returns the family that got today's try, else the full pen with fewest commons
- [med/S] (c203 FTUE #3) Nothing shows social in the first 15 minutes: from L4 a "Pass Coral Cove" goal until Neighbours is opened once
COUNCIL c197 (bugs first; done in c199: QA #1 tutorial litter, QA #2 pill pop timing, QA #3 true ✓ rows, QA extras visit margin + coast corner stubs; done in c200: Style #1 neighbour zoo landmark + junction greenery, Style #2 + Art #1 shark; done in c201: Style #3 locked cards, Art #2 baby sparks, Art #3 guest taps; done in c202: Econ #1 social rare try, FTUE #2 Reach level route; done in c203: Loop #1 phone job card, FTUE #3 Another for appeal; done in c204: FTUE #1 Next point plan, Advocate #1 routing (the Finish now part is the owner's call)):
- [med/S] (c197 Econ #2) Grade steps pay 2+i gems (8% of gems): each step also calls Z.rareTry(s) (+1 rare try) aimed at the Families row. Same REVERT
- [high/S] (c197 Advocate #2) All-rare families are hidden until ~L33: chainOpen() while the families row < 20 and a full pen has a found rare; panel "✨ 1/4 · sure in 3" with ♥ Breed
- [med/S] (c197 Advocate #3 = c146 Loop) Late check-ins start by hunting 4–5 ready nests: Collect all welcomes ready babies ("+4 babies"); Nursery "Breed all again"; a "1/4 ›" nest stepper
- [med/S] (c197 Slop #3 = c188 Slop #2) Menu odds hints on every chip: only "next baby" or "sure in ≤ 3"; slop_words_menu report-only
COUNCIL c191 (bugs first; FTUE #3 phone visit zoom already done in c193; done in c194: QA #1 back coast under props, QA #2 shallows per zoo, QA #3 + Slop #1 full rows read ✓; done in c195: Art #1 + Style #1 litter behind lawn bushes; done in c196: Style #2 lawn shrub variety, Style #3 inked toasts; done in c197: Art #2 baby pill pop, FTUE #1 sticky Reach card + appeal route; done in c198: Art #3 edge chip, Slop #3 toast over sheet titles):
- [high/M] (c191 Loop #1 = c188 Loop #1) The race for 1st: cap only the row directly above you at rollover (shown + ceil(half your gain)); ship with c184's new island after a full day at 1st. Tested in scratch: 5th pass day 15.5 / 17.4, passes ≥ 2.8 days apart. REVERT if two passes < 2 days apart, place ever worse, or 5th pass before day 14
- [med/S] (c191 Loop #2) Rare-hunt job card sits at 0/1 for 5–12 check-ins while its sure ✨ nears: prog = [pityFor − triesLeft, pityFor]
- [med/S] (c191 Econ #3) playtest.mjs 28 writes reports/d28.md/json with a per-day table (prototype /tmp/claude-0/s/414077632206/scratchpad/c191/days.mjs); run it before each council
- [high/M] (c191 Advocate #2) Before the online backend goes live: a neighbours() RPC returning you ±2/3 rows (keeps the 6-zoo ladder), names only from word pickers (no free text); list both as go-live blockers in docs/SOCIAL.md
- [med/S] (c191 Advocate #3 = c188 Advocate #2) Neighbour zoos show rares you can't have; tapping their pens does nothing: cap all-rare pens at yours + 1; a tap floats "Okapi · yours at Lv 22"
COUNCIL c188 (bugs first; done in c189: QA #1 goal pins, QA #2 guests after Back, QA #3 coin pill, FTUE #1(c); done in c190: Style #1 sea over land, Style #2 + Art #1 ghost trees; done in c191: Style #3 back coast, Slop #1 grade sheet counts; done in c192: FTUE #2 tree previews, Art #2 shovel; done in c193: FTUE #3 phone visit zoom, Art #3 solid pop-ins):
- [high/S] (c188 Loop #1) The race from 2nd to 1st is a 10-day treadmill (the Pass line resets every morning): at rollover the row above moves at most half the points you gained since the last day base. REVERT if two passes on one check-in at 0.6–1.25× pace or 5th pass before day 14
- [high/S] (c188 Advocate #1) Family goals don't count the families the grade row asks for; an impossible goal holds a slot 9 days: g45f1.after = 'g53a'; add g44a "Find 41 rare colours" (lvl 25); g44 lvl 33. REVERT if final_level ≠ 25, Diamond before day 28 or late_unspent > 2M on 3 seeds
- [high/S] (c188 Econ #1, smaller c184 Econ #2) A finished 5/5 clean adds +1 pity to the full family with the fewest non-rare animals, 1 per zoo day; chip "+1 rare try · Lion"; bot makes one 5/5 visit a day
- [med/S] (c188 Loop #2) Four meters end in the same week (1st d21.5, album d23, rares d24, Diamond d29): Diamond pips at 96–100 points with gems; each neighbour its own long-run cap (94 − 2 × row) so rows don't tie
- [med/S] (c188 Loop #3 + Econ #3) Report: place and gap per session in bot.js, pass_days, max_days_at_place, gap_rose_after_gain; sweep.mjs grade mode (prototype /tmp/claude-0/s/414077632206/scratchpad/c188/days.mjs); d28 targets block
- [med/M] (c188 Econ #2) Grade steps pay token gems (14 for a 5.5-day step): the first step of each metal opens a coin-priced 2×2 landmark (appeal only). REVERT if final_level ≠ 25, whale < 150 or late_unspent_rounds rises
- [med/S] (c188 Advocate #2) Neighbour zoos show rare collections you can't have: cap all-rare pens by points; a tap on a neighbour pen floats "Okapi · yours at Lv 22"
- [med/S] (c188 Advocate #3) The red Menu badge counts up for players who never use social: inbox only answers what you did yesterday; claim on opening Neighbours
- [med/S] (c188 Slop #2) Menu is the wordiest screen and unmeasured: the "sure in N" hint only on the soonest chip; slop_words_menu/grade/neighbours report-only
- [med/S] (c188 Slop #3) Litter Bin card says "No litter nearby" (reads as status): tip "Stops litter nearby", shown in the panel too
- [low/S] (seen c189) The level-up sheet lists every unlock since the last sheet; after a multi-level jump it fills the phone: cap at ~8 names + "& N more"
COUNCIL c184 (bugs first; done in c185: QA #1 check-in spacing, QA #2 + Art #1 coin pill, QA #3 sold species):
- [high/M] (c184 Loop #1 + c180 Loop #2) The neighbour ladder runs out (4 passes in 10.5 days, 1 in 17.5, none after day 21): Lantern Isle closes by day 16 (24 → 16); after a full zoo day at 1st a new island replaces the lowest row (best + 6, closes over 5 play days). REVERT if a replay at .6–1.25 gives two passes < 3 days apart or on one check-in, or the place ever gets worse
- [med/S] (c184 FTUE #2) On phones an unaffordable Build card leads to a disabled "Need 257 more" for minutes: show the wait time, or block it while a cheaper action pays toward it
- [med/S] (c184 FTUE #3) The first grade step is not explained (Bronze II came at L2 from flower beds): a one-time grade sheet or chip at the first step
- [high/S] (c184 Econ #2) A finished 5/5 clean adds +1 pity (capped pityFor − 1) to the owned pen with the fewest non-rare animals, max 2 a zoo day; chip "+1 rare try · Lion"; bot social pass + fam_d21 report-only. REVERT if Diamond before day 27 or rares_d14 > 36
- [med/S] (c184 Econ #3 + Loop #3) sweep.mjs 'grade' mode (day-by-day grade rows, step days); rebuild reports/d28.md each council; rank/pass metrics
- [med/S] (c184 Slop #2) "New plot ready" is the most common toast and names a place you can't see; with the rare "· +N" they are 71% of toasts: a sign chip on the plot instead; rare toast without the number
- [med/S] (c184 Slop #3) The slop meters see only three minute-one screens: add the Menu, grade sheet and Neighbours list
- [high/S] (c184 Advocate #1/#2/#3) visit pen taps, coins-only social, dead families row (see above)
- [med/S] (queued c185) The Spotlight still rolls at UTC midnight (moving it to the zoo day shifted the bot's discounts: late_unspent 1.76M → 1.96M); revisit with a seed sweep
COUNCIL c180 (bugs first; done in c181: QA #1 day base set by the engine, QA #2 Next point covers the full gap, QA #3 Saving guard knows affordable):
- [high/S] (c180 Econ #1) Late grade wall: GRADE_AT tail [72,80,88,95] → [72,78,84,91] (Diamond ~day 29–30 on 3 seeds); a 'families' Next point option. REVERT if Diamond before day 28 on any of 3 seeds or grade_d14 changes
- [med/S] (c180 Slop #2) Rare toast "✨ Golden Bunny · +24": toast only the name; released-common coins via the pill chip; "· 1 in the Shop"
- [med/S] (c180 Slop #3) Nouns: "2 gifts · 2 cleans"; "✨ rare by baby 10"; odds only on the soonest Menu chip; one "✨ Your next baby is rare" hint under the first-rare rule
- [med/S] (c180 Art #1) R.camTo(x, y, ms) with easeOutCubic for the panel lift/side pan (220 ms), close() restore, goal routes (300 ms), visit entry/Back (600 ms); pointerdown cancels; 0 ms under BOT. REVERT if the goal-camera smoke fails or fps_z1 drops > 5
- [med/S] (c180 Style #3) Late lawn reads as placeholder (bushes in diagonal rows at tile centres; mangroves in blue discs): jitter grove props inside the tile, clumps of 1–3, no water discs on land
- [med/S] (c180 FTUE #2) Bronze II is already met when its goal appears (checkGoals builds the active list once per pass): re-run the pass while goals complete (cap 3); goal becomes "Reach Bronze III"
- [med/S] (c180 Econ #2) A finished 5/5 clean makes your soonest running Nursery job ready (max 3 a day; the heart flies to the Nursery). Smoke: a 5/5 visit finishes one nest, a 4th that day does not
- [med/S] (c180 Econ #3) sweep.mjs prints grade d14/d21/d28, the days of Gold III/Plat I/II/III/Diamond and days with no Next point; the council pack runs 28 days on 3 seeds
- [med/S] (c180 Advocate #2) Gift/Claim are no-choice chores with a daily red badge: a 5/5 clean sends the gift itself; gifts and help received pay into the next Collect all chip; remove Claim and the inbox badge
- [med/S] (c180 Advocate #3) The late rare-hunt card hides the rare and its odds: name the rare and "sure in N" on the card
- [high/M] (c180 Loop #2 = c176 Loop #2) After a full zoo day at 1st a new island replaces the lowest row (best + 6, closes over 7 play days). REVERT if two passes < 3 days apart at 1.25× or toasts/session > 1.0
COUNCIL c176 (bugs first; done in c177: QA #1 two-tab undo after a load, QA #2 pen fence on a tank's water, QA #3 real Next gap):
- [med/S] (c176 FTUE #3) The phone card hides the tap lessons (Collect, Plant) while they are on screen
- [med/S] (c176 Econ #1) The grade's last step is a 10–13-day wall with no Next point at the end: GRADE_AT last 95 → 93; a 'families' Next point option. REVERT if Diamond before day 28 on any of 3 seeds or grade_d14 changes
- [high/M] (c176 Econ #2) One "rare try" token (pity +1 for a full pen not yet all-rare) from each grade step, a 5/5 clean and each claimed gift, max 3 a day. REVERT if rares_d14 > 36, final_level ≠ 25 or Diamond before day 28
- [med/S] (c176 Econ #3) Past the 12th wild piece each project grows an existing piece a stage (×1.2, 3 stages)
- [med/M] (c176 Loop #2) 1st place ends the social game (fast players by day 9): a new island moves in; keep the Next line
- [high/M] (c176 Advocate #1/#2/#3) Visits: tap a pen → what you can get and how; one asking neighbour a day; offline neighbours labelled as island keepers
COUNCIL c172 (bugs first; done in c173: QA #1 gem decor in Next point, QA #2 job flight origin on phones + summed chips, QA #3 lesson piece hops, two visible tabs losing the last seconds; plus tanks back in the ground bake, redrawn only with something behind them):
- [high/S] (c172 Advocate #1) In a visit, pens of species you don't own get the shop's red "New" chip on the ×N badge; tapping a pen shows one line ("Rhino · yours at Lv 12", "✨ Giraffe · yours 0/2 · Nursery"). No reward change
- [high/M] (c172 Econ #1) Late XP has no slack (a +3% income bonus puts 2 seeds at L26): from L21 scale XP for coins spent by min(1, 1.8M / zooIncome), xpLate 1.9 → 1.0, xpCap 1.6e7 → 1.1e7 (3 seeds: d14 L25, L26 at 342–351 h, whale 168–174). Then the clean bonus. REVERT if final_level ≠ 25 or whale_h < 150 on any of 3 seeds, or late_unspent > 2M
- [high/M] (c172 Econ #2 + c168 Loop #3) Grade steps pay gems with no use: the first step of each metal opens a gem landmark (Silver Gate 60, Gold Fountain 120, Platinum Tower 200, Diamond Monument 300; 2×2, no income), steps pay 4+2i gems, sheet line "Gold Fountain · 85/120💎", bot buys a landmark before Sea reserve. REVERT on 3 seeds
- [med/S] (c172 Econ #3) Social pays gems: a finished 5/5 clean +2, each claimed gift +1 (max 12 a day); rare try only while an owned species lacks its rare; bot daily pass with report-only social_gems_d10_14
- [med/S] (c172 Art #2) A visit opens on the whole neighbour island and glides 900 ms to the litter framing (R.camTo, easeInOutCubic; a tap jumps to the end)
- [med/M] (c172 Style #2) Tall decor in front of an animal stays opaque; the hidden animal shows as an ink silhouette at .35 (x-ray), not a see-through tree
- [med/S] (c172 Style #3, re-raises c134 Style #2) Sea foam runs onto owned land at inner coast corners and in visits: clip R.foam to outside the owned diamonds + cliff faces (evenodd)
- [med/S] (c172 FTUE #2) "Reach N/30 appeal" goal tap pulses cheapAppeal's card; the Appeal row shows raw appeal ("Appeal 10")
- [med/S] (c172 FTUE #3) First social contact: a one-time goal card "Meet your neighbours · 5th of 6" (+1 gem) instead of the passing toast until Neighbours is opened; your row reads "… · you"; Menu title = your zoo's name
- [med/S] (c172 Slop #2) Grade sheet: "Next point: 1 litter"; right-hand numbers in the player's own counts ("Animals 6/45", "Stars ★213", "Clean 3 litter" or ✓); header "10/15 points to Bronze II"
- [med/S] (c172 Slop #3) Delete "Thanks from X!" and its guards; "Passed Coral Cove · 5th"; on phones toasts fired with a sheet open wait for close(); 'Harbor' → 'Harbour'
- [med/S] (c172 Advocate #2) Offline, one neighbour a day asks for help (♥ on its row); only that visit shows the Clean bar and pays; unasked gifts join the next Collect all chip; Menu count only for the asking neighbour, cleared on opening Neighbours
- [med/S] (c172 Advocate #3) All-rare families row: min(1, fam/20) × 10. REVERT if Diamond before day 28 or grade_d14 changes
- [med/M] (c172 Loop #2) After 1st for a full play day a new island replaces the lowest row (head start best + 6, closes in 7 play days; +2 above 88). REVERT if toasts/session > 2.0 or two passes < 5 play days apart
- [med/S] (c172 Loop #3) Job kind 'help' ("Help a neighbour clean"), only after Neighbours was opened today and someone is unhelped; bot metrics unchanged
COUNCIL c168 (bugs first; done in c169: QA #1 tab sync, QA #2/FTUE #1/Econ #3 Next point by the point, FTUE #2/Econ #1 grade goal after the Sheep and coins only, QA #3/Art #1 lesson piece on a walkway as a cup):
- [high/M] (c168 Loop #2) Social has no goal and nothing measures it: bot daily pass (claim, visit top unhelped, clean all, Gift, Back), report-only rank_d1/d3/d7/d14 and social_coins_pct_d10_14; a once-a-day job "Help a neighbour" from L6 routing to the first unhelped row. REVERT if final_level/whale_h/late_unspent leave targets
- [high/M] (c168 Advocate #1 + Econ #2 + c162 Econ #2) A visit gives nothing for the collection: tapping a neighbour's pen opens a one-line card ("Rose Elephant ✨ · yours ✨0/2 · Hunt at home"); a finished 5/5 clean and each claimed gift add +1 pity for a missing rare (cap pityFor − 1, max 3 a day), shown as a "+1 rare try" chip. REVERT if rares_d14 > 36, whale_h < 150 or final_level > 25 on 3 seeds
- [med/S] (c168 Slop #2) Grade sheet fractions clash with the Menu/goal cards: drop the right-hand got/max; labels in the player's own counts ("Animals 41/45", "Rare colours 33/45", "Stars ★219", "Appeal 82/80"); "66/72 points to Platinum I"; skip the medal's "+N" chip when a grade step fires in the same burst
- [med/S] (c168 Slop #3) Collect all toast "+1k coins" → pill chip; delete the "Thanks from X!" toast and its 4 /^Thanks from/ branches; bot taps #collectBtn so toasts_per_session counts it; "1 gift · 2 help" → "1 gift · 2 cleans"; 'Collect coins 2' → 'Collect coins twice'
- [med/S] (c168 Advocate #2, re-raises c165 Advocate #1) Offline neighbours speak as real people: "Island keepers" list, "Keeper Juno · Gold II" rows, "Keeper Juno left a gift"; genZoo all-rare pens ≤ your own all-rare families + 1, other rare pens partial
- [med/S] (c168 Advocate #3) All-rare families 0/10 for two weeks: score by rare animals in full pens (¼ family each); Next point skips Clean when live points are below best. REVERT if grade_d14 > 68 or Diamond before d28
- [med/M] (c168 Loop #3) A grade step leaves no mark: the first step of each metal puts a 2×2 landmark in the inventory (Silver Gate, Gold Fountain, Platinum Tower, Diamond Monument; no income or appeal), shown in neighbours' snapshots; the sheet names it
- [low/S] (c168 QA note) A toast already on screen when Visit is tapped shows again in full after Back (ui.js:319)
COUNCIL c165 (bugs first):
- [med/S] (c165 Econ #3) A clean island pays +3% on Collect all (REVERT if final_level > 25 / whale_h < 150 / late_unspent > 2M)
SOCIAL / GRADE FOLLOW-UPS (council c159), before other council items:
- [high/S] (c162 Econ #2 / Loop #2) Social pays in rare tries (+1 to the Nursery hunt's pity per claimed item / finished help, max 3 a day); help received keeps litter away for n×2 h; answer any help/gift since the last fill + a welcome-back gift after 2+ days away
- [med/M] (c162 Loop #3) Gift button on each Neighbours row (✓ when sent), ♥ on rows helped today; bot claims, gifts and visits once a day; report-only social metrics
- [med/S] (c162 Slop #2) One name for the zoo everywhere (Menu title = your zoo's name); no name clash with a neighbour
- [med/S] (c162 FTUE #2) Phone card still spends/hides the build being saved for (c149 FTUE #2 rest)
- [low/S] (c159 Style #1 rest) playtest shot 12-visit.png
- [med/S] (c159 Loop #1 rest) "Pass X · N pts" line on the Neighbours list routing to the cheapest grade row; report-only rank_d1/d7/d14
- [med/M] (c159 Loop #2 rest) Goal at L6 "Help a neighbour clean" (needs the bot to visit, or the goal holds a slot in bot runs); report-only social metrics
- [high/M] (c159 QA #2) Online adapter: init + publish at boot and every 5 min, own zoo id from the upsert, refresh token, claimed=is.false on claim + button disabled in flight, security-definer RPCs for help/gift/claim (server sets day, flips claimed once), revoke direct insert/update; panel shows an error state
- [med/S] (c159 Econ #3) All-rare families scored out of 15 (each trophy +.67), Diamond still after day 28
- [med/S] (c156 FTUE #2) Phones hide the litter lesson card; (c156 Art #2 rest) the Sweeper Cart could animate
3. [done c158, offline] Social: Neighbours, visit, help clean, gift, inbox, ranking (docs/SOCIAL.md). Online backend waits for the owner's go-ahead.
- [low/M] (c159 profile) zoom-1 frames are 73% native canvas raster on this host (no code regression vs c151): fewer drawImage calls per frame or a cheaper re-bake right after a zoom change would lift the playtest's fps_z1 window

- [med/S] (c152 Loop #1 rest) "· trophy" on the 3/4 rare card; Menu line "Trophies N/45"
- [low/S] (c152 Slop #2 rest) A placed trophy's panel shows "+0 appeal" (ui.js decor panel)
- [med/S] (c152 Slop #3) Rare toast without "+N" (the coin float shows it); fmt B tier ("1.04B")
- [med/S] (c152 Art #2) Beluga lies on the water at wl .9: wl .62 with the front half tilted up (spy-hop)
- [high/S] (c152 FTUE #1) Phone: a sticky "Reach N/30 appeal" card beats an affordable "Build the Nursery": any affordable Build/Expand beats a sticky non-build card; appeal goals pulse the best decor card; smoke test
- [med/S] (c152 FTUE #2) Small phones: the toast row covers the lifted pen (aim below the toast row)
- [high/S] (c152 Econ #1) Wild piece cap 12 → 24, each new piece next to one of its kind (96 visible steps cover a 28-day run)
- [med/S] (c152 Econ #2) Late animals (L27+) cost at least 1.5 collect rounds (A/B: animals 3% → 6% of spend, no progress loss)
- [med/S] (c152 Econ #3) docs/targets.json d28 block (final 36–40, late_unspent_rounds ≤ .5, Red Panda by 576h)
- [med/M] (c152 Style #2) Groves are one bush stamped per tile: clumps of 4–6 varied plants per 3×3 cell, three new bush shapes
- [high/M] (c149 Loop #1) After the 48th wild project nothing changes on screen: sea-edge pieces (reef → kelp → sandbar) round the island (judge by what changes on screen, not by coins: c151 late_unspent is 0.21 rounds)
- [high/S] (c149 FTUE #2) A goal you can act on takes the phone card from the Expand/Build you are saving for and spends the savings (97→61, 92→11, 200→2): stick0 keeps a blocked build/expand top; "Reach level" blocked while one is listed; smoke test
- [med/S] (c149 Art #1) HUD coin number jumps before the flying coins land: hold, then count up over 400 ms
- [med/S] (c149 Style #3) Pen interiors bare while the lawn is lush: grass PROPS key, ground cover band along the back edges
- [med/M] (c149 Loop #2) Week-4 goals pay 100k (1/40 of a job): Star Monument that gains a stage per goal instead of coins
- [med/S] (c149 Advocate #3) Each wild project places 3 touching pieces of one kind (patches, not lone pieces); cap 12 → 24
- [med/S] (c148) 28-day late_unspent 2.85M: reserve stars from wild projects (+★1 cap per 12 funds after the 48th)
- [med/S] (c146 Econ #3) Lv 22+ animals: second habitat round costs ×2 (coin sink before the new late animals)
- [med/S] (c146 Loop) Late nursery feedback: a claimed late baby shows on the pen with a pop and a count-up of the ×N badge
- [med/S] (c146 Loop) Collect-all also welcomes ready babies
- [med/S] (c146 Art #2) Coin count-up on the HUD after a collect
- [med/S] (c146 Art #3) Building chip and pen timer look different (a building is not a pen)
- [med/S] (c146 Style #1) Lawn: chevron tufts and a faint tile checker on open cells
- [med/S] (c146 FTUE #1) A coin-blocked Build/Expand stays the phone's top card
- [med/S] (c146 QA #3) Crossbreed rares read as other animals (rare liger looks like a lion, rare wholphin like a dolphin): keep the hybrid's marks
- [process] (c146) Every QA-found bug gets a smoke test; council seats get their previous score and may give half points
- [high/M] (c143 Advocate #2 / c137) A coin project turns a whole bare owned plot wild (marsh/mangroves, turtle beach, palm valley); Sea reserve adds buoys/boats
- [high/M] (c143 Econ #1) From L25 xpNeed ×(1 + .15(L−24)) together with +★1 cap per 12 projects after the 48th; then Okapi to L21 (Econ #2); one late tank animal at L27 (Econ #3)
- [med/S] (c143 FTUE #2 / c140, rest) a coin-blocked Build/Expand stays the phone's top card; "Reach level" route does not spend those coins
- [med/S] (watch) late_unspent 1.80M after crossbreed rares (limit 2M)
- [med/S] (c140 Advocate #2b) Drop baby half pay (check final_level / whale_h)
- [high/M] (c140 Econ #1) Reserve stars from wild projects after fund 48 (+★1 cap per 16 funds) and xpNeed ×(1 + .25(L−24)) from L25, together (REVERT if any 14-day target moves)
- [med/S] (c140 Advocate #3 / c128) Missing rares of fast breeders: lower pity (found rares are now easier than missing ones)
- [med/S] (c140 FTUE #1 rest) "Reach level" route does not spend coins a visible Build/Expand goal needs ("Saving for Penguin · 491/720")
- [med/S] (c140 Econ #3) Late star goals pay +★1 instead of coins
- [high/M] (c137 Advocate #1) Wild projects turn a bare owned plot into a baked wild scene in 3 stages (mangroves, turtle beach, palm valley)
- [high/S] (c137 Econ #1 / c134) From L25 star/put-in/project XP × min(1, R25 / zooIncome); fundXpPerCoin .12 → .10; wild piece cap 12 → 24
- [med/S] (c137 Loop #3) Generated "Reach N habitat stars" every +30 after g48g, reward a free ★ (no coins)
- [high/S] (c134 Econ #1) From L25 star/put-in/project XP × min(1, R25 / zooIncome) (REVERT if any 14-day target moves or day-21 level median < 28)
- [high/M] (c134 Advocate #3) Collection sets by region in the Menu; finishing a set's rares gives a landmark
- [med/S] (c134 Econ #3 / c131 Econ #2) Wild project pieces cap 12 → 24
- [med/S] (c134 Style #2) R.seaClip: foam and the sand-bank halo stay off owned land and the cliff
- [med/S] (c134 Slop #2 rest) Rarebreed job text "Breed your Sheep" (and its tap route)
- [med/S] (c134 FTUE #3) Disabled "Need N more" shows the wait (~time at current income)
- [low/S] (c131 Advocate #1d) From L18 a same-kind re-roll for an already-found rare takes ≥ 30 min
- [med/S] (c131 Econ #3) From L25 star cap × min(1, .6 + .05 × stars) (REVERT if stars left at d21 < 40)
- [med/S] (c131 Loop #3) Star job works toward g34 (3-star Orca)
- [med/S] (c131 Loop #2 rest) Report-only 4×/day bot pass (coins_d10_14_4x, whale_h_4x)
- [med/S] (c131 FTUE #2) Blocked coin goals show have/price on the card; when all are blocked show the nearest
- [med/S] (c131 Slop #2) "Need N more" → greyed Buy on shop cards; Add/Expand buttons use have/price
- [med/S] (c128 Loop #2) Rarebreed card asks ×min(3, tries left) of its pair; bot may use several nests
- [med/S] (c128 Advocate #2) Rare pity 6 for species breeding < 30 min (REVERT if rares_d14 > 33)
- [med/S] (c128 Advocate #3) g48d–g48g pay a free star (+★1) instead of 100k
- [med/S] (c128 Art #2) Waiting guests stand still, wait next to pens, look at them, cheer now and then
- [med/S] (c128 Style #3) Sand bank: smooth outline, thicker side with pebbles, wet band, shells, beach grass, a log
- [med/S] (c125 Advocate #3) Nursery keeps the same pair after a claim while its rare is missing; per-baby "sure in N" toast
- [med/S] (c125 Slop #1) A star job and the star-tier goal it serves show as two cards: hide the goal while the job is up
- [med/S] (c125 Slop #2) Partner-zoo toast → coin float over the Nursery; rare toast without "+N"
- [owner] (c125 Advocate #2) Remove the gem "Finish now" on habitat timers (changes gem design: ask the owner)
- [med/S] (c122 Econ #3) xpLate 1.05 plus a late XP cap that grows 1.08^(L−25) (xpLate 1.0 failed twice: final level 26)
- [high/M] (c122 Loop #1) 3h collect shares for habitats with cyc > 3h from L21
- [med/M] (c122 Style #1) Sea animals look like stickers on the water
- [low/S] (c122 Slop #2) Tiny XP numbers on goal cards
- [high/S] (c119 Econ #1 / c116) Land keeps growing after landDone: +1% income per extra plot (page-tested: 14-day targets untouched)
- [high/S] (c119 Loop #2 / c116) Generated "Reach N habitat stars" goals after the fixed list
- [med/S] (c119 Loop #3) Rarebreed from L20: pairs breeding ≥ 30 min, never the same pair twice in a row
- [med/S] (c119 FTUE #1 / c113) Phone: only one goal card; prefer a doable one on top
- [med/S] (c119 FTUE #2 / c94) Toasts land on the sheet on phones
- [med/S] (c119 Slop #2) Partner-zoo toast is the most common toast: fold into the Nursery claim line
- [med/S] (c116 Loop #3) Late reward inversion: fund job flat 50k (capC)
- [med/S] (c116 Art #3 / Style #1 / c109) Sea animals sit higher than the water: the waterline lower on the sprite, fins under the glass
- [med/S] (c116 FTUE #2) Expand goal on phones hides the zoo while short of coins
- [med/S] (c116 FTUE #3) The "Reach level N" route opens an unaffordable Add; route to something affordable
- [med/S] (c116 Advocate #2) Late nursery chores: "Breed again" keeps the last pair
- [med/S] (c116 Slop #3) Star save numbers: the goal card and the panel agree
- [high/S] (c113 FTUE #1 / c109) "Add a 2nd Bunny" first goal: needs a pacing offset (whale 147h when tried); maybe whale lvl +1 together
- [high/M] (c113 Econ #1 / c109) Lighthouse as the late landmark (chip-in, +5% income each; council page-test: L25 kept, whale 150/156)
- [med/S] (c113 Econ #2) Top-tier ★10/11/12 at L28/30/32 (council-tested: days 22–28 no-progress 10→5%)
- [med/S] (c113 Econ #3 / Loop #2) After all rares: rarebreed targets pens with rare < n; "Own N rare-colour animals" goals; panel "✨ 2/4 rare"
- [med/S] (c113 Loop #3 / c109) Late job coins scale with a round (capC)
- [med/S] (c113 FTUE #2) First-breed goal preselects a pair
- [med/S] (c113 FTUE #3) First 30 s: show the countdown pill on a new pen
- [med/S] (c113 Advocate #2) Menu keeps the completed album and found rares viewable
- [med/S] (c113 Advocate #3) Decor caps block planting late: raise the small-decor caps when land is free
- [owner rule] (c111b) No 3D. Art stays 2D, cel-shaded cartoon (Tap Zoo family), drawn in code
- [med/S] (c109 Econ #1) Star price also capped at 30× the star's own daily gain (council-tested: L25, whale 150/156, peak 1.35M)
- [high/S] (c109 Econ #2 / c106) Lighthouse as the late landmark: priced 1 round from L24, +5% income each (max 3)
- [high/S] (c109 Loop #2 / c106 / c79) Late goal and job coins scale with a round (lateC helper)
- [med/S] (c109 FTUE #2 / c91) Phone Expand goal: keep the zoo in view, pulse the Expand button
- [med/S] (c109 FTUE #3) 12px placement hint and lock tag → 13px
- [med/S] (c109 QA #1) ★4 can cost more than ★5 for pricey animals: make the price curve monotonic
- [med/S] (c109 Advocate #1) Rare pens: show the ✨ on every rare pen at near zoom, or the plain animal
- [med/S] (c109 Advocate #3) Late goal ladders never pay less for a harder step
- [high/M] (c109 Style #1 / c94) Legs on the iso baseline, iso contact shadow
- [med/S] (c109 Style #2 / c100) Sea animals: more of the body below the waterline (moves the baked waterline, not the sprite)
- [med/S] (c109 Slop #1) The late star button repeats the goal card: one number
- [med/S] (c109 Slop #2 / c82) "Need N more" on shop cards with the coin icon; toasts consistent
- [med/S] (c109 Slop #3) Appeal at max: one wording
- [high/M] (owner c107b) Tap Zoo-style step 3: mouths and expressions per animal type (brows done c108)
- [med/S] (c106 Econ #1) L23 drought: xpLate 1.0 overshoots (final L26); try xpLate 1.0 only for L21–23 or xpNeed(23) flattened
- [high/S] (c106 Loop #1) Z.checkinIncome (pens paying per check-in) for the star cap and star pick, so every check-in can finish a star
- [med/M] (c106 Econ #3 / Loop #2 / c100) One or two late landmarks (Grand Aviary L25/26, Coral Gate L28)
- [med/S] (c106 Loop #3 / c97) Late goal coins = max(listed, .5 × check-in income)
- [med/S] (c106 Art #3) Habitat panel scrim dims fresh reward floats; leave the selected pen undimmed
- [med/S] (c106 FTUE #1 / c100) Phone litter lesson: 1 piece with a marker
- [med/S] (c106 FTUE #3) Level-up sheet main button follows the new goal; Sea tab tap target 44px
- [med/S] (c106 Advocate #1) Rare chain rewards never pay less for a harder step
- [med/S] (c106 Advocate #3) Gem items: something new to buy with gems, not a 3rd rainbow
- [med/S] (c106 Style #3 / c94) Animal shadows along the iso axis
- [med/S] (c106 Slop #3) "N babies grew up": drop the cumulative count; "sure in 7" needs a noun
- [watch] (c103) whale_h 150 at the lower bound after the star cap
- [med/S] (c103 Econ #2) fundXpPerCoin .12 → .10 so a star beats a project per coin
- [med/S] (c103 Art #2) Two markers per pen at zoom ≥ .7: merge into one "×4 ★5" pill like the far zoom
- [high/M] (c100 Econ #1 / c91 Econ #3 / Loop #2) Late landmarks L26–L29 (one-off decor, priced ~1.5 rounds, +5% appeal cap) so week 3 has something to buy
- [med/S] (c100 Econ #3) xpCollectLate .06 and xpSpentLate .14 from L24 (levels follow choices)
- PART c102 (c100 Loop #1) gold bar done; report-only no_visible_progress left
- [med/S] (c100 Loop #2) After the star job lands, name the next cheapest star at once
- [rejected] (c100 Art #2) hide ×4 on full families: conflicts with the owner rule (one animal + ×N badge)
- [med/S] (c100 FTUE #1) Phone shop: tab row moves between tabs (panel top changes); fix the panel height
- [med/S] (c100 FTUE #2 / c97) Expand sign hidden until the Donkey or room is short
- [med/S] (c100 FTUE #3) Litter marker: a small bouncing arrow; one piece only while it teaches
- [med/S] (c100 Advocate #3) Late breeding reward: something to collect, not only coins
- [med/M] (c100 Style #2) Sea animals lower in the water: needs the baked waterline (art.wl) moved with it
- [med/S] (c100 Slop #2 / c79) Late Shop: open on a tab with something to buy; drop the "built" card
- [med/S] (c100 Slop #3 / c88) Star goals in one sentence shape
- [med/S] (c97 Econ #2 / Loop #3 / c88) Late goal coins = max(listed, .3–.5 × a collect round)
- [med/S] (c97 Econ #3 / c94) sweep.mjs: seed list, medians, noprog15-21 column
- [med/S] (c97 Loop #2) busy_pct counts decisions, not collects; decisions_per_session_d10_14
- [med/S] (c97 FTUE #3) Early Expand goal only after the Penguin or when room is short
- [med/S] (c97 Advocate #1) Late goal list: fewer star-total steps, something to collect
- [watch] (c96) fps at z.4 a bit lower after the sea depth image (A/B 36–44 vs 48–49)
- [watch] (c94) rares 29→22 after Pizzly/Geep: the bot's hybrid breeding takes nest time; consider a crossbreed nest or shorter hybrid times
- [med/S] (c94 Econ #3) sweep.mjs takes a seed list; median of 3 seeds for econ revert rules
- [med/S] (c94 Loop #2 / c76) Fence or rim tint by star tier (bronze/silver/gold) + sparkle on star buy
- [med/S] (c94 FTUE #1 / c79) Phone: goal-done toast over the Shop header
- [high/M] (c94 Style #1 / c85 / c45) Land animals in 3/4 view: legs on an iso baseline, iso contact shadow
- [med/S] (c91 Econ #2) L30 ★8 mid, L31 ★4 early, L32 Nursery 5 (L30 is reached at 483h)
- [med/S] (c91 Econ #3) Coral Fountain (L20, 1.5M) and Grand Aviary (L24, 4M) as late decor sinks
- [high/M] (c91 Loop #2) Landmark ladder L30–L40 so "Next:" never runs out; cut the g48e2/g48f2 filler
- [med/S] (c91 FTUE #1) Goal routes on phones return the camera to the zoo
- [med/S] (c91 FTUE #3) Playtest: a non-bot first-screen shot (welcome toast)
- [med/S] (c91 Advocate #2) Rares fell 36→29: give crossbreeds their own nest slot or a shorter time
- [med/S] (c88 Econ #2 / Loop #3 / c79 / c73) Late goals pay max(listed, .5 × a collect round); add 230/250 stars and Fund 40
- [med/S] (c88 Econ #3) sweep.mjs prints noprog15-21 and zerospend15-21; xpCap 9e6 is safe (sweep: L25 unchanged)
- [med/S] (c88 FTUE #2 / c85) A goal route to the shop dims the other Buy buttons
- [med/S] (c88 Advocate #1) Rare hunt: keep the last parent pair picked after a claim; a missed roll refunds more
- [med/S] (c88 Advocate #3 / c85) Appeal cap grows with level
- [med/S] (c88 Slop #3) Star goals in one sentence shape
- [high/S] (c85 Econ #1b) Stars give .14 XP per coin from L19 so a visible ★ beats a project
- [med/S] (c85 Econ #2) Every 5th fund drops a gift decor piece (Lighthouse → Flower Arch → Golden Elephant) into inventory
- [med/S] (c85 Loop #3) Report-only milestone_sessions_d10_14_pct; one rare reveal per claim tap
- [med/S] (c85 FTUE #1) Phone: the top goal card should be doable now
- [med/S] (c85 FTUE #2) A goal route to an unaffordable card dims the other Buy buttons
- [med/S] (c85 Advocate #1) Appeal cap grows with level so decor keeps paying (re-raise)
- [med/S] (c85 Advocate #2) A rare pen still shows a plain animal (rare only on the Nth) or a toggle
- [high/M] (c85 Style #1 / c45) Land quads in 3/4 iso view instead of flat side profile
- [med/S] (c85 Slop #1) New-zoo Menu: hide the empty stat row, the rare header with nothing under it, and the hint line
- [med/S] (c85 Slop #2) Rare pen: title by species; "+50%" shows the real share
- [high/S] (c82 Econ #1) Bot saves for stars late; late_unspent minus the cheapest next star; no_progress_d15_21 report-only
- [med/S] (c82 Econ #2) After all wild pieces are at stage 3: sea-edge coral/kelp pieces (12 more, 3 stages)
- [med/S] (c82 Econ #3) xpCap 9e6 together with L30 ★8 for mid animals (sweep: 14-day unchanged)
- [med/S] (c82 Loop #3) g47a/g47b Fund 30/45; a named landmark every 10th project once all pieces are grown
- [med/S] (c82 Advocate #1) Late discovery: something new to find in days 10–14
- [med/S] (c82 Slop #2) Money written one way: coin icon on habitat buttons, placebar, sign, toasts, Sell; gem icon on rush buttons
- [med/S] (c82 Slop #3) Menu: no "sure in N" on every chip; Nursery ✨ only on the top few; hide the crossbreed rule line once all are found
- [med/S] (c79 Loop #1 / c73) Late jobs skip the half-goal cap from L18; late fixed goals pay max(listed, .5 round)
- [med/S] (c79 Loop #2) Late slot 2 rotates daily through other open fixed goals (★6 chain, 3★ whale)
- [med/S] (c79 Econ #2) starMult +.5 per star above ★5
- [med/S] (c79 Econ #3) L30 ★8 mid, L31 Nursery 5; report-only 21-day metrics
- [med/S] (c79 Art #3) "Built!" as a DOM float above the scrim
- [med/S] (c79 FTUE #1) Phone: the top goal card should be one you can do now (affordable/appeal) first
- [med/S] (c79 FTUE #2) Phone: toasts cover the sheet title; cap .panel height below the toast
- [med/S] (c79 FTUE #3) Income line "+🪙6 / 30s" on shop cards and habitat panel
- [med/S] (c79 Advocate #2) Cut filler star goals g48e2/g48f2; late rewards scale
- [med/S] (c79 Advocate #3) "Welcome N babies" job only when a habitat has room
- [med/S] (c79 Slop #3) Shop: drop the "N built / in your Album" card; Nursery card name stays stable
- DONE c77 (rares 28, jobs 79) watch: rares 32 → 24 and jobs 80 → 61: check next run (Spotlight star mode, Album filter changed nothing in the engine)
- [med/S] (c76 Econ #2 / c64) 21-day report pass (no_progress_d18_21, peak_coins_d15_21, open_goals_d21)
- [med/S] (c76 Econ #3) xpCap 9e6 from L25; mid ★7 at L28
- DONE c77 rarebreed job names one pair ("Breed Bunny + Bunny · sure in 3"), tap opens it
- DONE c77 (burst + hop) Build moment: squash-in + dust ring
- [med/S] (c76 Advocate #1) Stars visible on the map (pen trim / flag per tier)
- [med/S] (c76 Advocate #3) Appeal cap grows with level (150 at L12, 200 at L18) so decor keeps paying
- DONE c74 No plot buys (sign, goals) once every species is owned and a 4×4 still fits
- [med/S] (c73 Econ #3) 21-day pass + peak_coins_d15_21 target ≤ 2M
- [med/S] (c73 Loop #3) Late goals pay one round of zoo income (not flat 100k)
- DONE c74 "Built!" float readable over the scrim (screen-space or darker stroke)
- [med/S] (c73 Art #3 / Style #1) Tank fins: scale sea animals .22 → .18 or clip tighter; opaque body under water
- DONE c75 Statue and gold elephant plinths as iso boxes; baked statue sprite
- PART c75 (warning) Habitat Sell less prominent (inside a "…" or Move-only), warn about stars/rares lost
- DONE c75 Nursery picker marks pairs still missing a rare
- [watch] (c73) whale_h 150 at the lower bound this seed
- DONE c73 (rares 30) watch: rares 26 → 20 with the Spotlight
- [high/S] (c70 Econ #2 / c64) 21-day pass in playtest; no_progress_d18_21 target ≤ 50 (now 67% at d18–21)
- [med/S] (c70 Econ #3) From L24 small-species pity 12 → 16 so the hunt spans week 3
- DONE c72 Daily Spotlight species (first collect ×3, double pity), no streaks
- DONE c71 Selected-pen timer bar: light pill with fill, readable at 0%
- DONE c71 Fountain: raised stone basin with wall, inked spray
- DONE c71 Tank water: deep at the edges, light at centre; warmer coping
- [med/M] (c70 Advocate #1 / c16) 2–3 late crossbreeds (week 2) to keep discovery going
- [med/S] (c70 Advocate #3) "Welcome 2 babies" job only while a habitat has room
- [med/S] (c70 Slop #3) Goal-done toast shows the reward, not the order
- [med/S] (c70 FTUE #3) Phone: first goal card is one you can progress now
- DONE c70 (1.49M) late_unspent 1.98M (limit 2M): if it fails, late land 6% → 5% / cap 1.6M
- DONE c69 (bot mixes decor) Bot fills appeal with ~28 palms now that tree/bush/flowers are capped: give the bot a varied decor mix or cap palms with bigger late decor
- [med/M] (c67 Loop #3) Late goals pay a "free star" token instead of half the coins
- DONE c68 (6%, cap 2M) Land price ≥ 8% of daily income once every species is owned
- [med/S] (c67 Art #2) Decor in front of small pens: no tall decor on the tile in front of a pen
- [med/M] (c67 Style #1) One outline weight: animal silhouette ink not scaled with sprite size
- [med/S] (c67 FTUE #2) Litter goal: centre on a visible piece; marker on litter
- [med/S] (c67 Slop #2) One verb for Nursery babies ("baby" / "arrives" / "joined")
- PART c68 (hint line) Habitat panel: hint on its own line; no gem rush on ordinary coin timers
- [med/S] (c64 Econ #3 / c52) Playtest adds a 21-day pass: no_progress_d15_21, final_level_d21, peak_coins_d15_21
- DONE c65 Hippo (small ears, big muzzle, nostrils) and rhino (big horn, long snout) silhouettes
- DONE c66 ×N badge on the animal, not the pen corner
- DONE c65 (3rd same-kind baby overall) A first rare early: first same-kind breed of a cheap species has pity 3
- PART c67 (Flower Bed max 12) Appeal per decor type diminishing (no 50 flower beds)
- [med/S] (c64 FTUE #1/#2) Phone: expand goal keeps pens in view; affordable goal on top
- [med/S] (c64 Style #2) Shallow band lies flat (iso offset), soft outer edge
- [med/S] (c64 Slop #1) Goal cards: no number twice ("Own 36 plots 34/36"); whale counter labelled as saving
- [low/S] (c63) Foam/shallow band drawn on grass where an owned plot's edge meets the plot under construction (edges list includes S.land)
- [med/S] (c61 Loop #2) Pens with cyc ≥ 6h store up to 2 cycles (bubble ×2)
- [med/S] (c61 Econ #2) Coin projects pay .30 XP/coin from L24
- DONE c66 One pill next to the animal (not the pen corner)
- [med/S] (c61 Art #3) Build moment: squash-in + dust ring; one merged "Built! +N XP" float with outline
- DONE c62 Album: missing rares show name + "sure in N"; tap opens the Nursery with that pair
- [med/S] (c61 Advocate #3) Each found rare unlocks a "Rare plinth" decor
- [med/S] (c61 Advocate #1) Below zoom .7: a small ×4 dot for full families
- DONE c63 (grass lip left) Coast: shallow-water ring, lapping foam band
- [med/S] (c61 FTUE #1) After level-up, Shop pulses the card the top goal names
- [low/S] (c61 FTUE #3) Skip the Expand sign when off-screen
- [med/S] (c61 Slop #3) HUD appeal "+N%" and one tap message
- DONE c59 WebAudio sfx (coin ding, build thunk, baby pop, level-up arpeggio) + Sound toggle; level-up confetti
- DONE c60 Funded projects leave a counted scenery object (mangrove / turtle nest / palm cluster)
- PART c67 (4×stars; big late decor left) appealNeed; 2 big late decor (Coral Fountain L20 1.5M, Grand Aviary L24 4M)
- [med/S] (c58 Econ #3) Late goals pay XP share (.15–.25 of a level)
- [med/S] (c58 Advocate #2) Hide plot goals/sign while free land fits the next species
- [med/S] (c58 Style #3) Pen floors with an edge (height) and varied waterhole spot
- [med/S] (c58 FTUE #2) Goal routes don't spend coins right before an expensive goal; "Need N" shows time to afford
- [med/S] (c58 Slop #3) Star goals in one sentence shape; "Album" one case; whale "Build a Blue Whale tank"
- DONE c56 (finding: headless raster, JS ~3 ms) fps_z1 drifted 44 (c43) → 34–38; layer test: "no decor + props" +16 fps, single decor types ±3: profile props/decor per frame, cache more
- [med/S] (c55 Econ #2) ★6+ adds +.5 each (not +.25); star XP .15/coin from ★6
- [med/S] (c55 Loop #3) From L18 fill the job slot with a Nursery job while a nest is free and work remains
- DONE c56 Idle beats: every 4–7 s one on-screen animal hops, turns, ♥ float
- [med/M] (c55 Art #2) Planters as iso boxes joining neighbours (hedge rows)
- DONE c56 Coin bubble above the sprite top (cache sprite top per hab)
- [med/S] (c55 Advocate #3) Job XP shown as share of level, not "+360k XP"
- [med/S] (c55 FTUE #1) Phone: show the first affordable goal on top
- DONE c57 Rare-chance wording one way; wild projects one verb ("Fund"), toast not repeating the row
- DONE c57 Construction plot: inked props instead of ⚠ triangles
- [high/S] (c52 Econ #1 b) Report-only 21-day metrics: no_progress_d15_21_pct, peak_coins_d15_21
- [med/S] (c52 Econ #3) Late land price max(curve, .05 × daily income) once every species is owned
- [med/M] (c52 Loop #2) Late goal trophies: halve late coin rewards, add a unique gold decor per big goal
- DONE c72 Daily "Spotlight" species: first collect ×3, double pity that day; HUD chip; no streaks
- DONE c66 One combined pill anchored to the animal, sorted with it
- PART c62 (Album targets) Nursery picker: missing rares first, pity meter "sure in N"
- [med/S] (c52 Advocate #3) Rainbow max 1; "Lucky nest · 20 gems" once per species missing its rare
- PART c53 (ink under water done; body shading left) Sea animals: shaded bodies, ink below the waterline at low alpha, less ghostly
- PART c54 (flowers + palm inked; baked silhouette for all decor left) One outline system
- [med/S] (c52 Slop #3) "·" format in the crossbreed panel; Sell · price everywhere; dead branches out
- [med/S] (c52 FTUE #2) Phone toasts above the open sheet, never over the goal cards
- [low/S] (c52 FTUE #3) Off-screen expand sign → small edge chip
- DONE c55 (rares 27, nest 3 222h) watch: rares 23 → 18
- PART c51 (★8/★9/nest 4/Next done; Golden Elephant ×6 left) L25–28 unlocks from existing systems: ★8 at L25, 4th nest at L26 (12M), ★9 at L27, Golden Elephant max 6 at L28; "Next: X at Lv N"
- PART c50 (×.85; ×.72 gave L26) Late-species star discount so whale/okapi/walrus/snow leopard get starred
- [med/S] (c49 Loop #2) Fund chain 1/3/6/10; first small project per level at half price
- [med/S] (c49 Loop #3) Welcome-back toast "Ready: N pens · M babies · plot built" + "Next: baby 1h20 · plot 5h"
- DONE c50 (land) Cap land animal width/height to the pen (giraffe/bear spill over); tank animals not slivers
- [med/S] (c49 Art #2) Selected animal: draw the baked sprite scaled (no thin live look); timer bar above the sprite
- [high/M] (c49 Style #1) Sea bodies shaded with vol() like land animals; less ghostly underwater alpha
- [med/S] (c49 Style #3) Coast foam as a lapping band, not a bead row
- [med/S] (c49 Advocate #1) Nursery late: repeat breeding of complete species pays less; picker shows which pairs still matter
- [med/S] (c49 FTUE #1) Goal tap "Expand" on phones: keep pens in view (centre between sign and zoo)
- DONE c46 From L18, goals without prog (whale, wild projects, 3-star orca/whale) never show; score them by unlock level, add prog
- PART c51 Late unlock ladder L25–28 (★8, coral reef, golden whale fountain, wild shore row) + "Next: X at Lv N"
- DONE c46 (badge + title; Album frame left) Rares invisible on the map: gold ring + ✨ on the badge, rare name in the panel title, gold Album frame
- PART c60 (one piece per project) Funded projects stamp themed scenery on empty owned plots; small k .15 → .06
- [high/M] (c45 Style #1) 3/4 view cheat for quads (far legs up, both eyes, rotated shadow)
- DONE c47 Tank glass back panes, stone coping, sand floor with rocks
- DONE c47 (centring left) Expand panel: "Collect all · +N" or coins-per-minute line when short; don't centre away from pens
- PART c49 (hidden below .7) One combined "★5 ×4" pill, scaled, hidden below zoom .5
- [med/S] (c45 Art #3) Floats stack: count live floats within 70×60 px
- [med/S] (c45 Advocate #3) "Breed again" after a claim; picker sorted by missing rare with "✨ in N"
- DONE c48 Hybrid cards only after the Nursery; drop "Nursery secret ·"; Nursery list "Liger · two big cats"
- DONE c48 Shop meta "+6 · 30s · +N XP"; Title Case species names
- DONE c56 Coin bubble above the animal sprite, hit box moved too
- [med/S] (c45 Style #3) Wild land: low-frequency noise groves and open meadow
- DONE c46 (1 seed) late_unspent minus the next save-up target, max over 3 seeds; then retry priceMult
- [low/S] (c45 QA extra) habPanel: Move in when a stored baby exists
- DONE c43 (fps_z1 33 → 47) fps_z1 now 33 (floor 30), cold 22: cache scaled animal sprites / cut per-frame cost. Was: fps_z1 47 → 41 since animals at ×2–4 are drawn bigger: watch; cache scaled sprites if < 35
- DONE c40 (coins/gems; trophies not yet) Rare chain rewards never drop: g51 150k+14 gems, g52 150k+18 gems + rare trophy, g53 150k+24, g44 200k+40 + golden trophy
- DONE c42 (L14 1.5M, L20 8M) extra nests
- DONE c40 One A.water() for tank, pond, waterhole and snow pool
- PART c41 (tilt left) Sea animals half under water in tanks, ripple arcs instead of a dark blob, 3/4 tilt
- [low/S] (c39 Econ #2, parked c44) priceMult for lvl ≥ 19: ×3 → unspent 6.8M, ×1.8 → 3.6M (limit 2M); retry after a late sink
- [high/M] (c39 Loop #1) L25–32 decor unlocks + "Next: X at Lv N"
- DONE c44 Goal rewards read as rewards (+N)
- [med/S] (c39 Econ #3) Late land price ≥ 8% daily income (cap 3M); fund milestones every 10th with a landmark
- [med/S] (c39 Style #3) Raised flower planters in 3 colour schemes; inked palm trunk and fronds
- [med/S] (c39 QA extra) Load merges duplicate habitats into one (up to 4) instead of selling; refunds only paid animals
- DONE c41 Snow leopard rosettes, not patches
- [high/M] (cycle 38) Late unspent 1.62M (limit 2M) now the bot stops over-breeding hybrids: needs a real late sink. Rares fixed 8 → 10. Was: rares 12 → 8 and unspent 1.15M after the 4-per-habitat change: re-tune breeding priority and a late sink — playtest
- [high/M] (cycle 34) Stars in instalments ("Chip in"), projects as overflow — Econ #1
- DONE c36: okapi, walrus, snow leopard (walrus tusks still to draw)
- [med/S] (cycle 34) xpCap 4e6 with fundXpPerCoin .08 — Econ #3
- [med/S] (cycle 34) Rare chain 8/11/14/18/22/33 with rising pay; closest-to-rare hint — Loop #2
- [med/M] (cycle 34) Wild project tracks with themed scenery on bare plots; cut g46 — Loop #3 / Advocate #1
- [med/S] (cycle 34) 2nd nest after the album is complete (same-species only) — Advocate #3
- DONE c35: chibi visitors
- [med/S] (cycle 34) Flat placeholder chunks in screenshots: seamless tint, higher bake budget when idle, playtest waits for R.fell — Art #3 / Art Style #2
- [med/S] (cycle 29) Star prices halved (habCost × base^s) and fundXpPerCoin .10 — Econ #2
- [med/M] (cycle 29) Late crossbreed polar bear + brown bear at L23 — Econ #3
- [med/S] (cycle 29) Fill empty owned land with natural clusters; decor caps / decor album; mirror every 2nd rainbow — Art #2, Advocate #2
- [med/S] (cycle 29) Nest queue up to 6 babies of one pair — Advocate #1
- [med/S] (cycle 29) Habitat panel: merge pay + countdown line; fixed tab names; "Need N more" everywhere; album chips without "Level N" — Slop #2/#3
- [med/S] (cycle 29) Outline + volume on lighthouse/rainbow/arch; chibi visitors — Art Style #3
- [high/S] (cycle 26) fps_z15 17 / fps_z1 34: single big sprites cost more; cap sprite cache size or draw at lower res when zoomed in — perf
- [med/M] (cycle 26) Week 3: flatter XP from L22, ★8 at L22, 21-day targets — Econ #3
- [med/M] (cycle 26) "Send to reserve" instead of selling a habitat (keeps the collection) — Advocate #3
- [med/S] (cycle 26) Common babies: show a rare meter on the habitat panel; same-kind breed costs time only — Advocate #1
- DONE c37 (owner): up to 4 per habitat, buy 2, breed 2, one animal shown with ×N
- DONE c26: wool, hump, nose horn, muzzle, ape variants
- [med/S] (cycle 25) no-progress 55% (limit 60): more goals for the 33-species album, species-count goals — loop
- [med/S] (cycle 25) Shop words 85 → 142 with 33 cards: category tabs or compact cards — slop
- [med/S] (cycle 24) Rares 7 → 5 and jobs 111 → 75 after the late chain: bot breed priority near pity; verify on 3 seeds — playtest
- [high/S] (cycle 22) ★8 at L23 for lvl ≥ 14 species (+1 place) as a week-3 buy; 21-day targets zerobuy_d15_21 ≤ 35, peak ≤ 2M — Econ #1
- [med/S] (cycle 22) Land curve knee: growth 1.25 for n ≥ 16 (with ★8 only) — Econ #3
- [high/M] (cycle 22) Pens bank up to 2 cycles for cyc ≥ 1h ("×2" bubble), collectsPerDay re-tuned — Loop #1
- DONE c24: late goal chain + jobXp .03 from L20 — Loop #2
- [med/S] (cycle 22) "Next: baby 1h20 · plot 5h" line + welcome-back toast — Loop #3
- DONE c24: job reward cap, pity 6 from L13, rare goal 8 — Advocate #2
- [med/S] (cycle 22) Funded projects place a free themed decor piece — Advocate #3
- DONE c23: two swim lanes (size by depth still open) — Art #1
- DONE c23: coins fly to the pill — Art #2
- [med/S] (cycle 22) Visitors chibi (bigger head), outlined rainbow and lighthouse — Art Style #3
- [low/S] (cycle 22) Expand sign clipped at screen edge on phones — FTUE #2
- DONE c21: static ground layer cache (fps_z1 30 → 41)
- DONE c19: tank front rail over the animals (clip/transparency still open) — Art Style #2
- DONE c20: fence/paving materials (tank rails still plain) — Art Style #3
- [med/S] (cycle 18) First build: one "Built! +1 XP" float; stacked floats push up — Art #3
- DONE c20 (part): late jobs rotate, no collect job from L18; reward clamp still open — Advocate #1
- [high/S] (cycle 18) Max 3 habitats per species (bridge to one-pen-per-species) — Advocate #3
- [high/S] (cycle 18) "Help the builders" (−10% build time, free, 3× per plot) so in-between check-ins have a task — Loop #1
- [med/S] (cycle 18) Island goals 20/30/42/56 plots + "Builders free" HUD chip + "Island N/56" — Loop #3
- [med/S] (cycle 18) Land price = max(curve, 0.5 × zoo income) so it keeps mattering — Econ #3
- DONE c19: level-3 route + g9 first — FTUE #2
- [med/S] (cycle 18) Shop card meta shorter, hide "Locked" button under the level badge, k-format from 1,000 — Slop #2 rest
- [high/L] (cycle 17, owner research) One habitat per species holding up to 4: buy 2, breed the 3rd/4th (breeding becomes essential)
- [high/M] (cycle 17, owner research) More nursery nests + separate crossbreeding slots
- [high/L] (cycle 17, owner request since v1) Special second island unlocked by a crossbreed, own currency/rules
- [med/M] (cycle 17, owner research) Late animals on 12–48h timers so two visits a day lose little
- [med/M] (cycle 17, owner research) Fruit trees that earn coins (max 4 each)
- [high/M] (cycle 16) Week 3: land and stars run out (21d zerobuy 44%, 30/30 chunks from 216h); add a 6-chunk wild-edge row (mapH 25→30, L21+, 2M×1.4^n) + 21-day targets — Econ #1
- [med/S] (cycle 16) Wild projects dominate XP after L20 (76% of week-3 XP); fundXp = fundCost × 0.3 — Econ #2
- [med/S] (cycle 16) Orca earns less per tile than giraffe (3 collects/day); orca cyc 14400 → 10800 — Econ #3
- [high/S] (cycle 16) Late goal chain: g46 Fund 20, g47 whale tank ★5, g48 40 stars; jobXp .03 at L20+; target no_progress_worst_day ≤ 50 — Loop #1
- [med/S] (cycle 16) Late levels L22–24 unlock nothing; LATE_UNLOCKS (coral reef project, whale fountain, ★8) + "Next:" teaser — Loop #2
- [med/S] (cycle 16) Breed time cap 2h50m; pity 8 for lvl ≥ 13 (and 4 for orca/whale per Advocate); g44 → 15 rares — Loop #3 / Advocate #1
- [med/S] (cycle 16) Replace the collect job with choice jobs (place 3 decor; 2nd pen of a species) — Advocate #2
- [high/M] (cycle 16) 2 late crossbreeds (polar bear+panda, a sea pair); album 23 — Advocate #3 (c9 item, 6 cycles queued)
- DONE c18: one toast at a time
- [med/S] (cycle 16) Flower bed as a raised planter with 3 colour schemes; mirror every other rainbow — Art #3
- [med/S] (cycle 16) Shop hybrid cards leak recipes ("Crossbreed Lion + Tiger"); show "Nursery secret · hint"; "Bunnys" plural — FTUE #3
- DONE c15: [high/S] (cycle 14) Appeal need = 6×habs, so decor stops paying; no decor bought d3–14; base it on land owned, pill shows "+24% coins" — Advocate #1
- DONE c15: [high/S] (cycle 14) Late stars go to cheap obsolete pens; whale ★3 1.92M unreachable; ★6/★7 only lvl ≥ 11, cost base 1.75 for lvl ≥ 16 — Econ #1
- [med/S] (cycle 14) Income/tile dips at elephant and shark; caps elephant 3→4, shark 2→3, orca 2→3 — Econ #2
- DONE c17 (land rework, cap kept 1.5M by sweep): landCap / week-3 land
- [high/M] (cycle 14) Wild projects in instalments (chip in 50% of wallet, progress bar) + a decor reward per project — Loop #2 / Advocate #2
- [med/S] (cycle 14) 2nd Nursery at L15; cap breed time at 2h50m — Loop #3
- [med/S] (cycle 14) Retire starter pens from L10 (100% refund) — Advocate #3
- [med/S] (cycle 14) Size order: giraffe 1.25, polar bear 1.05, panda .78, kangaroo .78 — Art #2
- DONE c16: Sea animals dive in turns; swim loops, mixed facing
- DONE c15: [med/S] (cycle 14) Litter spawns under the first pen's coin bubble; keep it 1 tile clear of objects — FTUE #1
- [med/S] (cycle 14) 390px: put a doable goal first, not "Collect coins" — FTUE #2
- DONE c16 (QA measured): Mobile dpr 2 z1 37 fps steady
- DONE c14: sea animals sized to their tanks (no overhang)
- [high/M] (cycle 13) Facility-style art beyond the nursery yard (keeper shed / feeding station props per pen) — Art #2
- [med/M] (cycle 13) Petting corner + a 2nd-pen price step — Advocate #3
- [med/S] (cycle 13) Progress-bar line "Next: X at Lv N"; add 21-day metrics to targets.json — Loop #2
- [med/M] (cycle 13) Wild projects change scenery in stages (planted saplings → grove) — Advocate
- [low/S] (cycle 13) Goal cards cover the For-sale signs on small screens — FTUE #3
- [med/M] (cycle 13) fps_z1_cold 28: pre-bake the next resolution step in idle frames — playtest
- [high/M] (cycle 11) Week 3 has no sink: peak coins d15 2.27M → d18 7.0M (21-day probe); add a 21-day sweep check (peak_coins_d15_21 ≤ 3M) + Conservation Fund (L20+, tiered donations → XP + plaque, goals 3/10/25) — Econ #2
- [med/S] (cycle 11) Late no-progress 44–72% on days 11–13 (35% overall hides it); count a finished job or star as progress — Econ #2
- [high/M] (cycle 11) Advocate c11: collect job → choice jobs; trashMaxLate 0; retire starter pens; rare pity counter; ??? recipes; water decor
- [med/M] (cycle 11) Ocean animals: pen slots in a row + diving pose — Art #2
- [med/M] (cycle 11) Iso nursery building + chibi visitors — Art #3
- [med/S] (cycle 11) Star polish steps (visible upgrade per star) — Loop #1
- [low/S] (cycle 11) Pulse the For-sale sign for 3 s after the expand goal centres it — FTUE #3 follow-up
- [high/M] (cycle 9) Hidden crossbreeds: hide the recipe list, ??? with one-line hints; 2 new late pairs (polar bear+panda, seal+turtle); rare colours DONE c10 — Advocate #1
- [med/S] (cycle 9) Litter only until g5, then trashMax 2 / every 15 min; drop litter job — Advocate #3
- [high/S] (cycle 9) Days 5–9 savings pile-up: report zero_buy_d5_9 + peak_coins_d5_9; sweep ★6 at L17, ★7 at L19 — Econ #1
- [med/S] (cycle 9) "Next: Blue Whale at Lv 20" teaser line with XP bar under the goals — Loop #1 follow-up
- [med/S] (cycle 9) Whale as a coin chase (gate 19, cost ×1.5) — Loop #2
- [low/S] (cycle 9) After the 2-tree goal, decor placement keeps a 3rd ghost up — FTUE minor
- [med/S] (cycle 8) Bot counts a finished zoo job as progress (keep old metric report-only) — Econ #3
- [med/S] (cycle 8) Hover outline for mouse placement, drawn separately from the ghost — QA #1 follow-up
- ~~[low/S] (cycle 8) Toasts stack when babies grow at once~~ DONE cycle 8 (one merged toast)
- [high/S] (cycle 7) Last 2 days flat (75% no-progress after L22): job XP ≈ 2–3% of xpNeed (15% gave L31–33); count any star as
  progress in bot — Loop #1
- [med/S] (cycle 7) starLate/capLate reach every species ≥L4 (kangaroo ★7 stars cheapest); gate on species lvl ≥ 11 — QA #2
- [med/S] (cycle 7) collectsPerDay vs 3h check-ins: orca cyc 14400 → 10800, cap breed time 2h50m — Econ #2, Loop #2
- [med/S] (cycle 7) L5→L6 wall: halve xpNeed for L5 only — Econ #3
- [med/S] (cycle 7) Welcome-back card: ready pens + coin sum, waiting baby, next goal — Loop #3
- [med/S] (cycle 7) Coin-fly to the HUD + float lanes — Art #2 (re-raised)
- [med/S] (cycle 7) Polar bear: cream tint, shoulder hump, black nose; jagged iceberg (4th raise) — Art #3
- [med/S] (cycle 7) Starter pens late: hide bubbles on lvl ≤ 3 species after L8; retire-with-refund — Advocate #3
- [high/S] (cycle 7) Hard cap 3 habitats per species (6 tiger pens on land now) — Advocate #2 (re-raised)

- [high/S] (cycle 6) Zoo jobs pay the same for any task: litter job pays ~350k vs Album goal 100k; drop litter job, cap job coins vs
  cheapest open goal; trash 90s → 600s — Advocate #1. Jobs give no XP: 20% of xpNeed per job, count jobs as progress — Loop #1
- [high/S] (cycle 6) Sell-and-clone still optimal: final ocean has 2 of 6 species; hard cap 3 habitats per species — Advocate #2
- [high/M] (cycle 6) Animals are frozen stickers below zoom 1.2 (play zoom is 1.0): cache 4 walk frames, raise SPR cap — Art #1b
- [med/M] (cycle 6) Zoom across a cache step rebuilds ~90 canvases in one frame (500ms hitch); build ≤4/frame, LRU evict, dpr change
  listener — QA #2
- [med/S] (cycle 6) Seed 4242 week-2 peak 2.21M with capLate (target 2M on seed 12345 passes at 1.11M) — Econ sweep
- [med/S] (cycle 6) Star button shown at the same weight as "Add Bunny" in the first minute (60 min payback vs 5) — Advocate #3
- [med/S] (cycle 6) Phones: only one goal shows; show the 2nd when the 1st is a waiting goal; welcome toast lingers — FTUE #2
- [med/S] (cycle 6) Locked shop cards at .55 opacity (~2.3:1 text contrast); dim only image + button — FTUE #3
- [med/S] (cycle 6) Orca/whale collectsPerDay assumes 6/day; 3h check-ins give 3 → orca earns ~50% of design ROI — Loop #2
- ~~[high/M] (cycle 5) zero_buy d10–14 50%~~ DONE cycle 6 (capLate: 10%)

- ~~[high/M] (cycle 5) zero_buy d10–14 still 50%~~ (see cycle 6): the map is full by ~day 11 and big pens are capped. Ideas: a third zone (L18+),
  more cap places at ★5/★6, split stars into 3 polish steps (Loop #1), cheaper decor sinks with appeal — sweep each
- [high/S] (cycle 5) First session wall: L5 at 18 min then L6 at 4h, L7 at 7h — smooth L5–L8 (goal XP or curve), keep L10 ≤ 36h — Advocate #1
- [high/S] (cycle 5) Coin-fly to the HUD pill + pill bump/tick-up; stacked floats 26px apart — Art #1
- [high/S] (cycle 5) Ground variety: hashed tile tint, tree size/colour variants, flower palettes (cache already exists) — Art #2
- [med/S] (cycle 5) Polar bear muzzle/hump + cream tint; jagged iceberg — Art #3 (third time raised)
- [med/S] (cycle 5) Orca 4h timer vs 3h check-ins — Loop #3 (also cycle 4)
- [med/M] (cycle 5) Gem shop: cosmetic gem-only decor (gems pile up: 172 at day 14) — Advocate #3
- [low/S] (cycle 5) Goals "N more goals" toggle never says "Show fewer" — FTUE #3
- [low/S] (cycle 5) Week-2 metrics are seed-sensitive (Econ: runs branch); sweep 3 bot seeds before big economy changes

- [high/M] (cycle 4) Week 2 is empty: 83% of day 10–14 check-ins buy nothing. Candidates: Conservation Fund sink (no income, XP + trophies), star cap tied to level (★6–8 at L19+), Keeper's Day — Econ #1/#2, Loop #1
- ~~[high/S] (cycle 4) Stars are cheapest on ducks/bunnies~~ DONE cycle 5 (starters ★2) — (5★ duck 8k vs whale ★1 480k); base star cost on player level or cap small pens at ★2 — Advocate #2
- [med/S] (cycle 4) Orca 4h timer misses every other 3h check-in; collectsPerDay should use the check-in gap; snap orca to 3h — Loop #2 (sweep)
- [med/S] (cycle 4) Late Nursery: cap breed time ~2h50m; "send to a partner zoo" for babies with no room — Loop #3
- [med/S] (cycle 4) Whale per-tile still wins at the repeat floor; whale roiMult 0.7 — Econ #3
- ~~[med/S] (cycle 4) Toasts cover sheet buttons~~ DONE cycle 5 — on phones (move toasts to top while a sheet/placebar is open); welcome toast lingers — FTUE #1
- ~~[med/S] (cycle 4) Appeal pill "0/30" unexplained~~ DONE cycle 5 — on touch; make it a button with an explainer — FTUE #2
- [med/S] (cycle 4) First shop: locked cards at .55 opacity are unreadable; dim only picture/price; show unlocked first — FTUE #3
- [med/S] (cycle 4) Snow-pen iceberg is a flat triangle; rocks/bamboo plain; polar bear needs bear muzzle/hump — Art #3
- ~~[low/S] (cycle 4) Two whales in a 5x4 lagoon overlap~~ DONE cycle 5 —; tail crosses fence — cycle-4 screenshot 09
- [low/S] (cycle 4) checkGoals only checks goals active at its start; visitors' freeLand rebuilds objects() — QA notes

- ~~[high/M] (cycle 3) fps 28 < 30~~ DONE cycle 4 (sprite cache, 42 fps) at overview: cache static decor + fences per chunk to offscreen layers; profile first — playtest + CPU profile
- [high/M] (cycle 3) Collect juice: coin-fly to HUD pill, pen squash/hop, spark burst, staggered floats, collect-all sum — Art #1 (again)
- [high/M] (cycle 3) Ground: noise grass, auto-paths around pens that visitors walk, wild locked land, tree/flower variants — Art #2
- [high/M] (cycle 3) Endless goals after the list ends + daily Keeper's Day (3 tasks, midnight reset, no streak pressure) + welcome-back card — Loop #1/#3
- [high/M] (cycle 3) Habitats store up to 3h of coins (fill bar) so night/gaps aren't wasted; late cycles ≤3h — Loop #2 (needs sweep)
- [high/S] (cycle 3) Replace repeat penalty with a visible variety bonus (+3% zoo income per species) — Advocate #2
- [med/S] (cycle 3) Gems: hide "Finish now" under 10 min; gem-only decor; rare colour variants from the Nursery — Advocate #3
- ~~[med/S] (cycle 3) Pen-mates overlap~~ PARTLY DONE cycle 4 (slots; bear art still open) in 4x4 pens (slots per animal); polar bear reads as sheep (bear muzzle/hump) — Art #3
- [med/S] (cycle 3) First shop open: "Start here" subtitle + pulse Bunny card; welcome line in first goal; harness 05b should show the mobile habitat panel — FTUE #3
- [low/S] (cycle 3) Decor ghost jumps to map centre after placing; search from last spot and follow with camera — QA #3

- [high/M] (cycle 2) stuck_no_space 31 — TOP PICK cycle 3: land gate/price vs income; bot "wanted" logic; consider bigger chunks or cheaper first ocean
- [high/M] (cycle 2) After the whale there is nothing to chase; L20+ goals out of reach — Loop/Advocate (prestige pens, rare variants, Keeper's Day)
- [med/S] (cycle 2) Gems have no use besides rush — Advocate
- [med/S] (cycle 2) Decor variety: trees + flower beds spam; cap 1x1 decor appeal or diminishing appeal per repeated decor — Art/Econ
- [med/S] (cycle 2) Same-species breeding at 0.6× cost; measure late unspent as peak over days 10–14 — Econ

- ~~[high/M] (cycle 1) Monoculture~~ PARTLY DONE cycle 2 (repeat penalty) at the top tier: elephants fill land, whales fill the sea (08-final-land). Needs variety: diminishing income for repeated species (−15% per extra habitat, min 40%) and/or appeal variety bonus (+3 per distinct species) — Advocate #1
- ~~[high/M] (cycle 1) Art: whale~~ DONE cycle 2 — reads as shark; dolphin≈shark; seal = grey fish; donkey/zonkey read as cats — Art #1 (exact fixes in cycle-1 council notes)
- [high/M] (cycle 1) Collect feels flat: coin fly to HUD, pen squash, animal hop, particles, staggered bubbles — Art #2
- ~~[med/S] (cycle 1) Big animals overflow~~ DONE cycle 2 — their pen (elephants spill over fences at 08-final-land) — clamp wander range by sprite size
- [med/M] (cycle 1) Ground/paths: checkerboard looks like a spreadsheet; add paths visitors walk on, noise grass, wild locked land — Art #3
- [med/M] (cycle 1) Keeper's Day: 3 daily tasks reset at local midnight, rewards scale with level — Loop #2 / Advocate #3
- [med/S] (cycle 1) More crossbreeds for days 3–7 (e.g. seal+turtle style ocean pair) — Advocate #3
- [med/S] (cycle 1) Litter every 90s is busywork at high levels → every 10 min — Advocate CUT
- [med/M] (cycle 1) Second bot profile: 3 check-ins/day, 60% collection; gate changes on it still reaching L10 < 36h, whale < 336h — Econ #3
- [med/M] (cycle 1) Perf: overview at zoom .4 drops near 30fps headless; cache static ground layer to an offscreen canvas — playtest fps
- [low/S] (cycle 1) "Goal done" coins should fly to the coin pill and tick up — FTUE #2
- ~~[stuck] stuck_no_space~~ DONE cycle 3 (31 → 2)
- ~~[high/M] Late game has nothing to spend coins on~~ DONE cycle 1 (stars)
- [old] Late game has nothing to spend coins on: 14M unspent by day 14 (late_unspent_coins). Needs coin sinks (premium decor, habitat upgrades, more expansions, gem-free special animals?) — playtest cycle 0
- [high/M] stuck_no_space 84 sessions: the player wants to build but has no room and can't expand (level gates on land). Check land gate formula `2 + floor(n*1.5)` — playtest cycle 0
- [high/M] After day 3, 92% of check-ins give no level-up → progress feels flat. Needs mid-session milestones (goals, collections, star ratings) — playtest cycle 0
- [med/S] Penguins and ducks (2x2) dominate land: too efficient per tile vs 3x3 animals (penguin 2136 coins/tile/day vs kangaroo 1202) — day-3 screenshot
- [med/S] Blue whale reads as a shark: tall dorsal fin and pointed head. Needs a tiny fin, rounded head, longer body — final ocean screenshot
- [med/S] "Baby waiting" toasts stack 3 at once — day-3 screenshot
- DONE c59 No sound — Art & feel
- [med/M] No tutorial beyond goal list; first-time player may not know to tap the coin bubble — FTUE
