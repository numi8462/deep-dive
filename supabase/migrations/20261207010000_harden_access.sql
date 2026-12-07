-- 접근 제어 강화 (CLAUDE.md 14장)

-- 1. 검수 여부: 기본은 비공개
alter table public.fish_images add column verified boolean not null default false;
alter table public.aquariums add column verified boolean not null default false;
alter table public.aquarium_fish add column verified boolean not null default false;
alter table public.documents add column verified boolean not null default false;

drop policy "read images of verified fish" on public.fish_images;
create policy "read verified images" on public.fish_images
  for select to anon, authenticated
  using (verified and exists (select 1 from public.fish f where f.id = fish_id and f.verified));

drop policy "read aquariums" on public.aquariums;
create policy "read verified aquariums" on public.aquariums
  for select to anon, authenticated using (verified);

drop policy "read exhibits of verified fish" on public.aquarium_fish;
create policy "read verified exhibits" on public.aquarium_fish
  for select to anon, authenticated
  using (
    verified
    and exists (select 1 from public.fish f where f.id = fish_id and f.verified)
    and exists (select 1 from public.aquariums a where a.id = aquarium_id and a.verified)
  );

-- 2. documents: 클라이언트 직접 조회 불가. 서버의 제한된 검색 경로만 사용한다.
drop policy "read documents of verified fish" on public.documents;
revoke all on public.documents from anon, authenticated;

-- 3. reports: 익명 직접 쓰기 폐지. 신고 API를 거친다.
drop policy "anyone can report" on public.reports;
revoke all on public.reports from anon, authenticated;

-- 4. 앞으로 만드는 객체는 명시적으로 grant 해야만 공개된다.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated;
alter default privileges revoke execute on functions from public;
