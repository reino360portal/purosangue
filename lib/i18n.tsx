'use client';

// Internacionalização (PT/EN) do Puro Sangue — base criada em 2026-12-10
// para a "versão gringa" aprovada pelo Waldir.
//
// Regras:
// - Português é o idioma padrão (default e fallback).
// - A escolha do visitante fica salva em localStorage ('ps_lang').
// - Sem valor salvo, detecta pelo idioma do navegador: 'en*' -> inglês.
// - Este módulo NÃO altera nenhuma lógica de jogo/pagamento; é só texto.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type Lang = 'pt' | 'en';

const TEXTOS_PT = {
  inicio: 'Início',
  loja: 'Loja',
  corridas: 'Corridas',
  mercado: 'Mercado',
  hall: 'Hall da Fama',
  fazendinha: 'Fazendinha',
  visite: 'Visitar Haras',
  divulgue: 'Divulgue e Ganhe',
  noticias: 'Notícias',
  anuncie: 'Anuncie Aqui',
  entrar: 'Entrar',
  criarConta: 'Criar conta',
  sair: 'Sair',
  produtosReais: 'Produtos Reais',
  meuHaras: 'Meu Haras',
} as const;

export type TextoKey = keyof typeof TEXTOS_PT;

const TEXTOS_EN: Record<TextoKey, string> = {
  inicio: 'Home',
  loja: 'Store',
  corridas: 'Races',
  mercado: 'Market',
  hall: 'Hall of Fame',
  fazendinha: 'Little Farm',
  visite: 'Visit Stables',
  divulgue: 'Promote & Earn',
  noticias: 'News',
  anuncie: 'Advertise Here',
  entrar: 'Log in',
  criarConta: 'Create account',
  sair: 'Log out',
  produtosReais: 'Real Products',
  meuHaras: 'My Stable',
};

export const TEXTOS: Record<Lang, Record<TextoKey, string>> = {
  pt: TEXTOS_PT,
  en: TEXTOS_EN,
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Record<TextoKey, string>;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'pt',
  setLang: () => {},
  t: TEXTOS.pt,
});

const STORAGE_KEY = 'ps_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Começa sempre em 'pt' (igual ao HTML renderizado no servidor) para
  // não gerar divergência de hidratação; a detecção roda no efeito.
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    let detectado: Lang = 'pt';
    try {
      const salvo = window.localStorage.getItem(STORAGE_KEY);
      if (salvo === 'en' || salvo === 'pt') {
        detectado = salvo;
      } else if (
        typeof navigator !== 'undefined' &&
        navigator.language.toLowerCase().startsWith('en')
      ) {
        detectado = 'en';
      }
    } catch {
      // localStorage indisponível: fica no padrão 'pt'.
    }
    setLangState(detectado);
  }, []);

  const setLang = useCallback((novo: Lang) => {
    setLangState(novo);
    try {
      window.localStorage.setItem(STORAGE_KEY, novo);
    } catch {
      // Sem persistência, a troca vale só para esta sessão.
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TEXTOS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  return useContext(LanguageContext);
}

export default LanguageProvider;
