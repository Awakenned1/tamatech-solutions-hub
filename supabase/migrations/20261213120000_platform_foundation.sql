-- =============================================================================
-- TamaTech platform foundation
--   roles & access control, leads (CRM), consultation bookings,
--   portfolio, insights (blog), verified testimonials, rate limiting, media.
--
-- Leaves the earlier public.consultation_requests table untouched.
-- Public writes (enquiries, bookings, assistant leads) go through the website's
-- server routes using the service role, never directly from the browser.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Roles
-- ---------------------------------------------------------------------------
create type public.app_role as enum ('admin', 'editor', 'sales', 'client');
-- admin  : everything, including user roles
-- editor : portfolio, insights, testimonials
-- sales  : leads and bookings
-- client : reserved for the future client portal (no admin access)

create table public.user_roles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  role       public.app_role not null,
  created_at timestamptz not null default now()
);
alter table public.user_roles enable row level security;

create or replace function public.current_role()
returns public.app_role
language sql stable security definer set search_path = ''
as $$
  select role from public.user_roles where user_id = auth.uid()
$$;

create or replace function public.has_any_role(roles public.app_role[])
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid()
      and (role = any (roles) or role = 'admin')
  )
$$;

create policy "Users read their own role" on public.user_roles
  for select to authenticated using (user_id = auth.uid());
create policy "Admins manage roles" on public.user_roles
  for all to authenticated
  using (public.has_any_role(array['admin']::public.app_role[]))
  with check (public.has_any_role(array['admin']::public.app_role[]));

-- ---------------------------------------------------------------------------
-- Shared helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Leads (built-in CRM)
-- ---------------------------------------------------------------------------
create type public.lead_status as enum
  ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam');

create table public.leads (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  source            text not null check (source in ('contact', 'start_project', 'assistant', 'consultation')),
  name              text not null check (char_length(name) between 1 and 120),
  email             text not null check (char_length(email) between 3 and 254),
  phone             text check (char_length(phone) <= 40),
  company           text check (char_length(company) <= 160),
  services          text[] not null default '{}',
  budget_range      text,
  timeline          text,
  message           text check (char_length(message) <= 5000),
  details           jsonb not null default '{}'::jsonb,
  status            public.lead_status not null default 'new',
  -- Quotes are never issued automatically; a person must review and approve.
  quote_requested   boolean not null default false,
  assigned_to       uuid references auth.users (id) on delete set null,
  notes             text,
  consent_marketing boolean not null default false,
  consent_at        timestamptz not null default now(),
  ip_hash           text,
  crm_synced_at     timestamptz
);
create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status);
create index leads_email_idx on public.leads (lower(email));
create trigger leads_updated_at before update on public.leads
  for each row execute function public.set_updated_at();
alter table public.leads enable row level security;

create policy "Sales staff read leads" on public.leads
  for select to authenticated using (public.has_any_role(array['sales']::public.app_role[]));
create policy "Sales staff update leads" on public.leads
  for update to authenticated
  using (public.has_any_role(array['sales']::public.app_role[]))
  with check (public.has_any_role(array['sales']::public.app_role[]));
create policy "Admins delete leads" on public.leads
  for delete to authenticated using (public.has_any_role(array['admin']::public.app_role[]));

-- ---------------------------------------------------------------------------
-- Consultation bookings (requests are confirmed by a person)
-- ---------------------------------------------------------------------------
create type public.booking_status as enum ('requested', 'confirmed', 'completed', 'cancelled');

create table public.bookings (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  lead_id           uuid references public.leads (id) on delete set null,
  consultation_type text not null default 'ai_discovery',
  name              text not null,
  email             text not null,
  phone             text,
  company           text,
  topic             text,
  preferred_date    date,
  preferred_time    text,
  timezone          text not null default 'Africa/Johannesburg',
  meeting_format    text not null default 'video' check (meeting_format in ('video', 'phone', 'in_person')),
  notes             text check (char_length(notes) <= 3000),
  status            public.booking_status not null default 'requested',
  confirmed_at      timestamptz,
  meeting_url       text,
  ip_hash           text
);
create index bookings_date_idx on public.bookings (preferred_date);
create trigger bookings_updated_at before update on public.bookings
  for each row execute function public.set_updated_at();
