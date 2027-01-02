# Wildtide Zoo

An original 2D zoo-building browser game (inspired by the genre of mobile zoo builders; never copy any
existing game's names, characters, art or UI). Plain HTML/CSS/JS, no build step, all art drawn in code.

This repo used to be "PlateWatch1"; that code was deleted on purpose. Nothing here relates to it.

## Layout
- `index.html`, `css/game.css` (with its own font, `css/fredoka.woff2`), `manifest.webmanifest`, `icons/`, `sw.js` (the last complete copy, for a start without a network)
- `js/data.js` — all content and balance numbers (species, decor, goals, ECON curves)
- `js/isles.js` — Amber Island, the second zoo: its animals, goals and decor, and `Z.setIsle` that swaps the content lists (loaded after data.js; the state and `Z.sail` are in engine.js)
- `js/engine.js` — state and rules, no DOM (the bot drives this API)
- `js/art.js` — the sprite cache, portraits, pen floors, water, medals (no animals, plants or furniture)
- `js/objects.js` — everything built: furniture, statues, fountain, nursery, pen toys, reefs, litter, coin and gem (loaded after scenery.js)
- `js/garden.js` — garden pieces for players who decorate: hedge and stone wall that join, stepping stones, pond, topiary, tulips, cactus bed; no appeal, no XP (loaded after objects.js)
- `js/amber.js` — what the second island looks like: its trees and scrub, the boat and the jetty (loaded after objects.js)
- `js/scenery.js` — trees, plants, pen props and guests (loaded after beasts.js, uses its painting kit)
- `js/beasts.js` — every animal (loaded after art.js; new animals need a drawing, a height in A.TOPS and maybe CAP / SEA)
- `js/render.js` — world rendering, camera, input
- `js/wild.js` — free animals: visitors on the lawn (one per late goal) and the one that lives on each finished plot of wild land (loaded after render.js)
- `js/savanna.js` — the free animals of Amber Island and those of its wild land (loaded after wild.js, uses its kit `A.wildKit`)
- `js/wildland.js` — wild land of both islands: what late projects make of empty plots, baked into the lawn (loaded after wild.js; the kinds are `Z.WLAND` in data.js and isles.js)
- `js/water.js` — the waterhole of Amber Island: who drinks there, which pairs have met (loaded after wildland.js; the pond itself is drawn in amber.js)
- `js/tales.js` — the ten stories at the waterhole: key frames, stage, splashes and hearts (loaded after water.js, which picks the pairs)
- `js/touch.js` — the world answers a finger: leaves, petals, a ladybird, a leaping fish where nothing else is tapped (loaded after tales.js)
- `js/guests.js` — guests from home: land animals of the first zoo at the waterhole of Amber Island, one a day, the scenes they play, and their second visits (loaded after tales.js)
- `js/ferry.js` — babies by boat: the first baby of each species raised for the daily card waits on the jetty of the other zoo (loaded after guests.js)
- `js/rider.js` — who takes the boat: today's guest from home looks over the rail on the way to Amber Island, tomorrow's waits on the jetty of the main zoo (loaded after ferry.js)
- `js/digs.js` — amber: the twelve pieces the Meerkat of Amber Island digs up, one a day (loaded after ferry.js)
- `js/egg.js` — the egg in the Mallard's pen: laid in minute 3, hatched by a tap two hours later, grown after three days, then a free Mallard on the lawn (loaded after digs.js)
- `js/kids.js` — babies in the pens: the youngest of each pen until it is grown, on land about its mother's feet, in a tank in its swimming ring (loaded after egg.js)
- `js/bones.js` — old bones: three skeletons of Amber Island the Meerkat digs up from level 31 on, one bone a day (loaded after kids.js)
- `js/pup.js` — the first pup of Amber Island: it looks out of a burrow in the Meerkat's pen two hours after the second one moved in (loaded after bones.js)
- `js/sip.js` — the first drink: after a birth on Amber Island the calf comes with its mother to the waterhole (loaded after pup.js)
- `js/dayout.js` — days out: once a day a land animal of the first zoo visits a finished wild plot; a tap plays a scene with the one that lives there (loaded after sip.js, stage of its own)
- `js/walk.js` — the little ones' walk: babies without a room line up on the path and walk to the jetty in single file (loaded after dayout.js)
- `js/herd.js` — the herd of Amber Island: babies of golden families that stay and run through the picture once per landing (loaded after walk.js, uses its kit `R.walkKit`)
- `js/parade.js` — parades of the main zoo: seven sets of land animals bred for the green button once every family is golden; a finished set walks through the picture (loaded after herd.js, uses its lines `R.lineKit`)
- `js/opening.js` — the opening parade: once per island, one lap round the lawn of its first new plot (loaded after parade.js)
- `js/family.js` — families for the wild land of Amber Island: once the herd is complete the Nurseries breed two grown ones and their young for each Mud Pan and Red Kopje; the player picks who (loaded after opening.js)
- `js/tracks.js` — tracks: while a card "Find the ..." is open, prints in the lawn lead from the free animal's place to where it hides; found, it runs home along them (loaded after family.js, wraps `R.wilds` of wild.js)
- `js/season.js` — the year of the main zoo: another season every fourteen days since it was founded, the moment it changes, leaves, snow and petals in the air (loaded after tracks.js; palettes for lawn, trees and bushes are asked for with `A.sea`, `A.seaLand`, `A.seaLeaf`); the rains of Amber Island, every other fourteen days (`A.wet`, `A.isleLand`, `A.ground`); single trees that wear the next season three days before (`A.eve`, `A.early`)
- `js/coats.js` — the free animals wear the time of year: a leaf, snow, a blossom, on Amber Island a flower; the dots on the chips of the Menu (loaded after season.js)
- `js/yearly.js` — one free animal for each time of year: Hoopoe, Badger, Snowy Owl, White Stork, after the rains of Amber Island the Bullfrog; it goes with its season and comes back a year later with its young one (loaded after coats.js, hangs on `Z.ownWilds`)
- `js/evening.js` — evening by the clock of the device on both islands: one layer under the badges, warm pools about lamps, huts and pens, fireflies (loaded after coats.js, wraps `R.duskFx` of tales.js; `Z.testHour` for tests)
- `js/figure.js` — what the guests build: the animal tapped last, of sand, leaves, snow or blossoms, on free lawn with two children beside it, a new one each morning; on Amber Island of red clay, after the rains of straw (loaded after evening.js, wraps `R.trackItems` and `R.lawnFree`; off in tests unless `Z.testFig`)
- `js/dock.js` — the landing places dress up: lamps, flower tubs, a fishing boat, pennants at both jetties, filled by the daily gems after the last look of the waterhole (loaded after figure.js, wraps `A.jetty`)
- `js/name.js` — the board with the name of the zoo in the front corner of the main zoo, chosen on a card of the first visit; it grows with the grade, and each free animal found in a season hangs a piece of a garland on it (loaded after figure.js)
- `js/plot.js` — the moment of a new plot: the bank grows out of the sea, the site falls into place, the lawn spreads (loaded after walk.js)
- `js/rise.js` — a wild plot shows what was given for it: on Amber Island it comes out of the sea in three steps, on the lawn earth is turned over, then its ground and first plants; the empty home of the one that will live there (loaded after plot.js)
- `js/back.js` — back after three days or more: up to ten animals in the picture greet the player once (loaded after rise.js; off in tests unless `Z.testBack`)
- `js/voice.js` — animal voices, made of oscillators and noise (`node tools/voices.mjs` measures them)
- `js/ambient.js` — the tune of each island and the sounds of nature, no sound files (`node tools/tunes.mjs` measures them)
- `js/riddle.js` — who is it today: from level 10 to 40 the button of the animal of the day shows a piece of its coat under a glass; found in the zoo, the piece becomes a mark on its tile in the album (loaded before album.js; a new animal needs a line in its table)
- `js/album.js` — the album of the animals in the Menu: a tile for each, its family, gold fence and Trophy; three switches put those that lack it first (loaded before ui.js)
- `js/ui.js` — HUD, shop, panels, placement, boot
- `js/title.js` — the title page's last part (the page is in index.html and css/game.css; `node tools/title.mjs` paints `img/title.webp`, `img/blink.webp` and `img/logo.webp`)
- `tools/` — playtest harness, bot, economy sweep; `tools/lab/` — small tools for one question each (both islands, week 1, some blocks of the playtest, broken lines, moves of animals)
- `docs/LOOP.md` — the self-improvement loop (READ THIS FIRST when woken by the scheduled task)
- `docs/COUNCIL.md` — the six-seat review council
- `docs/targets.json`, `docs/LOG.md`, `docs/BACKLOG.md`
- `tools/council/` — the brief of the last council

## Run
Open `index.html` in a browser. `?bot=1` disables saving. Playtest: `node tools/playtest.mjs 14`.

## Branch
Work on `claude/brave-meitner-3vvsnb`.
