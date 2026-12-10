// Selo de referência do Mercado: compara o preço do anúncio com o
// valor de mercado do cavalo (valor_mercado_g).
// <= 100% → verde "preço justo" · 101–130% → neutro · > 130% → vermelho.

export interface RefPreco {
  pct: number;
  rotulo: string;
  cor: string;
}

export function refPreco(
  precoG: number,
  valorG: number,
  lang: 'pt' | 'en' = 'pt',
): RefPreco | null {
  if (!valorG || valorG <= 0) return null;
  const pct = Math.round((precoG / valorG) * 100);
  if (pct <= 100) {
    return { pct, rotulo: lang === 'en' ? `${pct}% of value · fair price` : `${pct}% do valor · preço justo`, cor: '#4ade80' };
  }
  if (pct <= 130) {
    return { pct, rotulo: lang === 'en' ? `${pct}% of value` : `${pct}% do valor`, cor: '#d8c690' };
  }
  return { pct, rotulo: lang === 'en' ? `${pct}% of value · above value` : `${pct}% do valor · acima do valor`, cor: '#f87171' };
}
