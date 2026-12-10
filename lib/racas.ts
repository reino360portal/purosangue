// Catálogo de raças do Puro Sangue — as 10 raças reais vendidas na Loja.
// Preços em G$ (moeda virtual do jogo) e bônus de valorização: a cada
// vitória em corrida, o valor de mercado do cavalo sobe `winBonusG`
// (raças mais raras e prestigiadas valorizam mais). Os valores-base
// batem com o jogo (protótipo): Crioulo ~G$ 7.600, Akhal-Teke ~G$ 26.000,
// bônus de vitória de G$ 1.430 (Crioulo) até G$ 2.860 (Akhal-Teke).

export interface Raca {
  id: string; // slug gravado em horses.breed
  nome: string;
  nomeEn: string;
  origem: string;
  descricao: string;
  precoBaseG: number; // preço típico de um exemplar na Loja
  precoMaxG: number; // teto para exemplares de linhagem superior
  winBonusG: number; // valorização do valor de mercado a cada vitória
  raridade: 'clássica' | 'nobre' | 'elite' | 'lendária';
  // Faixas típicas dos atributos (1–100) para gerar fichas realistas
  velocidade: [number, number];
  resistencia: [number, number];
  arranque: [number, number];
  temperamento: [number, number];
}

export const RACAS: Raca[] = [
  {
    id: 'crioulo',
    nome: 'Crioulo',
    nomeEn: 'Criollo',
    origem: 'Brasil (Sul) / América do Sul',
    descricao:
      'O cavalo do campo sul-americano: rústico, resistente e de coragem lendária. Estrela do Freio de Ouro, é a base sólida de qualquer haras sério.',
    precoBaseG: 7600,
    precoMaxG: 9900,
    winBonusG: 1430,
    raridade: 'clássica',
    velocidade: [62, 78],
    resistencia: [78, 94],
    arranque: [60, 76],
    temperamento: [70, 88],
  },
  {
    id: 'mangalarga-marchador',
    nome: 'Mangalarga Marchador',
    nomeEn: 'Mangalarga Marchador',
    origem: 'Brasil (Minas Gerais)',
    descricao:
      'A raça nacional brasileira: marcha batida e picada de conforto incomparável, elegância e docilidade. Patrimônio genético do Brasil.',
    precoBaseG: 9800,
    precoMaxG: 12800,
    winBonusG: 1600,
    raridade: 'clássica',
    velocidade: [64, 80],
    resistencia: [76, 90],
    arranque: [62, 78],
    temperamento: [78, 94],
  },
  {
    id: 'quarto-de-milha',
    nome: 'Quarto de Milha',
    nomeEn: 'Quarter Horse',
    origem: 'Estados Unidos',
    descricao:
      'O animal mais rápido do mundo nos 402 metros. Explosão muscular e arranque fulminante: o rei das provas curtas e do trabalho com gado.',
    precoBaseG: 11500,
    precoMaxG: 14900,
    winBonusG: 1800,
    raridade: 'nobre',
    velocidade: [84, 96],
    resistencia: [62, 78],
    arranque: [88, 98],
    temperamento: [66, 84],
  },
  {
    id: 'puro-sangue-arabe',
    nome: 'Puro-Sangue Árabe',
    nomeEn: 'Arabian',
    origem: 'Península Arábica',
    descricao:
      'A raça mais antiga do mundo. Resistência sobrenatural, cabeça esculpida e inteligência rara — o sangue que fundou quase todas as raças modernas.',
    precoBaseG: 13900,
    precoMaxG: 17900,
    winBonusG: 2000,
    raridade: 'nobre',
    velocidade: [76, 90],
    resistencia: [88, 98],
    arranque: [72, 86],
    temperamento: [74, 90],
  },
  {
    id: 'andaluz',
    nome: 'Andaluz (Pura Raça Espanhola)',
    nomeEn: 'Andalusian (Pure Spanish Horse)',
    origem: 'Espanha (Andaluzia)',
    descricao:
      'O cavalo dos reis da Espanha: presença majestosa, movimentos elevados e temperamento nobre. Criado há séculos nas reais cavalariças.',
    precoBaseG: 15800,
    precoMaxG: 20400,
    winBonusG: 2150,
    raridade: 'elite',
    velocidade: [70, 84],
    resistencia: [72, 86],
    arranque: [74, 88],
    temperamento: [80, 95],
  },
  {
    id: 'lusitano',
    nome: 'Lusitano (Puro-Sangue Lusitano)',
    nomeEn: 'Lusitano',
    origem: 'Portugal',
    descricao:
      'O cavalo de toureio e de alta escola de Portugal: corajoso, ágil e de uma nobreza que se vê de longe. Sangue guerreiro e artista.',
    precoBaseG: 16500,
    precoMaxG: 21400,
    winBonusG: 2200,
    raridade: 'elite',
    velocidade: [72, 86],
    resistencia: [74, 88],
    arranque: [76, 90],
    temperamento: [78, 93],
  },
  {
    id: 'hanoveriano',
    nome: 'Hanoveriano',
    nomeEn: 'Hanoverian',
    origem: 'Alemanha (Hanôver)',
    descricao:
      'A elite do esporte equestre europeu: salto e adestramento de nível olímpico, criados sob o controle mais rigoroso de pedigree do mundo.',
    precoBaseG: 18900,
    precoMaxG: 24500,
    winBonusG: 2400,
    raridade: 'elite',
    velocidade: [74, 88],
    resistencia: [76, 90],
    arranque: [72, 86],
    temperamento: [72, 88],
  },
  {
    id: 'puro-sangue-ingles',
    nome: 'Puro-Sangue Inglês',
    nomeEn: 'Thoroughbred',
    origem: 'Inglaterra',
    descricao:
      'O cavalo de corrida definitivo. Trezentos anos de seleção pela velocidade produziram o atleta que domina os turfees de todo o planeta.',
    precoBaseG: 21000,
    precoMaxG: 27300,
    winBonusG: 2600,
    raridade: 'elite',
    velocidade: [90, 99],
    resistencia: [80, 94],
    arranque: [84, 96],
    temperamento: [58, 80],
  },
  {
    id: 'frisio',
    nome: 'Frísio',
    nomeEn: 'Friesian',
    origem: 'Países Baixos (Frísia)',
    descricao:
      'O gigante negro da Frísia: pelagem negra absoluta, crinas longas e um trote que parece coreografia. O cavalo mais fotogênico do mundo.',
    precoBaseG: 23500,
    precoMaxG: 30500,
    winBonusG: 2700,
    raridade: 'lendária',
    velocidade: [70, 84],
    resistencia: [78, 92],
    arranque: [76, 90],
    temperamento: [80, 95],
  },
  {
    id: 'akhal-teke',
    nome: 'Akhal-Teke',
    nomeEn: 'Akhal-Teke',
    origem: 'Turcomenistão',
    descricao:
      'O cavalo dourado do deserto de Karakum: pelagem metálica que brilha como ouro, resistência extrema e raridade absoluta — tesouro nacional do Turcomenistão.',
    precoBaseG: 26000,
    precoMaxG: 33800,
    winBonusG: 2860,
    raridade: 'lendária',
    velocidade: [82, 94],
    resistencia: [90, 99],
    arranque: [78, 90],
    temperamento: [64, 84],
  },
];

export function getRaca(id: string): Raca | undefined {
  return RACAS.find((r) => r.id === id);
}

export function nomeRaca(id: string, lang: 'pt' | 'en' = 'pt'): string {
  const r = getRaca(id);
  if (!r) return id;
  return lang === 'en' ? r.nomeEn : r.nome;
}

// Bônus de valorização por vitória da raça (0 se a raça não existir).
export function winBonusDaRaca(id: string): number {
  return getRaca(id)?.winBonusG ?? 1000;
}
