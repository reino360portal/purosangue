// Fazendinha do Haras: espelho client-side das regras do banco
// (supabase/fazendinha.sql). Plantação em 6 canteiros + tanque de
// peixes em fases, tudo em tempo real e moeda G$.
// * A colheita vai para o inventário: alimenta os cavalos (energia via
//   usar_item) e o excedente é vendido em G$ (vender_producao).
// * Peixes crescem alevino → juvenil → adulto; ração adianta 20% do
//   tempo da espécie; adulto é pescado e vendido em G$.
// Se as tabelas ainda não existirem (migration pendente), as páginas
// mostram o aviso "a Fazendinha está sendo plantada".

export const CANTEIROS_TOTAL = 6;
export const PRECO_RACAO_PEIXE_G = 30; // preço na Loja em G$
export const MILHO_PARA_RACAO = 3; // 3 🌽 → 1 ração de peixe
export const AJUDA_BONUS_G = 5; // G$ por regar a fazenda de outro haras
export const AJUDA_MINUTOS = 30; // tempo que a rega adianta nos plantios

export interface Cultura {
  slug: string;
  nome: string;
  nomeEn: string;
  emoji: string;
  tempoHoras: number; // tempo real até poder colher
  custoSemente: number; // G$
  colheitaQtd: number; // unidades que vão para o inventário
  precoVenda: number; // G$ por unidade (vender_producao)
  energiaCavalo: number; // energia restaurada ao dar ao cavalo
}

export const CULTURAS: Cultura[] = [
  { slug: 'cenoura', nome: 'Cenoura', nomeEn: 'Carrot', emoji: '🥕', tempoHoras: 2, custoSemente: 20, colheitaQtd: 6, precoVenda: 8, energiaCavalo: 10 },
  { slug: 'milho', nome: 'Milho', nomeEn: 'Corn', emoji: '🌽', tempoHoras: 4, custoSemente: 35, colheitaQtd: 6, precoVenda: 12, energiaCavalo: 15 },
  { slug: 'capim', nome: 'Capim', nomeEn: 'Grass', emoji: '🌱', tempoHoras: 3, custoSemente: 15, colheitaQtd: 8, precoVenda: 6, energiaCavalo: 12 },
  { slug: 'trigo', nome: 'Trigo', nomeEn: 'Wheat', emoji: '🌾', tempoHoras: 6, custoSemente: 40, colheitaQtd: 6, precoVenda: 15, energiaCavalo: 18 },
  { slug: 'aveia', nome: 'Aveia', nomeEn: 'Oats', emoji: '🌾', tempoHoras: 8, custoSemente: 50, colheitaQtd: 5, precoVenda: 18, energiaCavalo: 20 },
  { slug: 'alfafa', nome: 'Alfafa', nomeEn: 'Alfalfa', emoji: '🌿', tempoHoras: 12, custoSemente: 80, colheitaQtd: 5, precoVenda: 25, energiaCavalo: 30 },
];

export function culturaPorSlug(slug: string): Cultura | undefined {
  return CULTURAS.find((c) => c.slug === slug);
}

export interface EspeciePeixe {
  slug: string;
  nome: string;
  nomeEn: string;
  emoji: string; // ícone lúdico da espécie
  tempoHoras: number; // tempo real até virar adulto (sem bônus)
  precoCompra: number; // G$ por alevino
  precoVenda: number; // G$ por peixe adulto pescado
}

export const ESPECIES_PEIXE: EspeciePeixe[] = [
  { slug: 'tilapia', nome: 'Tilápia', nomeEn: 'Tilapia', emoji: '🐟', tempoHoras: 24, precoCompra: 15, precoVenda: 40 },
  { slug: 'tambaqui', nome: 'Tambaqui', nomeEn: 'Tambaqui', emoji: '🐠', tempoHoras: 48, precoCompra: 40, precoVenda: 120 },
  { slug: 'pirarucu', nome: 'Pirarucu', nomeEn: 'Pirarucu', emoji: '🐟', tempoHoras: 96, precoCompra: 120, precoVenda: 400 },
];

