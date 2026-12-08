-- Puro Sangue — Haras & Corridas de Cavalos — schema do Supabase (Postgres)
-- Como usar: no painel do Supabase do projeto PURO SANGUE, abra o SQL
-- Editor, cole este arquivo inteiro e execute (Run).
--
-- REGRAS DE DINHEIRO (produto):
-- * Dinheiro real SÓ entra pela Loja oficial (Pix via Asaas) comprando
--   produtos digitais. NÃO há depósito, saque ou saldo em dinheiro.
-- * G$ é a moeda virtual do jogo. O saldo (profiles.saldo_g) NUNCA é
--   alterado direto pelo navegador: só muda (1) pelas funções RPC
--   "security definer" deste arquivo (compras em G$ e Mercado) e
--   (2) pelas rotas server-side com a service role (webhook do Asaas).
--   Por isso as políticas de UPDATE de profiles NÃO liberam saldo_g
--   para o cliente público (ver políticas no fim do arquivo).
-- * Negociação entre jogadores é só em G$; o Mercado cobra comissão de
--   5% em G$ (queimada — sai de circulação, não vira dinheiro real).
-- * Corridas NÃO são aposta em dinheiro: prêmios e valorização são em G$.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Jogadores (um perfil por conta do Supabase Auth)
-- ---------------------------------------------------------------------
create table if not exists profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  haras_nome text not null,
  saldo_g bigint not null default 1000, -- bônus de boas-vindas: G$ 1.000
  vip_ate timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Cavalos
-- ---------------------------------------------------------------------
create table if not exists horses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles (id) on delete cascade,
  nome text not null,
  breed text not null, -- id da raça (lib/racas.ts)
  sire_name text, -- pai
  dam_name text, -- mãe
  idade_meses integer not null default 36,
  sexo text not null default 'M' check (sexo in ('M', 'F')),
  pelagem text not null default 'Baio',
  velocidade integer not null default 50 check (velocidade between 1 and 100),
  resistencia integer not null default 50 check (resistencia between 1 and 100),
  arranque integer not null default 50 check (arranque between 1 and 100),
  temperamento integer not null default 50 check (temperamento between 1 and 100),
  wins integer not null default 0,
  valor_mercado_g bigint not null default 1000, -- valor dentro do jogo (G$)
  origem text,
  created_at timestamptz not null default now()
);
create index if not exists horses_owner_idx on horses (owner_id);
create index if not exists horses_breed_idx on horses (breed);

-- ---------------------------------------------------------------------
-- Catálogo da Loja em G$ (preço oficial fica AQUI, no banco)
-- ---------------------------------------------------------------------
create table if not exists catalog_horses (
  id uuid primary key,
  nome text not null,
  breed text not null,
  sire_name text not null,
  dam_name text not null,
  idade_meses integer not null,
  sexo text not null check (sexo in ('M', 'F')),
  pelagem text not null,
  velocidade integer not null,
  resistencia integer not null,
  arranque integer not null,
  temperamento integer not null,
  preco_g bigint not null,
  ativo boolean not null default true
);

create table if not exists items (
  id text primary key, -- slug
  nome text not null,
  descricao text,
  preco_g bigint not null,
  tipo text not null default 'consumivel' check (tipo in ('consumivel', 'equipamento', 'estrutura'))
);

create table if not exists inventory (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles (id) on delete cascade,
  item_id text not null references items (id),
  quantidade integer not null default 0,
  unique (profile_id, item_id)
);
create index if not exists inventory_profile_idx on inventory (profile_id);

-- ---------------------------------------------------------------------
-- Mercado entre jogadores (só em G$)
-- ---------------------------------------------------------------------
create table if not exists market_listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references profiles (id) on delete cascade,
  horse_id uuid not null references horses (id) on delete cascade,
  preco_g bigint not null check (preco_g > 0),
  status text not null default 'ativo' check (status in ('ativo', 'vendido', 'cancelado')),
  buyer_id uuid references profiles (id),
  created_at timestamptz not null default now(),
  sold_at timestamptz
);
-- No máximo UM anúncio ativo por cavalo (índice parcial; o histórico de
-- vendidos/cancelados pode se repetir livremente)
create unique index if not exists listings_one_active_per_horse
  on market_listings (horse_id) where status = 'ativo';
create index if not exists listings_status_idx on market_listings (status);
create index if not exists listings_seller_idx on market_listings (seller_id);

