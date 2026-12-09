-- PURO SANGUE — Sistema de convites (2026-12-09)
-- Cada jogador tem um código de convite. Quando um amigo se cadastra com
-- o código, o dono do código ganha G$ 200 (uma única vez por convidado).

alter table public.profiles add column if not exists convite_codigo text;
alter table public.profiles add column if not exists convidado_por uuid references public.profiles(id);

update public.profiles
set convite_codigo = upper(substr(md5(id::text), 1, 8))
where convite_codigo is null;

create unique index if not exists profiles_convite_codigo_idx
  on public.profiles (convite_codigo);

create or replace function public.gerar_convite_codigo()
returns trigger
language plpgsql
as $$
begin
  if new.convite_codigo is null then
    new.convite_codigo := upper(substr(md5(new.id::text), 1, 8));
  end if;
  return new;
end;
$$;

drop trigger if exists trg_convite_codigo on public.profiles;
create trigger trg_convite_codigo
  before insert on public.profiles
  for each row execute function public.gerar_convite_codigo();

create or replace function public.registrar_indicacao(p_codigo text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_eu uuid := auth.uid();
  v_dono uuid;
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

  return jsonb_build_object('ok', true, 'bonus_g', 200);
end;
$$;

grant execute on function public.registrar_indicacao(text) to authenticated;
