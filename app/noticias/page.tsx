import type { Metadata } from 'next';
import NoticiasConteudo from '../../components/NoticiasConteudo';

export const metadata: Metadata = {
  title: 'Notícias — Puro Sangue',
  description:
    'Novidades do Puro Sangue — Haras & Corridas de Cavalos: lançamentos, Grandes Prêmios, resultados e tudo que acontece no jogo.',
};

// O conteúdo da página vive no componente client NoticiasConteudo
// (para o enquadramento seguir o idioma escolhido); aqui fica só o
// metadata (SEO) e a renderização.
export default function NoticiasPage() {
  return <NoticiasConteudo />;
}
