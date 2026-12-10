'use client';

import { useState } from 'react';
import {
  AFILIADOS,
  CATEGORIAS_AFILIADOS,
  type CategoriaAfiliado,
} from '../../lib/afiliados';
import { useLang } from '../../lib/i18n';

const CATEGORIAS_EN: Record<string, string> = {
  'Rações e Suplementos': 'Feed & Supplements',
  'Selas e Arreios': 'Saddles & Tack',
  'Equipamentos de Haras': 'Stable Equipment',
  'Cuidados e Veterinário': 'Care & Veterinary',
  'Vestuário Country': 'Country Clothing',
  'Cercas e Energia': 'Fences & Energy',
  'Ferramentas e Campo': 'Tools & Farm',
  'Irrigação e Horta': 'Irrigation & Garden',
  'Pecuária': 'Livestock',
  'Máquinas Leves': 'Light Machinery',
  'Sementes e Plantio': 'Seeds & Planting',
  'Agro e Utilidades': 'Agro & Utilities',
};

// Seção de produtos REAIS (afiliados): vitrine de produtos de verdade
// para cavalos, haras e campo, vendidos no TikTok Shop da AgroShop.
// A compra acontece lá, pelo link de cada produto (botão
// "APERTE AQUI PARA COMPRAR"). Espelha a Loja de produtos do Reino360.
export default function ProdutosReaisPage() {
  const { lang, t } = useLang();
  const nomeCategoria = (c: string) =>
    lang === 'en' ? CATEGORIAS_EN[c] ?? c : c;
  const [categoria, setCategoria] = useState<CategoriaAfiliado>(
    CATEGORIAS_AFILIADOS[0],
  );

  const produtos = AFILIADOS.filter((p) => p.categoria === categoria);
  const catalogoVazio = AFILIADOS.length === 0;

  return (
    <>
      <h1>{t.produtosReais}</h1>
      <p className="muted">{t.produtosIntro}</p>

      <div className="tabs" role="tablist" aria-label={t.categoriasAria}>
        {CATEGORIAS_AFILIADOS.map((c) => {
          const total = AFILIADOS.filter((p) => p.categoria === c).length;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={categoria === c}
              className={categoria === c ? 'active' : ''}
              onClick={() => setCategoria(c)}
            >
              {nomeCategoria(c)}
              {total > 0 ? ` (${total})` : ''}
            </button>
          );
        })}
      </div>

      <h2>{nomeCategoria(categoria)}</h2>

      {catalogoVazio ? (
        <p className="notice">{t.catalogoPreparacao}</p>
      ) : produtos.length === 0 ? (
        <p className="notice">{t.categoriaVazia}</p>
      ) : (
        <div className="products-grid">
          {produtos.map((p) => (
            <article className="product-card" key={p.id}>
              {p.imagem ? (
                <img src={p.imagem} alt={p.nome} loading="lazy" />
              ) : (
                <div className="product-sem-foto" aria-hidden="true">
                  🐴
                </div>
              )}
              <h3>{p.nome}</h3>
              {p.preco ? (
                <p className="product-price">
                  {p.precoAntigo ? (
                    <>
                      <span className="product-price-old">
                        {t.precoDe} {p.precoAntigo} {t.precoPor}{' '}
                      </span>
                      <strong>{p.preco}</strong>
                    </>
                  ) : (
                    <strong>{p.preco}</strong>
                  )}
                </p>
              ) : null}
              <a
                className="btn"
                href={p.link}
                target="_blank"
                rel="noopener noreferrer sponsored"
              >
                {t.comprarBotao}
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
