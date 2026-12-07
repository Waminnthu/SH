-- SHOP HERE — Supabase setup
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Safe to run more than once.

-- 1) Products table
create table if not exists public.products (
  id          text primary key,                 -- short url-safe id, e.g. "netflix"
  cat         text not null default 'movie',    -- movie | music | vpn | cloud | creative
  name        text not null,
  badge       text not null default '',
  letter      text not null default '',
  color       text not null default '#C94545',
  tag         text not null default '',         -- e.g. POPULAR, DEAL (optional)
  description text not null default '',
  note        text not null default '',
  plans       jsonb not null default '[]'::jsonb, -- [{"duration":"1 Month","price":"9,000"}]
  sort        integer not null default 100,
  active      boolean not null default true,
  updated_at  timestamptz not null default now()
);

-- 2) Admin list: only these emails can change products
create table if not exists public.admins (
  email text primary key
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 3) Security rules (Row Level Security)
alter table public.products enable row level security;
alter table public.admins   enable row level security;   -- no policies: nobody can read it from the website

drop policy if exists "Anyone can view active products" on public.products;
create policy "Anyone can view active products"
  on public.products for select
  using (active or public.is_admin());

drop policy if exists "Admins can add products" on public.products;
create policy "Admins can add products"
  on public.products for insert
  with check (public.is_admin());

drop policy if exists "Admins can edit products" on public.products;
create policy "Admins can edit products"
  on public.products for update
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products for delete
  using (public.is_admin());

