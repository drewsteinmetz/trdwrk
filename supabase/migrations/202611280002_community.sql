begin;
create table public.comments (
 id uuid primary key default gen_random_uuid(),
 post_id uuid not null references public.posts(id) on delete cascade,
 author_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 body text not null check (char_length(trim(body)) between 1 and 2000),
 created_at timestamptz not null default now()
);
create table public.reactions (
 post_id uuid not null references public.posts(id) on delete cascade,
 user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 kind text not null check (kind in ('respect','helpful','impressive')),
 primary key(post_id,user_id,kind)
);
alter table public.comments enable row level security;
alter table public.reactions enable row level security;
create policy comments_read on public.comments for select to authenticated using (true);
create policy comments_create on public.comments for insert to authenticated with check (author_id=auth.uid());
create policy comments_delete on public.comments for delete to authenticated using (author_id=auth.uid());
create policy reactions_read on public.reactions for select to authenticated using (true);
create policy reactions_create on public.reactions for insert to authenticated with check (user_id=auth.uid());
create policy reactions_delete on public.reactions for delete to authenticated using (user_id=auth.uid());
create index comments_post_idx on public.comments(post_id,created_at);
commit;
