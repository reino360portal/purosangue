-- PURO SANGUE — Energia e Fadiga (Fase 1, 2026-12-09)
-- * horses.energia: energia guardada (0..100) + energia_em (quando foi
--   gravada). A energia EFETIVA regenera +10 por hora decorrida:
--     efetiva = min(100, energia + floor(horas desde energia_em) * 10)
-- * Correr (corrida normal ou GP) exige energia efetiva >= 30 e gasta 30.
--   O score do cavalo é multiplicado por 0.8 + 0.2 * (efetiva/100):
--   cavalo descansado rende 100%, cavalo no limite rende ~86%.
-- * Itens ganham função: ração +30, suplemento +60 (via RPC usar_item).
-- Aplicar no SQL Editor do projeto purosangue (ref vznlyufeyxyqevgyxlaj).

alter table public.horses
  add column if not exists energia int not null default 100;
alter table public.horses
  add column if not exists energia_em timestamptz not null default now();

-- Energia efetiva de um cavalo (regeneração preguiçosa, sem cron)
create or replace function public.energia_efetiva_h(h public.horses)
returns int
language sql
stable
set search_path = public
as $$
  select least(100, h.energia
    + (floor(extract(epoch from (now() - h.energia_em)) / 3600)::int * 10))::int;
$$;

-- ---------------------------------------------------------------------
-- correr_corrida v3: PvP fantasma + energia/fadiga
-- ---------------------------------------------------------------------
create or replace function public.correr_corrida(p_horse_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_horse horses%rowtype;
  v_base numeric;
  v_score numeric;
  v_energia int;
  v_fator numeric;
  v_pos int := 1;
  v_premio bigint;
  v_ganho bigint := 0;
  v_rivais jsonb := '[]'::jsonb;
  v_nomes text[] := array[
    'Relâmpago Cinza','Duque Vermelho','Estrela do Norte','Furacão Negro',
    'Cometa Dourado','Sultão do Vale','Princesa do Sul',
    'Barão Negro','Vento Selvagem','Águia Dourada','Mistral',
    'Campeão do Oeste','Lua Cheia','Imperador Cinza','Zéfiro'];
  v_usados int[] := '{}';
  v_i int;
  v_idx int;
  v_rbase numeric;
  v_rscore numeric;
  v_rival record;
  v_count int := 0;
begin
  if v_uid is null then raise exception 'Faça login para correr.'; end if;
  select * into v_horse from horses where id = p_horse_id and owner_id = v_uid;
  if v_horse.id is null then raise exception 'Cavalo não encontrado.'; end if;

  -- Energia: precisa de pelo menos 30 para entrar na pista
  v_energia := public.energia_efetiva_h(v_horse);
  if v_energia < 30 then
    raise exception 'energia_insuficiente: % está cansado (energia %/100, mínimo 30). Deixe-o descansar ou use ração/suplemento.', v_horse.nome, v_energia;
  end if;
  v_fator := 0.8 + 0.2 * (v_energia / 100.0);

  -- Força base: velocidade pesa mais, depois resistência e arranque
  v_base := (v_horse.velocidade * 0.4 + v_horse.resistencia * 0.3 + v_horse.arranque * 0.3);
  v_score := v_base * (0.85 + random() * 0.30) * v_fator;

  -- 1) Rivais REAIS: cavalos de outros jogadores, pela mesma fórmula
  --    (fantasmas não gastam nem ganham energia)
  for v_rival in
    select h.nome as nome, p.haras_nome as haras,
           (h.velocidade * 0.4 + h.resistencia * 0.3 + h.arranque * 0.3) as base
      from horses h
      join profiles p on p.id = h.owner_id
     where h.owner_id <> v_uid
     order by random()
     limit 5
  loop
    v_rscore := v_rival.base * (0.85 + random() * 0.30);
    if v_rscore > v_score then v_pos := v_pos + 1; end if;
    v_rivais := v_rivais || jsonb_build_object(
      'nome', v_rival.nome, 'haras', v_rival.haras, 'real', true,
      'score', round(v_rscore, 2));
    v_count := v_count + 1;
  end loop;

  -- 2) Completa com rivais da LIGA (força 55..95)
  for v_i in 1..(5 - v_count) loop
    v_rbase := 55 + random() * 40;
    v_rscore := v_rbase * (0.85 + random() * 0.30);
    if v_rscore > v_score then v_pos := v_pos + 1; end if;
    loop
      v_idx := floor(random() * array_length(v_nomes, 1)) + 1;
      exit when not (v_usados @> array[v_idx]);
    end loop;
    v_usados := v_usados || v_idx;
    v_rivais := v_rivais || jsonb_build_object(
      'nome', v_nomes[v_idx], 'haras', 'Liga Puro Sangue', 'real', false,
      'score', round(v_rscore, 2));
  end loop;

  -- Rivais ordenados do mais forte ao mais fraco
  select jsonb_agg(x order by (x ->> 'score')::numeric desc)
    into v_rivais
    from jsonb_array_elements(v_rivais) as x;

  -- Prêmios em G$ (só pódio)
  v_premio := case v_pos when 1 then 800 when 2 then 300 when 3 then 150 else 0 end;

  if v_pos = 1 then
    v_ganho := 600 + round((v_horse.velocidade + v_horse.resistencia + v_horse.arranque) * 4);
  end if;

  -- Grava resultado da corrida + gasto de energia (sempre)
  update horses
     set wins = wins + (case when v_pos = 1 then 1 else 0 end),
         valor_mercado_g = valor_mercado_g + v_ganho,
         energia = v_energia - 30,
         energia_em = now()
   where id = v_horse.id
   returning * into v_horse;

  if v_premio > 0 then
    update profiles set saldo_g = saldo_g + v_premio, updated_at = now()
     where id = v_uid;
  end if;

  insert into race_results (horse_id, owner_id, posicao, premio_g, ganho_valor_g)
  values (v_horse.id, v_uid, v_pos, v_premio, v_ganho);

  return jsonb_build_object(
    'posicao', v_pos,
    'premio_g', v_premio,
    'ganho_valor_g', v_ganho,
    'wins', v_horse.wins,
    'valor_mercado_g', v_horse.valor_mercado_g,
    'energia', v_horse.energia,
    'rivais', coalesce(v_rivais, '[]'::jsonb)
  );
