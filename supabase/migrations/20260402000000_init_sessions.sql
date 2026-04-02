create extension if not exists pgcrypto;

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form_data jsonb not null default '{}'::jsonb,
  chat_history jsonb not null default '[]'::jsonb,
  is_reviewed boolean not null default false,
  constraint sessions_form_data_is_object check (jsonb_typeof(form_data) = 'object'),
  constraint sessions_chat_history_is_array check (jsonb_typeof(chat_history) = 'array')
);

create index if not exists sessions_created_at_idx on public.sessions (created_at desc);
create index if not exists sessions_is_reviewed_created_at_idx on public.sessions (is_reviewed, created_at desc);

alter table public.sessions enable row level security;

drop policy if exists "Public can insert sessions" on public.sessions;
create policy "Public can insert sessions"
  on public.sessions
  for insert
  to anon
  with check (true);

drop policy if exists "Service role can read sessions" on public.sessions;
create policy "Service role can read sessions"
  on public.sessions
  for select
  to service_role
  using (true);

drop policy if exists "Service role can update sessions" on public.sessions;
create policy "Service role can update sessions"
  on public.sessions
  for update
  to service_role
  using (true)
  with check (true);