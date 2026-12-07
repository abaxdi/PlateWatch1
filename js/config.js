/* Wildtide Zoo — social backend config (docs/SOCIAL.md).
   'local'  : simulated neighbour zoos, no network (default; works offline and in tests).
   'online' : { backend: 'online', url: 'https://<project>.supabase.co', anonKey: '<public anon key>' } after the owner
              approves a backend and server/schema.sql is applied. The anon key is public by design. */
window.WT_SOCIAL = window.WT_SOCIAL || { backend: 'local' };
