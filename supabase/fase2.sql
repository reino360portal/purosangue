-- PURO SANGUE — Fase 2 (2026-12-09): Classes, Distâncias e Treino
-- Inspirado no Horse's Empire (classes D→A, provas por distância, treino).
--
-- * ÍNDICE do cavalo = round((velocidade + resistencia + arranque) / 3).
--   Classes: D < 70 · C 70–79 · B 80–89 · A >= 90.
-- * correr_corrida ganha uma NOVA assinatura com distância
--   (p_horse_id uuid, p_distancia int default 1400). A assinatura de 1
--   argumento (v3, de energia.sql) CONTINUA existindo — não é removida.
--   Os pesos do score mudam com a distância:
--     1000m (tiro curto): arranque 0.5 / velocidade 0.3 / resistência 0.2
--     1400m (clássica):   velocidade 0.4 / resistência 0.3 / arranque 0.3
--     2000m (fundo):      resistência 0.5 / velocidade 0.3 / arranque 0.2
--   Rivais reais preferem cavalos da MESMA classe; a Liga (NPC) sorteia
--   a força dentro da faixa da classe. Prêmios maiores nas classes altas.
--   Energia: mesmas regras da v3 (exige >= 30, fator 0.8+0.2*efetiva/100,
--   gasta 30).
-- * TREINO: até 3 treinos/dia por cavalo (dia em America/Campo_Grande),
--   cada um +1 num atributo (teto 99) ao custo de 20 de energia efetiva.
--
-- Aplicar no SQL Editor do projeto purosangue (ref vznlyufeyxyqevgyxlaj),
-- DEPOIS de energia.sql.

-- ---------------------------------------------------------------------
-- Treino: controle diário por cavalo
-- ---------------------------------------------------------------------
alter table public.horses
  add column if not exists treinos_dia date;
alter table public.horses
  add column if not exists treinos_count int not null default 0;

-- ---------------------------------------------------------------------
-- Classe do cavalo pelo índice (espelho client: lib/classes.ts)
-- ---------------------------------------------------------------------
create or replace function public.classe_cavalo(h public.horses)
returns text
language sql
stable
set search_path = public
as $$
  select case
    when round((h.velocidade + h.resistencia + h.arranque) / 3.0) >= 90 then 'A'
    when round((h.velocidade + h.resistencia + h.arranque) / 3.0) >= 80 then 'B'
    when round((h.velocidade + h.resistencia + h.arranque) / 3.0) >= 70 then 'C'
    else 'D'
  end;
$$;

-- ---------------------------------------------------------------------
-- correr_corrida v4: classes + distâncias (nova assinatura; a v3 fica)
-- ---------------------------------------------------------------------
create or replace function public.correr_corrida(p_horse_id uuid, p_distancia int default 1400)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_horse horses%rowtype;
  v_distancia int := case
    when p_distancia in (1000, 1400, 2000) then p_distancia else 1400 end;
  v_classe text;
  v_wvel numeric;
  v_wres numeric;
  v_warr numeric;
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
  v_npc_min numeric;
  v_npc_max numeric;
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

  v_classe := public.classe_cavalo(v_horse);

  -- Pesos por distância: tiro curto é arranque, fundo é resistência
  case v_distancia
    when 1000 then v_warr := 0.5; v_wvel := 0.3; v_wres := 0.2;
    when 2000 then v_wres := 0.5; v_wvel := 0.3; v_warr := 0.2;
    else           v_wvel := 0.4; v_wres := 0.3; v_warr := 0.3;
  end case;

  v_base := v_horse.velocidade * v_wvel
          + v_horse.resistencia * v_wres
          + v_horse.arranque * v_warr;
  v_score := v_base * (0.85 + random() * 0.30) * v_fator;

  -- 1) Rivais REAIS: cavalos de outros jogadores, preferindo a MESMA
  --    classe do jogador (fantasmas não gastam nem ganham energia)
  for v_rival in
    select h.nome as nome, p.haras_nome as haras,
           (h.velocidade * v_wvel + h.resistencia * v_wres
            + h.arranque * v_warr) as base
      from horses h
      join profiles p on p.id = h.owner_id
     where h.owner_id <> v_uid
     order by (case when public.classe_cavalo(h) = v_classe then 0 else 1 end),
              random()
     limit 5
  loop
    v_rscore := v_rival.base * (0.85 + random() * 0.30);
    if v_rscore > v_score then v_pos := v_pos + 1; end if;
    v_rivais := v_rivais || jsonb_build_object(
      'nome', v_rival.nome, 'haras', v_rival.haras, 'real', true,
      'score', round(v_rscore, 2));
    v_count := v_count + 1;
  end loop;

  -- 2) Completa com rivais da LIGA, com força na faixa da classe
  case v_classe
    when 'D' then v_npc_min := 55; v_npc_max := 70;
    when 'C' then v_npc_min := 68; v_npc_max := 80;
    when 'B' then v_npc_min := 78; v_npc_max := 90;
    else          v_npc_min := 88; v_npc_max := 98;
  end case;

  for v_i in 1..(5 - v_count) loop
    v_rbase := v_npc_min + random() * (v_npc_max - v_npc_min);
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

  -- Prêmios em G$ por classe (só pódio)
  v_premio := case v_classe
    when 'D' then case v_pos when 1 then 800  when 2 then 300 when 3 then 150 else 0 end
    when 'C' then case v_pos when 1 then 1000 when 2 then 400 when 3 then 200 else 0 end
    when 'B' then case v_pos when 1 then 1300 when 2 then 500 when 3 then 250 else 0 end
    else          case v_pos when 1 then 1800 when 2 then 700 when 3 then 350 else 0 end
  end;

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
    'classe', v_classe,
    'distancia', v_distancia,
    'rivais', coalesce(v_rivais, '[]'::jsonb)
  );
