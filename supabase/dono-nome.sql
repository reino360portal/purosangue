-- Nome do proprietário exibido no haras (pedido do Waldir em 2026-12-09).
-- No haras dele: "Sr. Willian Eduard Lenz" (grafia confirmada por ele).
alter table public.profiles add column if not exists dono_nome text;
update public.profiles
set dono_nome = 'Sr. Willian Eduard Lenz'
where id = '9970971d-3345-415e-a293-f540aacdec8c';
