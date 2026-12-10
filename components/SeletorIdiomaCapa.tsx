'use client';

// Seletor de idioma SOBRE a capa (pedido do Waldir em 2026-12-10):
// bandeirinhas do Brasil e dos EUA bem visiveis, na posicao que ele
// marcou no print (sobre o ceu da capa, abaixo da faixa do logo).
// Usa o mesmo contexto de idioma do cabecalho (lib/i18n).

import { useLang } from '../lib/i18n';

export default function SeletorIdiomaCapa() {
  const { lang, setLang } = useLang();

  return (
    <div
      className="lang-capa"
      role="group"
      aria-label="Idioma / Language"
      style={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        top: '13.2%',
        zIndex: 5,
      }}
    >
      <button
        type="button"
        className={lang === 'pt' ? 'ativo' : undefined}
        aria-pressed={lang === 'pt'}
        aria-label="Português"
        onClick={() => setLang('pt')}
      >
        🇧🇷 <span>PT</span>
      </button>
      <button
        type="button"
        className={lang === 'en' ? 'ativo' : undefined}
        aria-pressed={lang === 'en'}
        aria-label="English"
        onClick={() => setLang('en')}
      >
        🇺🇸 <span>EN</span>
      </button>
    </div>
  );
}
