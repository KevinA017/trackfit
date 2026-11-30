-- ============================================================================
-- TrackFit - Esquema de base de datos (Supabase / PostgreSQL)
--
-- Como aplicarlo:
--   Supabase Dashboard > SQL Editor > New query > pegar todo este archivo > Run.
--   Es idempotente en lo posible: puedes volver a correrlo sin romper nada.
--
-- Principios:
--   * Cada usuario solo puede ver y modificar sus propios datos (Row Level Security).
--   * Borrar un usuario de auth.users borra en cascada TODOS sus datos.
--   * No se guardan edad, sexo, estatura ni fecha de nacimiento (minimizacion).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Funcion auxiliar: mantener updated_at
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- profiles: un perfil por usuario (1:1 con auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  username    text unique check (username is null or char_length(username) between 3 and 30),
  avatar_url  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.profiles is 'Perfil publico minimo del usuario. username y avatar son opcionales.';

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- consents: registro de consentimientos (prueba de que el usuario acepto)
-- ----------------------------------------------------------------------------
create table if not exists public.consents (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind         text not null check (kind in ('terms', 'location_activity')),
  version      text not null,
  accepted_at  timestamptz not null default now(),
  unique (user_id, kind, version)
);

comment on table public.consents is 'Que acepto el usuario, de que version del texto y cuando. Solo se inserta, nunca se edita.';

create index if not exists consents_user_idx on public.consents (user_id);

-- ----------------------------------------------------------------------------
-- activities: una fila por actividad grabada
-- ----------------------------------------------------------------------------
create table if not exists public.activities (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  type             text not null check (type in ('run', 'walk', 'bike')),
  title            text check (title is null or char_length(title) <= 100),
  started_at       timestamptz not null,
  duration_s       integer not null check (duration_s >= 0),          -- tiempo en movimiento
  distance_m       numeric(10, 2) not null check (distance_m >= 0),
  elevation_gain_m numeric(8, 2) not null default 0 check (elevation_gain_m >= 0),
  avg_speed_ms     numeric(8, 3) generated always as (
                     case when duration_s > 0 then round(distance_m / duration_s, 3) else 0 end
                   ) stored,
  created_at       timestamptz not null default now()
);

comment on table public.activities is 'Actividades fisicas. avg_speed_ms (m/s) se calcula sola.';

create index if not exists activities_user_started_idx
  on public.activities (user_id, started_at desc);

-- ----------------------------------------------------------------------------
-- activity_points: puntos GPS de la ruta de cada actividad
-- ----------------------------------------------------------------------------
create table if not exists public.activity_points (
  id           bigint generated always as identity primary key,
  activity_id  uuid not null references public.activities (id) on delete cascade,
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  seq          integer not null check (seq >= 0),                       -- orden dentro de la ruta
  lat          double precision not null check (lat between -90 and 90),
  lng          double precision not null check (lng between -180 and 180),
  altitude_m   real,
  speed_ms     real,
  recorded_at  timestamptz not null,
  unique (activity_id, seq)
);

comment on table public.activity_points is 'Ruta GPS. user_id se repite a proposito para que la seguridad por fila sea barata.';

create index if not exists activity_points_activity_seq_idx
  on public.activity_points (activity_id, seq);

-- ----------------------------------------------------------------------------
-- Trigger: al registrarse un usuario, crear su perfil y sus consentimientos
-- El cliente manda los consentimientos en options.data del signUp:
--   { terms_version: '1.0', location_consent_version: '1.0' }
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id)
  on conflict (id) do nothing;

  if nullif(new.raw_user_meta_data ->> 'terms_version', '') is not null then
    insert into public.consents (user_id, kind, version)
    values (new.id, 'terms', new.raw_user_meta_data ->> 'terms_version')
    on conflict do nothing;
  end if;

  if nullif(new.raw_user_meta_data ->> 'location_consent_version', '') is not null then
    insert into public.consents (user_id, kind, version)
    values (new.id, 'location_activity', new.raw_user_meta_data ->> 'location_consent_version')
    on conflict do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------
alter table public.profiles        enable row level security;
alter table public.consents        enable row level security;
alter table public.activities      enable row level security;
alter table public.activity_points enable row level security;

-- profiles: leer, crear y editar solo el propio (no hay DELETE: se borra con la cuenta)
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (id = (select auth.uid()));

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- consents: solo leer e insertar lo propio (evidencia inmutable)
drop policy if exists "consents_select_own" on public.consents;
create policy "consents_select_own" on public.consents
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "consents_insert_own" on public.consents;
create policy "consents_insert_own" on public.consents
  for insert to authenticated with check (user_id = (select auth.uid()));

