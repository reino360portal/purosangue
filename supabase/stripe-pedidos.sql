-- Stripe (Etapa 3): colunas para os pedidos pagos com cartão na Loja EN.
-- Aplicar no SQL Editor do projeto purosangue (vznlyufeyxyqevgyxlaj).
-- Idempotente: pode rodar de novo sem erro.

alter table orders
  add column if not exists stripe_session_id text,
  add column if not exists stripe_payment_id text,
  add column if not exists valor_usd numeric;