export function especiePorSlug(slug: string): EspeciePeixe | undefined {
  return ESPECIES_PEIXE.find((e) => e.slug === slug);
}

// Linhas das tabelas da Fazendinha (espelho de supabase/fazendinha.sql)
export interface Plantio {
  id: string;
  owner_id: string;
  canteiro: number;
  cultura: string;
  plantado_em: string; // ISO
}

export interface PeixeLote {
  id: string;
  owner_id: string;
  especie: string;
  quantidade: number;
  iniciado_em: string; // ISO
  bonus_horas: number; // tempo adiantado com ração
  ultima_racao_em: string | null;
}

export interface ProgressoTempo {
  fracao: number; // 0..1
  restanteMs: number; // 0 quando pronto
  pronto: boolean;
}

// Progresso de um plantio: pronto quando decorreu o tempo da cultura
// desde plantado_em (a rega de visitantes move plantado_em para trás,
// o que acelera a colheita — o cálculo já reflete isso).
export function progressoPlantio(
  p: Pick<Plantio, 'plantado_em' | 'cultura'>,
  agora: Date = new Date(),
): ProgressoTempo {
  const cultura = culturaPorSlug(p.cultura);
  const totalMs = (cultura?.tempoHoras ?? 0) * 3_600_000;
  const decorrido = agora.getTime() - new Date(p.plantado_em).getTime();
  if (totalMs <= 0) return { fracao: 1, restanteMs: 0, pronto: true };
  const fracao = Math.min(1, Math.max(0, decorrido / totalMs));
  return {
    fracao,
    restanteMs: Math.max(0, totalMs - decorrido),
    pronto: decorrido >= totalMs,
  };
}

// Progresso de um lote de peixes: o tempo efetivo é o decorrido real
// MAIS o bônus acumulado com ração.
export function progressoPeixe(
  lote: Pick<PeixeLote, 'especie' | 'iniciado_em' | 'bonus_horas'>,
  agora: Date = new Date(),
): ProgressoTempo {
  const especie = especiePorSlug(lote.especie);
  const totalHoras = especie?.tempoHoras ?? 0;
  const decorridoHoras =
    (agora.getTime() - new Date(lote.iniciado_em).getTime()) / 3_600_000 +
    (lote.bonus_horas || 0);
  if (totalHoras <= 0) return { fracao: 1, restanteMs: 0, pronto: true };
  const fracao = Math.min(1, Math.max(0, decorridoHoras / totalHoras));
  return {
    fracao,
    restanteMs: Math.max(0, (totalHoras - decorridoHoras) * 3_600_000),
    pronto: decorridoHoras >= totalHoras,
  };
}

export type FasePeixe = 'alevino' | 'juvenil' | 'adulto';

export const ROTULO_FASE_PEIXE: Record<FasePeixe, string> = {
  alevino: 'Alevino',
  juvenil: 'Juvenil',
  adulto: 'Adulto',
};

export const ROTULO_FASE_PEIXE_EN: Record<FasePeixe, string> = {
  alevino: 'Fingerling',
  juvenil: 'Juvenile',
  adulto: 'Adult',
};

export const EMOJI_FASE_PEIXE: Record<FasePeixe, string> = {
  alevino: '🫧',
  juvenil: '🐟',
  adulto: '🐠',
};

// Fase do lote pela fração do crescimento: < 1/3 alevino, até 100%
// juvenil, completo = adulto (pronto para pescar).
export function fasePeixe(
  lote: Pick<PeixeLote, 'especie' | 'iniciado_em' | 'bonus_horas'>,
  agora: Date = new Date(),
): FasePeixe {
  const { fracao, pronto } = progressoPeixe(lote, agora);
  if (pronto) return 'adulto';
  return fracao < 1 / 3 ? 'alevino' : 'juvenil';
}

