-- PURO SANGUE — Programa de Divulgadores (2026-12-09)
-- Evolução do sistema de convites (supabase/convites.sql):
--   * G$ 200 por cadastro com o link (já existia — mantido);
--   * COMISSÃO de 10% em G$ quando um convidado compra um PACOTE DE G$
--     na Loja oficial (só pacotes de G$; não vale para assinaturas,
--     cavalos de elite nem itens premium);
--   * ESCADA DE MARCOS de convidados: 5 -> +G$ 500 · 10 -> +G$ 1.500 ·
--     25 -> VIP por 30 dias · 50 -> VIP Ouro por 30 dias.
-- Saldo (saldo_g) só muda aqui dentro das RPCs security definer ou pela
-- service role no webhook — nunca direto pelo navegador.
--
-- NOTA sobre vip_nivel: os valores da plataforma são 'vip' | 'ouro'
-- (ver supabase/vip-assinatura.sql e lib/types.ts). O marco de 50 grava
-- 'ouro' — NÃO 'vip_ouro', que quebraria selo, mesada e desconto da Loja.

-- ---------------------------------------------------------------------
-- Tabelas de controle
-- ---------------------------------------------------------------------
-- Um registro por marco pago: garante que cada marco é pago UMA vez.
create table if not exists public.divulgador_marcos (
  profile_id uuid not null references public.profiles (id) on delete cascade,
  marco int not null check (marco in (5, 10, 25, 50)),
  created_at timestamptz not null default now(),
  primary key (profile_id, marco)
);

-- Livro de comissões de 10%: uma linha por pagamento do Asaas.
-- payment_id UNIQUE é a trava de idempotência (webhook pode repetir).
create table if not exists public.divulgador_comissoes (
  id uuid primary key default gen_random_uuid(),
  indicador_id uuid not null references public.profiles (id) on delete cascade,
  comprador_id uuid not null references public.profiles (id) on delete cascade,
  pacote_id text not null, -- id do pacote em lib/produtos-reais.ts
  g_creditado bigint not null,
  payment_id text not null unique,
  created_at timestamptz not null default now()
);
create index if not exists divulgador_comissoes_indicador_idx
  on public.divulgador_comissoes (indicador_id);

alter table public.divulgador_marcos enable row level security;
alter table public.divulgador_comissoes enable row level security;

-- O dono pode LER os próprios registros (a página /divulgue mostra o
-- total de comissões). Escrita: só RPCs security definer / service role.
drop policy if exists "divulgador marcos select own" on public.divulgador_marcos;
create policy "divulgador marcos select own" on public.divulgador_marcos
  for select using (profile_id = auth.uid());

drop policy if exists "divulgador comissoes select own" on public.divulgador_comissoes;
create policy "divulgador comissoes select own" on public.divulgador_comissoes
  for select using (indicador_id = auth.uid());

