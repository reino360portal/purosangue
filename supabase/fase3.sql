-- PURO SANGUE — Fase 3 (2026-12-09): Cobertura / Criação de potros
-- Inspirado no Horse's Empire (cobertura e carreira do cavalo).
--
-- * Genealogia real: horses ganham pai_id/mae_id (FK para horses) e a
--   égua ganha ultima_cobertura (cooldown de 7 dias entre coberturas).
-- * IDADE EFETIVA = idade_meses + meses completos desde created_at
--   (função idade_efetiva_meses). É ela que vale nas regras: cobertura
--   exige pai e mãe com >= 24 meses efetivos; potro nascido no jogo
--   (pai_id preenchido) só estreia nas corridas aos 12 meses efetivos.
-- * cruzar_cavalos(p_pai_id, p_mae_id, p_nome): custo G$ 2.000, mãe com
--   energia efetiva >= 50 (gasta 30) e fora do cooldown. O potro herda
--   a genética: stats = média dos pais ± variação, raça/cor herdadas.
-- * correr_corrida (AS DUAS assinaturas: uuid e uuid+int) ganha só a
--   guarda do potro — todo o resto do comportamento é idêntico ao de
--   energia.sql (v3) e fase2.sql (v4).
--
-- Aplicar no SQL Editor do projeto purosangue (ref vznlyufeyxyqevgyxlaj),
-- DEPOIS de energia.sql e fase2.sql.

-- ---------------------------------------------------------------------
-- Genealogia + cooldown da égua
-- ---------------------------------------------------------------------
alter table public.horses
  add column if not exists pai_id uuid references public.horses (id);
alter table public.horses
  add column if not exists mae_id uuid references public.horses (id);
alter table public.horses
  add column if not exists ultima_cobertura date;
create index if not exists horses_pai_idx on horses (pai_id);
create index if not exists horses_mae_idx on horses (mae_id);

-- ---------------------------------------------------------------------
-- Idade efetiva em meses: idade registrada + meses completos vividos
-- desde o cadastro/nascimento (created_at). Espelho client:
-- lib/cobertura.ts (idadeEfetivaMeses).
-- ---------------------------------------------------------------------
create or replace function public.idade_efetiva_meses(h public.horses)
returns int
language sql
stable
set search_path = public
as $$
  select h.idade_meses
       + (extract(year from age(now(), h.created_at))::int * 12)
       + extract(month from age(now(), h.created_at))::int;
$$;