-- activities: CRUD completo sobre las propias
drop policy if exists "activities_select_own" on public.activities;
create policy "activities_select_own" on public.activities
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "activities_insert_own" on public.activities;
create policy "activities_insert_own" on public.activities
  for insert to authenticated with check (user_id = (select auth.uid()));

drop policy if exists "activities_update_own" on public.activities;
create policy "activities_update_own" on public.activities
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "activities_delete_own" on public.activities;
create policy "activities_delete_own" on public.activities
  for delete to authenticated using (user_id = (select auth.uid()));

-- activity_points: leer, insertar y borrar los propios; solo se insertan en actividades propias
drop policy if exists "points_select_own" on public.activity_points;
create policy "points_select_own" on public.activity_points
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "points_insert_own" on public.activity_points;
create policy "points_insert_own" on public.activity_points
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.activities a
      where a.id = activity_id and a.user_id = (select auth.uid())
    )
  );

drop policy if exists "points_delete_own" on public.activity_points;
create policy "points_delete_own" on public.activity_points
  for delete to authenticated using (user_id = (select auth.uid()));

-- ----------------------------------------------------------------------------
-- save_activity(): guarda una actividad y su ruta en UNA sola llamada atomica
--
-- Uso desde la app:
--   supabase.rpc('save_activity', {
--     p_type: 'run',
--     p_started_at: '2026-11-28T14:00:00Z',
--     p_duration_s: 1800,
--     p_distance_m: 5120.5,
--     p_elevation_gain_m: 34,
--     p_points: [{ lat: 29.07, lng: -110.95, alt: 210, speed: 2.8, t: '2026-11-28T14:00:03Z' }, ...],
--     p_title: 'Carrera matutina'          -- opcional
--   })
-- Devuelve el id de la actividad. Corre con los permisos del usuario (RLS aplica).
-- ----------------------------------------------------------------------------
create or replace function public.save_activity(
  p_type             text,
  p_started_at       timestamptz,
  p_duration_s       integer,
  p_distance_m       numeric,
  p_elevation_gain_m numeric default 0,
  p_points           jsonb   default '[]'::jsonb,
  p_title            text    default null
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if (select auth.uid()) is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  if jsonb_typeof(coalesce(p_points, '[]'::jsonb)) <> 'array' then
    raise exception 'p_points debe ser un arreglo JSON';
  end if;

  if jsonb_array_length(coalesce(p_points, '[]'::jsonb)) > 20000 then
    raise exception 'Demasiados puntos GPS (maximo 20000)';
  end if;

  insert into public.activities (type, title, started_at, duration_s, distance_m, elevation_gain_m)
  values (p_type, p_title, p_started_at, p_duration_s, p_distance_m, coalesce(p_elevation_gain_m, 0))
  returning id into v_id;

  insert into public.activity_points (activity_id, seq, lat, lng, altitude_m, speed_ms, recorded_at)
  select
    v_id,
    (pt.ord - 1)::integer,
    (pt.elem ->> 'lat')::double precision,
    (pt.elem ->> 'lng')::double precision,
    (pt.elem ->> 'alt')::real,
    (pt.elem ->> 'speed')::real,
    (pt.elem ->> 't')::timestamptz
  from jsonb_array_elements(coalesce(p_points, '[]'::jsonb)) with ordinality as pt (elem, ord);

  return v_id;
end;
$$;

revoke all on function public.save_activity(text, timestamptz, integer, numeric, numeric, jsonb, text) from public, anon;
grant execute on function public.save_activity(text, timestamptz, integer, numeric, numeric, jsonb, text) to authenticated;

-- ----------------------------------------------------------------------------
-- Vistas para estadisticas (security_invoker: respetan RLS del usuario que consulta)
-- ----------------------------------------------------------------------------

-- Resumen semanal por tipo de actividad (semanas que empiezan en lunes, hora UTC)
create or replace view public.weekly_stats
with (security_invoker = true) as
select
  user_id,
  date_trunc('week', started_at)::date as week_start,
  type,
  count(*)                              as activities_count,
  sum(distance_m)                       as total_distance_m,
  sum(duration_s)                       as total_duration_s,
  sum(elevation_gain_m)                 as total_elevation_gain_m
from public.activities
group by user_id, date_trunc('week', started_at)::date, type;

-- Records personales por tipo de actividad
create or replace view public.personal_records
with (security_invoker = true) as
select
  user_id,
  type,
  max(distance_m)     as longest_distance_m,
  max(duration_s)     as longest_duration_s,
  max(avg_speed_ms)   as best_avg_speed_ms,
  max(elevation_gain_m) as max_elevation_gain_m
from public.activities
group by user_id, type;

grant select on public.weekly_stats, public.personal_records to authenticated;
