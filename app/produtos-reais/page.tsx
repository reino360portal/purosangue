'use client';

import { useState } from 'react';
import {
  AFILIADOS,
  CATEGORIAS_AFILIADOS,
  type CategoriaAfiliado,
} from '../../lib/afiliados';

// Seção de produtos REAIS (afiliados): vitrine de produtos de verdade
// para cavalos, haras e campo, vendidos no TikTok Shop da AgroShop.
// A compra acontece lá, pelo link de cada produto (botão
// "APERTE AQUI PARA COMPRAR"). Espelha a Loja de produtos do Reino360.
export default function ProdutosReaisPage() {
  const [categoria, setCategoria] = useState<CategoriaAfiliado>(
    CATEGORIAS_AFILIADOS[0],
  );

  const produtos = AFILIADOS.filter((p) => p.categoria === categoria);
  const catalogoVazio = AFILIADOS.length === 0;

  return (
    <>
      <h1>Produtos Reais</h1>
      <p className="muted">
        Produtos de verdade para o seu haras e para o campo, selecionados
        pela AgroShop. A compra é feita no TikTok Shop, no link de cada
        produto — é só tocar em &ldquo;APERTE AQUI PARA COMPRAR&rdquo;.
      </p>

      <div className="tabs" role="tablist" aria-label="Categorias de produtos reais">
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
              {c}
              {total > 0 ? ` (${total})` : ''}
            </button>
          );
        })}
      </div>

      <h2>{categoria}</h2>

      {catalogoVazio ? (
        <p className="notice">
          Catálogo em preparação — em breve produtos selecionados para o
          seu haras.
        </p>
      ) : produtos.length === 0 ? (
        <p className="notice">
          Em breve: produtos desta categoria chegarão aqui.
        </p>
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
                        de {p.precoAntigo} por{' '}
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
                APERTE AQUI PARA COMPRAR
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
