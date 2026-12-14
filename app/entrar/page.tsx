'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import CampoSenha from '../../components/CampoSenha';
import { useLang } from '../../lib/i18n';

export default function EntrarPage() {
  const { t } = useLang();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    if (!isSupabaseConfigured()) {
      setErro(t.loginNaoAtivado);
      return;
    }
    setEnviando(true);
    const { error } = await getSupabase().auth.signInWithPassword({
      email,
      password: senha,
    });
    if (error) {
      setErro(t.emailSenhaInvalidos);
      setEnviando(false);
      return;
    }
    router.push('/haras');
  }

  return (
    <>
      <h1>{t.entrar}</h1>
      <p className="muted">
        {t.entrarIntroA} <Link href="/cadastro">{t.criarConta}</Link>
      </p>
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
        <label>
          {t.senha}
          <CampoSenha
            valor={senha}
            onChange={setSenha}
            autoComplete="current-password"
          />
        </label>
        {erro && <p className="error">{erro}</p>}
        <button className="btn" type="submit" disabled={enviando}>
          {enviando ? t.entrando : t.entrar}
        </button>
        <p className="muted" style={{ marginTop: '0.9rem' }}>
          <Link href="/esqueci-senha">{t.esqueciSenha}</Link>
        </p>
      </form>
    </>
  );
}
