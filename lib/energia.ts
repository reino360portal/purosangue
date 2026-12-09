// Energia e fadiga (Fase 1): espelho client-side da regra do banco.
// O cavalo guarda `energia` (0..100) em `energia_em`; a energia efetiva
// regenera +10 por hora decorrida. Correr exige >= 30 e gasta 30.
// Se os campos ainda não existirem (migration pendente), assume 100.

export const ENERGIA_MINIMA_CORRIDA = 30;

interface ComEnergia {
  energia?: number | null;
  energia_em?: string | null;
}

export function energiaEfetiva(h: ComEnergia, agora: Date = new Date()): number {
  if (typeof h.energia !== 'number' || !h.energia_em) return 100;
  const horas = Math.floor(
    (agora.getTime() - new Date(h.energia_em).getTime()) / 3_600_000,
  );
  if (horas <= 0) return Math.min(100, h.energia);
  return Math.min(100, h.energia + horas * 10);
}

export function podeCorrer(h: ComEnergia): boolean {
  return energiaEfetiva(h) >= ENERGIA_MINIMA_CORRIDA;
}
