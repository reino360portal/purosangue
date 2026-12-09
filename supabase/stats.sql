-- PURO SANGUE — Contador da página inicial: acessos, online agora e
-- aplicativos instalados. Aplicar no SQL Editor do Supabase (projeto
-- purosangue). Acesso público SOMENTE via RPCs security definer.

create table if not exists public.site_stats (
  chave text primary key,
  valor bigint not null default 0
);

insert into public.site_stats (chave, valor)
values ('acessos', 0)
on conflict (chave) do nothing;

create table if not exists public.presenca (
  sessao text primary key,
  visto_em timestamptz not null default now()
);

create table if not exists public.instalacoes (
  sessao text primary key,
  criado_em timestamptz not null default now()
);

alter table public.site_stats enable row level security;
alter table public.presenca enable row level security;
alter table public.instalacoes enable row level security;
-- Sem policies: anon/authenticated NÃO leem as tabelas direto; só as RPCs.

create or replace function public.stats_json()
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'acessos', coalesce((select valor from site_stats where chave = 'acessos'), 0),
    'online', (select count(*) from presenca
               where visto_em > now() - interval '90 seconds'),
    'apps', (select count(*) from instalacoes)
  );
$$;

create or replace function public.registrar_acesso(p_sessao text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into presenca (sessao, visto_em)
  values (p_sessao, now())
  on conflict (sessao) do update set visto_em = now();

  insert into site_stats (chave, valor)
  values ('acessos', 1)
  on conflict (chave) do update set valor = site_stats.valor + 1;

  delete from presenca where visto_em < now() - interval '5 minutes';

  return stats_json();
end;
$$;

create or replace function public.stats_ping(p_sessao text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into presenca (sessao, visto_em)
  values (p_sessao, now())
  on conflict (sessao) do update set visto_em = now();

  return stats_json();
end;
$$;

create or replace function public.registrar_instalacao(p_sessao text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into instalacoes (sessao)
  values (p_sessao)
  on conflict (sessao) do nothing;

  return stats_json();
end;
$$;

grant execute on function public.stats_json() to anon, authenticated;
grant execute on function public.registrar_acesso(text) to anon, authenticated;
grant execute on function public.stats_ping(text) to anon, authenticated;
grant execute on function public.registrar_instalacao(text) to anon, authenticated;
