// Galinheiro da Fazendinha: espelho client-side das regras do banco
// (supabase/galinheiro.sql).
// * Comprar galinha: G$ 60 cada, máximo 10 galinhas.
// * Produção: 1 ovo por galinha a cada 6h, acumulando até 60 ovos.
// * Coletar manda os ovos para o inventário (item 'ovos'); a venda é
//   G$ 5/un via vender_producao.
// Se a tabela ainda não existir (migration pendente), a página mostra
// o galinheiro zerado e os botões devolvem o erro da RPC.

export const PRECO_GALINHA_G = 60; // G$ por galinha
export const MAX_GALINHAS = 10; // teto de galinhas por haras
export const HORAS_POR_OVO = 6; // 1 ovo por galinha a cada 6h
export const TETO_OVOS = 60; // máximo de ovos acumulados esperando coleta
export const PRECO_VENDA_OVO_G = 5; // G$ por ovo (vender_producao)
export const PRECO_OVOS_LOJA_G = 8; // preco_g de referência do item 'ovos'

// Linha da tabela galinheiro (espelho de supabase/galinheiro.sql)
export interface Galinheiro {
  owner_id: string;
  galinhas: number;
  ultima_coleta: string; // ISO — início do ciclo de postura corrente
}

// Ovos prontos para coletar: só contam os ciclos COMPLETOS de 6h
// desde ultima_coleta (o resto fracionário continua contando para o
// próximo ovo), com teto de TETO_OVOS. Mesmo cálculo de
// public.ovos_disponiveis / public.coletar_ovos no banco.
export function ovosProntos(
  galinhas: number,
  ultimaColeta: string | Date,
  agora: Date = new Date(),
): number {
  if (!galinhas || galinhas <= 0) return 0;
  const decorridoMs = agora.getTime() - new Date(ultimaColeta).getTime();
  if (decorridoMs <= 0) return 0;
  const ciclos = Math.floor(decorridoMs / (HORAS_POR_OVO * 3_600_000));
  return Math.min(TETO_OVOS, galinhas * ciclos);
}
