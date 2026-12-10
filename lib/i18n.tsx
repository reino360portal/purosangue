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
  instaleTitulo: 'Instale o aplicativo',
  instaleFrase:
    'O Puro Sangue na tela inicial do seu celular: seu haras, as corridas e a loja a um toque de distância. É grátis.',
  baixarApp: '📲 Baixar o Aplicativo',
  appInstalado: '✓ Aplicativo instalado',
  acessos: 'acessos',
  onlineAgora: 'online agora',
  transmissao: 'TRANSMISSÃO PURO SANGUE',
  gpDomingo: '🏆 Grande Prêmio domingo 19h',
  corridasDiarias: '🏇 Corridas todos os dias · Grande Prêmio domingo às 19h',
  ultimasNoticias: 'Últimas notícias',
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
  instaleTitulo: 'Install the app',
  instaleFrase:
    'Puro Sangue on your phone home screen: your stable, the races and the store one tap away. It is free.',
  baixarApp: '📲 Download the App',
  appInstalado: '✓ App installed',
  acessos: 'visits',
  onlineAgora: 'online now',
  transmissao: 'PURO SANGUE LIVE',
  gpDomingo: '🏆 Grand Prix Sunday 7 PM',
  corridasDiarias: '🏇 Races every day · Grand Prix Sunday at 7 PM',
  ultimasNoticias: 'Latest news',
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
