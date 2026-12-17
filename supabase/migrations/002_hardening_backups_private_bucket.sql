alter table public.app_users add column if not exists must_change boolean not null default false;
update public.app_users set must_change = true where username = 'admin';
create table if not exists public.app_backups (id bigserial primary key, created_at timestamptz not null default now(), version int not null, by_user text, data jsonb not null);
alter table public.app_backups enable row level security;
update storage.buckets set public = false where id = 'attachments';
create or replace function public.app_auth(p_token text)
returns table (username text, name text, role text, visit_id text, expires_at timestamptz, user_active boolean, user_name text, user_role text, visit_exp timestamptz)
language sql stable security definer set search_path = public as $$
  select s.username, s.name, s.role, s.visit_id, s.expires_at, u.active, u.name, u.role, v.expires_at
  from app_sessions s
  left join app_users u on u.username = s.username and s.visit_id is null
  left join app_visits v on v.id = s.visit_id
  where s.token = p_token
$$;
revoke all on function public.app_auth(text) from public, anon, authenticated;
grant execute on function public.app_auth(text) to service_role;
