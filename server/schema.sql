-- Wildtide Zoo social backend (Postgres; fits Supabase as-is). See docs/SOCIAL.md.
-- Nothing here runs until the owner creates a project and applies it.

create table if not exists zoos (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null unique default auth.uid(),
  name text not null check (name ~ '^[A-Za-z0-9 ]{3,20}$'),
  grade int not null default 0 check (grade between 0 and 12),
  pts int not null default 0 check (pts between 0 and 100),
  lvl int not null default 1 check (lvl between 1 and 200),
  animals int not null default 0 check (animals between 0 and 500),
  snap jsonb not null default '{}'::jsonb check (pg_column_size(snap) < 65536),
  updated_at timestamptz not null default now()
);

create table if not exists actions (
  id bigint generated always as identity primary key,
  from_zoo uuid not null references zoos(id) on delete cascade,
  to_zoo uuid not null references zoos(id) on delete cascade,
  kind text not null check (kind in ('help', 'gift')),
  n int not null default 1 check (n between 1 and 5),
  gift text check (gift in ('coins', 'flowers')),
  day date not null default (now() at time zone 'utc')::date,
  claimed boolean not null default false,
  created_at timestamptz not null default now(),
  check (from_zoo <> to_zoo),
  unique (from_zoo, to_zoo, kind, day) -- one help and one gift per pair per day
);
create index if not exists actions_inbox on actions (to_zoo) where not claimed;

alter table zoos enable row level security;
alter table actions enable row level security;

-- every signed-in player can read the public part of every zoo; only the owner writes their own
create policy zoos_read on zoos for select to authenticated using (true);
create policy zoos_insert on zoos for insert to authenticated with check (owner = auth.uid());
create policy zoos_update on zoos for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());

-- actions: sent from my zoo; readable by sender and receiver; only the receiver marks them claimed
create policy actions_send on actions for insert to authenticated
  with check (from_zoo = (select id from zoos where owner = auth.uid()) and not claimed);
create policy actions_read on actions for select to authenticated
  using (from_zoo = (select id from zoos where owner = auth.uid()) or to_zoo = (select id from zoos where owner = auth.uid()));
create policy actions_claim on actions for update to authenticated
  using (to_zoo = (select id from zoos where owner = auth.uid())) with check (to_zoo = (select id from zoos where owner = auth.uid()));

-- ranking view: public columns only
create or replace view ranking as
  select id, name, grade, pts, lvl, animals from zoos order by pts desc, updated_at asc limit 100;