-- ---------------------------------------------------------------------
-- cruzar_cavalos: cobertura de um garanhão com uma égua do MESMO haras
-- Custo: G$ 2.000. A mãe precisa de energia efetiva >= 50 (gasta 30) e
-- de 7 dias de descanso desde a última cobertura.
-- ---------------------------------------------------------------------
create or replace function public.cruzar_cavalos(
  p_pai_id uuid,
  p_mae_id uuid,
  p_nome text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_pai horses%rowtype;
  v_mae horses%rowtype;
  v_nome text := trim(coalesce(p_nome, ''));
  v_custo constant bigint := 2000;
  v_saldo bigint;
  v_hoje date := (now() at time zone 'America/Campo_Grande')::date;
  v_idade_pai int;
  v_idade_mae int;
  v_energia_mae int;
  v_dias_cobertura int;
  v_sexo text;
  v_breed text;
  v_pelagem text;
  v_vel int;
  v_res int;
  v_arr int;
  v_temp int;
  v_indice int;
  v_valor bigint;
  v_potro horses%rowtype;
begin
  if v_uid is null then raise exception 'Faça login para cruzar.'; end if;

  -- Nome do potro: obrigatório, 2 a 40 caracteres (já sem espaços extras)
  if length(v_nome) < 2 or length(v_nome) > 40 then
    raise exception 'nome_invalido: o nome do potro deve ter de 2 a 40 caracteres.';
  end if;
  if p_pai_id = p_mae_id then
    raise exception 'sexo_invalido: o pai e a mãe precisam ser cavalos diferentes.';
  end if;

  select * into v_pai from horses where id = p_pai_id;
  select * into v_mae from horses where id = p_mae_id;
  if v_pai.id is null or v_pai.owner_id <> v_uid
     or v_mae.id is null or v_mae.owner_id <> v_uid then
    raise exception 'cavalo_alheio: os dois cavalos precisam ser do seu haras.';
  end if;

  if v_pai.sexo <> 'M' or v_mae.sexo <> 'F' then
    raise exception 'sexo_invalido: o primeiro cavalo deve ser um garanhão (M) e o segundo uma égua (F).';
  end if;

  -- Ambos adultos: 24 meses efetivos ou mais
  v_idade_pai := public.idade_efetiva_meses(v_pai);
  v_idade_mae := public.idade_efetiva_meses(v_mae);
  if v_idade_pai < 24 or v_idade_mae < 24 then
    raise exception 'potro_jovem: pai e mãe precisam ter pelo menos 24 meses (pai: % meses, mãe: % meses).',
      v_idade_pai, v_idade_mae;
  end if;

  -- A égua precisa estar descansada para cobrir
  v_energia_mae := public.energia_efetiva_h(v_mae);
  if v_energia_mae < 50 then
    raise exception 'energia_insuficiente: % está cansada (energia %/100, mínimo 50) para a cobertura. Deixe-a descansar ou use ração/suplemento.',
      v_mae.nome, v_energia_mae;
  end if;

  -- Cooldown de 7 dias entre coberturas da mesma égua
  if v_mae.ultima_cobertura is not null then
    v_dias_cobertura := v_hoje - v_mae.ultima_cobertura;
    if v_dias_cobertura < 7 then
      raise exception 'cooldown: % cobriu há % dias — são 7 dias entre coberturas (faltam % dias).',
        v_mae.nome, v_dias_cobertura, 7 - v_dias_cobertura;
    end if;
  end if;

  -- Custo da cobertura em G$ (trava a linha do perfil)
  select saldo_g into v_saldo from profiles where id = v_uid for update;
  if v_saldo is null or v_saldo < v_custo then
    raise exception 'saldo_insuficiente: a cobertura custa G$ 2.000, mas seu saldo é G$ %.',
      coalesce(v_saldo, 0);
  end if;

  -- Genética do potro
  v_sexo := case when random() < 0.5 then 'M' else 'F' end;
  v_breed := case
    when v_pai.breed = v_mae.breed then v_pai.breed
    when random() < 0.5 then v_pai.breed
    else v_mae.breed
  end;
  v_pelagem := case when random() < 0.5
                    then v_pai.pelagem else v_mae.pelagem end;
  -- Stats: média dos pais ± 8 (mín. 40, máx. 97)
  v_vel := least(97, greatest(40,
    round((v_pai.velocidade + v_mae.velocidade) / 2.0)
    + floor(random() * 17)::int - 8))::int;
  v_res := least(97, greatest(40,
    round((v_pai.resistencia + v_mae.resistencia) / 2.0)
    + floor(random() * 17)::int - 8))::int;
  v_arr := least(97, greatest(40,
    round((v_pai.arranque + v_mae.arranque) / 2.0)
    + floor(random() * 17)::int - 8))::int;
  -- Temperamento: média dos pais ± 10 (mín. 30, máx. 95)
  v_temp := least(95, greatest(30,
    round((v_pai.temperamento + v_mae.temperamento) / 2.0)
    + floor(random() * 21)::int - 10))::int;
  v_indice := round((v_vel + v_res + v_arr) / 3.0)::int;
  v_valor := 3000 + 100 * v_indice;

  -- Efeitos: debita o custo e registra a cobertura na égua
  update profiles
     set saldo_g = saldo_g - v_custo, updated_at = now()
   where id = v_uid;
  update horses
     set energia = v_energia_mae - 30,
         energia_em = now(),
         ultima_cobertura = v_hoje
   where id = v_mae.id;

  -- Nasce o potro
  insert into horses (owner_id, nome, breed, sire_name, dam_name,
    idade_meses, sexo, pelagem, velocidade, resistencia, arranque,
    temperamento, wins, valor_mercado_g, energia, energia_em,
    pai_id, mae_id, origem)
  values (v_uid, v_nome, v_breed, v_pai.nome, v_mae.nome,
    0, v_sexo, v_pelagem, v_vel, v_res, v_arr,
    v_temp, 0, v_valor, 100, now(),
    v_pai.id, v_mae.id, 'Cobertura — nascido no haras')
  returning * into v_potro;

  return jsonb_build_object(
    'ok', true,
    'custo_g', v_custo,
    'saldo_g', v_saldo - v_custo,
    'potro', jsonb_build_object(
      'id', v_potro.id,
      'nome', v_potro.nome,
      'sexo', v_potro.sexo,
      'breed', v_potro.breed,
      'pelagem', v_potro.pelagem,
      'velocidade', v_potro.velocidade,
      'resistencia', v_potro.resistencia,
      'arranque', v_potro.arranque,
      'temperamento', v_potro.temperamento,
      'indice', v_indice,
      'valor_mercado_g', v_potro.valor_mercado_g,
      'pai_id', v_potro.pai_id,
      'mae_id', v_potro.mae_id
    )
  );
end;
$$;

-- ---------------------------------------------------------------------
-- correr_corrida v3 (assinatura uuid, de energia.sql) + guarda do potro:
-- potro NASCIDO NO JOGO (pai_id preenchido) só estreia aos 12 meses
-- efetivos. Todo o resto do corpo é idêntico ao de energia.sql.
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
  v_idade int;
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

  -- Fase 3: potro nascido no jogo só estreia aos 12 meses efetivos
  if v_horse.pai_id is not null then
    v_idade := public.idade_efetiva_meses(v_horse);
    if v_idade < 12 then
      raise exception 'potro_jovem: % ainda é um potro de % meses — faltam % meses para a estreia (aos 12 meses).', v_horse.nome, v_idade, 12 - v_idade;
    end if;
  end if;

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
-- correr_corrida v4 (assinatura uuid+int, de fase2.sql) + guarda do
-- potro. Todo o resto do corpo é idêntico ao de fase2.sql.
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
  v_idade int;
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

  -- Fase 3: potro nascido no jogo só estreia aos 12 meses efetivos
  if v_horse.pai_id is not null then
    v_idade := public.idade_efetiva_meses(v_horse);
    if v_idade < 12 then
      raise exception 'potro_jovem: % ainda é um potro de % meses — faltam % meses para a estreia (aos 12 meses).', v_horse.nome, v_idade, 12 - v_idade;
    end if;
  end if;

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

grant execute on function public.idade_efetiva_meses(public.horses) to anon, authenticated;
grant execute on function public.cruzar_cavalos(uuid, uuid, text) to authenticated;
-- correr_corrida (as duas assinaturas) já têm grants de energia.sql/fase2.sql.