-- ---------------------------------------------------------------------
-- Pedidos da Loja oficial (dinheiro real via Asaas)
-- ---------------------------------------------------------------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles (id) on delete cascade,
  produto_id text not null, -- id em lib/produtos-reais.ts
  produto_tipo text not null check (produto_tipo in ('pacote_g', 'cavalo_elite', 'vip', 'item_premium')),
  descricao text not null,
  valor_brl numeric(10, 2) not null,
  creditos_g bigint not null default 0,
  status text not null default 'pendente' check (status in ('pendente', 'pago', 'cancelado', 'expirado')),
  asaas_payment_id text,
  asaas_customer_id text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index if not exists orders_profile_idx on orders (profile_id);
create index if not exists orders_payment_idx on orders (asaas_payment_id);

-- ---------------------------------------------------------------------
-- Resultados de corridas (prêmios e valorização apenas em G$)
-- ---------------------------------------------------------------------
create table if not exists race_results (
  id uuid primary key default gen_random_uuid(),
  horse_id uuid not null references horses (id) on delete cascade,
  owner_id uuid not null references profiles (id) on delete cascade,
  posicao integer not null,
  premio_g bigint not null default 0,
  ganho_valor_g bigint not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists race_results_owner_idx on race_results (owner_id);
create index if not exists race_results_horse_idx on race_results (horse_id);

-- ---------------------------------------------------------------------
-- Seeds: itens e cavalos do catálogo (espelho de lib/catalogo.ts)
-- ---------------------------------------------------------------------
insert into items (id, nome, descricao, preco_g, tipo) values
  ('racao-premium', 'Ração Premium de Competição', 'Nutrição de alto desempenho para cavalos atletas. Consumível.', 350, 'consumivel'),
  ('suplemento-performance', 'Suplemento de Performance', 'Complexo vitamínico e mineral de uso contínuo. Consumível.', 620, 'consumivel'),
  ('ferraduras-competicao', 'Ferraduras de Competição', 'Liga leve de corrida, jogo completo trocado por ferrador mestre.', 890, 'equipamento'),
  ('kit-veterinario', 'Kit Veterinário Completo', 'Atendimento e prevenção: vacinas, vermífugos e exames de rotina.', 1200, 'consumivel'),
  ('sela-couro-inglesa', 'Sela de Couro Inglesa', 'Couro legítimo feito à mão, armação de corrida sob medida.', 2400, 'equipamento'),
  ('baia-premium', 'Baia Premium Ampliada', 'Baia espaçosa com cama de maravalha premium e bebedouro automático.', 3900, 'estrutura')
on conflict (id) do update set nome = excluded.nome, descricao = excluded.descricao,
  preco_g = excluded.preco_g, tipo = excluded.tipo;

insert into catalog_horses (id, nome, breed, sire_name, dam_name, idade_meses, sexo, pelagem, velocidade, resistencia, arranque, temperamento, preco_g) values
  ('00000000-0000-0000-0000-000000000001', 'Gaúcho Serrano', 'crioulo', 'BT Faceiro', 'Serrana do Pago', 60, 'M', 'Gateado', 74, 90, 70, 82, 7600),
  ('00000000-0000-0000-0000-000000000002', 'Sublime da Marcha', 'mangalarga-marchador', 'Fator da Marcha', 'Sublime Herdeira', 54, 'F', 'Tordilha', 76, 85, 72, 90, 9800),
  ('00000000-0000-0000-0000-000000000003', 'Dash Relâmpago', 'quarto-de-milha', 'Dash For Cash Jr.', 'Miss Relâmpago', 48, 'M', 'Castanho', 93, 70, 95, 74, 11500),
  ('00000000-0000-0000-0000-000000000004', 'Imperador do Deserto', 'puro-sangue-arabe', 'Sultão de Marawan', 'Princesa do Nilo', 66, 'M', 'Baio', 84, 95, 80, 84, 13900),
  ('00000000-0000-0000-0000-000000000005', 'Faraó de Sevilha', 'andaluz', 'Faraó de Cartuja', 'Sevilhana Real', 72, 'M', 'Tordilho', 78, 80, 82, 88, 15800),
  ('00000000-0000-0000-0000-000000000006', 'Dama de Lisboa', 'lusitano', 'Veiga de Alter', 'Lisboa Dourada', 58, 'F', 'Palomino', 80, 82, 84, 86, 16500),
  ('00000000-0000-0000-0000-000000000007', 'Barão de Hanôver', 'hanoveriano', 'Barão de Celle', 'Condessa de Verden', 62, 'M', 'Castanho escuro', 82, 84, 80, 80, 18900),
  ('00000000-0000-0000-0000-000000000008', 'Trovão de Ascot', 'puro-sangue-ingles', 'Trovão de Newmarket', 'Lady Ascot', 44, 'M', 'Alazão', 97, 88, 91, 68, 21000),
  ('00000000-0000-0000-0000-000000000009', 'Noite da Frísia', 'frisio', 'Imperador Negro', 'Noite de Leeuwarden', 70, 'F', 'Negro', 77, 86, 83, 89, 23500),
  ('00000000-0000-0000-0000-000000000010', 'Ouro de Karakum', 'akhal-teke', 'Sol de Ashgabat', 'Lua do Deserto', 56, 'M', 'Dourado metálico', 89, 96, 84, 73, 26000)
on conflict (id) do update set nome = excluded.nome, preco_g = excluded.preco_g, ativo = true;
insert into catalog_horses (id, nome, breed, sire_name, dam_name, idade_meses, sexo, pelagem, velocidade, resistencia, arranque, temperamento, preco_g) values
  ('00000000-0000-0000-0000-000000000011', 'Chimarrão do Sul', 'crioulo', 'Chimarrão Velho', 'Querência do Sul', 48, 'M', 'Zaino', 78, 86, 74, 78, 8900),
  ('00000000-0000-0000-0000-000000000012', 'Estrela da Serra', 'mangalarga-marchador', 'Sereno da Serra', 'Estrela Guia', 50, 'F', 'Alazã', 79, 82, 75, 88, 10900),
  ('00000000-0000-0000-0000-000000000013', 'Flecha Dourada', 'quarto-de-milha', 'Flecha de Oklahoma', 'Dourada do Texas', 42, 'F', 'Palomino', 91, 72, 93, 76, 12800),
  ('00000000-0000-0000-0000-000000000014', 'Vento de Bagdá', 'puro-sangue-arabe', 'Vento do Saara', 'Rainha de Bagdá', 60, 'M', 'Tordilho', 86, 92, 82, 80, 15200),
  ('00000000-0000-0000-0000-000000000015', 'Duquesa de Jerez', 'andaluz', 'Duque de Jerez', 'Andaluza Real', 64, 'F', 'Baia', 76, 83, 80, 90, 16900),
  ('00000000-0000-0000-0000-000000000016', 'Falcão do Tejo', 'lusitano', 'Falcão de Alter', 'Tejo Dourado', 55, 'M', 'Castanho', 82, 80, 86, 84, 17800),
  ('00000000-0000-0000-0000-000000000017', 'Condessa de Hamburgo', 'hanoveriano', 'Conde de Hamburgo', 'Baronesa de Celle', 58, 'F', 'Negra', 84, 82, 81, 82, 20400),
  ('00000000-0000-0000-0000-000000000018', 'Relâmpago de Epsom', 'puro-sangue-ingles', 'Relâmpago de Newmarket', 'Dama de Epsom', 40, 'M', 'Castanho', 95, 86, 93, 70, 23500),
  ('00000000-0000-0000-0000-000000000019', 'Sombra de Utrecht', 'frisio', 'Sombra de Friesland', 'Utrecht Negra', 66, 'M', 'Negro', 79, 88, 81, 87, 24900),
  ('00000000-0000-0000-0000-000000000020', 'Brilho de Ashgabat', 'akhal-teke', 'Brilho de Karakum', 'Estrela do Turcomenistão', 52, 'F', 'Dourado metálico', 91, 94, 86, 75, 28500)
on conflict (id) do update set nome = excluded.nome, preco_g = excluded.preco_g, ativo = true;


-- ---------------------------------------------------------------------
-- Perfil automático ao criar a conta (Supabase Auth)
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, haras_nome)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'haras_nome', 'Haras ' || split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- Funções RPC (security definer): ÚNICA forma de o navegador mover G$.
-- Todas conferem auth.uid() e o saldo dentro da própria função.
-- ---------------------------------------------------------------------

