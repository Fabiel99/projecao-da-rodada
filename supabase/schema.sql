-- Projeção da Rodada — Carioca 2027
-- Rode este arquivo inteiro no SQL Editor do Supabase (uma vez).

create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.projections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 40),
  favorite_team text not null,
  picks jsonb not null check (jsonb_typeof(picks) = 'object'),
  champion text not null,
  semifinalists jsonb not null check (jsonb_typeof(semifinalists) = 'array' and jsonb_array_length(semifinalists) = 4),
  relegated text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.results (
  match_id text primary key,
  home_goals integer not null check (home_goals between 0 and 30),
  away_goals integer not null check (away_goals between 0 and 30),
  source text not null default 'manual' check (source in ('auto','manual')),
  updated_at timestamptz not null default now()
);

create table if not exists public.outcomes (
  id integer primary key check (id = 1),
  champion text,
  semifinalists jsonb not null default '[]'::jsonb check (jsonb_typeof(semifinalists) = 'array'),
  relegated text,
  updated_at timestamptz not null default now()
);
insert into public.outcomes (id) values (1) on conflict (id) do nothing;

create table if not exists public.sync_state (
  id integer primary key check (id = 1),
  last_checked_at timestamptz,
  last_added integer not null default 0,
  status text not null default 'nunca',
  message text not null default ''
);
insert into public.sync_state (id) values (1) on conflict (id) do nothing;

-- Quem é admin? (Fabio entra nesta tabela depois do primeiro login Google;
-- ver README, passo "virar admin".)
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

alter table public.admins enable row level security;
alter table public.projections enable row level security;
alter table public.results enable row level security;
alter table public.outcomes enable row level security;
alter table public.sync_state enable row level security;

-- Projeções: cada pessoa só lê/escreve/apaga a própria.
drop policy if exists "own projection read" on public.projections;
create policy "own projection read" on public.projections
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "own projection insert" on public.projections;
create policy "own projection insert" on public.projections
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "own projection update" on public.projections;
create policy "own projection update" on public.projections
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own projection delete" on public.projections;
create policy "own projection delete" on public.projections
  for delete to authenticated using (auth.uid() = user_id);

-- Resultados, desfechos e estado da sincronização: leitura pública,
-- escrita somente de admin. Correção manual (source='manual') é a que
-- vale: a rotina automática deve inserir/atualizar apenas linhas
-- source='auto' e nunca tocar numa linha manual (ver README).
drop policy if exists "results public read" on public.results;
create policy "results public read" on public.results for select to anon, authenticated using (true);
drop policy if exists "results admin write" on public.results;
create policy "results admin write" on public.results for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "outcomes public read" on public.outcomes;
create policy "outcomes public read" on public.outcomes for select to anon, authenticated using (true);
drop policy if exists "outcomes admin write" on public.outcomes;
create policy "outcomes admin write" on public.outcomes for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "sync public read" on public.sync_state;
create policy "sync public read" on public.sync_state for select to anon, authenticated using (true);
drop policy if exists "sync admin write" on public.sync_state;
create policy "sync admin write" on public.sync_state for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Admins: ninguém lê/escreve pelo app; gestão só pelo SQL Editor.
-- (Sem policies = sem acesso via API, com RLS ligado.)

-- Visão pública do ranking: expõe só o necessário para pontuar e mostrar,
-- sem user_id nem e-mail. A pontuação é calculada no navegador a partir
-- de results + outcomes (mesma regra para todo mundo, auditável).
create or replace view public.public_projections as
  select display_name, favorite_team, picks, champion, semifinalists,
         relegated, created_at
  from public.projections;

grant select on public.public_projections to anon, authenticated;
grant select on public.results, public.outcomes, public.sync_state to anon, authenticated;
grant select, insert, update, delete on public.projections to authenticated;
grant insert, update, delete on public.results, public.outcomes, public.sync_state to authenticated;
