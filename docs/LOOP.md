# Self-improvement loop — the self-prompt

This file is the instruction set for every improvement cycle. A scheduled task wakes the session and says
"run one cycle of docs/LOOP.md". Follow it exactly. Within a cycle, keep working until the cycle's picks are
done and verified; then end the cycle. Never stop the loop on your own.

## Hard rules
- Original game only: generic zoo concepts are fine; never copy Tap Zoo / Paradise Cove names, characters, art, UI.
- No real-money purchases, ads or dark patterns. Gems are earned only.
- Never skip or weaken a test/target to get green. Targets change only with a written reason in LOG.md.
- Every change is measured. If a REVERT RULE trips, revert that change (git) and log why.
- Keep the game one static page (index.html + css/ + js/), no build step, no external assets except Google Fonts.
- Save compatibility: never break an existing save. If state shape changes, migrate in `Z.load`.
- Commit every cycle to branch `claude/brave-meitner-3vvsnb` and push. No artifact: the user sees progress as screenshots sent in chat.

## One cycle
1. **Orient** (2 min): read `docs/LOG.md` (last entries), `docs/BACKLOG.md`, `docs/targets.json`. `git pull` the branch.
2. **Measure**: `node tools/playtest.mjs 14` → `reports/latest.md` + screenshots. Look at every screenshot yourself.
3. **Council**: spawn the eight seats from `docs/COUNCIL.md` as independent agents, in parallel, each with the
   evidence pack paths and its seat brief only. Do not give them your opinion.
4. **Chair**: merge, rank, pick 1–3 changes with revert rules (see COUNCIL.md). Write the plan into LOG.md first.
5. **Build**: implement the picks. Use `node tools/sweep.mjs` for any economy tuning instead of guessing.
6. **Verify**: rerun `node tools/playtest.mjs 14`. Compare with the pre-change report. Apply revert rules.
   Look at the new screenshots. Fix any new JS error before anything else.
7. **Ship**: update LOG.md (what changed, metrics before→after, seat scores), BACKLOG.md; commit; push;
   send the user 2–3 key screenshots (SendUserFile) instead of an artifact; the view is ISOMETRIC (user requirement, cycle 8).
8. **Evolve the loop** (every 5th cycle): review whether the targets, the bot, or the council briefs are
   measuring the right things (e.g. add a metric the council kept asking for). Log the change.

## Priorities when choosing work
1. Broken things (errors, failing smoke tests, save bugs).
2. Failing targets.
3. Lowest council seat score.
4. Backlog items with high impact / low effort.
5. New content (animals, decor, zones, events) — only when 1–4 are clean.

## Measurement tools
- `tools/playtest.mjs [days]` (about 70 s; smoke sections run in 3 parallel lanes, `ONLY_BOT=1` re-reads fps alone) — smoke tests (desktop + mobile), bot plays N simulated days, screenshots, metrics vs targets.
- `tools/bot.js` — the simulated player. If the council says the bot doesn't play like a human, improve the bot.
- `tools/sweep.mjs '<json grid of Z.ECON overrides>' [days]` — fast economy sweeps without screenshots.
- `docs/targets.json` — pacing/quality targets with reasons.
- `tools/lab/` (c300) — small tools for one question each, usage in their first lines: `islands.mjs` (both islands, day by day), `week1.mjs` (thirteen seeds), `block.mjs` (some blocks of the playtest only), `broken.mjs` (does a check notice a broken line), `moves.mjs`, `steps.mjs`, `fence.mjs`, `pens.mjs` (animals: large, how far a step goes, how far they reach, filmed in their pens). The container is thrown away after a while: a tool worth using twice belongs here, not in a scratch folder.

