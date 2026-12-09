import type { Metadata } from 'next';
import { NOTICIAS } from '../../lib/noticias';
import { NOTICIAS_TURFE } from '../../lib/noticias-turfe';

export const metadata: Metadata = {
  title: 'Notícias — Puro Sangue',
  description:
    'Novidades do Puro Sangue — Haras & Corridas de Cavalos: lançamentos, Grandes Prêmios, resultados e tudo que acontece no jogo.',
};

function formatarData(iso: string): string {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export default function NoticiasPage() {
  return (
    <div className="container">
      <h1>📰 Notícias do Haras</h1>
      <p className="muted">
        Lançamentos, Grandes Prêmios, novidades da loja e tudo que acontece
        no Puro Sangue — Haras &amp; Corridas de Cavalos.
      </p>

      <h2 style={{ marginTop: '1.6rem' }}>🎮 Do nosso haras</h2>
      <div style={{ display: 'grid', gap: '1rem', marginTop: '0.8rem' }}>
        {NOTICIAS.map((n) => (
          <article className="card" key={n.id}>
            <p style={{ margin: '0 0 0.4rem' }}>
              <span className="badge">{n.tag}</span>{' '}
              <span className="muted small">{formatarData(n.data)}</span>
            </p>
            <h2 style={{ margin: '0.2rem 0 0.5rem', fontSize: '1.25rem' }}>
              {n.titulo}
            </h2>
            <p style={{ margin: 0 }}>{n.texto}</p>
          </article>
        ))}
      </div>

      <h2 style={{ marginTop: '2.2rem' }}>🏇 Notícias do Turfe</h2>
      <p className="muted">
        Corridas de cavalo de verdade: resultados, grandes prêmios e
        curiosidades dos hipódromos do Brasil e do mundo, atualizados todos
        os dias.
      </p>
      <div style={{ display: 'grid', gap: '1rem', marginTop: '0.8rem' }}>
        {NOTICIAS_TURFE.map((n) => (
          <article className="card" key={n.id}>
            <p style={{ margin: '0 0 0.4rem' }}>
              <span className="badge">Turfe</span>{' '}
              <span className="muted small">{formatarData(n.data)}</span>
            </p>
            <h2 style={{ margin: '0.2rem 0 0.5rem', fontSize: '1.25rem' }}>
              {n.titulo}
            </h2>
            <p style={{ margin: 0 }}>{n.texto}</p>
            <p className="muted small" style={{ margin: '0.6rem 0 0' }}>
              Fonte: {n.fonte}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
