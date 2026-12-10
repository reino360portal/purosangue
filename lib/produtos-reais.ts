// Produtos vendidos com DINHEIRO REAL na Loja oficial do Puro Sangue.
//
// REGRA DURA DO PRODUTO: dinheiro real só entra por aqui, via Pix (Asaas),
// comprando produtos digitais da loja. NÃO existe depósito, NÃO existe
// saque e NÃO existe saldo em dinheiro do jogador: o G$ é moeda virtual
// do jogo, sem conversão de volta para reais. A negociação entre
// jogadores (Mercado) é só em G$.
//
// Os preços são lidos SOMENTE no servidor (rota /api/asaas/checkout e
// webhook): o navegador nunca define valor. Para mudar preços, edite
// este arquivo e faça novo deploy.
import type { ProdutoTipo } from './types';

export interface PacoteG {
  tipo: 'pacote_g';
  id: string;
  nome: string;
  descricao: string;
  valor_brl: number;
  creditos_g: number;
}

export interface CavaloElite {
  tipo: 'cavalo_elite';
  id: string;
  nome: string;
  descricao: string;
  valor_brl: number;
  // Ficha do animal entregue ao comprador (gravada em horses no webhook)
  cavalo: {
    nome: string;
    breed: string;
    sire_name: string;
    dam_name: string;
    idade_meses: number;
    sexo: 'M' | 'F';
    pelagem: string;
    velocidade: number;
    resistencia: number;
    arranque: number;
    temperamento: number;
  };
}

export interface ProdutoVip {
  tipo: 'vip';
  id: string;
  nome: string;
  descricao: string;
  valor_brl: number;
  dias: number; // dias de VIP adicionados a profiles.vip_ate
}

export interface ItemPremium {
  tipo: 'item_premium';
  id: string;
  nome: string;
  descricao: string;
  valor_brl: number;
  item_id: string; // item entregue no inventário (tabela items)
}

export type ProdutoReal = PacoteG | CavaloElite | ProdutoVip | ItemPremium;

// --- Pacotes de G$ ------------------------------------------------------
// Tabela aprovada pelo Waldir em 2026-12-08: escada de 1.000 a 100.000
// G$, com desconto progressivo conforme o tamanho do pacote.
// AJUSTE 2026-12-10: o Asaas exige cobranca minima de R$ 10,00 — o
// Pacote Partida subiu de R$ 7,90 para R$ 10,90 (decisao do Waldir,
// considerando tambem a taxa de ~2% do Asaas).
export const PACOTES_G: PacoteG[] = [
  {
    tipo: 'pacote_g',
    id: 'pacote-1000',
    nome: 'Pacote Partida',
    descricao: 'G$ 1.000 para a primeira compra: rações, cuidados e os itens iniciais do haras.',
    valor_brl: 10.9,
    creditos_g: 1000,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-2000',
    nome: 'Pacote Tropeiro',
    descricao: 'G$ 2.000 com 6% de desconto sobre o pacote inicial.',
    valor_brl: 14.9,
    creditos_g: 2000,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-3000',
    nome: 'Pacote Criador',
    descricao: 'G$ 3.000 com 12% de desconto para investir no plantel.',
    valor_brl: 20.9,
    creditos_g: 3000,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-5000',
    nome: 'Pacote Fazendeiro',
    descricao: 'G$ 5.000 com 19% de desconto: o primeiro cavalo da Loja fica ao alcance.',
    valor_brl: 31.9,
    creditos_g: 5000,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-10000',
    nome: 'Pacote Coronel',
    descricao: 'G$ 10.000 com 24% de desconto para montar um plantel competitivo.',
    valor_brl: 59.9,
    creditos_g: 10000,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-25000',
    nome: 'Pacote Magnata',
    descricao: 'G$ 25.000 com 29% de desconto: compra um exemplar de elite da Loja.',
    valor_brl: 139.9,
    creditos_g: 25000,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-50000',
    nome: 'Pacote Lenda',
    descricao: 'G$ 50.000 com 34% de desconto para disputar o Mercado e as corridas.',
    valor_brl: 259.9,
    creditos_g: 50000,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-100000',
    nome: 'Pacote Cavalo de Ouro',
    descricao: 'G$ 100.000 com 40% de desconto: o pacote máximo, para quem quer o título.',
    valor_brl: 474.9,
    creditos_g: 100000,
  },
];

