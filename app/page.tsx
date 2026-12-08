import Link from 'next/link';
import { RACAS } from '../lib/racas';
import { PACOTES_G, CAVALOS_ELITE } from '../lib/produtos-reais';
import { formatBRL, formatG } from '../lib/catalogo';

// Página inicial: apresentação do jogo, vitrine das raças e dos produtos
// da Loja oficial. Conteúdo estático (vem das libs) — funciona mesmo sem
// o Supabase configurado.
export default function HomePage() {
  return (
    <>
      <section className="hero" style={{ padding: 0, background: 'none', border: 'none', boxShadow: 'none' }}>
        {/* Capa oficial: arte EXATA enviada pelo Waldir, arquivo intacto
            (public/capa-poster.png) — nao recriar nenhum elemento por cima. */}
        <img
          src="/capa-poster.png"
          alt="Puro Sangue — Haras & Corridas de Cavalos"
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12 }}
        />
        <p style={{ marginTop: 16 }}>
          <Link className="btn" href="/cadastro">
            Fundar meu haras
          </Link>{' '}
          <Link className="btn secondary" href="/loja">
            Conhecer a Loja
          </Link>
        </p>
      </section>

      <h2>Como funciona</h2>
      <div className="grid">
        <div className="card">
          <h3>1. Funde seu haras</h3>
          <p>
            Crie sua conta e receba G$ 1.000 de boas-vindas para os primeiros
            investimentos do plantel.
          </p>
        </div>
        <div className="card">
          <h3>2. Compre, crie e negocie</h3>
          <p>
            A Loja vende exemplares de 10 raças reais e itens do jogo em G$.
            No Mercado, jogadores negociam cavalos entre si — sempre em G$.
          </p>
        </div>
        <div className="card">
          <h3>3. Vença e valorize</h3>
          <p>
            Cada vitória em corrida aumenta o valor de mercado do cavalo.
            Raças raras valorizam mais: o Akhal-Teke sobe até{' '}
            {formatG(2860)} por vitória.
          </p>
        </div>
      </div>

      <h2>As raças do plantel</h2>
      <div className="grid">
        {RACAS.map((r) => (
          <div className="card" key={r.id}>
            <h3>
              {r.nome} <span className="badge">{r.raridade}</span>
            </h3>
            <p className="small muted">{r.origem}</p>
            <p>{r.descricao}</p>
            <p>
              A partir de <span className="preco-g">{formatG(r.precoBaseG)}</span>
              <br />
              <span className="small muted">
                +{formatG(r.winBonusG)} de valor por vitória
              </span>
            </p>
          </div>
        ))}
      </div>

      <h2>Loja oficial — destaques</h2>
      <div className="grid">
        {PACOTES_G.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.nome}</h3>
            <p>{p.descricao}</p>
            <p className="preco">{formatBRL(p.valor_brl)}</p>
            <Link className="btn secondary" href="/loja">
              Ver na Loja
            </Link>
          </div>
        ))}
        {CAVALOS_ELITE.map((c) => (
          <div className="card destaque" key={c.id}>
            <h3>
              {c.cavalo.nome} <span className="badge vip">Edição limitada</span>
            </h3>
            <p>{c.descricao}</p>
            <p className="preco">{formatBRL(c.valor_brl)}</p>
            <Link className="btn secondary" href="/loja">
              Ver na Loja
            </Link>
          </div>
        ))}
      </div>

      <h2>Produtos reais para o seu haras</h2>
      <div className="card">
        <h3>
          Da tela para o campo <span className="badge">AgroShop</span>
        </h3>
        <p>
          Rações, selas, equipamentos e cuidados de verdade para cavalos,
          selecionados pela AgroShop e vendidos no TikTok Shop. Veja a
          vitrine completa na seção de produtos reais.
        </p>
        <Link className="btn secondary" href="/produtos-reais">
          Ver Produtos Reais
        </Link>
      </div>

      <h2>Transparência</h2>
      <p className="notice">
        Dinheiro real só entra pela <strong>Loja oficial</strong> (Pix),
        comprando produtos digitais do jogo. <strong>Não há depósito, não
        há saque</strong> e o G$ não é convertido de volta em dinheiro.
        Negociações entre jogadores acontecem somente em G$, e as corridas
        não são aposta em dinheiro.
      </p>
    </>
  );
}
