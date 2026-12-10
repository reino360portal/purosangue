import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import RegistrarSW from '../components/RegistrarSW';

export const metadata: Metadata = {
  title: 'Puro Sangue — Haras & Corridas de Cavalos',
  description:
    'Jogo de criação e corridas de cavalos para público adulto: monte seu haras, negocie exemplares de raças nobres no mercado e coroe o Cavalo de Ouro da temporada.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Puro Sangue',
  },
  icons: {
    icon: '/icon-192.png',
    apple: '/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b1f14',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <RegistrarSW />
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
              <Link href="/noticias">Notícias</Link>
              <Link href="/corridas">Corridas</Link>
              <Link href="/hall">Hall da Fama</Link>
              <Link href="/mercado">Mercado</Link>
              <Link href="/loja" className="menu-loja">🛒 Loja</Link>
              <Link href="/produtos-reais">Produtos Reais</Link>
              <Link href="/haras">Meu Haras</Link>
              <Link href="/fazendinha">Fazendinha</Link>
              <Link href="/divulgue">Divulgue e Ganhe</Link>
              <Link href="/visitar">Visitar Haras</Link>
              <Link href="/anuncios">Anuncie Aqui</Link>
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
            <p className="small muted">
              Música da capa: “Hoedown”, de Jason Shaw — audionautix.com
              (licença CC BY 3.0).
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
