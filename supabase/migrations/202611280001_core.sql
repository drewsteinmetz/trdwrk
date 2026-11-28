begin;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 handle text unique not null check (handle ~ '^[A-Za-z0-9_]{3,30}$'),
 trade text not null check (char_length(trade) between 1 and 100),
 bio text not null default '' check (char_length(bio)<=2000),
 created_at timestamptz not null default now()
);
create table public.posts (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
 title text not null check (char_length(title) between 1 and 150),
 body text not null check (char_length(body) between 1 and 5000),
 created_at timestamptz not null default now()
);
create table public.install_ratings (
 post_id uuid not null references public.posts(id) on delete cascade,
 voter_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
 craftsmanship smallint not null check (craftsmanship between 1 and 10),
 code smallint not null check (code between 1 and 10),
 layout smallint not null check (layout between 1 and 10),
 cleanliness smallint not null check (cleanliness between 1 and 10),
 score numeric generated always as (craftsmanship*2.5+code*3+layout*2.5+cleanliness*2) stored,
 primary key(post_id,voter_id)
);
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.install_ratings enable row level security;
create policy profiles_read on public.profiles for select to authenticated using (true);
create policy profiles_insert on public.profiles for insert to authenticated with check (id=auth.uid());
create policy profiles_update on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());
create policy posts_read on public.posts for select to authenticated using (true);
create policy posts_insert on public.posts for insert to authenticated with check (author_id=auth.uid());
create policy posts_update on public.posts for update to authenticated using (author_id=auth.uid()) with check (author_id=auth.uid());
create policy posts_delete on public.posts for delete to authenticated using (author_id=auth.uid());
create policy ratings_read on public.install_ratings for select to authenticated using (true);
create policy ratings_insert on public.install_ratings for insert to authenticated with check (
 voter_id=auth.uid() and exists(select 1 from public.posts p where p.id=post_id and p.author_id<>auth.uid())
);
create index posts_created_idx on public.posts(created_at desc);
create index posts_author_idx on public.posts(author_id);
create view public.install_scores with (security_invoker=true) as
 select post_id, count(*) as rating_count, avg(score) as average_score from public.install_ratings group by post_id;
commit;