-- Table access for the website (needed if "auto-grant API access" is off)
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- 4) Starting products (your current list). Existing rows are not overwritten.
insert into public.products (id,cat,name,badge,letter,color,tag,description,note,plans,sort,active) values
('netflix','movie','Netflix','4K Premium · Shared Profile','N','#E50914','POPULAR','UHD 4K + HDR, shared profile.','Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ','[{"duration":"1 Month","price":"9,000"}]'::jsonb,10,true),
('youtube-premium','movie','YouTube Premium','Ad-free','▶','#FF0000','','No ads, background play & YouTube Music.','Gmail ထဲကို Invite Mail ပို့ပေးမှာဖြစ်ပြီး Mail Accept ပြီးသုံးရုံပါဗျ။ အခက်အခဲရှိပါက Gmail Pass ပေးလို့အဆင်ပြေရင်တခါတည်းလုပ်ပေးပါတယ်ဗျ။','[{"duration":"3 Months","price":"49,000"},{"duration":"12 Months","price":"175,000"}]'::jsonb,20,true),
('disney','movie','Disney+','Shared Access','D','#113CCF','','Marvel, Star Wars, Pixar & Disney originals.','Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ','[{"duration":"3 Months","price":"25,000"}]'::jsonb,30,true),
('hbo-max','movie','HBO Max','Premium TV','H','#5A2BD8','','HBO originals, blockbusters & Max exclusives.','Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ','[{"duration":"3 Months","price":"24,500"}]'::jsonb,40,true),
('hulu','movie','Hulu','On Demand','h','#1CB86A','','TV shows, movies & Hulu originals.','Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ','[{"duration":"3 Months","price":"24,500"}]'::jsonb,50,true),
('amazon-prime','movie','Prime Video','Amazon Prime','P','#00A8E1','','Amazon originals and Prime benefits.','Shared Profile အကောင့်ဖြစ်ပြီး ဒီဘက်ကပေးတဲ့ Profile ဖြင့်၀င်ရောက်ကြည့်ရှု့ပေးရပါမယ်ဗျ။ Profile Name and Pin ချိန်းခွင့်မရှိပါဘူးဗျ','[{"duration":"12 Months","price":"29,000"}]'::jsonb,60,true),
('spotify','music','Spotify','Budget Family','S','#1DB954','','Budget-friendly Spotify Premium.','','[{"duration":"3 Months","price":"29,000"},{"duration":"6 Months","price":"55,000"}]'::jsonb,70,true),
('spotify-lifetime','music','Spotify','1 Year Warranty ✦','S','#13843B','BEST','Spotify Premium with one year warranty.','','[{"duration":"12 Months","price":"98,000"}]'::jsonb,80,true),
('apple-music','music','Apple Music','Family Plan','♪','#FA2D55','','Turkey region official plan. Invite sent to your Apple ID email.','','[{"duration":"3 Months","price":"29,500"}]'::jsonb,90,true),
('apple-music-individual','music','Apple Music','Individual','♪','#D81B47','','Turkey region official plan.','','[{"duration":"3 Months","price":"40,000"},{"duration":"6 Months","price":"72,000"},{"duration":"12 Months","price":"120,000"}]'::jsonb,100,true),
('tidal','music','Tidal','Hi-Fi Quality','T','#111111','','Master quality audio for audiophiles.','ဒီဘက်ကပေးတဲ့အကောင့်ဖြင့်ရရှိမှာဖြစ်ပြီး Password ချိန်းပြီးအသုံးပြုနိုင်ပါသည်','[{"duration":"3 Months","price":"19,000"}]'::jsonb,110,true),
('express-vpn','vpn','ExpressVPN','High Speed','E','#DA3940','','Lightning-fast speeds, 160+ server locations.','One Device ပဲ၀င်ရောက်အသုံးပြုပေးရပါမည်။','[{"duration":"1 Month","price":"5,000"},{"duration":"3 Months","price":"12,000"}]'::jsonb,120,true),
('ipvanish','vpn','IPVanish VPN','Stable Connection','I','#3A7D44','','Secure and private browsing with dedicated servers.','One Device ပဲ၀င်ရောက်အသုံးပြုပေးရပါမည်။','[{"duration":"6 Months","price":"19,900"}]'::jsonb,130,true),
('icloud-storage','cloud','iCloud','50 GB Plan','☁','#3693F3','','US region iCloud storage.','','[{"duration":"5 Months","price":"36,500"},{"duration":"12 Months","price":"86,000"}]'::jsonb,140,true),
('icloud-200','cloud','iCloud','200 GB Plan','☁','#1F6FD1','','US region iCloud storage.','','[{"duration":"5 Months","price":"95,000"},{"duration":"12 Months","price":"225,000"}]'::jsonb,150,true),
('canva','creative','Canva Pro','Full Access','C','#7D2AE8','','ကိုယ်ပိုင်မေးလ်ဖြင့်ရရှိမှာဖြစ်ပြီး Private Account ဖြစ်ပါတယ်။','','[{"duration":"12 Months","price":"27,000"}]'::jsonb,160,true),
('capcut','creative','CapCut Pro','Pro Edition','✂','#000000','DEAL','ဒီဘက်ကပေးတဲ့မေးလ်ဖြင့်ရရှိမှာဖြစ်ပြီး Private Account ဖြစ်ပါတယ်။','','[{"duration":"1 Month","price":"26,000"}]'::jsonb,170,true)
on conflict (id) do nothing;

-- 5) YOUR ADMIN EMAIL — change this to the email you will log in with, then run.
--    (Also create that user in Supabase → Authentication → Users → Add user.)
insert into public.admins (email) values ('your-email@example.com')
on conflict (email) do nothing;

-- ------------------------------------------------------------------
-- 6) NO-LOGIN MODE (owner's choice, applied on the live project):
--    anyone with the admin link can edit. To go back to admin-only,
--    re-run sections 2-3 above and remove these "Open" policies.
drop policy if exists "Anyone can view active products" on public.products;
drop policy if exists "Admins can add products" on public.products;
drop policy if exists "Admins can edit products" on public.products;
drop policy if exists "Admins can delete products" on public.products;
drop policy if exists "Open read" on public.products;
drop policy if exists "Open insert" on public.products;
drop policy if exists "Open update" on public.products;
drop policy if exists "Open delete" on public.products;
create policy "Open read"   on public.products for select using (true);
create policy "Open insert" on public.products for insert with check (true);
create policy "Open update" on public.products for update using (true) with check (true);
create policy "Open delete" on public.products for delete using (true);
grant select, insert, update, delete on public.products to anon, authenticated;
