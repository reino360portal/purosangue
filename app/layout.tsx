import type { Metadata, Viewport } from 'next';
import './globals.css';
import RegistrarSW from '../components/RegistrarSW';
import CapturaConvite from '../components/CapturaConvite';
import CapturaRecuperacao from '../components/CapturaRecuperacao';
import Cabecalho from '../components/Cabecalho';
import Rodape from '../components/Rodape';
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
        <CapturaConvite />
        <CapturaRecuperacao />
        <LanguageProvider>
          <Cabecalho />
          <main>{children}</main>
          <Rodape />
        </LanguageProvider>
      </body>
    </html>
  );
}
