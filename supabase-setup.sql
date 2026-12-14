-- Board PrepX — database setup (Supabase project "Board PrepX", ref wzyhhababepgxpzzeumu)
create table if not exists public.profiles (id uuid primary key references auth.users on delete cascade);
create table if not exists public.logins (id bigint generated always as identity primary key, user_id uuid not null references auth.users on delete cascade, at timestamptz not null default now());
create table if not exists public.progress (user_id uuid primary key references auth.users on delete cascade, state jsonb not null, updated_at timestamptz not null default now());
create table if not exists public.admins (user_id uuid primary key references auth.users on delete cascade);

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists name text;
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists klass text;
alter table public.profiles add column if not exists is_internal boolean not null default false;
alter table public.profiles add column if not exists created_at timestamptz not null default now();
alter table public.profiles add column if not exists last_login timestamptz;
alter table public.profiles add column if not exists login_count integer not null default 0;
create index if not exists logins_at_idx on public.logins (at desc);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create or replace function public.record_login(p_name text default null, p_class text default null, p_phone text default null)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_email text := nullif(auth.jwt() ->> 'email', '');
  v_phone text := regexp_replace(coalesce(p_phone, ''), '[^0-9+]', '', 'g');
  v_class text := case when p_class in ('11','12') then p_class else null end;
begin
  if v_uid is null then return; end if;
  if v_phone !~ '^\+?[0-9]{10,15}$' then v_phone := null; end if;
  insert into public.logins (user_id) values (v_uid);
  insert into public.profiles as p (id, email, name, klass, phone, last_login, login_count)
  values (v_uid, v_email, nullif(trim(p_name), ''), v_class, v_phone, now(), 1)
  on conflict (id) do update set
    email = coalesce(excluded.email, p.email),
    name = coalesce(excluded.name, p.name),
    klass = coalesce(excluded.klass, p.klass),
    phone = coalesce(excluded.phone, p.phone),
    last_login = now(),
    login_count = p.login_count + 1;
end; $$;

create or replace function public.set_class(p_class text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or p_class not in ('11','12') then return; end if;
  update public.profiles set klass = p_class where id = auth.uid();
end; $$;

create or replace function public.set_internal(p_user uuid, p_on boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.profiles set is_internal = coalesce(p_on, false) where id = p_user;
end; $$;

revoke execute on function public.record_login(text,text,text) from public, anon;
revoke execute on function public.set_class(text) from public, anon;
revoke execute on function public.set_internal(uuid,boolean) from public, anon;
grant execute on function public.record_login(text,text,text) to authenticated;
grant execute on function public.set_class(text) to authenticated;
grant execute on function public.set_internal(uuid,boolean) to authenticated;
grant execute on function public.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.logins enable row level security;
alter table public.progress enable row level security;
alter table public.admins enable row level security;

create policy "own or admin reads profile" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "admin reads logins" on public.logins for select using (public.is_admin());
create policy "own progress" on public.progress for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "admin reads progress" on public.progress for select using (public.is_admin());
create policy "self reads admin row" on public.admins for select using (user_id = auth.uid());

-- Make yourself admin AFTER creating your account on the site:
-- insert into public.admins (user_id) select id from auth.users where email = 'sandeepnegi7227@gmail.com';
