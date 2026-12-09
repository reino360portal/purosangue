-- Vídeo do haras (cartão de entrada) — aplicado em 2026-12-08
alter table profiles add column if not exists video_url text;
update profiles set haras_nome = trim(haras_nome), video_url = '/videos/cartao-haras.mp4' where trim(haras_nome) = 'Trovão Azul';
