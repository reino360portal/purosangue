// Treino (Fase 2): espelho client-side das regras da RPC treinar_cavalo
// (supabase/fase2.sql). Cada treino: +1 num atributo (teto 99), custa 20
// de energia efetiva, máximo 3 por dia por cavalo (dia em
// America/Campo_Grande). Se as colunas ainda não existirem (migration
// pendente), a seção de treino simplesmente não aparece.

export const ENERGIA_MINIMA_TREINO = 20;
export const CUSTO_ENERGIA_TREINO = 20;
export const TREINOS_MAX_DIA = 3;
export const ATRIBUTO_MAXIMO = 99;

export type AtributoTreinavel = 'velocidade' | 'resistencia' | 'arranque';

export const ATRIBUTOS_TREINAVEIS: { id: AtributoTreinavel; rotulo: string; rotuloEn: string }[] = [
  { id: 'velocidade', rotulo: 'Velocidade', rotuloEn: 'Speed' },
  { id: 'resistencia', rotulo: 'Resistência', rotuloEn: 'Stamina' },
  { id: 'arranque', rotulo: 'Arranque', rotuloEn: 'Start' },
];

interface ComTreino {
  treinos_dia?: string | null;
  treinos_count?: number | null;
}

// A migration da Fase 2 já foi aplicada? (colunas presentes no retorno)
export function temTreino(h: ComTreino): boolean {
  return typeof h.treinos_count === 'number';
}

// Data de hoje (AAAA-MM-DD) em America/Campo_Grande
export function hojeCampoGrande(agora: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Campo_Grande',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(agora);
}

// Quantos treinos o cavalo já fez HOJE (zera quando muda o dia)
export function treinosHoje(h: ComTreino): number {
  if (!temTreino(h) || !h.treinos_dia) return 0;
  return h.treinos_dia.slice(0, 10) === hojeCampoGrande()
    ? (h.treinos_count as number)
    : 0;
}
