-- PURO SANGUE — Fazendinha do Haras (2026-12-09)
-- Módulo acoplado ao haras, inspirado na Colheita Feliz do Orkut:
-- * PLANTAÇÃO: 6 canteiros; planta semente (custo em G$), a cultura
--   cresce com o tempo real e a colheita vai para o inventário — os
--   produtos alimentam os cavalos (energia, via usar_item) e o
--   excedente é vendido em G$.
-- * TANQUE DE PEIXES: lotes de alevinos crescem em fases (alevino →
--   juvenil → adulto); ração de peixe acelera o crescimento; adulto é
--   pescado e vendido em G$. A ração pode ser produzida com milho da
--   própria fazenda (3 🌽 → 1 🐟).
-- * PRESENTE DE BOAS-VINDAS: quem abre a Fazendinha pela primeira vez
--   ganha 10 alevinos de tilápia + 5 rações de peixe (degustação).
-- * SOCIAL: visitantes podem REGAR a fazenda de outro haras 1x/dia
--   (plantios ganham -30 min) e recebem +G$ 5 por ajudar.
-- * Tudo em G$ (moeda virtual). Nenhum dinheiro real envolvido.
-- Aplicar no SQL Editor do projeto purosangue (ref vznlyufeyxyqevgyxlaj).

-- ---------------------------------------------------------------------
-- Tabelas
-- ---------------------------------------------------------------------
create table if not exists public.plantios (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  canteiro int not null check (canteiro between 1 and 6),
  cultura text not null,
  plantado_em timestamptz not null default now(),
  unique (owner_id, canteiro)
);
create index if not exists plantios_owner_idx on public.plantios (owner_id);

create table if not exists public.peixes_lotes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  especie text not null,
  quantidade int not null check (quantidade > 0),
  iniciado_em timestamptz not null default now(),
  bonus_horas numeric not null default 0, -- tempo "ganho" com ração
  ultima_racao_em timestamptz
);
create index if not exists peixes_lotes_owner_idx on public.peixes_lotes (owner_id);

-- Quem já recebeu o presente inicial da Fazendinha
create table if not exists public.fazenda_presente (
  owner_id uuid primary key references public.profiles (id) on delete cascade,
  recebido_em timestamptz not null default now()
);

-- Ajudas de visitantes (regar): 1 por visitante/dono/dia (Campo Grande)
create table if not exists public.fazenda_ajudas (
  id uuid primary key default gen_random_uuid(),
  visitante_id uuid not null references public.profiles (id) on delete cascade,
  dono_id uuid not null references public.profiles (id) on delete cascade,
  dia date not null,
  created_at timestamptz not null default now(),
  unique (visitante_id, dono_id, dia)
);
create index if not exists fazenda_ajudas_dono_idx on public.fazenda_ajudas (dono_id);

-- ---------------------------------------------------------------------
-- RLS: fazenda é VISÍVEL para visita (select público); escrita do dono
-- é liberada por política, mas as regras de jogo vivem nas RPCs abaixo
-- (security definer) — é por elas que o navegador joga.
-- ---------------------------------------------------------------------
alter table public.plantios enable row level security;
alter table public.peixes_lotes enable row level security;
alter table public.fazenda_presente enable row level security;
alter table public.fazenda_ajudas enable row level security;

drop policy if exists "plantios leitura publica" on public.plantios;
create policy "plantios leitura publica" on public.plantios
  for select to anon, authenticated using (true);
drop policy if exists "plantios escrita do dono" on public.plantios;
create policy "plantios escrita do dono" on public.plantios
  for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

drop policy if exists "peixes leitura publica" on public.peixes_lotes;
create policy "peixes leitura publica" on public.peixes_lotes
  for select to anon, authenticated using (true);
drop policy if exists "peixes escrita do dono" on public.peixes_lotes;
create policy "peixes escrita do dono" on public.peixes_lotes
  for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

drop policy if exists "fazenda presente leitura do dono" on public.fazenda_presente;
create policy "fazenda presente leitura do dono" on public.fazenda_presente
  for select to authenticated using (owner_id = auth.uid());