// "45s" · "12min" · "1h 23min" · "2d 3h"
export function formatarContagem(ms: number): string {
  const seg = Math.ceil(ms / 1000);
  if (seg <= 60) return `${seg}s`;
  const min = Math.floor(seg / 60);
  if (min < 60) return `${min}min`;
  const horas = Math.floor(min / 60);
  const minResto = min % 60;
  if (horas < 24) return minResto > 0 ? `${horas}h ${minResto}min` : `${horas}h`;
  const dias = Math.floor(horas / 24);
  const horasResto = horas % 24;
  return horasResto > 0 ? `${dias}d ${horasResto}h` : `${dias}d`;
}

// Mensagens amigáveis para os códigos de erro das RPCs da Fazendinha
export const ERROS_FAZENDINHA: Record<string, string> = {
  sem_login: 'Faça login para continuar.',
  sem_saldo: 'Saldo em G$ insuficiente.',
  canteiro_ocupado: 'Este canteiro já está plantado.',
  canteiro_invalido: 'Canteiro inválido.',
  cultura_invalida: 'Cultura inválida.',
  especie_invalida: 'Espécie inválida.',
  quantidade_invalida: 'Quantidade inválida (1 a 100).',
  nao_pronto: 'Ainda não está pronto para colher.',
  nao_adulto: 'Os peixes ainda não estão adultos.',
  nao_encontrado: 'Não encontrado — talvez já tenha sido colhido ou pescado.',
  sem_estoque: 'Estoque insuficiente para vender essa quantidade.',
  item_invalido: 'Este item não pode ser vendido aqui.',
  sem_racao: 'Você não tem ração de peixe. Produza com milho 🌽 ou compre na Loja.',
  sem_milho: 'Você precisa de 3 🌽 milho para produzir a ração.',
  sem_item: 'Você não tem este item no estoque.',
  energia_cheia: 'Este cavalo já está com a energia cheia.',
  cavalo_alheio: 'Este cavalo não é seu.',
  propria_fazenda: 'Você não pode regar a sua própria fazenda.',
  ja_ajudou: 'Você já regou esta fazenda hoje. Volte amanhã!',
  muitas_galinhas: 'Você já tem o máximo de 10 galinhas no galinheiro.',
  sem_ovos: 'Ainda não há ovos para coletar. As galinhas levam 6h para pôr!',
};

export const ERROS_FAZENDINHA_EN: Record<string, string> = {
  sem_login: 'Log in to continue.',
  sem_saldo: 'Insufficient G$ balance.',
  canteiro_ocupado: 'This bed is already planted.',
  canteiro_invalido: 'Invalid bed.',
  cultura_invalida: 'Invalid crop.',
  especie_invalida: 'Invalid species.',
  quantidade_invalida: 'Invalid quantity (1 to 100).',
  nao_pronto: 'Not ready to harvest yet.',
  nao_adulto: 'The fish are not adults yet.',
  nao_encontrado: 'Not found — maybe already harvested or fished.',
  sem_estoque: 'Insufficient stock to sell that quantity.',
  item_invalido: 'This item cannot be sold here.',
  sem_racao: 'You have no fish feed. Make it with corn 🌽 or buy it in the Store.',
  sem_milho: 'You need 3 🌽 corn to make the feed.',
  sem_item: 'You do not have this item in stock.',
  energia_cheia: 'This horse already has full energy.',
  cavalo_alheio: 'This horse is not yours.',
  propria_fazenda: 'You cannot water your own farm.',
  ja_ajudou: 'You already watered this farm today. Come back tomorrow!',
  muitas_galinhas: 'You already have the maximum of 10 hens in the coop.',
  sem_ovos: 'No eggs to collect yet. Hens take 6h to lay!',
};

export function mensagemErroFazendinha(
  codigo: string | null | undefined,
  lang: 'pt' | 'en' = 'pt',
): string {
  if (lang === 'en') {
    if (!codigo) return 'Could not complete. Try again.';
    return ERROS_FAZENDINHA_EN[codigo] ?? 'Could not complete. Try again.';
  }
  if (!codigo) return 'Não foi possível concluir. Tente de novo.';
  return ERROS_FAZENDINHA[codigo] ?? 'Não foi possível concluir. Tente de novo.';
}