// --- Cavalos de elite em edição limitada -------------------------------
export const CAVALOS_ELITE: CavaloElite[] = [
  {
    tipo: 'cavalo_elite',
    id: 'elite-herdeiro-de-ascot',
    nome: 'Edição Limitada — Herdeiro de Ascot',
    descricao:
      'Puro-Sangue Inglês de linhagem real britânica, edição numerada de lançamento. Entregue direto no seu haras.',
    valor_brl: 149.9,
    cavalo: {
      nome: 'Herdeiro de Ascot',
      breed: 'puro-sangue-ingles',
      sire_name: 'Trovão de Newmarket',
      dam_name: 'Coroa de Ascot',
      idade_meses: 40,
      sexo: 'M',
      pelagem: 'Alazão',
      velocidade: 98,
      resistencia: 90,
      arranque: 93,
      temperamento: 72,
    },
  },
  {
    tipo: 'cavalo_elite',
    id: 'elite-sol-de-karakum',
    nome: 'Edição Limitada — Sol de Karakum',
    descricao:
      'Akhal-Teke dourado de linhagem turcomena raríssima, edição numerada de lançamento. O cavalo de ouro do Puro Sangue.',
    valor_brl: 299.9,
    cavalo: {
      nome: 'Sol de Karakum',
      breed: 'akhal-teke',
      sire_name: 'Sol de Ashgabat',
      dam_name: 'Estrela do Deserto',
      idade_meses: 46,
      sexo: 'M',
      pelagem: 'Dourado metálico',
      velocidade: 92,
      resistencia: 97,
      arranque: 87,
      temperamento: 76,
    },
  },
];

// --- Assinatura VIP ------------------------------------------------------
export const PRODUTOS_VIP: ProdutoVip[] = [
  {
    tipo: 'vip',
    id: 'vip-mensal',
    nome: 'VIP do Haras — 30 dias',
    descricao:
      'Status VIP por 30 dias: selo de haras VIP, bônus diário ampliado e acesso antecipado a edições limitadas.',
    valor_brl: 19.9,
    dias: 30,
  },
];

// --- Planos de assinatura (recorrência mensal via Asaas) -----------------
// Melhoria aprovada pelo Waldir em 2026-12-09, no molde das plataformas
// internacionais (Howrse: Pegasus/VIP; Horse Reality: Premium): sem taxa
// de adesão — a arrecadação vem da assinatura recorrente + pacotes.
// Benefícios: mesada diária em G$ (resgate no painel do haras) e desconto
// nas compras em G$ da Loja (aplicado dentro das RPCs comprar_*).
export interface PlanoAssinatura {
  id: string; // 'assinatura-vip' | 'assinatura-ouro'
  nivel: 'vip' | 'ouro';
  nome: string;
  descricao: string;
  valor_brl: number; // mensalidade
  mesada_g_dia: number; // G$ por dia, resgatável no painel
  desconto_loja_pct: number; // % de desconto nas compras em G$
}

export const PLANOS_ASSINATURA: PlanoAssinatura[] = [
  {
    id: 'assinatura-vip',
    nivel: 'vip',
    nome: 'Assinatura VIP',
    descricao:
      'Renova todo mês no Pix. Mesada de G$ 100 por dia, 10% de desconto em tudo da Loja em G$ e selo VIP no seu haras.',
    valor_brl: 19.9,
    mesada_g_dia: 100,
    desconto_loja_pct: 10,
  },
  {
    id: 'assinatura-ouro',
    nivel: 'ouro',
    nome: 'Assinatura VIP Ouro',
    descricao:
      'Para quem quer disputar o Cavalo de Ouro. Renova todo mês no Pix. Mesada de G$ 250 por dia, 20% de desconto em tudo da Loja em G$ e selo VIP Ouro no seu haras.',
    valor_brl: 39.9,
    mesada_g_dia: 250,
    desconto_loja_pct: 20,
  },
];

export function getPlanoAssinatura(id: string): PlanoAssinatura | undefined {
  return PLANOS_ASSINATURA.find((p) => p.id === id);
}

// --- Itens premium --------------------------------------------------------
export const ITENS_PREMIUM: ItemPremium[] = [
  {
    tipo: 'item_premium',
    id: 'premium-baia-ampliada',
    nome: 'Baia Premium Ampliada (edição real)',
    descricao: 'A baia premium do jogo, entregue no seu inventário.',
    valor_brl: 14.9,
    item_id: 'baia-premium',
  },
  {
    tipo: 'item_premium',
    id: 'premium-sela-inglesa',
    nome: 'Sela de Couro Inglesa (edição real)',
    descricao: 'A sela de couro inglesa do jogo, entregue no seu inventário.',
    valor_brl: 9.9,
    item_id: 'sela-couro-inglesa',
  },
];

export const PRODUTOS_REAIS: ProdutoReal[] = [
  ...PACOTES_G,
  ...CAVALOS_ELITE,
  ...PRODUTOS_VIP,
  ...ITENS_PREMIUM,
];

export function getProdutoReal(id: string): ProdutoReal | undefined {
  return PRODUTOS_REAIS.find((p) => p.id === id);
}

export const ROTULO_TIPO: Record<ProdutoTipo, string> = {
  pacote_g: 'Pacote de G$',
  cavalo_elite: 'Cavalo de elite',
  vip: 'Assinatura VIP',
  item_premium: 'Item premium',
};