-- Comprar um item da Loja em G$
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
begin
  if v_uid is null then raise exception 'Faça login para comprar.'; end if;
  select preco_g into v_preco from items where id = p_item_id;
  if v_preco is null then raise exception 'Item não encontrado.'; end if;
  select saldo_g into v_saldo from profiles where id = v_uid for update;
  if v_saldo < v_preco then raise exception 'Saldo em G$ insuficiente.'; end if;
  update profiles set saldo_g = saldo_g - v_preco, updated_at = now() where id = v_uid;
  insert into inventory (profile_id, item_id, quantidade) values (v_uid, p_item_id, 1)
    on conflict (profile_id, item_id) do update set quantidade = inventory.quantidade + 1;
end;
$$;

-- Comprar um cavalo do catálogo da Loja em G$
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
  v_novo uuid;
begin
  if v_uid is null then raise exception 'Faça login para comprar.'; end if;
  select * into v_cat from catalog_horses where id = p_catalog_id and ativo;
  if v_cat.id is null then raise exception 'Cavalo não disponível na Loja.'; end if;
  select saldo_g into v_saldo from profiles where id = v_uid for update;
  if v_saldo < v_cat.preco_g then raise exception 'Saldo em G$ insuficiente.'; end if;
  update profiles set saldo_g = saldo_g - v_cat.preco_g, updated_at = now() where id = v_uid;
  insert into horses (owner_id, nome, breed, sire_name, dam_name, idade_meses, sexo, pelagem,
    velocidade, resistencia, arranque, temperamento, valor_mercado_g, origem)
  values (v_uid, v_cat.nome, v_cat.breed, v_cat.sire_name, v_cat.dam_name, v_cat.idade_meses,
    v_cat.sexo, v_cat.pelagem, v_cat.velocidade, v_cat.resistencia, v_cat.arranque,
    v_cat.temperamento, v_cat.preco_g, 'Loja — catálogo de elite')
  returning id into v_novo;
  return v_novo;
