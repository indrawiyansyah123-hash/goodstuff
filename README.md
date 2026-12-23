# GOODSTUFF

Curated 1-of-1 thrift and preloved catalog built with Vite and React.

## Local setup

Create `.env.local` with the Supabase project URL and anon key:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Restart the Vite dev server after changing environment variables. The public catalog can use `public/data/drops.json` without Supabase; `/admin` requires Supabase Auth and the configured project.

## Supabase admin setup

Create the `drops` table with the schema documented in `src/services/dropsService.js`, enable RLS, and keep public catalog reads enabled if the catalog should be visible without login. To permit signed-in users to manage catalog rows, add authenticated insert, update, and delete policies:

```sql
create policy "Authenticated users can insert drops" on public.drops
  for insert to authenticated with check (true);
create policy "Authenticated users can update drops" on public.drops
  for update to authenticated using (true) with check (true);
create policy "Authenticated users can delete drops" on public.drops
  for delete to authenticated using (true);
```

Create a public Storage bucket named `thrift-images` and allow authenticated users to upload into it:

```sql
create policy "Authenticated users can upload thrift images" on storage.objects
  for insert to authenticated with check (bucket_id = 'thrift-images');
```

Create admin accounts in Supabase Auth and disable public sign-ups if only invited users should access the admin. Run `npm run dev` and open `/admin` to manage items.
