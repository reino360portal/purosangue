'use client';

// Cabeçalho do site (marca + menu + seletor PT | EN).
// Componente client porque os rótulos do menu e o seletor de idioma
// dependem do contexto de idioma (lib/i18n). O layout (server) só o
// renderiza dentro do LanguageProvider.

import Link from 'next/link';
import { useLang } from '../lib/i18n';

export default function Cabecalho() {
  const { lang, setLang, t } = useLang();

  return (
    <header className="topo">
      <div className="topo-inner">
        <Link className="marca" href="/">
          <span className="nome">
            {t.marcaParte1} <em>{t.marcaParte2}</em>
          </span>
          <span className="sub">{t.marcaSub}</span>
        </Link>
        <nav className="menu">
          <Link href="/" className="menu-inicio">🏠 {t.inicio}</Link>
          <Link href="/noticias">{t.noticias}</Link>
          <Link href="/corridas">{t.corridas}</Link>
          <Link href="/hall">{t.hall}</Link>
          <Link href="/mercado">{t.mercado}</Link>
          <Link href="/loja" className="menu-loja">
            🛒 {t.loja}
          </Link>
          <Link href="/produtos-reais">{t.produtosReais}</Link>
          <Link href="/haras">{t.meuHaras}</Link>
          <Link href="/fazendinha">{t.fazendinha}</Link>
          <Link href="/divulgue">{t.divulgue}</Link>
          <Link href="/visitar">{t.visite}</Link>
          <Link href="/anuncios">{t.anuncie}</Link>
          <Link href="/entrar">{t.entrar}</Link>
          <Link href="/cadastro">{t.criarConta}</Link>
        </nav>
        <div className="lang-toggle" role="group" aria-label="Idioma / Language">
          <button
            type="button"
            className={lang === 'pt' ? 'ativo' : undefined}
            aria-pressed={lang === 'pt'}
            onClick={() => setLang('pt')}
          >
            BR
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'ativo' : undefined}
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
