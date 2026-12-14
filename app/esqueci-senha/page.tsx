'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { useLang } from '../../lib/i18n';

export default function EsqueciSenhaPage() {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    if (!isSupabaseConfigured()) {
      setErro(t.loginNaoAtivado);
      return;
    }
    setEnviando(true);
    const { error } = await getSupabase().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    });
    if (error) {
      setErro(t.erroRecuperar);
      setEnviando(false);
      return;
    }
    setEnviado(true);
    setEnviando(false);
  }

  return (
    <>
      <h1>{t.esqueciSenha}</h1>
      <p className="muted">{t.recuperarIntro}</p>
      {enviado ? (
        <>
          <p className="ok">{t.emailRecuperacaoEnviado}</p>
          <p className="muted">
            <Link href="/entrar">{t.voltarEntrar}</Link>
          </p>
        </>
      ) : (
        <form className="form-box" onSubmit={submit}>
          <label>
            {t.email}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          {erro && <p className="error">{erro}</p>}
          <button className="btn" type="submit" disabled={enviando}>
            {enviando ? t.enviandoLink : t.enviarLinkRecuperacao}
          </button>
          <p className="muted" style={{ marginTop: '0.9rem' }}>
            <Link href="/entrar">{t.voltarEntrar}</Link>
          </p>
        </form>
      )}
    </>
  );
}