end;
$$;

-- ---------------------------------------------------------------------
-- Grande Prêmio: inscrição exige energia; execução aplica fator + gasto
-- ---------------------------------------------------------------------
create or replace function public.inscrever_gp(p_horse_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_domingo date;
  v_horse horses%rowtype;
  v_energia int;
begin
  if v_uid is null then raise exception 'Faça login para se inscrever.'; end if;
  select * into v_horse from horses where id = p_horse_id and owner_id = v_uid;
  if v_horse.id is null then raise exception 'Este cavalo não é seu.'; end if;
  v_energia := public.energia_efetiva_h(v_horse);
  if v_energia < 30 then
    raise exception 'energia_insuficiente: % está cansado (energia %/100, mínimo 30) para o Grande Prêmio.', v_horse.nome, v_energia;
  end if;
  v_domingo := public.gp_proximo_domingo();
  insert into gp_inscricoes (domingo, profile_id, horse_id)
  values (v_domingo, v_uid, p_horse_id);
  return jsonb_build_object('ok', true, 'domingo', v_domingo);
exception
  when unique_violation then
    raise exception 'Você já inscreveu um cavalo neste Grande Prêmio.';
end;
$$;

create or replace function public.executar_gp_se_devido()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_hoje date := (now() at time zone 'America/Campo_Grande')::date;
  v_hora time := (now() at time zone 'America/Campo_Grande')::time;
  v_dow int := extract(dow from (now() at time zone 'America/Campo_Grande')::date)::int;
  v_domingo date;
  v_total int := 0;
  v_rec record;
  v_pos int := 0;
  v_premio bigint;
  v_ganho bigint;
begin
  perform pg_advisory_xact_lock(hashtext('grande-premio'));
  v_domingo := v_hoje - v_dow; -- domingo mais recente
  if v_dow = 0 and v_hora < time '19:00' then
    v_domingo := v_domingo - 7; -- ainda não chegou o deste domingo
  end if;
  if exists (select 1 from gp_corridas where domingo = v_domingo) then
    return jsonb_build_object('executou', false, 'motivo', 'ja_executado', 'domingo', v_domingo);
  end if;
  select count(*) into v_total from gp_inscricoes where domingo = v_domingo;
  if v_total = 0 then
    return jsonb_build_object('executou', false, 'motivo', 'sem_inscritos', 'domingo', v_domingo);
  end if;

  -- Score com fator de energia de cada cavalo (descansado rende mais)
  for v_rec in
    select i.horse_id, i.profile_id as owner_id, h.nome,
           public.energia_efetiva_h(h) as energia_ef,
           h.velocidade, h.resistencia, h.arranque
      from gp_inscricoes i
      join horses h on h.id = i.horse_id
     where i.domingo = v_domingo
     order by ((h.velocidade * 0.4 + h.resistencia * 0.3 + h.arranque * 0.3)
               * (0.85 + random() * 0.30)
               * (0.8 + 0.2 * (public.energia_efetiva_h(h) / 100.0))) desc
  loop
    v_pos := v_pos + 1;
    v_premio := case v_pos when 1 then 5000 when 2 then 2000 when 3 then 1000 else 0 end;
    insert into gp_resultados (domingo, horse_id, owner_id, posicao, premio_g)
    values (v_domingo, v_rec.horse_id, v_rec.owner_id, v_pos, v_premio);
    if v_premio > 0 then
      update profiles set saldo_g = saldo_g + v_premio, updated_at = now()
       where id = v_rec.owner_id;
    end if;
    if v_pos = 1 then
      v_ganho := 1500 + round((v_rec.velocidade + v_rec.resistencia + v_rec.arranque) * 6);
      update horses
         set wins = wins + 1, valor_mercado_g = valor_mercado_g + v_ganho
       where id = v_rec.horse_id;
    end if;
    -- Correr o GP também cansa: -30 de energia (mínimo 0)
    update horses
       set energia = greatest(0, v_rec.energia_ef - 30),
           energia_em = now()
     where id = v_rec.horse_id;
  end loop;

  insert into gp_corridas (domingo, total_inscritos) values (v_domingo, v_total);
  return jsonb_build_object('executou', true, 'domingo', v_domingo, 'inscritos', v_total);
end;
$$;

-- ---------------------------------------------------------------------
-- usar_item: ração/suplemento viram energia do cavalo
-- Aceita os slugs do catálogo ('racao-premium', 'suplemento-performance')
-- e os apelidos curtos ('racao', 'suplemento').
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

grant execute on function public.energia_efetiva_h(public.horses) to anon, authenticated;
grant execute on function public.usar_item(text, uuid) to authenticated;
-- correr_corrida / inscrever_gp / executar_gp_se_devido já têm grants.
