-- Clubhouse accounts, shops and seller products.
-- Run this once in your Supabase project: Dashboard → SQL Editor → New query → paste → Run.
-- It is safe to run again; it only creates what is missing and replaces the policies.

-- ─── Profiles: one per signed-up user ────────────────────────────────────────
-- role: 'customer' shops; 'business' lists products; 'owner' (the store owner) approves listings.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'customer' check (role in ('customer', 'business', 'owner')),
  full_name text not null default '',
  phone text not null default '',
  city text not null default '',
  created_at timestamptz not null default now()
);

-- ─── Shops: the brand a business account sells under ─────────────────────────
create table if not exists public.shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles (id) on delete cascade,
  brand_name text not null check (char_length(brand_name) between 2 and 60),
  description text not null default '',
  city text not null default '',
  address text not null default '',
  phone text not null default '',
  whatsapp text not null default '',
  gst_number text not null default '',
  logo_url text not null default '',
  created_at timestamptz not null default now()
);

-- ─── Seller products ─────────────────────────────────────────────────────────
-- status: new and edited listings are 'pending' until the store owner approves them.
create table if not exists public.seller_products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 120),
  category text not null check (category in ('women', 'men', 'kids', 'ethnic', 'western', 'seasonal', 'footwear')),
  category_label text not null default '',
  gender text not null check (gender in ('women', 'men', 'kids', 'unisex')),
  collection text not null default '',
  description text not null default '',
  details text[] not null default '{}',
  fabric text not null default '',
  fit text not null default '',
  sizes text[] not null default '{}',
  colors jsonb not null default '[]',
  images text[] not null default '{}',
  price integer not null check (price > 0),
  original_price integer not null check (original_price > 0),
  stock integer not null default 0 check (stock >= 0),
  sku text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists seller_products_status_idx on public.seller_products (status);
create index if not exists seller_products_owner_idx on public.seller_products (owner_id);

-- ─── Product type, mood and plus size (added later; safe to run on an existing project) ──
alter table public.seller_products
  add column if not exists product_type text not null default 'other',
  add column if not exists moods text[] not null default '{}',
  add column if not exists plus_size boolean not null default false;
alter table public.seller_products drop constraint if exists seller_products_product_type_check;
alter table public.seller_products add constraint seller_products_product_type_check check (product_type in (
  'shirt', 'tshirt', 'polo', 'trouser', 'jeans', 'cargo', 'outerwear', 'sneakers', 'other'));
alter table public.seller_products drop constraint if exists seller_products_moods_check;
alter table public.seller_products add constraint seller_products_moods_check check (
  moods <@ array['casual', 'streetwear', 'smart-casual', 'formal', 'festive', 'party', 'athleisure', 'vacation']::text[]);
create index if not exists seller_products_type_idx on public.seller_products (product_type);

-- ─── Helpers ─────────────────────────────────────────────────────────────────
create or replace function public.current_role_name()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.is_store_owner()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select role = 'owner' from public.profiles where id = auth.uid()), false)
$$;

