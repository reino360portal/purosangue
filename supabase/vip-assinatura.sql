-- PURO SANGUE — Assinatura VIP turbinada (2026-12-09)
-- 1) profiles ganha vip_nivel ('vip'|'ouro') e mesada_em (último resgate).
-- 2) Tabela assinaturas (recorrência mensal no Asaas).
-- 3) Desconto VIP aplicado DENTRO de comprar_item_g / comprar_cavalo_g.
-- 4) RPC resgatar_mesada(): mesada diária em G$ do assinante.
-- Aplicar no SQL Editor do Supabase (projeto purosangue) e conferir via REST.

alter table public.profiles add column if not exists vip_nivel text;
alter table public.profiles add column if not exists mesada_em timestamptz;

create table if not exists public.assinaturas (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  plano text not null,               -- 'assinatura-vip' | 'assinatura-ouro'
  nivel text not null,               -- 'vip' | 'ouro'
  valor_brl numeric not null,
  asaas_customer_id text,
  asaas_subscription_id text unique,
  status text not null default 'pendente', -- pendente|ativa|inadimplente|cancelada
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.assinaturas enable row level security;

drop policy if exists "assinaturas_select_own" on public.assinaturas;
create policy "assinaturas_select_own" on public.assinaturas
  for select using (profile_id = auth.uid());

grant select on public.assinaturas to authenticated;
grant all on public.assinaturas to service_role;

-- Comprar um item da Loja em G$ (AGORA com desconto VIP: 10% / Ouro 20%)
create or replace function public.comprar_item_g(p_item_id text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_preco bigint;
  v_saldo bigint;
  v_vip_ate timestamptz;
  v_vip_nivel text;
  v_desc int := 0;
begin
  if v_uid is null then raise exception 'Faça login para comprar.'; end if;
  select preco_g into v_preco from items where id = p_item_id;
  if v_preco is null then raise exception 'Item não encontrado.'; end if;
  select saldo_g, vip_ate, vip_nivel into v_saldo, v_vip_ate, v_vip_nivel
    from profiles where id = v_uid for update;
  if v_vip_ate is not null and v_vip_ate > now() then
    v_desc := case when v_vip_nivel = 'ouro' then 20 else 10 end;
    v_preco := v_preco * (100 - v_desc) / 100;
  end if;
  if v_saldo < v_preco then raise exception 'Saldo em G$ insuficiente.'; end if;
  update profiles set saldo_g = saldo_g - v_preco, updated_at = now() where id = v_uid;
  insert into inventory (profile_id, item_id, quantidade) values (v_uid, p_item_id, 1)
    on conflict (profile_id, item_id) do update set quantidade = inventory.quantidade + 1;
end;
$$;

-- Comprar um cavalo do catálogo da Loja em G$ (AGORA com desconto VIP)
create or replace function public.comprar_cavalo_g(p_catalog_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_cat catalog_horses%rowtype;
  v_saldo bigint;
  v_vip_ate timestamptz;
  v_vip_nivel text;
  v_desc int := 0;
  v_preco bigint;
  v_novo uuid;
begin
  if v_uid is null then raise exception 'Faça login para comprar.'; end if;
  select * into v_cat from catalog_horses where id = p_catalog_id and ativo;
  if v_cat.id is null then raise exception 'Cavalo não disponível na Loja.'; end if;
  select saldo_g, vip_ate, vip_nivel into v_saldo, v_vip_ate, v_vip_nivel
    from profiles where id = v_uid for update;
  v_preco := v_cat.preco_g;
  if v_vip_ate is not null and v_vip_ate > now() then
    v_desc := case when v_vip_nivel = 'ouro' then 20 else 10 end;
    v_preco := v_preco * (100 - v_desc) / 100;
  end if;
  if v_saldo < v_preco then raise exception 'Saldo em G$ insuficiente.'; end if;
  update profiles set saldo_g = saldo_g - v_preco, updated_at = now() where id = v_uid;
  insert into horses (owner_id, nome, breed, sire_name, dam_name, idade_meses, sexo, pelagem,
    velocidade, resistencia, arranque, temperamento, valor_mercado_g, origem)
  values (v_uid, v_cat.nome, v_cat.breed, v_cat.sire_name, v_cat.dam_name, v_cat.idade_meses,
    v_cat.sexo, v_cat.pelagem, v_cat.velocidade, v_cat.resistencia, v_cat.arranque,
    v_cat.temperamento, v_cat.preco_g, 'Loja — catálogo de elite')
  returning id into v_novo;
  return v_novo;
end;
$$;

-- Mesada diária do assinante: VIP G$ 100/dia, VIP Ouro G$ 250/dia.
-- Um resgate por dia; a página do haras chama e mostra o retorno.
create or replace function public.resgatar_mesada()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_vip_ate timestamptz;
  v_vip_nivel text;
  v_mesada_em timestamptz;
  v_valor bigint;
begin
  if v_uid is null then return jsonb_build_object('ok', false, 'motivo', 'sem_login'); end if;
  select vip_ate, vip_nivel, mesada_em into v_vip_ate, v_vip_nivel, v_mesada_em
    from profiles where id = v_uid for update;
  if v_vip_ate is null or v_vip_ate <= now() then
    return jsonb_build_object('ok', false, 'motivo', 'sem_vip');
  end if;
  if v_mesada_em is not null and v_mesada_em::date = current_date then
    return jsonb_build_object('ok', false, 'motivo', 'ja_resgatou');
  end if;
  v_valor := case when v_vip_nivel = 'ouro' then 250 else 100 end;
  update profiles
     set saldo_g = saldo_g + v_valor, mesada_em = now(), updated_at = now()
   where id = v_uid;
  return jsonb_build_object('ok', true, 'valor_g', v_valor);
end;
$$;

grant execute on function public.resgatar_mesada() to authenticated;
grant execute on function public.comprar_item_g(text) to authenticated;
grant execute on function public.comprar_cavalo_g(uuid) to authenticated;
