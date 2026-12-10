// Classes dos cavalos (Fase 2): espelho client-side da regra do banco
// (função public.classe_cavalo em supabase/fase2.sql).
// Índice = round((velocidade + resistência + arranque) / 3).
// Classes: D < 70 · C 70–79 · B 80–89 · A >= 90.

export type Classe = 'D' | 'C' | 'B' | 'A';

export interface AtributosCavalo {
  velocidade: number;
  resistencia: number;
  arranque: number;
}

export function indiceCavalo(h: AtributosCavalo): number {
  return Math.round((h.velocidade + h.resistencia + h.arranque) / 3);
}

export function classeDoIndice(indice: number): Classe {
  if (indice >= 90) return 'A';
  if (indice >= 80) return 'B';
  if (indice >= 70) return 'C';
  return 'D';
}

export function classeCavalo(h: AtributosCavalo): Classe {
  return classeDoIndice(indiceCavalo(h));
}

export interface InfoClasse {
  rotulo: string;
  rotuloEn: string;
  cor: string; // texto/borda do selo
  fundo: string; // fundo do selo
}

// D cinza · C bronze · B prata/azul · A dourado
export const INFO_CLASSE: Record<Classe, InfoClasse> = {
  D: { rotulo: 'Classe D', rotuloEn: 'Class D', cor: '#9ca3af', fundo: 'rgba(156, 163, 175, 0.12)' },
  C: { rotulo: 'Classe C', rotuloEn: 'Class C', cor: '#d08a4a', fundo: 'rgba(205, 127, 50, 0.15)' },
  B: { rotulo: 'Classe B', rotuloEn: 'Class B', cor: '#93c5fd', fundo: 'rgba(147, 197, 253, 0.12)' },
  A: { rotulo: 'Classe A', rotuloEn: 'Class A', cor: '#f7c54a', fundo: 'rgba(247, 197, 74, 0.14)' },
};

// Prêmios em G$ do pódio (1º, 2º, 3º) por classe — espelho da RPC.
export const PREMIOS_POR_CLASSE: Record<Classe, [number, number, number]> = {
  D: [800, 300, 150],
  C: [1000, 400, 200],
  B: [1300, 500, 250],
  A: [1800, 700, 350],
};

export interface DistanciaInfo {
  metros: number;
  rotulo: string;
  rotuloEn: string;
  apelido: string;
  apelidoEn: string;
}

export const DISTANCIAS: DistanciaInfo[] = [
  { metros: 1000, rotulo: '1.000 m', rotuloEn: '1,000 m', apelido: 'tiro curto', apelidoEn: 'sprint' },
  { metros: 1400, rotulo: '1.400 m', rotuloEn: '1,400 m', apelido: 'clássica', apelidoEn: 'classic' },
  { metros: 2000, rotulo: '2.000 m', rotuloEn: '2,000 m', apelido: 'fundo', apelidoEn: 'long distance' },
];
