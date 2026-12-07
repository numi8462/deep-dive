create extension if not exists vector with schema extensions;

create table public.fish (
  id uuid primary key default gen_random_uuid(),
  scientific_name text not null unique,
  name_ko text not null,
  name_en text not null,
  depth_min_m integer not null check (depth_min_m >= 0),
  depth_max_m integer not null,
  habitat text not null,
  summary_ko text,
  iucn_status text check (iucn_status in ('NE','DD','LC','NT','VU','EN','CR','EW','EX')),
  source_url text not null,
  collected_at date not null,
  verified boolean not null default false,
  check (depth_max_m >= depth_min_m)
);

create table public.fish_images (
  id uuid primary key default gen_random_uuid(),
  fish_id uuid not null references public.fish (id) on delete cascade,
  url text not null,
  license text not null,
  author text not null,
  source_url text not null
);

create table public.aquariums (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  country text not null,
  city text not null,
  lat double precision check (lat between -90 and 90),
  lng double precision check (lng between -180 and 180),
  website text not null,
  is_domestic boolean not null
);

create table public.aquarium_fish (
  aquarium_id uuid not null references public.aquariums (id) on delete cascade,
  fish_id uuid not null references public.fish (id) on delete cascade,
  source_url text not null,
  checked_at date not null,
  primary key (aquarium_id, fish_id)
);

-- embedding 차원은 임베딩 제공자를 정한 뒤 고정하고 인덱스를 추가한다.
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  fish_id uuid references public.fish (id) on delete cascade,
  aquarium_id uuid references public.aquariums (id) on delete cascade,
  content text not null,
  source_url text not null,
  embedding extensions.vector,
  check (fish_id is not null or aquarium_id is not null)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  fish_id uuid not null references public.fish (id) on delete cascade,
  aquarium_id uuid not null references public.aquariums (id) on delete cascade,
  type text not null check (type in ('not_exhibited', 'wrong_info', 'other')),
  message text check (char_length(message) <= 1000),
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'rejected'))
);

alter table public.fish enable row level security;
alter table public.fish_images enable row level security;
alter table public.aquariums enable row level security;
alter table public.aquarium_fish enable row level security;
alter table public.documents enable row level security;
alter table public.reports enable row level security;

-- 검수 전(verified=false) 데이터는 노출하지 않는다.
create policy "read verified fish" on public.fish
  for select to anon, authenticated using (verified);
create policy "read images of verified fish" on public.fish_images
  for select to anon, authenticated
  using (exists (select 1 from public.fish f where f.id = fish_id and f.verified));
create policy "read aquariums" on public.aquariums
  for select to anon, authenticated using (true);
create policy "read exhibits of verified fish" on public.aquarium_fish
  for select to anon, authenticated
  using (exists (select 1 from public.fish f where f.id = fish_id and f.verified));
create policy "read documents of verified fish" on public.documents
  for select to anon, authenticated
  using (fish_id is null or exists (select 1 from public.fish f where f.id = fish_id and f.verified));

-- 익명 쓰기는 reports insert 만 허용. 상태 값은 클라이언트가 정할 수 없다.
create policy "anyone can report" on public.reports
  for insert to anon, authenticated with check (status = 'pending');

revoke all on public.fish, public.fish_images, public.aquariums,
  public.aquarium_fish, public.documents, public.reports from anon, authenticated;
grant select on public.fish, public.fish_images, public.aquariums,
  public.aquarium_fish, public.documents to anon, authenticated;
grant insert (fish_id, aquarium_id, type, message) on public.reports to anon, authenticated;
grant all on public.fish, public.fish_images, public.aquariums,
  public.aquarium_fish, public.documents, public.reports to service_role;
