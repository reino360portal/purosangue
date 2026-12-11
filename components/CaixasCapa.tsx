'use client';

// Fileira de quadros da capa refeita em HTML (pedido do Waldir em
// 2026-12-11): no poster os 5 quadros são DESENHO — não cabia um sexto.
// Esta fileira cobre a faixa desenhada (74,3%–82,4% da altura) com 6
// botões de verdade, no mesmo estilo visual, incluindo a FAZENDINHA em
// destaque dourado: muita gente entra por causa da fazenda e não achava.
// Os hrefs são os mesmos das antigas zonas de toque de app/page.tsx.

import Link from 'next/link';
import { useLang } from '../lib/i18n';

const CAIXAS = [
  { href: '/loja', icone: '♞︎', chave: 'caixaCriacao', destaque: false },
  { href: '/haras', icone: '⚑︎', chave: 'caixaCorridas', destaque: false },
  { href: '/haras', icone: '♥︎', chave: 'caixaReproducao', destaque: false },
  { href: '/mercado', icone: '⇆', chave: 'caixaMercado', destaque: false },
  { href: '/fazendinha', icone: '🌾', chave: 'caixaFazendinha', destaque: true },
  { href: '/loja', icone: '★︎', chave: 'caixaLoja', destaque: false },
] as const;

export default function CaixasCapa() {
  const { t } = useLang();
  return (
    <div className="caixas-capa">
      {CAIXAS.map((c) => (
        <Link
          key={c.chave}
          href={c.href}
          className={c.destaque ? 'caixa-capa caixa-capa-destaque' : 'caixa-capa'}
        >
          <span className="caixa-capa-icone">{c.icone}</span>
          <span className="caixa-capa-texto">{t[c.chave]}</span>
        </Link>
      ))}
    </div>
  );
}
