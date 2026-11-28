begin;
create table public.portfolio_items (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 post_id uuid not null references public.posts(id) on delete cascade,
 unique(owner_id,post_id)
);
create table public.jobs (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 company text not null check(char_length(trim(company)) between 1 and 150),
 title text not null check(char_length(trim(title)) between 1 and 150),
 trade text not null check(char_length(trim(trade)) between 1 and 100),
 location text not null check(char_length(trim(location)) between 1 and 200),
 description text not null check(char_length(trim(description)) between 1 and 5000),
 active boolean not null default true,
 created_at timestamptz not null default now()
);
create table public.ahj_questions (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 jurisdiction text not null check(char_length(trim(jurisdiction)) between 1 and 200),
 trade text not null check(char_length(trim(trade)) between 1 and 100),
 question text not null check(char_length(trim(question)) between 1 and 5000),
 created_at timestamptz not null default now()
);
create table public.ahj_verifications (
 user_id uuid primary key references public.profiles(id) on delete cascade,
 jurisdiction text not null,
 verified_at timestamptz not null default now()
);
create table public.ahj_answers (
 id uuid primary key default gen_random_uuid(),
 question_id uuid not null references public.ahj_questions(id) on delete cascade,
 author_id uuid not null default auth.uid() references public.ahj_verifications(user_id) on delete cascade,
 answer text not null check(char_length(trim(answer)) between 1 and 5000),
 created_at timestamptz not null default now()
);
alter table public.portfolio_items enable row level security;
alter table public.jobs enable row level security;
alter table public.ahj_questions enable row level security;
alter table public.ahj_verifications enable row level security;
alter table public.ahj_answers enable row level security;
create policy portfolio_read on public.portfolio_items for select to authenticated using(true);
create policy portfolio_insert on public.portfolio_items for insert to authenticated with check(owner_id=auth.uid() and exists(select 1 from public.posts p where p.id=post_id and p.author_id=auth.uid()));
create policy portfolio_delete on public.portfolio_items for delete to authenticated using(owner_id=auth.uid());
create policy jobs_read on public.jobs for select to authenticated using(active or owner_id=auth.uid());
create policy jobs_insert on public.jobs for insert to authenticated with check(owner_id=auth.uid());
create policy jobs_update on public.jobs for update to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
create policy jobs_delete on public.jobs for delete to authenticated using(owner_id=auth.uid());
create policy questions_read on public.ahj_questions for select to authenticated using(true);
create policy questions_insert on public.ahj_questions for insert to authenticated with check(author_id=auth.uid());
create policy verifications_read on public.ahj_verifications for select to authenticated using(true);
create policy answers_read on public.ahj_answers for select to authenticated using(true);
create policy answers_insert on public.ahj_answers for insert to authenticated with check(author_id=auth.uid() and exists(select 1 from public.ahj_verifications v where v.user_id=auth.uid()));
commit;
