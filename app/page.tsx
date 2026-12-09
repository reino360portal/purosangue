import Link from 'next/link';
import InstalarApp from '../components/InstalarApp';
import ContadorAcessos from '../components/ContadorAcessos';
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
        {/* CAPA: topo INTOCADO (aprovado). Bloco inferior SUBIU para perto da
            frase e foi redesenhado com letras nitidas (pedido do Waldir). */}
        <div style={{ position: 'relative', width: '100%' }}>
          <img
            src="/capa-poster.png"
            alt="Puro Sangue — Haras & Corridas de Cavalos"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 0 }}
          />
          <Link key={'Criação'} href="/loja" aria-label="Criação" style={{ position: 'absolute', left: '2.41%', top: '59.36%', width: '18.15%', height: '6.09%' }} />
          <Link key={'Corridas'} href="/haras" aria-label="Corridas" style={{ position: 'absolute', left: '21.67%', top: '59.36%', width: '18.15%', height: '6.09%' }} />
          <Link key={'Reprodução'} href="/haras" aria-label="Reprodução" style={{ position: 'absolute', left: '40.93%', top: '59.36%', width: '18.15%', height: '6.09%' }} />
          <Link key={'Mercado'} href="/haras" aria-label="Mercado" style={{ position: 'absolute', left: '60.19%', top: '59.36%', width: '18.15%', height: '6.09%' }} />
          <Link key={'Loja'} href="/loja" aria-label="Loja" style={{ position: 'absolute', left: '79.44%', top: '59.36%', width: '18.15%', height: '6.09%' }} />
          <Link key={'Conheça Nosso Haras  ›'} href="/cadastro" aria-label="Conheça Nosso Haras  ›" style={{ position: 'absolute', left: '6.48%', top: '66.73%', width: '87.04%', height: '2.82%' }} />
          <Link key={'Assista Às Corridas  ›'} href="/corridas" aria-label="Assista Às Corridas  ›" style={{ position: 'absolute', left: '6.48%', top: '70.27%', width: '87.04%', height: '2.82%' }} />
          <Link key={'Nav Início'} href="/" aria-label="Nav Início" style={{ position: 'absolute', left: '0.96%', top: '72.73%', width: '8.84%', height: '7.50%' }} />
          <Link key={'Nav Meu Haras'} href="/haras" aria-label="Nav Meu Haras" style={{ position: 'absolute', left: '10.73%', top: '72.73%', width: '14.44%', height: '7.50%' }} />
          <Link key={'Nav Reprodução'} href="/haras" aria-label="Nav Reprodução" style={{ position: 'absolute', left: '26.09%', top: '72.73%', width: '17.22%', height: '7.50%' }} />
          <Link key={'Nav Corridas'} href="/corridas" aria-label="Nav Corridas" style={{ position: 'absolute', left: '44.24%', top: '72.73%', width: '13.01%', height: '7.50%' }} />
          <Link key={'Nav Mercado'} href="/haras" aria-label="Nav Mercado" style={{ position: 'absolute', left: '58.18%', top: '72.73%', width: '12.85%', height: '7.50%' }} />
          <Link key={'Nav Loja'} href="/loja" aria-label="Nav Loja" style={{ position: 'absolute', left: '71.96%', top: '72.73%', width: '6.56%', height: '7.50%' }} />
          <Link key={'Nav Minha Conta'} href="/entrar" aria-label="Nav Minha Conta" style={{ position: 'absolute', left: '79.44%', top: '72.73%', width: '17.75%', height: '7.50%' }} />
        </div>
      </section>
      <div className="conteudo">

      <InstalarApp />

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

      <ContadorAcessos />
      </div>
    </>
  );
}
