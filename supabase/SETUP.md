# Switching on accounts (about 10 minutes)

1. Create a free project at https://supabase.com (any region near India, e.g. Mumbai).
2. **SQL Editor → New query**: paste all of `supabase/schema.sql` and press **Run**.
3. **Project Settings → API**: copy the *Project URL* and the *publishable* (or *anon*) key.
4. In this folder, copy `.env.example` to `.env.local` and paste both values in.
   On Vercel, add the same two variables under **Settings → Environment Variables**.
5. **Authentication → URL Configuration**: set *Site URL* to your site
   (e.g. `https://closetclub.vercel.app`) and add `http://localhost:3000/**` and
   `https://closetclub.vercel.app/**` to *Redirect URLs*.
6. Rebuild / restart the site, sign up on `/signup`, then make yourself the store owner by running
   this in the SQL Editor with your email:

   ```sql
   update public.profiles set role = 'owner'
     where id = (select id from auth.users where email = 'you@example.com');
   ```

## Who can do what

| Account | Signs up at | Lands on | Can |
|---|---|---|---|
| Customer | `/signup` | `/account` | Edit details, change password, shop |
| Business | `/signup` → Business | `/dashboard` | Edit shop/brand, add, edit and delete products with photos |
| Store owner | set by SQL above | `/dashboard` | Approve or send back listings, take listings down, see all shops, open `/admin` |

New and edited seller products stay hidden until the store owner approves them.
The database enforces this, so it cannot be bypassed from the browser.