drop policy if exists "fazenda presente escrita do dono" on public.fazenda_presente;
create policy "fazenda presente escrita do dono" on public.fazenda_presente
  for insert to authenticated with check (owner_id = auth.uid());

drop policy if exists "fazenda ajudas leitura" on public.fazenda_ajudas;
create policy "fazenda ajudas leitura" on public.fazenda_ajudas
  for select to authenticated
  using (visitante_id = auth.uid() or dono_id = auth.uid());
drop policy if exists "fazenda ajudas escrita do visitante" on public.fazenda_ajudas;
create policy "fazenda ajudas escrita do visitante" on public.fazenda_ajudas
  for insert to authenticated with check (visitante_id = auth.uid());

-- Grants da Data API (projetos novos exigem grants explícitos — lição
-- de 2026-12-08: sem eles a API retorna "permission denied" mesmo com RLS)
grant select on public.plantios, public.peixes_lotes to anon, authenticated;
grant insert, update, delete on public.plantios, public.peixes_lotes to authenticated;
grant select, insert on public.fazenda_presente to authenticated;
grant select, insert on public.fazenda_ajudas to authenticated;
grant all on public.plantios, public.peixes_lotes,
  public.fazenda_presente, public.fazenda_ajudas to service_role;

-- ---------------------------------------------------------------------
-- Itens novos da fazenda (produção vai para o inventário)
-- preco_g é o preço de referência na Loja em G$ (a produção NÃO é
-- arbitrável: vender_producao paga menos que o preço da loja).
-- ---------------------------------------------------------------------
insert into public.items (id, nome, descricao, preco_g, tipo) values
  ('cenoura', 'Cenoura', 'Colhida na Fazendinha. Petisco que restaura +10 de energia do cavalo. Consumível.', 10, 'consumivel'),
  ('milho', 'Milho', 'Colhido na Fazendinha. Restaura +15 de energia do cavalo e vira ração de peixe (3 🌽 → 1 🐟). Consumível.', 15, 'consumivel'),
  ('aveia', 'Aveia', 'Colhida na Fazendinha. Restaura +20 de energia do cavalo. Consumível.', 20, 'consumivel'),
  ('alfafa', 'Alfafa', 'Colhida na Fazendinha. Forragem nobre: restaura +30 de energia do cavalo. Consumível.', 30, 'consumivel'),
  ('racao-peixe', 'Ração para Peixes', 'Acelera o crescimento dos peixes do tanque (+20% do tempo da espécie). Consumível.', 30, 'consumivel')
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- Regras da fazenda (espelho em lib/fazendinha.ts):
-- CULTURAS:  cenoura 2h · semente 20 · colhe 6 · vende 8/un · +10⚡
--            milho   4h · semente 35 · colhe 6 · vende 12/un · +15⚡
--            aveia   8h · semente 50 · colhe 5 · vende 18/un · +20⚡
--            alfafa 12h · semente 80 · colhe 5 · vende 25/un · +30⚡
-- PEIXES:    tilápia 24h · compra 15 · vende 40/un
--            tambaqui 48h · compra 40 · vende 120/un
--            pirarucu 96h · compra 120 · vende 400/un
-- ---------------------------------------------------------------------