alter table public.bookings enable row level security;

create policy "Sales staff read bookings" on public.bookings
  for select to authenticated using (public.has_any_role(array['sales']::public.app_role[]));
create policy "Sales staff update bookings" on public.bookings
  for update to authenticated
  using (public.has_any_role(array['sales']::public.app_role[]))
  with check (public.has_any_role(array['sales']::public.app_role[]));

-- ---------------------------------------------------------------------------
-- Portfolio
-- ---------------------------------------------------------------------------
create table public.projects (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  client       text not null,
  title        text not null,
  summary      text not null,
  categories   text[] not null default '{}'
               check (categories <@ array['software', 'marketing', 'ai', 'design', 'business']),
  industry     text,
  services     text[] not null default '{}',
  overview     text,           -- markdown
  deliverables text[] not null default '{}',
  -- Only real, client-approved outcomes. Leave empty rather than estimate.
  results      text,
  url          text,
  cover_image  text,
  gallery      text[] not null default '{}',
  year         int,
  featured     boolean not null default false,
  sort_order   int not null default 100,
  published    boolean not null default false
);
create trigger projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();
alter table public.projects enable row level security;

create policy "Anyone reads published projects" on public.projects
  for select to anon, authenticated using (published);
create policy "Editors read all projects" on public.projects
  for select to authenticated using (public.has_any_role(array['editor']::public.app_role[]));
create policy "Editors manage projects" on public.projects
  for all to authenticated
  using (public.has_any_role(array['editor']::public.app_role[]))
  with check (public.has_any_role(array['editor']::public.app_role[]));

-- ---------------------------------------------------------------------------
-- Insights (blog)
-- ---------------------------------------------------------------------------
create table public.posts (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title           text not null,
  excerpt         text not null default '',
  body            text not null default '',   -- markdown
  category        text not null default 'Insights',
  tags            text[] not null default '{}',
  cover_image     text,
  author_name     text not null default 'TamaTech',
  status          text not null default 'draft' check (status in ('draft', 'published')),
  published_at    timestamptz,
  seo_title       text,
  seo_description text
);
create index posts_published_idx on public.posts (published_at desc) where status = 'published';
create trigger posts_updated_at before update on public.posts
  for each row execute function public.set_updated_at();
alter table public.posts enable row level security;

create policy "Anyone reads published posts" on public.posts
  for select to anon, authenticated
  using (status = 'published' and published_at is not null and published_at <= now());
create policy "Editors read all posts" on public.posts
  for select to authenticated using (public.has_any_role(array['editor']::public.app_role[]));
create policy "Editors manage posts" on public.posts
  for all to authenticated
  using (public.has_any_role(array['editor']::public.app_role[]))
  with check (public.has_any_role(array['editor']::public.app_role[]));

-- ---------------------------------------------------------------------------
-- Testimonials: verified and consented only
-- ---------------------------------------------------------------------------
create table public.testimonials (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),
  quote              text not null check (char_length(quote) between 10 and 1200),
  author_name        text not null,
  author_role        text,
  company            text,
  project_id         uuid references public.projects (id) on delete set null,
  verified           boolean not null default false,
  verified_by        uuid references auth.users (id) on delete set null,
  verified_at        timestamptz,
  consent_to_publish boolean not null default false,
  published          boolean not null default false,
  -- A testimonial can only be published once it is verified and the author consented.
  constraint testimonials_publish_requires_verification
    check (not published or (verified and consent_to_publish))
);
alter table public.testimonials enable row level security;

create policy "Anyone reads published testimonials" on public.testimonials
  for select to anon, authenticated using (published and verified and consent_to_publish);
