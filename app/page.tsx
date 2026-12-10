import Link from 'next/link';
import SeletorIdiomaCapa from '../components/SeletorIdiomaCapa';
import InstalarApp from '../components/InstalarApp';
import CapaViva from '../components/CapaViva';
import MusicaCapa from '../components/MusicaCapa';
import { RACAS } from '../lib/racas';
import { PACOTES_G, CAVALOS_ELITE } from '../lib/produtos-reais';
import { formatBRL, formatG } from '../lib/catalogo';
import { NOTICIAS } from '../lib/noticias';

// Página inicial: apresentação do jogo, vitrine das raças e dos produtos
// da Loja oficial. Conteúdo estático (vem das libs) — funciona mesmo sem
// o Supabase configurado.
export default function HomePage() {
  return (
    <>
      <MusicaCapa />
      <section className="hero hero-capa" style={{ padding: 0, border: 'none', boxShadow: 'none' }}>
        {/* CAPA v2 (aprovada pelo Waldir em 2026-12-09): logotipo mais
            estreito e mais alto, cavalo mais alto e a CORRIDA AO VIVO
            embutida na capa — o <video> abaixo cobre exatamente a tela
            desenhada no poster (moldura dourada). Zonas de toque
            recalculadas para a nova altura (1080x1989).
            No computador, a .capa-wrap centraliza a capa (ver globals.css). */}
        <div className="capa-wrap" style={{ position: 'relative', width: '100%' }}>
          <img
            src="/capa-poster.png"
            alt="Puro Sangue — Haras & Corridas de Cavalos"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 0 }}
          />
          <SeletorIdiomaCapa />
          <video
            src="/galope-v2.mp4"
            poster="/galope-v2-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Corrida ao vivo — Trovão Azul na ponta"
            style={{ position: 'absolute', left: '3.70%', top: '53.94%', width: '92.59%', height: '11.80%', objectFit: 'cover', borderRadius: 4, display: 'block' }}
          />
          <Link key={'Criação'} href="/loja" aria-label="Criação" style={{ position: 'absolute', left: '2.41%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Corridas'} href="/haras" aria-label="Corridas" style={{ position: 'absolute', left: '21.67%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Reprodução'} href="/haras" aria-label="Reprodução" style={{ position: 'absolute', left: '40.93%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Mercado'} href="/mercado" aria-label="Mercado" style={{ position: 'absolute', left: '60.19%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Loja'} href="/loja" aria-label="Loja" style={{ position: 'absolute', left: '79.44%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Conheça Nosso Haras  ›'} href="/cadastro" aria-label="Conheça Nosso Haras  ›" style={{ position: 'absolute', left: '6.48%', top: '83.72%', width: '87.04%', height: '3.24%' }} />
          <Link key={'Assista Às Corridas  ›'} href="/corridas" aria-label="Assista Às Corridas  ›" style={{ position: 'absolute', left: '6.48%', top: '87.78%', width: '87.04%', height: '3.24%' }} />
          <Link key={'Nav Início'} href="/" aria-label="Nav Início" style={{ position: 'absolute', left: '0.96%', top: '90.58%', width: '8.84%', height: '8.62%' }} />
          <Link key={'Nav Meu Haras'} href="/haras" aria-label="Nav Meu Haras" style={{ position: 'absolute', left: '10.73%', top: '90.58%', width: '14.44%', height: '8.62%' }} />
          <Link key={'Nav Reprodução'} href="/haras" aria-label="Nav Reprodução" style={{ position: 'absolute', left: '26.09%', top: '90.58%', width: '17.22%', height: '8.62%' }} />
          <Link key={'Nav Corridas'} href="/corridas" aria-label="Nav Corridas" style={{ position: 'absolute', left: '44.24%', top: '90.58%', width: '13.01%', height: '8.62%' }} />
          <Link key={'Nav Mercado'} href="/mercado" aria-label="Nav Mercado" style={{ position: 'absolute', left: '58.18%', top: '90.58%', width: '12.85%', height: '8.62%' }} />
          <Link key={'Nav Loja'} href="/loja" aria-label="Nav Loja" style={{ position: 'absolute', left: '71.96%', top: '90.58%', width: '6.56%', height: '8.62%' }} />
          <Link key={'Nav Minha Conta'} href="/entrar" aria-label="Nav Minha Conta" style={{ position: 'absolute', left: '79.44%', top: '90.58%', width: '17.75%', height: '8.62%' }} />
        </div>
      </section>
      <div className="conteudo">

      <InstalarApp />

      <CapaViva />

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

      <h2>Últimas notícias</h2>
      <div className="grid">
        {NOTICIAS.slice(0, 3).map((n) => (
          <div className="card" key={n.id}>
            <p style={{ margin: '0 0 0.4rem' }}>
              <span className="badge">{n.tag}</span>
            </p>
            <h3>{n.titulo}</h3>
            <p>{n.texto}</p>
          </div>
        ))}
      </div>
      <p>
        <Link className="btn secondary" href="/noticias">
          Ver Todas as Notícias
        </Link>
      </p>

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

      <h2>Hall da Fama</h2>
      <div className="card destaque">
        <h3>
          Os cavalos que viraram lenda <span className="badge vip">Novo</span>
        </h3>
        <p>
          Todo domingo, às 19h, o Grande Prêmio coroa um novo campeão. Os
          vencedores entram para o Hall da Fama — e o líder da temporada
          carrega o título de Cavalo de Ouro. Veja as lendas e a contagem
          regressiva para a próxima corrida.
        </p>
        <Link className="btn secondary" href="/hall">
          Ver o Hall da Fama
        </Link>
      </div>

      <h2>Divulgue e Ganhe</h2>
      <div className="card destaque">
        <h3>
          Quem divulga, ganha <span className="badge vip">Novo</span>
        </h3>
        <p>
          Convide amigos com o seu link: {formatG(200)} por cadastro,{' '}
          <b>10% de comissão</b> em G$ sobre os pacotes que seus convidados
          comprarem e prêmios em marcos de 5, 10, 25 e 50 convidados — até
          VIP Ouro grátis. Veja seu progresso e o ranking de divulgadores.
        </p>
        <Link className="btn secondary" href="/divulgue">
          Ver o Programa de Divulgadores
        </Link>
      </div>

      <h2>Anuncie no Puro Sangue</h2>
      <div className="card">
        <h3>
          Sua marca diante de quem ama cavalos <span className="badge">Novo</span>
        </h3>
        <p>
          Haras, lojas de ração e equipamentos, selarias, veterinários,
          leiloeiras e eventos equestres: anuncie para os jogadores e
          visitantes do Puro Sangue a partir de R$ 99/mês.
        </p>
        <Link className="btn secondary" href="/anuncios">
          Ver Pacotes de Anúncio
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
