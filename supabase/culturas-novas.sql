-- ============================================================
-- CULTURAS NOVAS: capim e trigo (a pedido do Waldir, 2026-12-10)
--   capim 3h · semente 15 · colhe 8 · vende 6/un · +12⚡
--   trigo 6h · semente 40 · colhe 6 · vende 15/un · +18⚡
-- Recria plantar/colher/vender/usar_item com os ramos novos.
-- ============================================================

insert into public.items (id, nome, descricao, preco_g, tipo) values
  ('capim', 'Capim', 'Colhido na Fazendinha. Restaura +12 de energia do cavalo. Consumível.', 8, 'consumivel'),
  ('trigo', 'Trigo', 'Colhido na Fazendinha. Restaura +18 de energia do cavalo. Consumível.', 18, 'consumivel')
on conflict (id) do nothing;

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
    when 'capim' then 15
    when 'trigo' then 40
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
    when 'capim' then 3
    when 'trigo' then 6
    when 'aveia' then 8
    when 'alfafa' then 12
    else null end;
  v_qtd := case v_plantio.cultura
    when 'cenoura' then 6
    when 'milho' then 6
    when 'capim' then 8
    when 'trigo' then 6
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
    when 'capim' then 12
    when 'trigo' then 18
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