-- ---------------------------------------------------------------------
-- Marcos: paga os marcos que o indicador já alcançou e ainda não recebeu
-- ---------------------------------------------------------------------
create or replace function public.pagar_marcos_divulgador(p_indicador uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_total int;
  v_pagos jsonb := '[]'::jsonb;
  v_base timestamptz;
  r record;
begin
  select count(*) into v_total
  from profiles
  where convidado_por = p_indicador;

  for r in
    select t.marco, t.bonus_g, t.nivel
    from (
      values (5, 500::bigint, null::text),
             (10, 1500::bigint, null::text),
             (25, 0::bigint, 'vip'::text),
             (50, 0::bigint, 'ouro'::text)
    ) as t(marco, bonus_g, nivel)
    where v_total >= t.marco
    order by t.marco
  loop
    insert into divulgador_marcos (profile_id, marco)
    values (p_indicador, r.marco)
    on conflict do nothing;

    if found then
      if r.bonus_g > 0 then
        update profiles
        set saldo_g = saldo_g + r.bonus_g, updated_at = now()
        where id = p_indicador;
      end if;

      if r.nivel is not null then
        -- Estende a partir de max(vip_ate, agora): quem já é VIP soma
        -- 30 dias ao fim do período atual; quem não é, começa de agora.
        select greatest(coalesce(vip_ate, now()), now())
        into v_base
        from profiles
        where id = p_indicador;

        update profiles
        set vip_ate = v_base + interval '30 days',
            -- Nunca rebaixa: 'ouro' > 'vip' > null.
            vip_nivel = case
              when r.nivel = 'ouro' then 'ouro'
              when coalesce(vip_nivel, '') = 'ouro' then 'ouro'
              else 'vip'
            end,
            updated_at = now()
        where id = p_indicador;
      end if;

      v_pagos := v_pagos || jsonb_build_object(
        'marco', r.marco, 'bonus_g', r.bonus_g, 'nivel', r.nivel
      );
    end if;
  end loop;

  return v_pagos;
end;
$$;

-- Função interna: só as RPCs do programa a chamam (o security definer da
-- chamadora já roda com os privilégios necessários).
revoke execute on function public.pagar_marcos_divulgador(uuid)
  from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- registrar_indicacao v2: G$ 200 (como antes) + marcos do indicador
-- ---------------------------------------------------------------------
create or replace function public.registrar_indicacao(p_codigo text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_eu uuid := auth.uid();
  v_dono uuid;
  v_marcos jsonb;
  v_total int;
begin
  if v_eu is null then
    return jsonb_build_object('ok', false, 'motivo', 'sem_login');
  end if;

  select id into v_dono
  from profiles
  where convite_codigo = upper(trim(p_codigo));

  if v_dono is null then
    return jsonb_build_object('ok', false, 'motivo', 'codigo_invalido');
  end if;

  if v_dono = v_eu then
    return jsonb_build_object('ok', false, 'motivo', 'proprio_codigo');
  end if;

  update profiles
  set convidado_por = v_dono
  where id = v_eu and convidado_por is null;

  if not found then
    return jsonb_build_object('ok', false, 'motivo', 'ja_registrado');
  end if;

  update profiles set saldo_g = saldo_g + 200 where id = v_dono;

  -- Se esse cadastro fez o indicador cruzar um marco, paga na hora.
  v_marcos := public.pagar_marcos_divulgador(v_dono);

  select count(*) into v_total
  from profiles
  where convidado_por = v_dono;

  return jsonb_build_object(
    'ok', true,
    'bonus_g', 200,
    'marcos', v_marcos,
    'total_convidados', v_total
  );
end;
$$;

grant execute on function public.registrar_indicacao(text) to authenticated;

-- ---------------------------------------------------------------------
-- Comissão de 10%: chamada SOMENTE pelo webhook (service role).
-- Atômica e idempotente: registra a comissão e credita o saldo numa
-- única transação; se o payment_id já existe, não credita de novo.
-- ---------------------------------------------------------------------
create or replace function public.creditar_comissao_divulgador(
  p_indicador uuid,
  p_comprador uuid,
  p_pacote text,
  p_g bigint,
  p_payment_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_g is null or p_g <= 0
     or p_indicador is null
     or p_indicador = p_comprador
     or p_payment_id is null then
    return jsonb_build_object('ok', false, 'motivo', 'sem_comissao');
  end if;

  insert into divulgador_comissoes
    (indicador_id, comprador_id, pacote_id, g_creditado, payment_id)
  values
    (p_indicador, p_comprador, p_pacote, p_g, p_payment_id)
  on conflict (payment_id) do nothing;

  if not found then
    return jsonb_build_object('ok', true, 'ja_paga', true);
  end if;

  update profiles
  set saldo_g = saldo_g + p_g, updated_at = now()
  where id = p_indicador;

  return jsonb_build_object('ok', true, 'g_creditado', p_g);
end;
$$;

revoke execute on function
  public.creditar_comissao_divulgador(uuid, uuid, text, bigint, text)
  from public, anon, authenticated;
grant execute on function
  public.creditar_comissao_divulgador(uuid, uuid, text, bigint, text)
  to service_role;

-- ---------------------------------------------------------------------
-- Ranking público: top 20 divulgadores (só nome do haras e total)
-- ---------------------------------------------------------------------
create or replace function public.ranking_divulgadores()
returns table (haras_nome text, total bigint)
language sql
security definer
set search_path = public
as $$
  select p.haras_nome, count(c.id) as total
  from profiles p
  join profiles c on c.convidado_por = p.id
  group by p.id, p.haras_nome
  order by total desc, p.haras_nome asc
  limit 20;
$$;

grant execute on function public.ranking_divulgadores() to anon, authenticated;

-- ---------------------------------------------------------------------
-- Progresso do usuário logado: total, próximo marco e quanto falta
-- ---------------------------------------------------------------------
create or replace function public.meu_progresso_divulgador()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_eu uuid := auth.uid();
  v_total int;
  v_proximo int;
begin
  if v_eu is null then
    return jsonb_build_object('ok', false, 'motivo', 'sem_login');
  end if;

  select count(*) into v_total
  from profiles
  where convidado_por = v_eu;

  v_proximo := case
    when v_total < 5 then 5
    when v_total < 10 then 10
    when v_total < 25 then 25
    when v_total < 50 then 50
    else null
  end;

  return jsonb_build_object(
    'ok', true,
    'total', v_total,
    'proximo_marco', v_proximo,
    'faltam', case when v_proximo is null then 0 else v_proximo - v_total end
  );
end;
$$;

grant execute on function public.meu_progresso_divulgador() to authenticated;
