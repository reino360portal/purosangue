'use client';

// Enquadramento da página de notícias (componente client para os
// títulos/frases seguirem o idioma de lib/i18n). O conteúdo dos
// artigos (título/texto das libs de notícias) é dado em português e
// fica como está — só o enquadramento da página é traduzido.

import { useLang } from '../lib/i18n';
import { NOTICIAS } from '../lib/noticias';
import { NOTICIAS_TURFE } from '../lib/noticias-turfe';

export default function NoticiasConteudo() {
  const { lang, t } = useLang();

  const formatarData = (iso: string): string => {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="container">
      <h1>{t.noticiasTitulo}</h1>
      <p className="muted">{t.noticiasIntro}</p>

      <h2 style={{ marginTop: '1.6rem' }}>{t.noticiasDoHaras}</h2>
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

      <h2 style={{ marginTop: '2.2rem' }}>{t.noticiasTurfeTitulo}</h2>
      <p className="muted">{t.noticiasTurfeIntro}</p>
      <div style={{ display: 'grid', gap: '1rem', marginTop: '0.8rem' }}>
        {NOTICIAS_TURFE.map((n) => (
          <article className="card" key={n.id}>
            <p style={{ margin: '0 0 0.4rem' }}>
              <span className="badge">{t.turfe}</span>{' '}
              <span className="muted small">{formatarData(n.data)}</span>
            </p>
            <h2 style={{ margin: '0.2rem 0 0.5rem', fontSize: '1.25rem' }}>
              {n.titulo}
            </h2>
            <p style={{ margin: 0 }}>{n.texto}</p>
            <p className="muted small" style={{ margin: '0.6rem 0 0' }}>
              {t.fonte} {n.fonte}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
