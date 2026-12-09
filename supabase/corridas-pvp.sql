-- PURO SANGUE — Corridas contra jogadores reais (PvP fantasma) (2026-12-09)
-- correr_corrida v2: os 5 rivais são, primeiro, cavalos REAIS de outros
-- jogadores (correm pela mesma fórmula de atributos, sem o dono precisar
-- estar online); o que faltar é completado com rivais da Liga.
-- Prêmios/valorização: só para quem correu (o cavalo fantasma não ganha
-- nem perde nada) — molde assíncrono do gênero.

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

  -- Força base: velocidade pesa mais, depois resistência e arranque
  v_base := (v_horse.velocidade * 0.4 + v_horse.resistencia * 0.3 + v_horse.arranque * 0.3);
  v_score := v_base * (0.85 + random() * 0.30);

  -- 1) Rivais REAIS: cavalos de outros jogadores, pela mesma fórmula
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
    update horses
       set wins = wins + 1,
           valor_mercado_g = valor_mercado_g + v_ganho
     where id = v_horse.id
     returning * into v_horse;
  end if;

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
    'rivais', coalesce(v_rivais, '[]'::jsonb)
  );
end;
$$;

grant execute on function public.correr_corrida(uuid) to authenticated;
