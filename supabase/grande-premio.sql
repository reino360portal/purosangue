-- PURO SANGUE — Grande Prêmio Semanal (2026-12-09)
-- Evento oficial: inscrições durante a semana (1 cavalo por jogador),
-- corrida automática no domingo às 19:00 (America/Campo_Grande).
-- Execução "preguiçosa": a página /corridas chama executar_gp_se_devido()
-- ao abrir; a função só roda se o domingo das 19h já passou e ainda não
-- houve execução (marcador em gp_corridas) — idempotente e sem cron.

create table if not exists public.gp_inscricoes (
  id uuid primary key default gen_random_uuid(),
  domingo date not null,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  horse_id uuid not null references public.horses (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (domingo, profile_id),
  unique (domingo, horse_id)
);

create table if not exists public.gp_corridas (
  domingo date primary key,
  executada_em timestamptz not null default now(),
  total_inscritos int not null default 0
);

create table if not exists public.gp_resultados (
  id uuid primary key default gen_random_uuid(),
  domingo date not null,
  horse_id uuid not null references public.horses (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  posicao int not null,
  premio_g bigint not null default 0,
  unique (domingo, horse_id)
);

alter table public.gp_inscricoes enable row level security;
alter table public.gp_corridas enable row level security;
alter table public.gp_resultados enable row level security;

drop policy if exists "gp_inscricoes_select" on public.gp_inscricoes;
create policy "gp_inscricoes_select" on public.gp_inscricoes for select using (true);
drop policy if exists "gp_corridas_select" on public.gp_corridas;
create policy "gp_corridas_select" on public.gp_corridas for select using (true);
drop policy if exists "gp_resultados_select" on public.gp_resultados;
create policy "gp_resultados_select" on public.gp_resultados for select using (true);

grant select on public.gp_inscricoes, public.gp_corridas, public.gp_resultados to anon, authenticated;
grant all on public.gp_inscricoes, public.gp_corridas, public.gp_resultados to service_role;

-- Domingo-alvo das inscrições: o próximo domingo 19:00 (Campo Grande);
-- se hoje é domingo e já passou das 19:00, é o domingo seguinte.
create or replace function public.gp_proximo_domingo()
returns date
language sql
stable
as $$
  select case
    when extract(dow from (now() at time zone 'America/Campo_Grande')::date) = 0
         and (now() at time zone 'America/Campo_Grande')::time >= time '19:00'
    then ((now() at time zone 'America/Campo_Grande')::date + ((7 - extract(dow from (now() at time zone 'America/Campo_Grande')::date)::int) % 7) + 7)
    else ((now() at time zone 'America/Campo_Grande')::date + ((7 - extract(dow from (now() at time zone 'America/Campo_Grande')::date)::int) % 7)
  end;
$$;

-- Inscrever 1 cavalo do jogador no Grande Prêmio do próximo domingo
create or replace function public.inscrever_gp(p_horse_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_domingo date;
begin
  if v_uid is null then raise exception 'Faça login para se inscrever.'; end if;
  if not exists (select 1 from horses where id = p_horse_id and owner_id = v_uid) then
    raise exception 'Este cavalo não é seu.';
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

-- Executa o Grande Prêmio se o domingo 19:00 já passou (idempotente)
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

  for v_rec in
    select i.horse_id, i.profile_id as owner_id, h.nome,
           (h.velocidade * 0.4 + h.resistencia * 0.3 + h.arranque * 0.3) as base,
           h.velocidade, h.resistencia, h.arranque
      from gp_inscricoes i
      join horses h on h.id = i.horse_id
     where i.domingo = v_domingo
     order by ((h.velocidade * 0.4 + h.resistencia * 0.3 + h.arranque * 0.3) * (0.85 + random() * 0.30)) desc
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
  end loop;

  insert into gp_corridas (domingo, total_inscritos) values (v_domingo, v_total);
  return jsonb_build_object('executou', true, 'domingo', v_domingo, 'inscritos', v_total);
end;
$$;

grant execute on function public.gp_proximo_domingo() to anon, authenticated;
grant execute on function public.inscrever_gp(uuid) to authenticated;
grant execute on function public.executar_gp_se_devido() to anon, authenticated;
