'use client';

// Rodapé do site — componente client para os textos seguirem o idioma
// escolhido (lib/i18n). O layout (server) só o renderiza dentro do
// LanguageProvider.

import Link from 'next/link';
import { useLang } from '../lib/i18n';

export default function Rodape() {
  const { t } = useLang();

  return (
    <footer className="rodape">
      <div className="inner">
        <p>
          <strong>
            {t.marcaNome} — {t.marcaSub}.
          </strong>{' '}
          {t.rodapeResto}
        </p>
        <p className="small">
          <Link href="/termos">{t.termosUso}</Link>
          {' · '}
          <Link href="/privacidade">{t.politicaPrivacidade}</Link>
        </p>
        <p className="small muted">{t.rodapeMusica}</p>
      </div>
    </footer>
  );
}