end;
$$;

-- Anunciar um cavalo próprio no Mercado (preço em G$)
create or replace function public.anunciar_cavalo(p_horse_id uuid, p_preco_g bigint)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_listing uuid;
begin
  if v_uid is null then raise exception 'Faça login para anunciar.'; end if;
  if p_preco_g <= 0 then raise exception 'Preço inválido.'; end if;
  if not exists (select 1 from horses where id = p_horse_id and owner_id = v_uid) then
    raise exception 'Este cavalo não é seu.';
  end if;
  if exists (select 1 from market_listings where horse_id = p_horse_id and status = 'ativo') then
    raise exception 'Este cavalo já está anunciado.';
  end if;
  insert into market_listings (seller_id, horse_id, preco_g)
  values (v_uid, p_horse_id, p_preco_g)
  returning id into v_listing;
  return v_listing;
end;
$$;

-- Cancelar um anúncio próprio
create or replace function public.cancelar_anuncio(p_listing_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  update market_listings set status = 'cancelado'
  where id = p_listing_id and seller_id = v_uid and status = 'ativo';
  if not found then raise exception 'Anúncio não encontrado ou já encerrado.'; end if;
end;
$$;

-- Comprar um cavalo anunciado (comissão de 5% em G$ queimada)
create or replace function public.comprar_anuncio(p_listing_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_listing market_listings%rowtype;
  v_saldo bigint;
  v_comissao bigint;
begin
  if v_uid is null then raise exception 'Faça login para comprar.'; end if;
  select * into v_listing from market_listings where id = p_listing_id and status = 'ativo' for update;
  if v_listing.id is null then raise exception 'Anúncio não está mais ativo.'; end if;
  if v_listing.seller_id = v_uid then raise exception 'Você não pode comprar o próprio cavalo.'; end if;
  select saldo_g into v_saldo from profiles where id = v_uid for update;
  if v_saldo < v_listing.preco_g then raise exception 'Saldo em G$ insuficiente.'; end if;
  v_comissao := floor(v_listing.preco_g * 0.05);
  update profiles set saldo_g = saldo_g - v_listing.preco_g, updated_at = now() where id = v_uid;
  update profiles set saldo_g = saldo_g + (v_listing.preco_g - v_comissao), updated_at = now()
    where id = v_listing.seller_id;
  update horses set owner_id = v_uid where id = v_listing.horse_id;
  update market_listings set status = 'vendido', buyer_id = v_uid, sold_at = now()
    where id = v_listing.id;
end;
$$;

-- ---------------------------------------------------------------------
-- RLS (Row Level Security)
-- ---------------------------------------------------------------------
alter table profiles enable row level security;
alter table horses enable row level security;
alter table catalog_horses enable row level security;
alter table items enable row level security;
alter table inventory enable row level security;
alter table market_listings enable row level security;
alter table orders enable row level security;
alter table race_results enable row level security;

-- profiles: cada jogador vê e edita o próprio perfil. ATENÇÃO: a política
-- de update permite mexer em haras_nome; saldo_g e vip_ate só devem mudar
-- pelas RPCs (security definer) e pela service role. Para blindar de vez,
-- o go-live pode revogar o update direto e deixar só haras_nome via RPC —
-- ver README. (As RPCs são security definer e ignoram estas políticas.)
drop policy if exists "profiles select own" on profiles;
create policy "profiles select own" on profiles
  for select using (id = auth.uid());
drop policy if exists "profiles insert own" on profiles;
create policy "profiles insert own" on profiles
  for insert with check (id = auth.uid());
drop policy if exists "profiles update own" on profiles;
create policy "profiles update own" on profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- horses: dono vê os seus; qualquer visitante vê cavalos com anúncio ativo
drop policy if exists "horses select own or listed" on horses;
create policy "horses select own or listed" on horses
  for select using (
    owner_id = auth.uid()
    or exists (
      select 1 from market_listings ml
      where ml.horse_id = horses.id and ml.status = 'ativo'
    )
  );
-- Sem políticas de insert/update/delete para o cliente: cavalos nascem e
-- mudam de dono só pelas RPCs e pela service role (webhook/corridas).

-- catálogos: leitura pública
drop policy if exists "catalog public read" on catalog_horses;
create policy "catalog public read" on catalog_horses
  for select using (ativo);
drop policy if exists "items public read" on items;
create policy "items public read" on items
  for select using (true);

-- inventário: só o dono lê; escrita só via RPC/service role
drop policy if exists "inventory select own" on inventory;
create policy "inventory select own" on inventory
  for select using (profile_id = auth.uid());

-- mercado: anúncios ativos são públicos; o vendedor vê todos os seus
drop policy if exists "listings public read active" on market_listings;
create policy "listings public read active" on market_listings
  for select using (status = 'ativo' or seller_id = auth.uid() or buyer_id = auth.uid());
-- Sem insert/update direto: anunciar/comprar/cancelar só pelas RPCs.

-- pedidos: o jogador vê os próprios; criar/alterar só a service role
drop policy if exists "orders select own" on orders;
create policy "orders select own" on orders
  for select using (profile_id = auth.uid());

-- resultados de corrida: o dono lê os seus; escrita só server-side
drop policy if exists "race results select own" on race_results;
create policy "race results select own" on race_results
  for select using (owner_id = auth.uid());

-- Permissões de execução das RPCs para usuários logados
grant execute on function public.comprar_item_g(text) to authenticated;
grant execute on function public.comprar_cavalo_g(uuid) to authenticated;
grant execute on function public.anunciar_cavalo(uuid, bigint) to authenticated;
grant execute on function public.cancelar_anuncio(uuid) to authenticated;
grant execute on function public.comprar_anuncio(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- Grants da Data API (projetos novos do Supabase exigem grants
-- explícitos; sem eles a API retorna "permission denied" mesmo com RLS)
-- Aplicado em produção em 2026-12-08.
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.catalog_horses, public.items, public.market_listings to anon, authenticated;
grant select, insert on public.profiles to authenticated;
grant update (haras_nome, updated_at) on public.profiles to authenticated;
grant select on public.profiles, public.horses, public.inventory, public.orders, public.race_results to authenticated;


-- ---------------------------------------------------------------------
-- PURO SANGUE — Corridas (aplicar no SQL Editor do projeto purosangue)
-- * correr_corrida: simula a corrida no BANCO (security definer).
--   O navegador só pede a corrida; posição, prêmio em G$, vitória e
--   valorização são decididos aqui dentro — ninguém adultera pelo cliente.
-- * ranking_temporada: classificação pública da temporada (Cavalo de Ouro).
-- ---------------------------------------------------------------------

create or replace function public.correr_corrida(p_horse_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_horse horses%rowtype;
  v_base numeric;
  v_score numeric;
  v_pos int := 1;
  v_premio bigint;
  v_ganho bigint := 0;
  v_rivais jsonb := '[]'::jsonb;
  v_nomes text[] := array[
    'Relâmpago Cinza','Duque Vermelho','Estrela do Norte','Furacão Negro',
    'Cometa Dourado','Sultão do Vale','Trovão Azul','Princesa do Sul',
    'Barão Negro','Vento Selvagem','Águia Dourada','Mistral',
    'Campeão do Oeste','Lua Cheia','Imperador Cinza','Zéfiro'];
  v_usados int[] := '{}';
  v_i int;
  v_idx int;
  v_rbase numeric;
  v_rscore numeric;
begin
  if v_uid is null then raise exception 'Faça login para correr.'; end if;
  select * into v_horse from horses where id = p_horse_id and owner_id = v_uid;
  if v_horse.id is null then raise exception 'Cavalo não encontrado.'; end if;

  -- Força base: velocidade pesa mais, depois resistência e arranque
  v_base := (v_horse.velocidade * 0.4 + v_horse.resistencia * 0.3 + v_horse.arranque * 0.3);
  v_score := v_base * (0.85 + random() * 0.30);

  -- 5 rivais da LIGA (força 55..95, independente do jogador):
  -- cavalo forte vence mais, cavalo fraco sofre — atributo importa!
  for v_i in 1..5 loop
    v_rbase := 55 + random() * 40;
    v_rscore := v_rbase * (0.85 + random() * 0.30);
    if v_rscore > v_score then v_pos := v_pos + 1; end if;
    loop
      v_idx := floor(random() * array_length(v_nomes, 1)) + 1;
      exit when not (v_usados @> array[v_idx]);
    end loop;
    v_usados := v_usados || v_idx;
    v_rivais := v_rivais || jsonb_build_object('nome', v_nomes[v_idx], 'score', round(v_rscore, 2));
  end loop;
  -- Rivais ordenados do mais forte ao mais fraco (a página distribui as posições restantes)
  select jsonb_agg(x order by (x ->> 'score')::numeric desc)
    into v_rivais
    from jsonb_array_elements(v_rivais) as x;

  -- Prêmios em G$ (só pódio)
  v_premio := case v_pos when 1 then 800 when 2 then 300 when 3 then 150 else 0 end;

  if v_pos = 1 then
    -- Vitória: valorização de mercado na mesma ordem de grandeza do bônus por raça da lib
    v_ganho := 600 + round((v_horse.velocidade + v_horse.resistencia + v_horse.arranque) * 4);
    update horses
       set wins = wins + 1,
           valor_mercado_g = valor_mercado_g + v_ganho
     where id = v_horse.id
     returning * into v_horse;
  end if;

  if v_premio > 0 then
    update profiles set saldo_g = saldo_g + v_premio, updated_at = now()
     where id = v_uid;
  end if;

  insert into race_results (horse_id, owner_id, posicao, premio_g, ganho_valor_g)
  values (v_horse.id, v_uid, v_pos, v_premio, v_ganho);

  return jsonb_build_object(
    'posicao', v_pos,
    'premio_g', v_premio,
    'ganho_valor_g', v_ganho,
    'wins', v_horse.wins,
    'valor_mercado_g', v_horse.valor_mercado_g,
    'rivais', coalesce(v_rivais, '[]'::jsonb)
  );
end;
$$;

create or replace function public.ranking_temporada()
returns table (horse_nome text, haras_nome text, breed text, wins int, valor_mercado_g bigint)
language sql
security definer
set search_path = public
as $$
  select h.nome, p.haras_nome, h.breed, h.wins, h.valor_mercado_g
    from horses h
    join profiles p on p.id = h.owner_id
   order by h.wins desc, h.valor_mercado_g desc
   limit 10;
$$;

grant execute on function public.correr_corrida(uuid) to authenticated;
grant execute on function public.ranking_temporada() to anon, authenticated;
-- PURO SANGUE — Visitas entre haras + Cuidadores (2026-12-08)
-- 1) Tabela de cuidadores (equipe do haras).
-- 2) Leitura pública (anon) de nome do haras + cavalos + cuidadores,
--    para a página /visitar/[id] funcionar sem login.

create table if not exists cuidadores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles (id) on delete cascade,
  nome text not null,
  funcao text not null,
  nivel text not null default 'experiente',
  descricao text,
  created_at timestamptz not null default now()
);
create index if not exists cuidadores_owner_idx on cuidadores (owner_id);
alter table cuidadores enable row level security;

drop policy if exists "cuidadores leitura publica" on cuidadores;
create policy "cuidadores leitura publica" on cuidadores
  for select to anon, authenticated using (true);

drop policy if exists "profiles visita publica" on profiles;
create policy "profiles visita publica" on profiles
  for select to anon using (true);

drop policy if exists "horses visita publica" on horses;
create policy "horses visita publica" on horses
  for select to anon using (true);

grant select on cuidadores to anon, authenticated;
grant select (id, haras_nome, vip_ate, created_at) on profiles to anon;
grant select on horses to anon;
