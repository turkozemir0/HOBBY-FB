create extension if not exists "pgcrypto";

create table public.teams (
  id text primary key,
  name text not null,
  short_name text not null,
  league text not null,
  country text not null,
  primary_color text not null default '#FF4500',
  secondary_color text not null default '#FFD700'
);

create table public.players (
  id text primary key,
  name text not null,
  nationality text,
  current_team text,
  current_league text,
  position text not null,
  aliases text[] not null default '{}',
  search_vector tsvector generated always as (
    to_tsvector(
      'simple',
      coalesce(name, '') || ' ' ||
      coalesce(current_team, '') || ' ' ||
      coalesce(current_league, '') || ' ' ||
      coalesce(position, '') || ' ' ||
      array_to_string(aliases, ' ')
    )
  ) stored
);

create index players_search_idx on public.players using gin(search_vector);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  username_locked boolean not null default false,
  favorite_team_id text references public.teams(id),
  language text not null default 'en',
  created_at timestamptz not null default now(),
  constraint username_format check (username is null or username ~ '^[a-zA-Z0-9_]{3,20}$')
);

create table public.proposals (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  player_id text not null references public.players(id),
  target_team_id text not null references public.teams(id),
  position text not null,
  created_by uuid references auth.users(id),
  is_seed boolean not null default false,
  is_confirmed boolean not null default false,
  created_at timestamptz not null default now(),
  unique(player_id, target_team_id)
);

create table public.votes (
  id uuid primary key default gen_random_uuid(),
  proposal_id uuid not null references public.proposals(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(proposal_id, user_id)
);

create or replace function public.prevent_locked_username_change()
returns trigger
language plpgsql
as $$
begin
  if old.username_locked = true and old.username is distinct from new.username then
    raise exception 'Username cannot be changed once set';
  end if;

  if new.username is not null then
    new.username_locked = true;
  end if;

  return new;
end;
$$;

create trigger prevent_username_change
before update on public.profiles
for each row
execute function public.prevent_locked_username_change();

alter table public.teams enable row level security;
alter table public.players enable row level security;
alter table public.profiles enable row level security;
alter table public.proposals enable row level security;
alter table public.votes enable row level security;

create policy "Read teams" on public.teams for select using (true);
create policy "Read players" on public.players for select using (true);
create policy "Read proposals" on public.proposals for select using (true);
create policy "Read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Insert proposals" on public.proposals for insert with check (auth.uid() = created_by);
create policy "Read votes" on public.votes for select using (true);
create policy "Insert own vote" on public.votes for insert with check (auth.uid() = user_id);
