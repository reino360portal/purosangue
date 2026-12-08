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

// --- Pacotes de G$ (valores aprovados pelo Waldir) ---------------------
export const PACOTES_G: PacoteG[] = [
  {
    tipo: 'pacote_g',
    id: 'pacote-essencial',
    nome: 'Pacote Essencial',
    descricao: 'G$ 1.200 para começar: rações, cuidados e os primeiros itens do haras.',
    valor_brl: 9.9,
    creditos_g: 1200,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-criador',
    nome: 'Pacote Criador',
    descricao: 'G$ 4.200 para investir em plantel, itens premium e mercado.',
    valor_brl: 29.9,
    creditos_g: 4200,
  },
  {
    tipo: 'pacote_g',
    id: 'pacote-magnata',
    nome: 'Pacote Magnata',
    descricao: 'G$ 16.000 para disputar os exemplares mais raros da Loja e do Mercado.',
    valor_brl: 99.9,
    creditos_g: 16000,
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