end;
$$;

-- ---------------------------------------------------------------------
-- treinar_cavalo: +1 num atributo, máx. 3/dia, custo 20 de energia
-- ---------------------------------------------------------------------
create or replace function public.treinar_cavalo(p_horse_id uuid, p_atributo text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_horse horses%rowtype;
  v_energia int;
  v_hoje date := (now() at time zone 'America/Campo_Grande')::date;
  v_count int;
  v_atual int;
  v_novo int;
begin
  if v_uid is null then raise exception 'Faça login para treinar.'; end if;
  if p_atributo not in ('velocidade', 'resistencia', 'arranque') then
    raise exception 'atributo_invalido: o atributo deve ser velocidade, resistencia ou arranque.';
  end if;
  select * into v_horse from horses where id = p_horse_id and owner_id = v_uid;
  if v_horse.id is null then raise exception 'Cavalo não encontrado.'; end if;

  -- Energia: treinar exige pelo menos 20 de energia efetiva
  v_energia := public.energia_efetiva_h(v_horse);
  if v_energia < 20 then
    raise exception 'energia_insuficiente: % está cansado (energia %/100, mínimo 20) para treinar. Deixe-o descansar ou use ração/suplemento.', v_horse.nome, v_energia;
  end if;

  -- Limite de 3 treinos por dia (dia em America/Campo_Grande)
  v_count := case when v_horse.treinos_dia = v_hoje
                  then v_horse.treinos_count else 0 end;
  if v_count >= 3 then
    raise exception 'limite_treino: % já fez os 3 treinos de hoje. Volte amanhã!', v_horse.nome;
  end if;

  v_atual := case p_atributo
    when 'velocidade'  then v_horse.velocidade
    when 'resistencia' then v_horse.resistencia
    else v_horse.arranque
  end;
  if v_atual >= 99 then
    raise exception 'atributo_maximo: % já está no máximo (99) neste atributo.', v_horse.nome;
  end if;
  v_novo := v_atual + 1;

  update horses
     set velocidade  = case when p_atributo = 'velocidade'
                            then v_novo else velocidade end,
         resistencia = case when p_atributo = 'resistencia'
                            then v_novo else resistencia end,
         arranque    = case when p_atributo = 'arranque'
                            then v_novo else arranque end,
         energia = v_energia - 20,
         energia_em = now(),
         treinos_dia = v_hoje,
         treinos_count = v_count + 1
   where id = v_horse.id;

  return jsonb_build_object(
    'ok', true,
    'atributo', p_atributo,
    'novo_valor', v_novo,
    'energia', v_energia - 20,
    'treinos_hoje', v_count + 1
  );
end;
$$;

grant execute on function public.classe_cavalo(public.horses) to anon, authenticated;
grant execute on function public.correr_corrida(uuid, int) to authenticated;
grant execute on function public.treinar_cavalo(uuid, text) to authenticated;
-- A assinatura correr_corrida(uuid) da v3 continua existindo, com seu grant.
