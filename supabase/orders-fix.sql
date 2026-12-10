-- Correcao da Loja (2026-12-10): o checkout cria/atualiza o pedido como o
-- proprio jogador (role authenticated). Sem estas policies/grants o
-- Postgres respondia "permission denied for table orders".
grant select, insert, update on public.orders to authenticated;

drop policy if exists "orders insert own" on public.orders;
create policy "orders insert own" on public.orders
  for insert to authenticated
  with check (profile_id = auth.uid());

drop policy if exists "orders update own" on public.orders;
create policy "orders update own" on public.orders
  for update to authenticated
  using (profile_id = auth.uid())
  with check (profile_id = auth.uid());