create policy "Editors manage testimonials" on public.testimonials
  for all to authenticated
  using (public.has_any_role(array['editor']::public.app_role[]))
  with check (public.has_any_role(array['editor']::public.app_role[]));

-- ---------------------------------------------------------------------------
-- Rate limiting (server-only; no policies, so only the service role can use it)
-- ---------------------------------------------------------------------------
create table public.rate_limit_events (
  id         bigint generated always as identity primary key,
  bucket     text not null,
  key_hash   text not null,
  created_at timestamptz not null default now()
);
create index rate_limit_lookup_idx on public.rate_limit_events (bucket, key_hash, created_at desc);
alter table public.rate_limit_events enable row level security;

-- ---------------------------------------------------------------------------
-- Media storage for portfolio and insight images
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Editors upload media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media' and public.has_any_role(array['editor']::public.app_role[]));
create policy "Editors update media" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and public.has_any_role(array['editor']::public.app_role[]));
create policy "Editors delete media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media' and public.has_any_role(array['editor']::public.app_role[]));

-- ---------------------------------------------------------------------------
-- Seed: published client projects (screenshots ship with the site in /public/work)
-- ---------------------------------------------------------------------------
insert into public.projects
  (slug, client, title, summary, categories, industry, services, url, cover_image, featured, sort_order, published)
values
  ('intac-global', 'Intac Global', 'Corporate website for a trenchless drilling contractor',
   'Trenchless drilling & utility installation', array['design', 'software'], 'Construction & infrastructure',
   array['Web design', 'Development', 'Hosting & domain'], 'https://intacglobal.co.za', '/work/intac.webp', true, 10, true),
  ('ward-resolve', 'Ward Resolve', 'Service-delivery fault reporting and tracking app',
   'Ward 109 fault reporting app', array['software'], 'Local government',
   array['Product design', 'Web application', 'Authentication'], 'https://ward-watch-and-resolve.vercel.app', '/work/wardwatch.webp', true, 20, true),
  ('bkyl-security', 'BKYL Security Services', 'Website for a PSIRA-registered security company',
   'Guarding, CCTV & access control', array['design', 'software'], 'Security services',
   array['Web design', 'Development', 'Hosting & domain'], 'https://bkylsecurity.com', '/work/bkyl.webp', true, 30, true),
  ('duma-capital', 'Duma Capital', 'Brand-led website for an investment and lending firm',
   'Investment & lending', array['design', 'software'], 'Financial services',
   array['Web design', 'Development'], 'https://duma-capital-landing.vercel.app', '/work/duma.webp', false, 40, true),
  ('khesed-interiors', 'Khesed Interiors', 'Portfolio site for an interior design consultancy',
   'Interior design consultancy', array['design', 'software'], 'Interior design & property',
   array['Web design', 'Development', 'Hosting & domain'], 'https://www.khesedinteriors.co.za', '/work/khesed.webp', false, 50, true),
  ('ubuntu-fibre', 'Ubuntu Fibre', 'Website for a fibre and telecoms services company',
   'Fibre installation & telecoms', array['design', 'software'], 'Telecommunications',
   array['Web design', 'Development'], 'https://ubuntu-fibre.vercel.app', '/work/ubuntu.webp', false, 60, true),
  ('smartdata', 'SmartData Traffic Solutions', 'Website for a traffic data consultancy',
   'Traffic data & transport planning', array['design', 'software'], 'Transport & traffic engineering',
   array['Web design', 'Development', 'Hosting & domain'], 'https://www.smartdatas.co.za', '/work/smartdata.webp', false, 70, true),
  ('okhandayo', 'Okhandayo PTY LTD', 'Website for a construction and community development company',
   'Construction & community development', array['design', 'software'], 'Construction & infrastructure',
   array['Web design', 'Development', 'Hosting'], 'https://okhandayopty.vercel.app', '/work/okhandayo.webp', false, 80, true)
on conflict (slug) do nothing;
