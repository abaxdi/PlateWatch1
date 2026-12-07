# Social infrastructure

Owner request (2026-12-07): grades, trash cleanup and social. This file is the plan and the contract for
the social layer. Status (c158): wired with the offline adapter; the online adapter waits for a backend. The game stays a static page: the client talks to a backend through one adapter
interface, and runs offline (simulated neighbour zoos) when no backend is configured.

## What a player can do
- **Neighbours list** (Menu → Neighbours): zoos with name, grade medal, level and animal count; a ranking by grade points.
- **Visit** a neighbour: their zoo is drawn read-only from a published snapshot. A banner shows the name, grade, and the actions.
- **Help clean**: pick up the litter you see on their island (once per neighbour per day). You get coins; they get a "N pieces cleaned by Ana" note.
- **Gift**: send one small gift per neighbour per day (coins or a decor piece, never gems bought with money; there is no money).
- **Inbox**: gifts and help received, claimed with one tap.
- **Ranking**: neighbours and you, sorted by zoo grade points.

## Architecture
```
js/social.js        Z.social: the API the UI uses, plus the adapters
  adapter 'local'   simulated neighbours, generated from seeds; inbox kept in the save (works offline, used by tests)
  adapter 'online'  REST calls to a backend (server/schema.sql), anonymous sign-in, same API
js/config.js        window.WT_SOCIAL = { backend: 'local' } or { backend: 'online', url, anonKey }
server/schema.sql   tables, row-level security and functions for the online backend (Postgres)
```

### Client API (both adapters)
| call | returns |
|---|---|
| `init()` | `{ me: { id, name } }` — creates the anonymous identity on first run |
| `publish(snapshot)` | `ok` — my zoo's public snapshot (called after a session's changes, at most every 5 min) |
| `neighbours()` | `[{ id, name, grade, pts, lvl, animals, me? }]` sorted by `pts` |
| `zoo(id)` | `{ id, name, grade, pts, snap }` — a snapshot to draw |
| `help(id, n)` | `ok/err` — n pieces cleaned on their zoo (server checks one help per pair per day) |
| `gift(id, kind)` | `ok/err` — one gift per pair per day |
| `inbox()` | `[{ id, from, kind, n, at }]` unclaimed |
| `claim(ids)` | `[{ kind, n }]` rewards |

### Snapshot (what a visitor can see)
```
{ v: 1, name, grade, pts, lvl, chunks: ['0,0', …],
  habs: [[sp, x, y, n, stars, rare]], decor: [[t, x, y]], builds: [[t, x, y]], trash: [[x, y, k]] }
```
No coins, gems, goals or save internals leave the device.

### Rules (enforced by the server, mirrored by the local adapter)
- One `help` and one `gift` per (from, to) per UTC day.
- Help reward to the helper: 0.15% of their own collect round per piece, up to 5 pieces.
- Gift: `coins` = 1% of the sender's collect round (paid by the game, not the sender), or `decor` = a Flower Bed.
- Names: 3–20 letters, digits and spaces; no other personal data is stored.

## Online backend
`server/schema.sql` is written for Postgres with row-level security (it fits Supabase as-is). Nothing is
created on any outside service until the owner approves it. To go online:
1. Create the project and run `server/schema.sql`.
2. Turn on anonymous sign-in.
3. Put the project URL and the public anon key in `js/config.js` (`backend: 'online'`).
The anon key is public by design; row-level security is what protects the data.

## Tests
- Smoke (local adapter): neighbours list shows 5 zoos and me; visit draws a zoo and returns; help pays once per day; gift goes once per day; inbox claim pays and empties.
- The bot does not use social (the 14-day economy is unchanged by it).
