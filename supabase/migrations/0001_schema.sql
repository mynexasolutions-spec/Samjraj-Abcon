-- Samraj AC Service — admin dashboard, CMS, blog, gallery, SEO and enquiries
-- Run this first, then 0002_seed_content.sql.
-- Internal / admin-only tables are protected by RLS: only rows in admin_users can write.

create extension if not exists pgcrypto;

-- ─────────────────────────────────────────────────────────────
-- Helpers
-- ─────────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.set_blog_published_at()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'published' and new.published_at is null then
    new.published_at = now();
  end if;
  return new;
end;
$$;

-- ─────────────────────────────────────────────────────────────
-- Admin users (linked to Supabase Auth)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- ─────────────────────────────────────────────────────────────
-- Site settings (single row, id = 1)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  business_name text not null default 'Samraj AC Service',
  short_name text not null default 'Samraj AC Service',
  tagline text,
  description text,
  phone text,
  phone2 text,
  whatsapp text,
  email text,
  google_url text,
  facebook_url text,
  instagram_url text,
  youtube_url text,
  website_url text,
  logo_url text,
  logo_alt text,
  address_street text,
  address_area text,
  address_city text,
  address_state text,
  address_pincode text,
  nearby_areas jsonb not null default '[]'::jsonb,
  locality_groups jsonb not null default '[]'::jsonb,
  whatsapp_messages jsonb not null default '{}'::jsonb,
  footer_copyright text,
  footer_disclaimer text,
  footer_tagline text,
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Social links
-- ─────────────────────────────────────────────────────────────
create table if not exists public.social_links (
  id bigint generated always as identity primary key,
  platform text not null,
  label text,
  url text not null,
  icon text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Hero banners (one or more per page placement)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.hero_banners (
  id bigint generated always as identity primary key,
  placement text not null default 'home',
  badge text,
  badge_icon text,
  title text,
  highlight text,
  subtitle text,
  description text,
  image_url text,
  image_alt text,
  image_file_id text,
  mobile_image_url text,
  mobile_image_alt text,
  mobile_image_file_id text,
  primary_cta_label text,
  primary_cta_href text,
  secondary_cta_label text,
  secondary_cta_href text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists hero_banners_placement_idx on public.hero_banners (placement, sort_order);

-- ─────────────────────────────────────────────────────────────
-- Homepage sections (visibility + headings)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.homepage_sections (
  id bigint generated always as identity primary key,
  section_key text not null unique,
  label text not null,
  is_visible boolean not null default true,
  eyebrow text,
  title text,
  highlight text,
  subtitle text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Homepage / shared content blocks
-- ─────────────────────────────────────────────────────────────
create table if not exists public.highlights (
  id bigint generated always as identity primary key,
  icon text not null default 'zap',
  title text not null,
  text text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.brands (
  id bigint generated always as identity primary key,
  name text not null,
  logo_url text,
  logo_file_id text,
  logo_alt text,
  height_class text default 'h-8',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reasons (
  id bigint generated always as identity primary key,
  text text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.amc_plans (
  id bigint generated always as identity primary key,
  name text not null,
  for_whom text,
  visits text,
  features jsonb not null default '[]'::jsonb,
  is_popular boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.amc_benefits (
  id bigint generated always as identity primary key,
  icon text not null default 'snow',
  title text not null,
  text text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.amc_perks (
  id bigint generated always as identity primary key,
  icon text not null default 'gear',
  label_1 text not null,
  label_2 text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- About page content
-- ─────────────────────────────────────────────────────────────
create table if not exists public.about_content (
  id smallint primary key default 1 check (id = 1),
  story_eyebrow text,
  story_title text,
  story_highlight text,
  story_p1 text,
  story_p2 text,
  story_promise text,
  story_image_url text,
  story_image_alt text,
  story_image_file_id text,
  values_eyebrow text,
  values_title text,
  values_highlight text,
  values_subtitle text,
  areas_title text,
  areas_highlight text,
  areas_subtitle text,
  areas_intro_1 text,
  areas_intro_2 text,
  updated_at timestamptz not null default now()
);

create table if not exists public.about_values (
  id bigint generated always as identity primary key,
  icon text not null default 'shield',
  title text not null,
  text text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audience_cards (
  id bigint generated always as identity primary key,
  tag text not null,
  icon text default 'house',
  title text not null,
  text text,
  points jsonb not null default '[]'::jsonb,
  cta_label text,
  cta_href text,
  image_url text,
  image_alt text,
  image_file_id text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Services + FAQs
-- ─────────────────────────────────────────────────────────────
create table if not exists public.services (
  id bigint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null,
  icon text not null default 'tools',
  short text,
  tagline text,
  intro text,
  card_image_url text,
  card_image_alt text,
  card_image_file_id text,
  card_cutout boolean not null default false,
  card_icon_in_image boolean not null default false,
  service_area_text text,
  hero_image_url text,
  hero_image_alt text,
  hero_image_file_id text,
  hero_aspect text,
  hero_position text,
  includes jsonb not null default '[]'::jsonb,
  signs jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  seo_title text,
  seo_description text,
  seo_keywords text[] not null default '{}',
  seo_og_image_url text,
  seo_noindex boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists services_published_sort_idx on public.services (is_published, sort_order);

create table if not exists public.faqs (
  id bigint generated always as identity primary key,
  service_id bigint references public.services(id) on delete cascade,
  category text not null default 'General',
  category_order integer not null default 0,
  question_hi text,
  answer_hi text,
  question_en text,
  answer_en text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists faqs_service_idx on public.faqs (service_id);
create index if not exists faqs_category_idx on public.faqs (category, category_order, sort_order);

-- ─────────────────────────────────────────────────────────────
-- Process steps + symptoms
-- ─────────────────────────────────────────────────────────────
create table if not exists public.process_steps (
  id bigint generated always as identity primary key,
  title text not null,
  text text,
  image_url text,
  image_alt text,
  image_file_id text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.symptoms (
  id bigint generated always as identity primary key,
  title text not null,
  text text,
  image_url text,
  image_alt text,
  image_file_id text,
  service_id bigint references public.services(id) on delete set null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Testimonials
-- ─────────────────────────────────────────────────────────────
create table if not exists public.testimonials (
  id bigint generated always as identity primary key,
  name text not null,
  location text,
  rating smallint not null default 5 check (rating between 1 and 5),
  text text not null,
  image_url text,
  image_file_id text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Blog
-- ─────────────────────────────────────────────────────────────
create table if not exists public.blog_categories (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id bigint generated always as identity primary key,
  title text not null,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt text,
  content_html text not null default '',
  cover_image_url text,
  cover_image_file_id text,
  cover_image_alt text,
  category_id bigint references public.blog_categories(id) on delete set null,
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  author_name text,
  reading_minutes integer,
  seo_title text,
  seo_description text,
  seo_keywords text[] not null default '{}',
  seo_og_image_url text,
  seo_noindex boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists blog_posts_status_published_idx on public.blog_posts (status, published_at desc);
create index if not exists blog_posts_category_idx on public.blog_posts (category_id);

-- ─────────────────────────────────────────────────────────────
-- Gallery
-- ─────────────────────────────────────────────────────────────
create table if not exists public.gallery_items (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  url text not null,
  file_id text,
  thumbnail_url text,
  thumbnail_file_id text,
  alt_text text,
  width integer,
  height integer,
  duration numeric,
  category text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists gallery_published_sort_idx on public.gallery_items (is_published, sort_order);

-- ─────────────────────────────────────────────────────────────
-- Enquiries (contact form submissions)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  name text not null,
  phone text not null,
  email text,
  area text,
  service text,
  ac_type text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  admin_notes text,
  source text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists enquiries_status_created_idx on public.enquiries (status, created_at desc);

-- ─────────────────────────────────────────────────────────────
-- SEO settings (one row per public page)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.seo_settings (
  id bigint generated always as identity primary key,
  page_key text not null unique,
  page_label text not null,
  path text not null,
  meta_title text,
  meta_description text,
  keywords text[] not null default '{}',
  canonical_url text,
  title_absolute boolean not null default false,
  og_title text,
  og_description text,
  og_image_url text,
  og_image_alt text,
  robots_index boolean not null default true,
  robots_follow boolean not null default true,
  structured_data jsonb,
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- updated_at triggers
-- ─────────────────────────────────────────────────────────────
do $$
declare
  t text;
begin
  foreach t in array array[
    'site_settings','social_links','hero_banners','homepage_sections','highlights','brands',
    'reasons','amc_plans','amc_benefits','amc_perks','about_content','about_values',
    'audience_cards','services','faqs','process_steps','symptoms','testimonials',
    'blog_categories','blog_posts','gallery_items','enquiries','seo_settings'
  ] loop
    execute format('drop trigger if exists set_%s_updated_at on public.%I', t, t);
    execute format('create trigger set_%s_updated_at before update on public.%I for each row execute function public.set_updated_at()', t, t);
  end loop;
end $$;

drop trigger if exists set_blog_published_at on public.blog_posts;
create trigger set_blog_published_at before insert or update on public.blog_posts
for each row execute function public.set_blog_published_at();

-- ─────────────────────────────────────────────────────────────
-- Row Level Security
-- ─────────────────────────────────────────────────────────────
alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;
alter table public.hero_banners enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.highlights enable row level security;
alter table public.brands enable row level security;
alter table public.reasons enable row level security;
alter table public.amc_plans enable row level security;
alter table public.amc_benefits enable row level security;
alter table public.amc_perks enable row level security;
alter table public.about_content enable row level security;
alter table public.about_values enable row level security;
alter table public.audience_cards enable row level security;
alter table public.services enable row level security;
alter table public.faqs enable row level security;
alter table public.process_steps enable row level security;
alter table public.symptoms enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.gallery_items enable row level security;
alter table public.enquiries enable row level security;
alter table public.seo_settings enable row level security;

-- admin_users: admins can read the admin list (writes via service role)
drop policy if exists "admin_read_admin_users" on public.admin_users;
create policy "admin_read_admin_users" on public.admin_users
  for select to authenticated using (public.is_admin());

-- Admin full access policies
do $$
declare
  t text;
begin
  foreach t in array array[
    'site_settings','social_links','hero_banners','homepage_sections','highlights','brands',
    'reasons','amc_plans','amc_benefits','amc_perks','about_content','about_values',
    'audience_cards','services','faqs','process_steps','symptoms','testimonials',
    'blog_categories','blog_posts','gallery_items','enquiries','seo_settings'
  ] loop
    execute format('drop policy if exists %I on public.%I', 'admin_all_' || t, t);
    execute format('create policy %I on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', 'admin_all_' || t, t);
  end loop;
end $$;

-- Public read policies (always available content)
do $$
declare
  t text;
begin
  foreach t in array array[
    'site_settings','homepage_sections','amc_benefits','amc_perks','about_content',
    'about_values','audience_cards','process_steps','blog_categories','seo_settings'
  ] loop
    execute format('drop policy if exists %I on public.%I', 'public_read_' || t, t);
    execute format('create policy %I on public.%I for select to anon, authenticated using (true)', 'public_read_' || t, t);
  end loop;
end $$;

-- Public read policies (active / published only)
do $$
declare
  t text;
  cond text;
begin
  for t, cond in
    select * from (values
      ('social_links', 'is_active = true'),
      ('hero_banners', 'is_active = true'),
      ('highlights', 'is_active = true'),
      ('brands', 'is_active = true'),
      ('reasons', 'is_active = true'),
      ('amc_plans', 'is_active = true'),
      ('testimonials', 'is_published = true'),
      ('faqs', 'is_published = true'),
      ('symptoms', 'is_active = true'),
      ('services', 'is_published = true'),
      ('gallery_items', 'is_published = true'),
      ('blog_posts', 'status = ''published''')
    ) as x(t, cond)
  loop
    execute format('drop policy if exists %I on public.%I', 'public_read_' || t, t);
    execute format('create policy %I on public.%I for select to anon, authenticated using (%s)', 'public_read_' || t, t, cond);
  end loop;
end $$;

-- ─────────────────────────────────────────────────────────────
-- Grants
-- ─────────────────────────────────────────────────────────────
grant usage on schema public to anon, authenticated, service_role;
grant select on all tables in schema public to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to anon, authenticated, service_role;
