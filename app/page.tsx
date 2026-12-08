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
      <section className="hero hero-capa" style={{ padding: 0, background: 'none', border: 'none', boxShadow: 'none' }}>
        {/* CAPA AJUSTADA (pedido do Waldir, 2026-12-08): mesma arte dele,
            bloco inferior menor e mais embaixo, para o topo aparecer inteiro
            ao abrir em tela cheia. Areas de toque recalculadas. */}
        <div style={{ position: 'relative', width: '100%' }}>
          <img
            src="/capa-poster.png"
            alt="Puro Sangue — Haras & Corridas de Cavalos"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 0 }}
          />
          <Link key={'Criação de Cavalos'} href="/loja" aria-label="Criação de Cavalos" style={{ position: 'absolute', left: '11.4%', top: '72.0%', width: '14.2%', height: '9.5%' }} />
          <Link key={'Corridas Oficiais'} href="/haras" aria-label="Corridas Oficiais" style={{ position: 'absolute', left: '27.0%', top: '72.0%', width: '14.2%', height: '9.5%' }} />
          <Link key={'Reprodução e Genética'} href="/haras" aria-label="Reprodução e Genética" style={{ position: 'absolute', left: '42.7%', top: '72.0%', width: '14.2%', height: '9.5%' }} />
          <Link key={'Mercado de Cavalos'} href="/haras" aria-label="Mercado de Cavalos" style={{ position: 'absolute', left: '58.2%', top: '72.0%', width: '14.2%', height: '9.5%' }} />
          <Link key={'Loja Oficial'} href="/loja" aria-label="Loja Oficial" style={{ position: 'absolute', left: '73.9%', top: '72.0%', width: '14.1%', height: '9.5%' }} />
          <Link key={'Conheça nosso Haras'} href="/cadastro" aria-label="Conheça nosso Haras" style={{ position: 'absolute', left: '18.4%', top: '82.6%', width: '63.1%', height: '4.0%' }} />
          <Link key={'Assista às corridas'} href="/haras" aria-label="Assista às corridas" style={{ position: 'absolute', left: '22.1%', top: '87.5%', width: '55.6%', height: '3.8%' }} />
          <Link key={'Início'} href="/" aria-label="Início" style={{ position: 'absolute', left: '9.8%', top: '92.4%', width: '7.7%', height: '2.9%' }} />
          <Link key={'Meu Haras'} href="/haras" aria-label="Meu Haras" style={{ position: 'absolute', left: '19.4%', top: '92.4%', width: '10.1%', height: '2.9%' }} />
          <Link key={'Reprodução'} href="/haras" aria-label="Reprodução" style={{ position: 'absolute', left: '31.7%', top: '92.4%', width: '10.6%', height: '2.9%' }} />
          <Link key={'Corridas'} href="/haras" aria-label="Corridas" style={{ position: 'absolute', left: '44.0%', top: '92.4%', width: '7.7%', height: '2.9%' }} />
          <Link key={'Mercado'} href="/haras" aria-label="Mercado" style={{ position: 'absolute', left: '54.1%', top: '92.4%', width: '7.8%', height: '2.9%' }} />
          <Link key={'Loja'} href="/loja" aria-label="Loja" style={{ position: 'absolute', left: '64.0%', top: '92.4%', width: '3.6%', height: '2.9%' }} />
          <Link key={'Minha Conta'} href="/entrar" aria-label="Minha Conta" style={{ position: 'absolute', left: '70.5%', top: '92.4%', width: '8.7%', height: '2.9%' }} />
          <Link key={'Carrinho'} href="/loja" aria-label="Carrinho" style={{ position: 'absolute', left: '81.5%', top: '92.4%', width: '4.5%', height: '2.9%' }} />
        </div>
      </section>
      <div className="conteudo">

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
      </div>
    </>
  );
}