## New checks must be able to fail (c225)
Break the one line a new check protects, in a copy, and see the check fail. Failing on the old commit is not enough: a guard like `if (!R.gait) return` makes every check "fail" there without testing anything. Check what is drawn or paid, not what a helper function would answer. Use the real screen: the c227 medal check drew its own copy and missed that the real one was cut (c228). Never call a lower fps noise without paired runs at every zoom that dropped, and measure the drawing cost of anything new that is drawn every frame (c231).
- (c246) A list that tells the player what to buy or do needs a bot that follows it blindly, compared with the normal bot (income on day 14 at least 95%). A change of drawing order needs pictures of everything that is drawn beside it: selected pens, guests, labels, bubbles.
- (c249) A check does what the player does (taps, waits, goes back) and never calls the function the game itself should have called: the c248 check paid the card by hand, so a card that never paid stayed green. A promise shown on several things at once ("sure") is tested with two of them, by keeping it.
- (c250) The bot is seeded, so a cycle that should change only words must give the same game, rare for rare. When it does not, switch the changed rules off one by one in a copy until it does, before the word "chance" goes into the log.
- (c251) Compare speed on one saved zoo in both versions: after a change of goals or prices the bot builds another zoo, and the two scenes are not the same.
- (c252) Look at a change of drawing at zoom 1 and device pixel ratio 1 too: that is where a desktop opens, and there pictures are copied without smoothing. Anything that destroys (sell, remove, erase) asks twice, .6 s apart.
- (c253) After any guard is added to a fix, measure the fix again the way it was first measured: the guard may have switched it off (the camera that shows all pens did nothing for one full run, and every check was green).
- (c254) A broken line that is caught once is not proof: break it several times. A check that looks at pixels must hold the guests still (`R.visitors.push = () => 0`), they cover samples and change what is drawn.
- (c255) Before pushing, read reports/shots/ for faults anywhere in the picture (sea in the lawn stood in shot 11). A rule for one kind of player (visits a day) is measured with the kinds next to it: 1, 2, 3, 4 and 6 a day. A new moment on the screen is looked at frame by frame.
- (c258) Compare speed only with `node tools/speed.mjs <zoom> <folder> <folder>`: first the same version in two folders, then old against new. When fps in the playtest drops, read the old version again on the same day (`ONLY_BOT=1 REPORT_DIR=... node tools/playtest.mjs 14` in a worktree, in turns).
- (c258) An explanation is a guess until it is tested: "a guest born in the future" was wrong, the drawing call that filled the screen named the right line in a minute.
- (c259) A check that fails only sometimes, or a broken line caught by the wrong check, means the check is loose: hold the clock still, switch idle behaviour off, and break the line again after changing the check.
- (c260) A new goal card must step aside when it is ignored (`ask`, `till`, a rest): count visits without a result after day 14 as well, not only in week 1. The bot must do and see what a player does and sees, or its numbers lie. Test pages start at 10:00 (`watch`).
- (c261) A fix with a revert rule is measured against that rule before it goes in, also in a full zoo and a small one: the weight that freed the badges in the first session put them on faces later.
- (c262) A check that fails on the healthy version "catches" every broken line: run the healthy version first. When a measurement contradicts a screenshot, the measurement is wrong until shown otherwise: things change size with the zoom.
- (c264) A getter never writes: a text that is read must not change the save. A check that sets the hidden state by hand cannot find a fault in how that state comes about; let the game get there by itself.
- (c265) New pictures cost frames while they are painted, not after: read fps_z15 and its windows too, it is report-only and showed the loss first. A check that taps an animal has to say what the animal is doing (walking, in a move of its own); left to chance it fails one run in three.
- (c267) Fixes that were each tested alone are measured together before they go in: three seats had each measured under .2 of a level, all of them together cost two levels at a pace nobody had tried. Four seeds are not enough to tell .2 apart (±.1), twelve are (±.06).
- (c267) Sound is checked on a page without ?bot=1 and before anything was evaluated on it: page.evaluate counts as a user action and hides a voice that a real first touch does not wake.
- (c268) Whatever is painted into the ground picture belongs in its key (zooKey in js/render.js); otherwise it only shows after the camera has moved. Check it with a still camera.
- (c269) A revert rule names a day, so measure the day (when level 50 comes, several seeds), not the level on a fixed day: .2 of a level late in the game was more than a day. A card that is there to give a reason to visit pays coins, no XP.
- (c270) A refused server is not a silent one: block a host by never answering, not by an error. Nothing outside the folder may be needed for the start.
- (c270) A card is checked on a phone at the level where players meet it (one slot only from level 40 on), and over two days, not only on the day it is dealt.
- (c271) A closed sheet keeps its content in the page: a check that looks for a button must also ask whether the sheet is open.
- (c271) Shadows, rings and anything see-through are drawn beside a sprite, not in it: the outline is made from everything that is painted there.
- (c272) Old and new are compared seed by seed (paired), twelve seeds: two seeds had said "two levels lost" where nothing is lost. An idea that was dropped for a number from few seeds deserves a second measurement.
- (c273) A new button is also played by a bot that always presses it first. The normal bot knows what is good for it and hides what a button does to a trusting player.
- (c273) A piece of scenery is looked at in a zoo beside paths, tanks and bushes, and drawn along the diagonals (iso() in js/objects.js); a front view reads as a sticker.
- (c273) What happens on a visit is checked on all five islands, not on Coral Cove alone. A picture for the owner is taken from the last build and looked at before it is sent: that is how this fault was found.
- (c274) A rule that goes by the day (odd, even, weekday) needs the whole suite once with DAY_OFF=1, or the checks fail on another day than the one they were written on.
- (c274) sw.js: anything the page needs must be asked for by its own address; a server need not answer for the bare folder. A new file the game loads later than its start has to be added to the list in js/ui.js, or it is missing offline.
- (c275) Two islands: Z.S is the zoo on the screen, Z.root() the main one (saved, with isle2 inside). Whatever belongs to the main zoo only (neighbours, wild visitors, projects) asks Z.isle first. A list that differs per island goes into isles.js, never into a const taken at load. New animals of any island: drawing, TOPS, CAP, MID, voice, RARE; Z.ALLSP has them all.
- (c275) The second island is played with `BOT.isle = 1` before BOT.reset().
- (c275) The owner's focus is Amber Island until they say otherwise; the main game goes on beside it, one item a cycle.
- (c276) A rule that opens at a late level of the main zoo never opens on the second island (it ends around level 25): give it a level of its own with at(s, home, isle) in engine.js. After every change there run the test player on it (BOT.isle = 1), 28 days, six and two visits a day, and count the visits that finish nothing.
- (c276) A new animal is measured against its floor (Lab distance of its own picture to both floor colours); under 25 it sinks into the pen. An animal that lives in water on land: art.wade with art.wl, ground 'river'.
- (c277, owner) Every animal, on any island and on the lawn, carries the name of a real wild species that fits its drawing (Killer Whale, not Whale). No dogs, no farm animals. Goal texts name animals in words and are read back (Z.spInText), so rename in the data and in the goals together; the ids stay.
- (c279) A number on a card is checked in a zoo with everything in it (full decor, gold stars, rare colours). The star card's fault did not show in an empty test zoo.
- (c279) A new kind of card or name is measured on the smallest phone for every species before it ships, not for one example.
- (c279) The owner plays on a private artifact: "Wildtide Zoo (play)", slug `1c499825-3fc2-473f-9ce1-3d6e5c0a5053`. It is a copy of the repo with a slightly changed index.html (no manifest, no service worker, storage that may be blocked). Keep Z.SAVE_KEY, or the owner's zoo there is lost.
- (c280) Animals lie down only where window.NAPS is set in a test (QUIET switches them off), so that older checks of standing animals stay steady. A new four-legged animal gets its lying picture by itself (picture 15); look at it with the others, and give it an angle in A.NAPT if its tail stands up.
- (c280) A rule with chance in it is checked by setting the state by hand (four pens asleep at once), then watching; waiting for luck missed two of thirteen broken lines.
- (c281) The title page is shown in a test page only with window.TITLE = 1 (QUIET switches it off) and never with ?bot=1. TTL.all in index.html is the number of scripts: a new script file raises it (a check counts).
- (c281) Whoever speaks up at the start goes through Z.afterTitle(f).
- (c281) A change to an animal on the poster, the font or the coin: paint the title again (node tools/title.mjs) and look at it at four sizes.
- (c281) Offline rendering of a whole tune hangs the browser: render six seconds at a time.
- (c282) Sound is checked at the output (an analyser on what goes to the destination), never by the state of the player alone: four broken lines gave a silent game with all checks green.
- (c282) A new switch must respect the old one: whoever had muted the game stays muted.
- (c282) TTL.kb in index.html is the weight of js/ in kB; a check compares it, raise it when the scripts grow by more than 6%.
- (c282) A lying picture is looked at large, hoofed animals above all: legs that go into the same mass() as the body disappear.
- (c283) A plot of lawn is one picture that ends at its left and right corner: nothing wider than a tile may stand on those two tiles (A.wildOn clamps acacias and oat grass).
- (c283) A check that fails once is looked into with a recorder in the test, not repeated until it passes: the cause was the test's own clock.
- (c283) What a list entry can do belongs into the entry (Z.WLAND: wet, raw, high, fly, snd, at), never into its number: both islands use the same rules with other lists.
- (c284) A scene (js/tales.js) stays on the ground of its own object, |x| + 2|y| <= 3 tiles at the waterhole: beyond that a pen may stand in front of it. Film it with pens on all sides before calling it done.
- (c285) A check of something one sees must look at what is drawn (wrap A.animalCached, the context, sfx.voice for a few seconds), not at the notes the code keeps about it.
- (c285) A change of the first goals is measured with ten seeds at six and at three visits a day (empty visits in week 1), not with one or two: three good ideas of the council failed there.
- (c288) The camera has an owner. Whatever moves it by itself (a story, a landing) remembers where it was and goes back; only a finger (R.finger) ends that. Never compare numbers to find out who moved it.
- (c288) A new thing is tried with the usual player before it ships: "babies by boat" (c287) stood behind a condition that nobody met for six weeks.
- (c289) What is drawn twice (painted into the ground and live above it) needs a check that compares the two; the eye does not find it. R.warmTale returns false also when a frame has no time left (A.over): a loop that waits for "all painted" must not count that.
- (c290) Gems are not free: what is bought with them is missing from the daily Wild gift, and that is worth levels. A new thing for gems is measured with a player who saves for it (scratch two290.mjs), and its price set by that.
- (c291) The test player must do what the screen asks first. For 200 cycles it ignored the phone's first card, and week 1 was tuned for nobody.
- (c291) A variant run counts only after the file has been read back. Two variants gave the same numbers to the last digit: one had never been written, and the explanation it seemed to confirm was wrong. One cause at a time, each variant verified (scratch var291b.py).
- (c296) A new move is filmed from both edges of the pen before it ships: bent down, a giraffe is twice as long, and a penguin slid through its fence. Whatever is loose in a sprite (drops, snow) is inked by the pass for the outline: draw it beside the sprite (c271 said so, and it was forgotten).
- (c298) Read what a check prints, not only PASS: "0,0,390" meant that the title picture was 0 wide, in three runs. A helper that cuts long output hides the FAIL at its end.
- (c298) The full run needs the machine for itself after its speed part too: a check that counts frames failed beside other work, three of three times it passed alone.
- (c298) What moves with an animal (its coin, its sign) is tapped in the checks while the animal moves, and where it hung a moment ago.
- (c299) An animal that is given away is income for ever: one Mallard after two hours moved level 10 by eleven hours. Give something to look at instead.
- (c299) A number of the council belongs to its own test player. Rebuild that player whole before judging the idea; half of it gave the opposite answer.
- (c300) A new thing is tried in the state a player will find it in: the egg was filmed in an empty zoo with no coin ready, and in every real zoo a coin lay on it. Set `last: 0` for all pens around before filming.
- (c300) What a card says and what it pays are compared by finishing the card, never by calling the function that says it.
- (c300) A time that depends on the player's visits (`drinkers`) is also tested with the other page open in between: the test player has no HUD that asks.
- c302/c303: a check that fails once in four runs is measured, not repeated: sweep its hidden variable (the phase of a walk, where a guest stands). What a check needs, it puts there itself; what chance brings (idle moves, guests, a Lion on its walk) is switched off or placed. A broken line that cannot be broken ("the text stands there 2 times") is worth a look: it showed a pose written over another animal's.
- (c308) The plain test player does not press the green Breed button: a change of the nest plan showed nothing, the numbers were the same to the digit. `node tools/lab/islands.mjs <folder> 3 42 101 button`.
- (c308) A new measuring script runs once, short, before the long one: eight minutes went into 24 runs that had all broken off at the first line.
- (c308) A check that films a pen sets the camera in every frame (the view glides to a new wild visitor) and clears `R.visitors` before a tap beside a fence. While the big animal does its move the baby copies it and does not walk: wait for that, do not count seconds.
- (c309) A new counted goal is not free: three goals "5 / 15 / 34 days out" lay on a card for days without XP and cost .80 of a level by day 28. What only counts belongs in the Menu; a goal needs the same pairs as a price.
- (c309) A reward in per cent is checked against the prices: +2% coins raised every price by 2%, because both came from the same function.
- (c309) What a script rewrites (the list of broken lines also mended the checks) runs before the last copy is made, never after.
- (c310) Six seeds said −.21 of a level, fourteen said −.09: before a change is taken back or kept for its pace at six visits a day, run at least twelve seeds.
- (c310) A check has to ask from the same place as the game: the Waterhole's spot was only ever wrong without a "near" point, and the check gave one; breaking the line on purpose showed it.
- (c311) Something that needs room on the lawn is tried on played zoos, not on ones put together for the picture: `tools/lab/played.mjs` saves a zoo after so many days. In the test zoo the walk was always seen, in a real one on a phone in 5 of 30 cases.
- (c311) A check that fails after a change is read before it is called old: five of six were, the sixth was a sheet that covered what one had just been promised to see.
- (c312) A new scene that moves the view needs its way back in four places: `R.finger`, the list in `fit` (a turned phone), `R.wayBack` (waits for a sheet) and the `cams` line of `sail` in ui.js. Days out had none of them.
- (c312) What looks up many tiles in one go builds a set of tiles first; `Z.objectAt` makes its list anew for every question.
- (c312) Whether something lies over a figure is measured with a plain coloured box in its place, not by comparing pictures: half a pixel of shift reads as 20% covered.
- (c313) A picture that must change softly is measured frame by frame with a stepped clock (`performance.now` held still) and a view that stands still: when the island grows, `R.centerOn` may go further and moves the whole picture.
- (c313) A check that repeats a tap until it works notices nothing; it taps once.
- (c313) A change made to satisfy a number is filmed again before the full run: a late cross-fade passed every check and looked wrong.
- (c314) A check that gives a card or presses the button of the bar fixes both first: the game puts up a card for one of the animals of the test zoo, a finished one is replaced at once (`n: 99`), and the button says "Breed" beside an empty nest and nothing at all when a single thing is ready.
- (c314) What is measured on a moving animal starts at the same step of its walk in every run (a held clock with a fixed number, not the time of day).
- (c314) A scene on open land asks played zoos on a phone first: the opening view is full of pens there.
- (c315) "Once per landing" is tested with two landings on one page: the island is the same object every time (`Z.board` hands it back), so "a new Z.S" never comes.
- (c315) Whoever leads the view away asks first what waits: a guest, a story, a baby on the jetty, another way back (`R.taleBack`, `R.ferryBack`, `R.findBack`, `R.outBack`, `R.walkBack`), and the last touch (`R.touchT`, any touch, not only one on the map).
- (c315) Something new that walks over open land goes into the list `gs` in render.js, or it runs over the crowns of the trees.
- (c315) A test zoo with golden families gets a card from the game ("Breed a Meerkat"): give it one for another animal with `n: 99`, before every birth.
- (c316) A test zoo that gets all goals at once also gets all wild visitors at once, and the view glides to them a second later: compare a returned view with `R.walkBack` as the trip began, not with a camera noted before.
- (c316) After animals were redrawn: `node tools/title.mjs` paints the title page anew and prints the two lines LOOK and MAP of js/title.js; pictures and lines belong together.
- (c317) Film a line from the front and from the side before calling a walk finished: `front317` showed in one look what a check of numbers had missed for two cycles (side and front in turn, four times a second).
- (c318, council c317 QA #3) A check of a drawing counts what reaches the big canvas (`A.animalCached` with `c.canvas === #world`, pixels of a colour), not the notes the code keeps about it (`w.face`): eleven broken lines had passed.
- (c318) Five places take the view back or give it away: tale, ferry, dig, day out, line. Whoever leaves the zoo (boat, visit to a neighbour) goes back to the oldest of these views, not to `R.cam`.
- (c318) `P` of a line has points between the tiles since the way is pulled tight: round them before asking for the tile.
- (c319) `Z.DC` holds one piece per id for both islands: a piece of both goes into isles.js with `keep(['id'])`, never as a second object.
- (c319) A test zoo with one animal has it as the animal of the day: its first tap pays and opens no panel. Set `s.stats.spotDay = Z.day()` when a check counts coins or waits for the panel.
- (c320) New checks go into the shortest lane of the playtest, not always into the same one: `grep took` in the output of a full run names the longest. Splitting a lane: every block has its own page, so any order works.
- (c320) A test zoo whose card (`s.jobs`) asks for an animal that has no pen: the game throws the card away and puts up one of its own.
- (c320) What stands on a wild plot asks `R.famSpots` / `R.famAt`; a new free thing on wild land keeps off these tiles through `R.lawnProp`.
- (c321, council c320 QA #1) A way is looked at every twentieth of a step, not at its points: the check that asked the points passed with the fault and without it.
- (c321) The picture store of the decor does not know the island: a piece that looks different there needs a number of its own (`GV` in render.js).
- (c321) Who leads the view away sets `R.walkBack`; the goal cards step aside and `fitPens` keeps still as long as it is set. A line that has to be seen: `R.lineKit.on('first')`.
- (c322) ONLY_BOT=1 writes reports/latest.* anew: read speeds in a copy, or bring the report back from the text output of the full run (it is latest.md, word for word).
- (c322) `Z.nestPlan` shares the late nests among the visits of a day; a check that wants card and family in one plan sets `Z.slow = () => true`.
- (c322) What stays low before a family is asked in `wlOn` (render.js); the ground picture knows the families by its key (`zooKey`).
- (c323) A line of one's own (not a set of the parades) gets its name into `OWN` of parade.js, else it pays or uses up the parade of the day.
- (c323) Copying a script for the next cycle: replace the number in names only, the folder of the scratch files holds "322".
- (c324) A rule that asks "has X happened since version N" must say what an older zoo answers, and its check must begin with such a zoo: the week's parade never came to any zoo that had its first plot before c320, and its check called that right.
- (c324) A button that shows "nothing to do until …" has to be watched for a minute, not for a second: the Cottontail was full again after 20.
- (c324) Bot saves count from 1 January 2026: open them with `Z.timeOffset = Date.UTC(2026, 0, 1) + off - Date.now()`, else the zoo is a year older and everything in it is finished.
- (c325) Two rules of one council item go through the pace pairs one by one: of Economy #1 one half was good, the other cost what the whole seemed to cost.
- (c325) A test that wants the herd at a certain place must close the other ways first (`R.herdWay = () => null`): it runs wherever it is seen well.
- (c326) What a player buys most must be the thing that changes most in the picture: 496 stars in seven weeks had shown as a cap and a flag of ten pixels.
- (c326) A timer that shows something "when the sheet has closed" asks again whether it is still closed.
- (c326) Nothing runs beside a full playtest, not even screenshots: four checks of timing failed on a game that had passed them, and the run had to be made again.
- (c327) After each cycle its own lines are broken on purpose BY SOMEBODY ELSE'S list, not only by the one written beside the check: the council broke ten lines of c325 and c326 and no check saw one.
- (c327) A list that is filtered first and sorted afterwards loses what the filter does not know: put the wanted ones in, then sort. The check must use the real plan, not a stub the filter lets through.
- (c327) A step that depends on a number of stars asks where the stars of each animal end.
- (c327) A test that keeps an element across a redraw taps on nothing and passes: ask for it again right before the tap, and check that something moved.
- (c327) JavaScript with `delete` in a shell heredoc is stopped by the safety check: write such files with the file tool.
- (c328) A check that compares pictures looks only at the spot that must change, and first waits for two equal looks: the label, a guest or a glide changes the rest.
- (c328) Lengths on the screen are tiles times K1 (.7 and a bit): a limit written in T alone is wrong.
- (c329) Whoever changes where a view opens looks for everything that asks "what is in the picture now": the player's babies at a neighbour were placed by the first frame.
- (c329) What a rank or a number promises must stand there when one goes and looks.
- (c330) A broken line counts as noticed only when the same check fails twice; on a busy machine an unrelated check fails by chance and takes the credit.
- (c330) A list of build steps is made from the files that exist, not typed: a step had been missing from two trial copies and its checks "failed".
- (c330) Generated things that come back (a neighbour's zoo) are built from their name alone, step by step; whoever seeds with the level gets another one at each level.
- (c330) Where a check waits for a move, it asks whether the move was started; within half a second a busy machine may not draw one frame.
- (c331) A rule that counts over all pens gets a cache before the drawing code asks it for each pen in each frame; the side-by-side frame time shows it, the playtest does not.
- (c331) No full run before the last broken line is noticed: it has to be repeated anyway.
- (c331) A check that depends on the kind of day (slow player, odd day, star day) sets all of them.
- (c332) A check that takes what a zoo happens to hold on that day (a baby gone to a neighbour, who moves in at which level) sets it itself: three failed on 1 January in the old version too.
- (c333) What a text promises at the start of a wait is kept in the thing that waits (the nest), not asked for again at its end.
- (c333) A value that other code reads (here the fading of a piece, which taps ask for) keeps its meaning when the drawing changes: grep for its readers first.
- (c333) A new rule for zoos that already broke it: count what they have beyond it once, as a gift; test with a zoo of the version before.
- (c333) "The block broke off" in tools/lab/block.mjs is a result, not noise: run the same block on the version before; only if it breaks off there too it needs the page of the main run.
- (c334) A rule that gives the player a choice shows the choice where it arises (the level sheet) and where one thinks of it (the pen), in the same words.
- (c335) "Not repeatable" is not an explanation. A check that fails in one run and passes in thirty the same hour leans on the day or the hour: run it with DAY_OFF before calling it chance.
- (c336) A list of numbers for tools/lab/broken.mjs is given with spaces. Given with commas it tests nothing and prints "all noticed"; so does a check that reads a sheet closed before (its content stays in the page: empty #sheetBody first).
- (c339) A check that looks at the picture of the world takes its sample from a place nobody can walk to, or draws the layer it asks about on a white sheet. A check that waits for one moment tries again until that moment is clean. Before a failure is called chance its block runs several times alone in both versions.
- c345 (council c344 QA #1): a zoo of a player did not open any more since c339 and 1,042 checks had missed it, for nearly every page of the playtest sets QUIET and the saves of the bot hold no tap. What a scene does on opening is tried without QUIET, without the bot, with a played zoo out of the storage, on two mornings in a row (check "a zoo opens on a new morning").
- c345: a council needs little room: its new pictures as JPEG (9 MB instead of 280), the older ones of the last council only named, a brief of 13 KB instead of 47; each seat is told how much it may write.
- c345: a word that is written differently may be read by a pattern elsewhere ("Gold Plinth" and / plinth · /): after renaming run the blocks that read the old word before the full run.
- c346: a new function on Z, Z.R or Z.art takes a name that is free; ask for it in all files first. `A.wildGround` was there already, and the finished wild plots had lost their ground; only the older blocks saw it.
- c348 (council c347 QA #1): the golden families of c347 began to count anew at every start; the bot never closes the page, and neither did the new check. Pace is measured with the page opened anew for every visit (`tools/lab/islands.mjs` does it now), and a check of anything that counts over days has a save and a load in it.
- c348: copies of the repo may lie on the drive in memory (/dev/shm); tools get the real path there, not a link: a link was copied as a link, and the broken lines went into the good version.
- c349: the drive in memory is empty after the machine has slept between two turns: whatever a later turn needs (drafts of a council, steps, texts) lies on the disk before the turn ends.
- c349: a check that fails now and then has a cause; "the machine was busy" is the last one to think of. The see-through waterfall failed one time in three since the animals step aside: the zebra strolled, and a little less than half of it was hidden.
