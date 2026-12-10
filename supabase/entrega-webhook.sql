-- Entrega de pedidos SEM depender da service role (2026-12-10).
-- A rota /api/asaas/webhook chama esta RPC com o cliente anonimo,
-- passando o ASAAS_WEBHOOK_TOKEN. A RPC confere o HASH do token contra
-- a tabela privada e faz a entrega de forma idempotente.
create table if not exists public.config_privada (
  chave text primary key,
  valor text not null
);
alter table public.config_privada enable row level security;
-- Sem policies: ninguem le pelo REST; so funcoes security definer.

create or replace function public.entregar_pedido_webhook(p_order_id uuid, p_token text)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_hash text;
  v_order public.orders%rowtype;
  v_produto record;
begin
  select valor into v_hash from public.config_privada
   where chave = 'asaas_webhook_token_hash';
  if v_hash is null or v_hash <> encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex') then
    return 'nao_autorizado';
  end if;

  select * into v_order from public.orders where id = p_order_id for update;
  if not found then
    return 'pedido_inexistente';
  end if;
  if v_order.status = 'pago' then
    return 'ja_entregue';
  end if;
  if v_order.status <> 'pendente' then
    return 'status_invalido';
  end if;

  update public.orders set status = 'pago', paid_at = now()
   where id = v_order.id;

  if v_order.produto_tipo = 'pacote_g' then
    -- Comissao do divulgador (best effort, idempotente por payment_id)
    declare
      v_indicador uuid;
      v_comissao bigint;
    begin
      select convidado_por into v_indicador from public.profiles
       where id = v_order.profile_id;
      v_comissao := floor(coalesce(v_order.creditos_g, 0) * 0.1);
      if v_indicador is not null and v_indicador <> v_order.profile_id
         and v_comissao > 0 and v_order.asaas_payment_id is not null then
        perform public.creditar_comissao_divulgador(
          v_indicador, v_order.profile_id, v_order.produto_id,
          v_comissao, v_order.asaas_payment_id);
      end if;
    exception when others then
      null;
    end;
    update public.profiles
       set saldo_g = saldo_g + coalesce(v_order.creditos_g, 0)
     where id = v_order.profile_id;
  elsif v_order.produto_tipo = 'vip' then
    update public.profiles
       set vip_ate = greatest(coalesce(vip_ate, now()), now()) + interval '30 days',
           vip_nivel = case when v_order.produto_id like '%ouro%' then 'ouro' else 'vip' end
     where id = v_order.profile_id;
  else
    -- cavalo_elite / item_premium: caminho TS (service role) cuida.
    update public.orders set status = 'pendente', paid_at = null where id = v_order.id;
    return 'tipo_nao_suportado';
  end if;

  return 'entregue';
end;
$$;

revoke all on function public.entregar_pedido_webhook(uuid, text) from public;
grant execute on function public.entregar_pedido_webhook(uuid, text) to anon, authenticated;
