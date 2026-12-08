'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import CampoSenha from '../../components/CampoSenha';

export default function EntrarPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    if (!isSupabaseConfigured()) {
      setErro('O login ainda não foi ativado (banco não configurado).');
      return;
    }
    setEnviando(true);
    const { error } = await getSupabase().auth.signInWithPassword({
      email,
      password: senha,
    });
    if (error) {
      setErro('E-mail ou senha inválidos.');
      setEnviando(false);
      return;
    }
    router.push('/haras');
  }

  return (
    <>
      <h1>Entrar</h1>
      <p className="muted">
        Acesse o painel do seu haras. Ainda não tem conta?{' '}
        <Link href="/cadastro">Criar conta</Link>
      </p>
      <form className="form-box" onSubmit={submit}>
        <label>
          E-mail
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Senha
          <CampoSenha
            valor={senha}
            onChange={setSenha}
            autoComplete="current-password"
          />
        </label>
        {erro && <p className="error">{erro}</p>}
        <button className="btn" type="submit" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </>
  );
}
