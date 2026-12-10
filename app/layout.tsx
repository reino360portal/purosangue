import type { Metadata, Viewport } from 'next';
import './globals.css';
import RegistrarSW from '../components/RegistrarSW';
import Cabecalho from '../components/Cabecalho';
import { LanguageProvider } from '../lib/i18n';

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
        <LanguageProvider>
          <Cabecalho />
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
        </LanguageProvider>
      </body>
    </html>
  );
}
