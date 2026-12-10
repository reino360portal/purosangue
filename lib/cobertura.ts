// Cobertura / Criação (Fase 3): espelho client-side das regras da RPC
// cruzar_cavalos (supabase/fase3.sql).
// * Custo: G$ 2.000 por cobertura.
// * Pai e mãe do mesmo haras, adultos (idade EFETIVA >= 24 meses).
// * A égua precisa de energia efetiva >= 50 e 7 dias desde a última
//   cobertura. O potro nasce com idade 0 e só estreia aos 12 meses
//   efetivos (guarda na RPC correr_corrida, só p/ nascidos no jogo).
// * Idade EFETIVA = idade_meses + meses completos desde created_at
//   (espelho da função SQL idade_efetiva_meses).
// Se as colunas da Fase 3 ainda não existirem (migration pendente), a
// seção de cobertura simplesmente não aparece.

import { energiaEfetiva } from './energia';
import { hojeCampoGrande } from './treino';

export const CUSTO_COBERTURA_G = 2000;
export const IDADE_MINIMA_COBERTURA_MESES = 24;
export const ENERGIA_MINIMA_COBERTURA = 50;
export const COOLDOWN_COBERTURA_DIAS = 7;
export const IDADE_ESTREIA_MESES = 12;

interface ComIdade {
  idade_meses: number;
  created_at: string;
}

// Meses completos entre created_at e agora + idade registrada.
export function idadeEfetivaMeses(h: ComIdade, agora: Date = new Date()): number {
  const nasc = new Date(h.created_at);
  if (Number.isNaN(nasc.getTime())) return h.idade_meses;
  let meses =
    (agora.getFullYear() - nasc.getFullYear()) * 12 +
    (agora.getMonth() - nasc.getMonth());
  // O mês corrente só conta quando o dia do "aniversário" já passou
  if (agora.getDate() < nasc.getDate()) meses -= 1;
  return h.idade_meses + Math.max(0, meses);
}

// "8 meses" · "1 ano" · "3 anos e 4 meses"
export function textoIdade(meses: number, lang: 'pt' | 'en' = 'pt'): string {
  if (lang === 'en') {
    if (meses < 12) return `${meses} ${meses === 1 ? 'month' : 'months'}`;
    const anosEn = Math.floor(meses / 12);
    const restoEn = meses % 12;
    const baseEn = `${anosEn} ${anosEn === 1 ? 'year' : 'years'}`;
    return restoEn > 0
      ? `${baseEn} and ${restoEn} ${restoEn === 1 ? 'month' : 'months'}`
      : baseEn;
  }
  if (meses < 12) return `${meses} ${meses === 1 ? 'mês' : 'meses'}`;
  const anos = Math.floor(meses / 12);
  const resto = meses % 12;
  const base = `${anos} ${anos === 1 ? 'ano' : 'anos'}`;
  return resto > 0
    ? `${base} e ${resto} ${resto === 1 ? 'mês' : 'meses'}`
    : base;
}

interface ComCobertura extends ComIdade {
  energia?: number | null;
  energia_em?: string | null;
  ultima_cobertura?: string | null;
}

// A migration da Fase 3 já foi aplicada? (colunas presentes no retorno)
export function temCobertura(h: object): boolean {
  return 'pai_id' in h && 'ultima_cobertura' in h;
}

// Dias completos desde a última cobertura (null = nunca cobriu)
export function diasDesdeCobertura(
  h: ComCobertura,
  agora: Date = new Date(),
): number | null {
  if (!h.ultima_cobertura) return null;
  const parse = (s: string) => {
    const [a, m, d] = s.slice(0, 10).split('-').map(Number);
    return Date.UTC(a, m - 1, d);
  };
  const dias = Math.round(
    (parse(hojeCampoGrande(agora)) - parse(h.ultima_cobertura)) / 86_400_000,
  );
  return Number.isNaN(dias) ? null : dias;
}

// Motivo de inelegibilidade do garanhão (null = pode cobrir)
export function motivoPai(h: ComCobertura, lang: 'pt' | 'en' = 'pt'): string | null {
  const idade = idadeEfetivaMeses(h);
  if (idade < IDADE_MINIMA_COBERTURA_MESES) {
    return lang === 'en'
      ? `too young (${idade} months — min. ${IDADE_MINIMA_COBERTURA_MESES})`
      : `jovem demais (${idade} meses — mín. ${IDADE_MINIMA_COBERTURA_MESES})`;
  }
  return null;
}

// Motivo de inelegibilidade da égua (null = pode cobrir)
export function motivoMae(h: ComCobertura, lang: 'pt' | 'en' = 'pt'): string | null {
  const idade = idadeEfetivaMeses(h);
  if (idade < IDADE_MINIMA_COBERTURA_MESES) {
    return lang === 'en'
      ? `too young (${idade} months — min. ${IDADE_MINIMA_COBERTURA_MESES})`
      : `jovem demais (${idade} meses — mín. ${IDADE_MINIMA_COBERTURA_MESES})`;
  }
  const energia = energiaEfetiva(h);
  if (energia < ENERGIA_MINIMA_COBERTURA) {
    return lang === 'en' ? `low energy (⚡ ${energia} — min. ${ENERGIA_MINIMA_COBERTURA})` : `energia baixa (⚡ ${energia} — mín. ${ENERGIA_MINIMA_COBERTURA})`;
  }
  const dias = diasDesdeCobertura(h);
  if (dias !== null && dias < COOLDOWN_COBERTURA_DIAS) {
    const faltam = COOLDOWN_COBERTURA_DIAS - dias;
    return lang === 'en' ? `bred ${dias} ${dias === 1 ? 'day' : 'days'} ago — ${faltam} ${faltam === 1 ? 'day' : 'days'} to go` : `cobriu há ${dias} ${dias === 1 ? 'dia' : 'dias'} — faltam ${faltam} ${faltam === 1 ? 'dia' : 'dias'}`;
  }
  return null;
}
