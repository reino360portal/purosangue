import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Puro Sangue — Haras & Corridas de Cavalos',
  description:
    'Jogo de criação e corridas de cavalos para público adulto: monte seu haras, negocie exemplares de raças nobres no mercado e coroe o Cavalo de Ouro da temporada.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="topo">
          <div className="topo-inner">
            <Link className="marca" href="/">
              <span className="nome">
                Puro <em>Sangue</em>
              </span>
              <span className="sub">Haras &amp; Corridas de Cavalos</span>
            </Link>
            <nav className="menu">
              <Link href="/">Início</Link>
              <Link href="/corridas">Corridas</Link>
              <Link href="/loja">Loja</Link>
              <Link href="/produtos-reais">Produtos Reais</Link>
              <Link href="/haras">Meu Haras</Link>
              <Link href="/visitar">Visitar Haras</Link>
              <Link href="/entrar">Entrar</Link>
              <Link href="/cadastro">Criar conta</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="rodape">
          <div className="inner">
            <p>
              <strong>Puro Sangue — Haras &amp; Corridas de Cavalos.</strong>{' '}
              Jogo de criação e corridas de cavalos. As corridas não são
              aposta em dinheiro; não há depósito nem saque — o G$ é a moeda
              virtual do jogo, sem conversão para dinheiro real.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
