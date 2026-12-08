// Catálogo da Loja em G$ (moeda virtual): cavalos de raça nomeados e
// itens do jogo. Este arquivo é o ESPELHO dos dados semeados nas tabelas
// `catalog_horses` e `items` (ver supabase/schema.sql): as páginas usam o
// banco quando o Supabase está configurado e caem para esta lista quando
// não está (ex.: prévia sem backend). Se mudar um preço aqui, mude no
// schema também — a fonte oficial de preço na compra é o BANCO (as
// funções RPC leem o preço da tabela, nunca do navegador).
import type { CatalogHorse, Item } from './types';

// 10 exemplares de elite — um por raça, com pedigree fictício de campeões
// (nomes originais do jogo, como num catálogo de leilão de haras).
export const CAVALOS_LOJA_G: Omit<CatalogHorse, 'id'>[] = [
  {
    nome: 'Gaúcho Serrano',
    breed: 'crioulo',
    sire_name: 'BT Faceiro',
    dam_name: 'Serrana do Pago',
    idade_meses: 60,
    sexo: 'M',
    pelagem: 'Gateado',
    velocidade: 74,
    resistencia: 90,
    arranque: 70,
    temperamento: 82,
    preco_g: 7600,
  },
  {
    nome: 'Sublime da Marcha',
    breed: 'mangalarga-marchador',
    sire_name: 'Fator da Marcha',
    dam_name: 'Sublime Herdeira',
    idade_meses: 54,
    sexo: 'F',
    pelagem: 'Tordilha',
    velocidade: 76,
    resistencia: 85,
    arranque: 72,
    temperamento: 90,
    preco_g: 9800,
  },
  {
    nome: 'Dash Relâmpago',
    breed: 'quarto-de-milha',
    sire_name: 'Dash For Cash Jr.',
    dam_name: 'Miss Relâmpago',
    idade_meses: 48,
    sexo: 'M',
    pelagem: 'Castanho',
    velocidade: 93,
    resistencia: 70,
    arranque: 95,
    temperamento: 74,
    preco_g: 11500,
  },
  {
    nome: 'Imperador do Deserto',
    breed: 'puro-sangue-arabe',
    sire_name: 'Sultão de Marawan',
    dam_name: 'Princesa do Nilo',
    idade_meses: 66,
    sexo: 'M',
    pelagem: 'Baio',
    velocidade: 84,
    resistencia: 95,
    arranque: 80,
    temperamento: 84,
    preco_g: 13900,
  },
  {
    nome: 'Faraó de Sevilha',
    breed: 'andaluz',
    sire_name: 'Faraó de Cartuja',
    dam_name: 'Sevilhana Real',
    idade_meses: 72,
    sexo: 'M',
    pelagem: 'Tordilho',
    velocidade: 78,
    resistencia: 80,
    arranque: 82,
    temperamento: 88,
    preco_g: 15800,
  },
  {
    nome: 'Dama de Lisboa',
    breed: 'lusitano',
    sire_name: 'Veiga de Alter',
    dam_name: 'Lisboa Dourada',
    idade_meses: 58,
    sexo: 'F',
    pelagem: 'Palomino',
    velocidade: 80,
    resistencia: 82,
    arranque: 84,
    temperamento: 86,
    preco_g: 16500,
  },
  {
    nome: 'Barão de Hanôver',
    breed: 'hanoveriano',
    sire_name: 'Barão de Celle',
    dam_name: 'Condessa de Verden',
    idade_meses: 62,
    sexo: 'M',
    pelagem: 'Castanho escuro',
    velocidade: 82,
    resistencia: 84,
    arranque: 80,
    temperamento: 80,
    preco_g: 18900,
  },
  {
    nome: 'Trovão de Ascot',
    breed: 'puro-sangue-ingles',
    sire_name: 'Trovão de Newmarket',
    dam_name: 'Lady Ascot',
    idade_meses: 44,
    sexo: 'M',
    pelagem: 'Alazão',
    velocidade: 97,
    resistencia: 88,
    arranque: 91,
    temperamento: 68,
    preco_g: 21000,
  },
  {
    nome: 'Noite da Frísia',
    breed: 'frisio',
    sire_name: 'Imperador Negro',
    dam_name: 'Noite de Leeuwarden',
    idade_meses: 70,
    sexo: 'F',
    pelagem: 'Negro',
    velocidade: 77,
    resistencia: 86,
    arranque: 83,
    temperamento: 89,
    preco_g: 23500,
  },
  {
    nome: 'Ouro de Karakum',
    breed: 'akhal-teke',
    sire_name: 'Sol de Ashgabat',
    dam_name: 'Lua do Deserto',
    idade_meses: 56,
    sexo: 'M',
    pelagem: 'Dourado metálico',
    velocidade: 89,
    resistencia: 96,
    arranque: 84,
    temperamento: 73,
    preco_g: 26000,
  },
];

export const ITENS_G: Item[] = [
  {
    id: 'racao-premium',
    nome: 'Ração Premium de Competição',
    descricao: 'Nutrição de alto desempenho para cavalos atletas. Consumível.',
    preco_g: 350,
    tipo: 'consumivel',
  },
  {
    id: 'suplemento-performance',
    nome: 'Suplemento de Performance',
    descricao: 'Complexo vitamínico e mineral de uso contínuo. Consumível.',
    preco_g: 620,
    tipo: 'consumivel',
  },
  {
    id: 'ferraduras-competicao',
    nome: 'Ferraduras de Competição',
    descricao: 'Liga leve de corrida, jogo completo trocado por ferrador mestre.',
    preco_g: 890,
    tipo: 'equipamento',
  },
  {
    id: 'kit-veterinario',
    nome: 'Kit Veterinário Completo',
    descricao: 'Atendimento e prevenção: vacinas, vermífugos e exames de rotina.',
    preco_g: 1200,
    tipo: 'consumivel',
  },
  {
    id: 'sela-couro-inglesa',
    nome: 'Sela de Couro Inglesa',
    descricao: 'Couro legítimo feito à mão, armação de corrida sob medida.',
    preco_g: 2400,
    tipo: 'equipamento',
  },
  {
    id: 'baia-premium',
    nome: 'Baia Premium Ampliada',
    descricao: 'Baia espaçosa com cama de maravalha premium e bebedouro automático.',
    preco_g: 3900,
    tipo: 'estrutura',
  },
];

export function formatG(valor: number): string {
  return `G$ ${valor.toLocaleString('pt-BR')}`;
}

export function formatBRL(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