-- New sign-ups get a profile. Only 'customer' or 'business' can be chosen; 'owner' is set by hand.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, role, full_name, phone)
  values (
    new.id,
    case when new.raw_user_meta_data ->> 'account_type' = 'business' then 'business' else 'customer' end,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (id) do nothing;

  if new.raw_user_meta_data ->> 'account_type' = 'business'
     and char_length(coalesce(new.raw_user_meta_data ->> 'brand_name', '')) >= 2 then
    insert into public.shops (owner_id, brand_name, phone, whatsapp)
    values (
      new.id,
      left(new.raw_user_meta_data ->> 'brand_name', 60),
      coalesce(new.raw_user_meta_data ->> 'phone', ''),
      coalesce(new.raw_user_meta_data ->> 'phone', '')
    )
    on conflict (owner_id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Sellers cannot approve their own listings: any change they make goes back to 'pending'.
create or replace function public.guard_seller_product()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  review_status text := new.status;
  review_note text := new.review_note;
begin
  if public.is_store_owner() then
    -- The owner may only review a listing, never rewrite a seller's details.
    if tg_op = 'UPDATE' then
      new := old;
      new.status := review_status;
      new.review_note := review_note;
    end if;
  else
    new.status := 'pending';
    new.review_note := '';
    new.owner_id := auth.uid();
    if tg_op = 'UPDATE' then
      new.created_at := old.created_at;
      new.shop_id := old.shop_id;
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists seller_products_guard on public.seller_products;
create trigger seller_products_guard
  before insert or update on public.seller_products
  for each row execute function public.guard_seller_product();

-- ─── Table access ────────────────────────────────────────────────────────────
-- Newer Supabase projects don't grant the site's roles access to new tables, so grant it here.
-- Row level security below still decides which rows each person can see or change.
grant usage on schema public to anon, authenticated;
grant select on public.shops, public.seller_products to anon, authenticated;
grant select on public.profiles to authenticated;
grant insert on public.shops to authenticated;
grant insert, update, delete on public.seller_products to authenticated;
grant execute on function public.current_role_name(), public.is_store_owner() to anon, authenticated;

-- ─── Row level security ──────────────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.shops enable row level security;
alter table public.seller_products enable row level security;

-- Profiles: you see and edit your own; the owner sees everyone. Nobody can change a role from the site.
drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles
  for select using (id = auth.uid() or public.is_store_owner());
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from authenticated, anon;
grant update (full_name, phone, city) on public.profiles to authenticated;

-- Shops: shown publicly (brand names on listings); a business edits only its own.
drop policy if exists "shops: public read" on public.shops;
create policy "shops: public read" on public.shops for select using (true);
drop policy if exists "shops: business creates own" on public.shops;
create policy "shops: business creates own" on public.shops
  for insert with check (owner_id = auth.uid() and public.current_role_name() = 'business');
drop policy if exists "shops: business edits own" on public.shops;
create policy "shops: business edits own" on public.shops
  for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
revoke update on public.shops from authenticated, anon;
grant update (brand_name, description, city, address, phone, whatsapp, gst_number, logo_url) on public.shops to authenticated;

-- Seller products: approved ones are public; sellers see and manage their own; the owner sees all.
drop policy if exists "products: public read approved" on public.seller_products;
create policy "products: public read approved" on public.seller_products
  for select using (status = 'approved' or owner_id = auth.uid() or public.is_store_owner());
drop policy if exists "products: business adds own" on public.seller_products;
create policy "products: business adds own" on public.seller_products
  for insert with check (
    public.current_role_name() = 'business'
    and exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid())
  );
drop policy if exists "products: business edits own" on public.seller_products;
create policy "products: business edits own" on public.seller_products
  for update using (owner_id = auth.uid() or public.is_store_owner())
  with check (owner_id = auth.uid() or public.is_store_owner());
drop policy if exists "products: business deletes own" on public.seller_products;
create policy "products: business deletes own" on public.seller_products
  for delete using (owner_id = auth.uid() or public.is_store_owner());

-- ─── Product photos ──────────────────────────────────────────────────────────
-- Public bucket; each seller uploads only into a folder named after their user id.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "product images: public read" on storage.objects;
create policy "product images: public read" on storage.objects
  for select using (bucket_id = 'product-images');
drop policy if exists "product images: business uploads own" on storage.objects;
create policy "product images: business uploads own" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = auth.uid()::text
    and public.current_role_name() = 'business'
  );
drop policy if exists "product images: business deletes own" on storage.objects;
create policy "product images: business deletes own" on storage.objects
  for delete to authenticated using (
    bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ─── Make yourself the store owner (run once, after you have signed up on the site) ──
-- update public.profiles set role = 'owner'
--   where id = (select id from auth.users where email = 'YOUR-EMAIL-HERE');
