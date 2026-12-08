-- PURO SANGUE — Visitas entre haras + Cuidadores (2026-12-08)
-- 1) Tabela de cuidadores (equipe do haras).
-- 2) Leitura pública (anon) de nome do haras + cavalos + cuidadores,
--    para a página /visitar/[id] funcionar sem login.

create table if not exists cuidadores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles (id) on delete cascade,
  nome text not null,
  funcao text not null,
  nivel text not null default 'experiente',
  descricao text,
  created_at timestamptz not null default now()
);
create index if not exists cuidadores_owner_idx on cuidadores (owner_id);
alter table cuidadores enable row level security;

drop policy if exists "cuidadores leitura publica" on cuidadores;
create policy "cuidadores leitura publica" on cuidadores
  for select to anon, authenticated using (true);

drop policy if exists "profiles visita publica" on profiles;
create policy "profiles visita publica" on profiles
  for select to anon using (true);

drop policy if exists "horses visita publica" on horses;
create policy "horses visita publica" on horses
  for select to anon using (true);

grant select on cuidadores to anon, authenticated;
grant select (id, haras_nome, vip_ate, created_at) on profiles to anon;
grant select on horses to anon;
