-- ---------------------------------------------------------------------
-- PURO SANGUE — Corridas (aplicar no SQL Editor do projeto purosangue)
-- * correr_corrida: simula a corrida no BANCO (security definer).
--   O navegador só pede a corrida; posição, prêmio em G$, vitória e
--   valorização são decididos aqui dentro — ninguém adultera pelo cliente.
-- * ranking_temporada: classificação pública da temporada (Cavalo de Ouro).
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
  v_pos int := 1;
  v_premio bigint;
  v_ganho bigint := 0;
  v_rivais jsonb := '[]'::jsonb;
  v_nomes text[] := array[
    'Relâmpago Cinza','Duque Vermelho','Estrela do Norte','Furacão Negro',
    'Cometa Dourado','Sultão do Vale','Trovão Azul','Princesa do Sul',
    'Barão Negro','Vento Selvagem','Águia Dourada','Mistral',
    'Campeão do Oeste','Lua Cheia','Imperador Cinza','Zéfiro'];
  v_usados int[] := '{}';
  v_i int;
  v_idx int;
  v_rbase numeric;
  v_rscore numeric;
begin
  if v_uid is null then raise exception 'Faça login para correr.'; end if;
  select * into v_horse from horses where id = p_horse_id and owner_id = v_uid;
  if v_horse.id is null then raise exception 'Cavalo não encontrado.'; end if;

  -- Força base: velocidade pesa mais, depois resistência e arranque
  v_base := (v_horse.velocidade * 0.4 + v_horse.resistencia * 0.3 + v_horse.arranque * 0.3);
  v_score := v_base * (0.85 + random() * 0.30);

  -- 5 rivais da LIGA (força 55..95, independente do jogador):
  -- cavalo forte vence mais, cavalo fraco sofre — atributo importa!
  for v_i in 1..5 loop
    v_rbase := 55 + random() * 40;
    v_rscore := v_rbase * (0.85 + random() * 0.30);
    if v_rscore > v_score then v_pos := v_pos + 1; end if;
    loop
      v_idx := floor(random() * array_length(v_nomes, 1)) + 1;
      exit when not (v_usados @> array[v_idx]);
    end loop;
    v_usados := v_usados || v_idx;
    v_rivais := v_rivais || jsonb_build_object('nome', v_nomes[v_idx], 'score', round(v_rscore, 2));
  end loop;
  -- Rivais ordenados do mais forte ao mais fraco (a página distribui as posições restantes)
  select jsonb_agg(x order by (x ->> 'score')::numeric desc)
    into v_rivais
    from jsonb_array_elements(v_rivais) as x;

  -- Prêmios em G$ (só pódio)
  v_premio := case v_pos when 1 then 800 when 2 then 300 when 3 then 150 else 0 end;

  if v_pos = 1 then
    -- Vitória: valorização de mercado na mesma ordem de grandeza do bônus por raça da lib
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

create or replace function public.ranking_temporada()
returns table (horse_nome text, haras_nome text, breed text, wins int, valor_mercado_g bigint)
language sql
security definer
set search_path = public
as $$
  select h.nome, p.haras_nome, h.breed, h.wins, h.valor_mercado_g
    from horses h
    join profiles p on p.id = h.owner_id
   order by h.wins desc, h.valor_mercado_g desc
   limit 10;
$$;

grant execute on function public.correr_corrida(uuid) to authenticated;
grant execute on function public.ranking_temporada() to anon, authenticated;
