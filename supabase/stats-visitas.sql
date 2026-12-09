-- PURO SANGUE — Correção do contador (2026-12-09, pedido do Waldir):
-- contar UM acesso por VISITA (a entrada), e NÃO a cada navegação entre
-- páginas. A mesma pessoa passeando pelo site não infla mais o número.
-- Nova visita da mesma sessão = voltar depois de 30+ min sem atividade.

create table if not exists public.acessos_sessoes (
  sessao text primary key,
  contado_em timestamptz not null default now()
);

alter table public.acessos_sessoes enable row level security;
-- Sem policies: acesso só via RPCs security definer.
grant all on public.acessos_sessoes to service_role;

create or replace function public.registrar_acesso(p_sessao text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_contado timestamptz;
  v_visto timestamptz;
  v_ultima timestamptz;
begin
  select contado_em into v_contado from acessos_sessoes where sessao = p_sessao;
  select visto_em into v_visto from presenca where sessao = p_sessao;
  v_ultima := greatest(coalesce(v_visto, v_contado), coalesce(v_contado, v_visto));

  -- Só conta se é a primeira vez da sessão OU se a última atividade
  -- foi há mais de 30 minutos (saiu e voltou = visita nova).
  if v_contado is null or v_ultima < now() - interval '30 minutes' then
    insert into site_stats (chave, valor)
    values ('acessos', 1)
    on conflict (chave) do update set valor = site_stats.valor + 1;

    insert into acessos_sessoes (sessao, contado_em)
    values (p_sessao, now())
    on conflict (sessao) do update set contado_em = now();
  end if;

  insert into presenca (sessao, visto_em)
  values (p_sessao, now())
  on conflict (sessao) do update set visto_em = now();

  delete from presenca where visto_em < now() - interval '5 minutes';

  return stats_json();
end;
$$;

grant execute on function public.registrar_acesso(text) to anon, authenticated;