-- Plantar uma cultura num canteiro (1..6), debitando a semente em G$
create or replace function public.plantar(p_canteiro int, p_cultura text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_custo bigint;
  v_saldo bigint;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  v_custo := case p_cultura
    when 'cenoura' then 20
    when 'milho' then 35
    when 'aveia' then 50
    when 'alfafa' then 80
    else null end;
  if v_custo is null then
    return jsonb_build_object('ok', false, 'erro', 'cultura_invalida');
  end if;
  if p_canteiro is null or p_canteiro < 1 or p_canteiro > 6 then
    return jsonb_build_object('ok', false, 'erro', 'canteiro_invalido');
  end if;
  if exists (select 1 from plantios where owner_id = v_uid and canteiro = p_canteiro) then
    return jsonb_build_object('ok', false, 'erro', 'canteiro_ocupado');
  end if;
  select saldo_g into v_saldo from profiles where id = v_uid for update;
  if v_saldo is null or v_saldo < v_custo then
    return jsonb_build_object('ok', false, 'erro', 'sem_saldo');
  end if;
  update profiles set saldo_g = saldo_g - v_custo, updated_at = now() where id = v_uid;
  insert into plantios (owner_id, canteiro, cultura) values (v_uid, p_canteiro, p_cultura);
  return jsonb_build_object('ok', true, 'custo_g', v_custo);
exception
  when unique_violation then
    return jsonb_build_object('ok', false, 'erro', 'canteiro_ocupado');
end;
$$;

-- Colher um plantio pronto: credita a produção no inventário
create or replace function public.colher_plantio(p_plantio_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_plantio plantios%rowtype;
  v_tempo numeric;
  v_qtd int;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  select * into v_plantio from plantios
   where id = p_plantio_id and owner_id = v_uid for update;
  if v_plantio.id is null then
    return jsonb_build_object('ok', false, 'erro', 'nao_encontrado');
  end if;
  v_tempo := case v_plantio.cultura
    when 'cenoura' then 2
    when 'milho' then 4
    when 'aveia' then 8
    when 'alfafa' then 12
    else null end;
  v_qtd := case v_plantio.cultura
    when 'cenoura' then 6
    when 'milho' then 6
    when 'aveia' then 5
    when 'alfafa' then 5
    else null end;
  if v_tempo is null or now() < v_plantio.plantado_em + (interval '1 hour' * v_tempo) then
    return jsonb_build_object('ok', false, 'erro', 'nao_pronto');
  end if;
  insert into inventory (profile_id, item_id, quantidade)
  values (v_uid, v_plantio.cultura, v_qtd)
  on conflict (profile_id, item_id)
  do update set quantidade = inventory.quantidade + excluded.quantidade;
  delete from plantios where id = v_plantio.id;
  return jsonb_build_object('ok', true, 'item', v_plantio.cultura, 'quantidade', v_qtd);
end;
$$;

-- Vender produção (cenoura/milho/aveia/alfafa) do inventário por G$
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
    when 'aveia' then 18
    when 'alfafa' then 25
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

-- ---------------------------------------------------------------------
-- usar_item ESTENDIDO: os produtos da fazenda também alimentam o cavalo
-- (cenoura +10, milho +15, aveia +20, alfafa +30). Corpo idêntico ao de
-- supabase/energia.sql, só com os ramos novos no cálculo do bônus.
-- ---------------------------------------------------------------------
create or replace function public.usar_item(p_slug text, p_horse_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_horse horses%rowtype;
  v_item_id text;
  v_bonus int;
  v_energia int;
  v_nova int;
  v_qtd int;
begin
  if v_uid is null then raise exception 'Faça login para usar itens.'; end if;

  v_item_id := case p_slug
    when 'racao' then 'racao-premium'
    when 'suplemento' then 'suplemento-performance'
    else p_slug end;
  v_bonus := case v_item_id
    when 'racao-premium' then 30
    when 'suplemento-performance' then 60
    when 'cenoura' then 10
    when 'milho' then 15
    when 'aveia' then 20
    when 'alfafa' then 30
    else null end;
  if v_bonus is null then
    raise exception 'Este item não restaura energia.';
  end if;

  select * into v_horse from horses where id = p_horse_id;
  if v_horse.id is null or v_horse.owner_id <> v_uid then
    raise exception 'cavalo_alheio: Este cavalo não é seu.';
  end if;

  v_energia := public.energia_efetiva_h(v_horse);
  if v_energia >= 100 then
    raise exception 'energia_cheia: % já está com a energia cheia.', v_horse.nome;
  end if;

  select quantidade into v_qtd from inventory
   where profile_id = v_uid and item_id = v_item_id;
  if v_qtd is null or v_qtd < 1 then
    raise exception 'sem_item: Você não tem este item no inventário.';
  end if;

  update inventory set quantidade = quantidade - 1
   where profile_id = v_uid and item_id = v_item_id;

  v_nova := least(100, v_energia + v_bonus);
  update horses set energia = v_nova, energia_em = now()
   where id = v_horse.id;

  return jsonb_build_object('ok', true, 'energia', v_nova, 'bonus', v_bonus);
end;
$$;

-- Comprar alevinos: cria um lote no tanque, debitando o saldo em G$
create or replace function public.comprar_alevinos(p_especie text, p_qtd int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_preco bigint;
  v_saldo bigint;
  v_custo bigint;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  v_preco := case p_especie
    when 'tilapia' then 15
    when 'tambaqui' then 40
    when 'pirarucu' then 120
    else null end;
  if v_preco is null then
    return jsonb_build_object('ok', false, 'erro', 'especie_invalida');
  end if;
  if p_qtd is null or p_qtd < 1 or p_qtd > 100 then
    return jsonb_build_object('ok', false, 'erro', 'quantidade_invalida');
  end if;
  v_custo := v_preco * p_qtd;
  select saldo_g into v_saldo from profiles where id = v_uid for update;
  if v_saldo is null or v_saldo < v_custo then
    return jsonb_build_object('ok', false, 'erro', 'sem_saldo');
  end if;
  update profiles set saldo_g = saldo_g - v_custo, updated_at = now() where id = v_uid;
  insert into peixes_lotes (owner_id, especie, quantidade)
  values (v_uid, p_especie, p_qtd);
  return jsonb_build_object('ok', true, 'custo_g', v_custo);
end;
$$;

-- Alimentar um lote: consome 1 ração de peixe e adianta 20% do tempo
create or replace function public.alimentar_peixes(p_lote_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_lote peixes_lotes%rowtype;
  v_tempo numeric;
  v_bonus numeric;
  v_qtd int;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  select * into v_lote from peixes_lotes
   where id = p_lote_id and owner_id = v_uid for update;
  if v_lote.id is null then
    return jsonb_build_object('ok', false, 'erro', 'nao_encontrado');
  end if;
  select quantidade into v_qtd from inventory
   where profile_id = v_uid and item_id = 'racao-peixe' for update;
  if v_qtd is null or v_qtd < 1 then
    return jsonb_build_object('ok', false, 'erro', 'sem_racao');
  end if;
  v_tempo := case v_lote.especie
    when 'tilapia' then 24
    when 'tambaqui' then 48
    when 'pirarucu' then 96
    else null end;
  if v_tempo is null then
    return jsonb_build_object('ok', false, 'erro', 'nao_encontrado');
  end if;
  v_bonus := v_tempo * 0.2;
  update inventory set quantidade = quantidade - 1
   where profile_id = v_uid and item_id = 'racao-peixe';
  update peixes_lotes
     set bonus_horas = bonus_horas + v_bonus,
         ultima_racao_em = now()
   where id = v_lote.id;
  return jsonb_build_object('ok', true, 'bonus_horas', v_bonus);
end;
$$;

-- Pescar um lote adulto: credita quantidade × preço de venda em G$
create or replace function public.pescar_lote(p_lote_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_lote peixes_lotes%rowtype;
  v_tempo numeric;
  v_preco bigint;
  v_decorrido numeric;
  v_ganho bigint;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  select * into v_lote from peixes_lotes
   where id = p_lote_id and owner_id = v_uid for update;
  if v_lote.id is null then
    return jsonb_build_object('ok', false, 'erro', 'nao_encontrado');
  end if;
  v_tempo := case v_lote.especie
    when 'tilapia' then 24
    when 'tambaqui' then 48
    when 'pirarucu' then 96
    else null end;
  v_preco := case v_lote.especie
    when 'tilapia' then 40
    when 'tambaqui' then 120
    when 'pirarucu' then 400
    else null end;
  if v_tempo is null or v_preco is null then
    return jsonb_build_object('ok', false, 'erro', 'nao_encontrado');
  end if;
  v_decorrido := extract(epoch from (now() - v_lote.iniciado_em)) / 3600.0
                 + v_lote.bonus_horas;
  if v_decorrido < v_tempo then
    return jsonb_build_object('ok', false, 'erro', 'nao_adulto');
  end if;
  v_ganho := v_preco * v_lote.quantidade;
  update profiles set saldo_g = saldo_g + v_ganho, updated_at = now() where id = v_uid;
  delete from peixes_lotes where id = v_lote.id;
  return jsonb_build_object('ok', true, 'ganho_g', v_ganho);
end;
$$;

-- Produzir ração de peixe com o milho da fazenda (3 🌽 → 1 🐟)
create or replace function public.produzir_racao_peixe()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_qtd int;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  select quantidade into v_qtd from inventory
   where profile_id = v_uid and item_id = 'milho' for update;
  if v_qtd is null or v_qtd < 3 then
    return jsonb_build_object('ok', false, 'erro', 'sem_milho');
  end if;
  update inventory set quantidade = quantidade - 3
   where profile_id = v_uid and item_id = 'milho';
  insert into inventory (profile_id, item_id, quantidade)
  values (v_uid, 'racao-peixe', 1)
  on conflict (profile_id, item_id)
  do update set quantidade = inventory.quantidade + 1;
  return jsonb_build_object('ok', true);
end;
$$;

-- Presente de boas-vindas da Fazendinha (idempotente):
-- 10 alevinos de tilápia no tanque + 5 rações de peixe no inventário
create or replace function public.presente_fazenda()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  if exists (select 1 from fazenda_presente where owner_id = v_uid) then
    return jsonb_build_object('ok', false, 'erro', 'ja_recebeu');
  end if;
  insert into fazenda_presente (owner_id) values (v_uid);
  insert into peixes_lotes (owner_id, especie, quantidade)
  values (v_uid, 'tilapia', 10);
  insert into inventory (profile_id, item_id, quantidade)
  values (v_uid, 'racao-peixe', 5)
  on conflict (profile_id, item_id)
  do update set quantidade = inventory.quantidade + 5;
  return jsonb_build_object('ok', true);
exception
  when unique_violation then
    return jsonb_build_object('ok', false, 'erro', 'ja_recebeu');
end;
$$;

-- Regar a fazenda de OUTRO haras (social, estilo Colheita Feliz):
-- 1x por visitante/dono/dia (America/Campo_Grande). Os plantios do dono
-- ganham -30 min e o visitante recebe +G$ 5 por ajudar.
create or replace function public.ajudar_fazenda(p_dono_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_dia date := (now() at time zone 'America/Campo_Grande')::date;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'erro', 'sem_login');
  end if;
  if p_dono_id is null or p_dono_id = v_uid then
    return jsonb_build_object('ok', false, 'erro', 'propria_fazenda');
  end if;
  if exists (select 1 from fazenda_ajudas
              where visitante_id = v_uid and dono_id = p_dono_id and dia = v_dia) then
    return jsonb_build_object('ok', false, 'erro', 'ja_ajudou');
  end if;
  insert into fazenda_ajudas (visitante_id, dono_id, dia) values (v_uid, p_dono_id, v_dia);
  update plantios set plantado_em = plantado_em - interval '30 minutes'
   where owner_id = p_dono_id;
  update profiles set saldo_g = saldo_g + 5, updated_at = now() where id = v_uid;
  return jsonb_build_object('ok', true, 'bonus_g', 5);
exception
  when unique_violation then
    return jsonb_build_object('ok', false, 'erro', 'ja_ajudou');
end;
$$;

-- Permissões de execução das RPCs da Fazendinha (usuário logado)
grant execute on function public.plantar(int, text) to authenticated;
grant execute on function public.colher_plantio(uuid) to authenticated;
grant execute on function public.vender_producao(text, int) to authenticated;
grant execute on function public.usar_item(text, uuid) to authenticated;
grant execute on function public.comprar_alevinos(text, int) to authenticated;
grant execute on function public.alimentar_peixes(uuid) to authenticated;
grant execute on function public.pescar_lote(uuid) to authenticated;
grant execute on function public.produzir_racao_peixe() to authenticated;
grant execute on function public.presente_fazenda() to authenticated;
grant execute on function public.ajudar_fazenda(uuid) to authenticated;
