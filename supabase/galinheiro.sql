-- ============================================================
-- GALINHEIRO COM OVOS — Fazendinha do Puro Sangue (2026-12-10)
--   Comprar galinha: G$ 60 cada · máximo 10 galinhas
--   Produção: 1 ovo por galinha a cada 6h, acumulando até 60 ovos
--   Coletar: ovos vão para o inventário (item 'ovos', preco_g 8)
--   Vender: G$ 5/un via vender_producao (ramo 'ovos')
-- Espelho client-side em lib/galinheiro.ts.
-- Aplicar no SQL Editor do projeto purosangue (ref vznlyufeyxyqevgyxlaj).
-- ============================================================

-- ---------------------------------------------------------------------
-- Tabela: uma linha por jogador (o galinheiro do haras)
-- ---------------------------------------------------------------------
create table if not exists public.galinheiro (
  owner_id uuid primary key references public.profiles (id) on delete cascade,
  galinhas int not null default 0 check (galinhas >= 0),
  ultima_coleta timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- RLS: leitura pública (visita vê o galinheiro, como plantios/peixes);
-- escrita do dono liberada por política, mas as regras de jogo vivem
-- nas RPCs security definer abaixo.
-- ---------------------------------------------------------------------
alter table public.galinheiro enable row level security;

drop policy if exists "galinheiro leitura publica" on public.galinheiro;
create policy "galinheiro leitura publica" on public.galinheiro
  for select to anon, authenticated using (true);
drop policy if exists "galinheiro escrita do dono" on public.galinheiro;
create policy "galinheiro escrita do dono" on public.galinheiro
  for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- Grants da Data API (projetos novos exigem grants explícitos)
grant select on public.galinheiro to anon, authenticated;
grant insert, update, delete on public.galinheiro to authenticated;
grant all on public.galinheiro to service_role;

-- ---------------------------------------------------------------------
-- Item 'ovos' (a produção coletada vai para o inventário)
-- preco_g é o preço de referência na Loja; vender_producao paga
-- G$ 5/un (menos que o preço da loja — produção não é arbitrável).
-- ---------------------------------------------------------------------
insert into public.items (id, nome, descricao, preco_g, tipo) values
  ('ovos', 'Ovos da Fazendinha', 'Ovos caipiras coletados no galinheiro do haras. Vendidos por G$ 5 a unidade.', 8, 'consumivel')
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- Helper de leitura: quantos ovos estão prontos para coletar.
-- Cálculo: cada galinha completa 1 ovo a cada 6h desde ultima_coleta;
-- contam só os ciclos COMPLETOS, com teto de 60 ovos acumulados.
-- ---------------------------------------------------------------------
create or replace function public.ovos_disponiveis(p_owner uuid)
returns int
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_galinhas int;
  v_ultima timestamptz;
  v_ciclos bigint;
begin
  select galinhas, ultima_coleta into v_galinhas, v_ultima
    from public.galinheiro where owner_id = p_owner;
  if v_galinhas is null or v_galinhas <= 0 then
    return 0;
  end if;
  v_ciclos := floor(extract(epoch from (now() - v_ultima)) / 21600); -- 6h em segundos
  if v_ciclos <= 0 then
    return 0;
  end if;
  return least(60, v_galinhas * v_ciclos)::int;
end;
$$;

-- ---------------------------------------------------------------------
-- Comprar galinha: G$ 60, máximo 10. Cria a linha do galinheiro
-- (upsert) na primeira compra.
-- ---------------------------------------------------------------------
create or replace function public.comprar_galinha()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_galinhas int;
  v_saldo bigint;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  insert into public.galinheiro (owner_id) values (v_uid)
    on conflict (owner_id) do nothing;
  select galinhas into v_galinhas
    from public.galinheiro where owner_id = v_uid for update;
  if v_galinhas >= 10 then
    return jsonb_build_object('ok', false, 'erro', 'muitas_galinhas');
  end if;
  select saldo_g into v_saldo from public.profiles where id = v_uid for update;
  if v_saldo is null or v_saldo < 60 then
    return jsonb_build_object('ok', false, 'erro', 'sem_saldo');
  end if;
  update public.profiles set saldo_g = saldo_g - 60, updated_at = now() where id = v_uid;
  update public.galinheiro set galinhas = galinhas + 1 where owner_id = v_uid;
  return jsonb_build_object('ok', true, 'galinhas', v_galinhas + 1, 'custo_g', 60);
end;
$$;

-- ---------------------------------------------------------------------
-- Coletar ovos: credita os ovos prontos no inventário e avança
-- ultima_coleta SOMENTE pelos ciclos completos decorridos — assim o
-- resto fracionário (tempo parcial do ciclo atual) é preservado.
-- No teto de 60, os ovos excedentes do período são perdidos (é o
-- sentido do teto) e o relógio avança igual: ovos_disponiveis volta
-- a 0 logo após a coleta.
-- ---------------------------------------------------------------------
create or replace function public.coletar_ovos()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_galinheiro public.galinheiro%rowtype;
  v_ciclos bigint;
  v_coletados int;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  select * into v_galinheiro
    from public.galinheiro where owner_id = v_uid for update;
  if v_galinheiro.owner_id is null or v_galinheiro.galinhas <= 0 then
    return jsonb_build_object('ok', false, 'erro', 'sem_ovos');
  end if;
  v_ciclos := floor(extract(epoch from (now() - v_galinheiro.ultima_coleta)) / 21600);
  if v_ciclos <= 0 then
    return jsonb_build_object('ok', false, 'erro', 'sem_ovos');
  end if;
  v_coletados := least(60, v_galinheiro.galinhas * v_ciclos)::int;
  if v_coletados <= 0 then
    return jsonb_build_object('ok', false, 'erro', 'sem_ovos');
  end if;
  insert into public.inventory (profile_id, item_id, quantidade)
  values (v_uid, 'ovos', v_coletados)
  on conflict (profile_id, item_id)
  do update set quantidade = inventory.quantidade + excluded.quantidade;
  update public.galinheiro
     set ultima_coleta = ultima_coleta + (interval '6 hours' * v_ciclos)
   where owner_id = v_uid;
  return jsonb_build_object('ok', true, 'item', 'ovos', 'quantidade', v_coletados);
end;
$$;

-- ---------------------------------------------------------------------
-- vender_producao RECRIADA (corpo de supabase/culturas-novas.sql)
-- com o ramo novo: 'ovos' vende por G$ 5/un.
-- ---------------------------------------------------------------------
create or replace function public.vender_producao(p_slug text, p_qtd int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_preco bigint;
  v_estoque int;
  v_ganho bigint;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  v_preco := case p_slug
    when 'cenoura' then 8
    when 'milho' then 12
    when 'capim' then 6
    when 'trigo' then 15
    when 'aveia' then 18
    when 'alfafa' then 25
    when 'ovos' then 5
    else null end;
  if v_preco is null then
    return jsonb_build_object('ok', false, 'erro', 'item_invalido');
  end if;
  select quantidade into v_estoque from inventory
   where profile_id = v_uid and item_id = p_slug for update;
  if v_estoque is null or p_qtd is null or p_qtd < 1 or v_estoque < p_qtd then
    return jsonb_build_object('ok', false, 'erro', 'sem_estoque');
  end if;
  v_ganho := v_preco * p_qtd;
  update inventory set quantidade = quantidade - p_qtd
   where profile_id = v_uid and item_id = p_slug;
  update profiles set saldo_g = saldo_g + v_ganho, updated_at = now() where id = v_uid;
  return jsonb_build_object('ok', true, 'ganho_g', v_ganho);
end;
$$;

-- Permissões de execução das RPCs do Galinheiro (usuário logado)
grant execute on function public.comprar_galinha() to authenticated;
grant execute on function public.coletar_ovos() to authenticated;
grant execute on function public.ovos_disponiveis(uuid) to anon, authenticated;
