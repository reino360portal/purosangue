'use client';

import { useEffect } from 'react';

// Rede de segurança do "esqueci minha senha": se o link de recuperação
// do e-mail cair na página inicial (quando o Supabase usa a URL principal
// do site em vez de /redefinir-senha), este componente detecta os sinais
// de recuperação na URL (hash com type=recovery ou ?code=) e leva o
// jogador para a página de criar a senha nova, levando os tokens junto.
export default function CapturaRecuperacao() {
  useEffect(() => {
    if (window.location.pathname === '/redefinir-senha') return;
    const hash = window.location.hash || '';
    const search = window.location.search || '';
    const temRecuperacao =
      hash.includes('type=recovery') ||
      (search.includes('code=') && !search.includes('convite'));
    if (temRecuperacao) {
      window.location.replace(`/redefinir-senha${search}${hash}`);
    }
  }, []);
  return null;
}
