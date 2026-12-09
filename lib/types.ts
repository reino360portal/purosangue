// Tipos centrais da plataforma Puro Sangue (espelham o schema do Supabase
// em supabase/schema.sql).

export interface Profile {
  id: string; // = auth.users.id
  haras_nome: string;
  saldo_g: number; // moeda virtual do jogo (G$) — NUNCA é dinheiro real
  vip_ate: string | null; // ISO; null = sem VIP ativo
  vip_nivel?: string | null; // 'vip' | 'ouro' | null (nível da assinatura)
  mesada_em?: string | null; // ISO do último resgate da mesada VIP
  video_url?: string | null; // vídeo do haras (cartão de entrada); null = sem vídeo
  dono_nome?: string | null; // nome do proprietário exibido no haras; null = sem exibição
  convite_codigo?: string | null; // código de convite do jogador (sistema de convites)
  convidado_por?: string | null; // id de quem convidou; null = veio sem convite
  created_at: string;
  updated_at: string;
}

export type SexoCavalo = 'M' | 'F';

export interface Horse {
  id: string;
  owner_id: string;
  nome: string;
  breed: string; // id da raça em lib/racas.ts
  sire_name: string | null; // pai
  dam_name: string | null; // mãe
  idade_meses: number;
  sexo: SexoCavalo;
  pelagem: string;
  velocidade: number; // 1–100
  resistencia: number; // 1–100
  arranque: number; // 1–100
  temperamento: number; // 1–100
  wins: number;
  valor_mercado_g: number; // valor dentro do jogo, em G$
  energia?: number; // energia guardada 0..100 (ver lib/energia.ts)
  energia_em?: string; // ISO de quando a energia foi gravada
  treinos_dia?: string | null; // AAAA-MM-DD do último dia de treino (Fase 2)
  treinos_count?: number; // treinos feitos em treinos_dia (máx. 3/dia)
  pai_id?: string | null; // pai (cavalo do jogo) — Fase 3; null = não nasceu de cobertura
  mae_id?: string | null; // mãe (cavalo do jogo) — Fase 3
  ultima_cobertura?: string | null; // AAAA-MM-DD da última cobertura (éguas) — Fase 3
  origem: string | null;
  created_at: string;
}

// Cavalo do catálogo da Loja (tabela catalog_horses / lib/catalogo.ts)
export interface CatalogHorse {
  id: string;
  nome: string;
  breed: string;
  sire_name: string;
  dam_name: string;
  idade_meses: number;
  sexo: SexoCavalo;
  pelagem: string;
  velocidade: number;
  resistencia: number;
  arranque: number;
  temperamento: number;
  preco_g: number;
}

export interface Item {
  id: string; // slug
  nome: string;
  descricao: string | null;
  preco_g: number;
  tipo: 'consumivel' | 'equipamento' | 'estrutura';
}

export interface InventoryEntry {
  id: string;
  profile_id: string;
  item_id: string;
  quantidade: number;
}

export interface MarketListing {
  id: string;
  seller_id: string;
  horse_id: string;
  preco_g: number;
  status: 'ativo' | 'vendido' | 'cancelado';
  buyer_id: string | null;
  created_at: string;
  sold_at: string | null;
}

export type OrderStatus = 'pendente' | 'pago' | 'cancelado' | 'expirado';
export type ProdutoTipo = 'pacote_g' | 'cavalo_elite' | 'vip' | 'item_premium';

export interface Order {
  id: string;
  profile_id: string;
  produto_id: string; // id em lib/produtos-reais.ts
  produto_tipo: ProdutoTipo;
  descricao: string;
  valor_brl: number;
  creditos_g: number; // G$ creditados (pacotes); 0 nos demais
  status: OrderStatus;
  asaas_payment_id: string | null;
  asaas_customer_id: string | null;
  created_at: string;
  paid_at: string | null;
}

export interface RaceResult {
  id: string;
  horse_id: string;
  owner_id: string;
  posicao: number;
  premio_g: number;
  ganho_valor_g: number;
  created_at: string;
}
