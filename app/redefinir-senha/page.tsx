'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import CampoSenha from '../../components/CampoSenha';
import { useLang } from '../../lib/i18n';

// Página de destino do link de recuperação enviado por e-mail.
// O cliente do Supabase lê o link (hash ou ?code=) ao carregar e cria a
// sessão de recuperação; com a sessão ativa, updateUser troca a senha.
export default function RedefinirSenhaPage() {
  const { t } = useLang();
  const router = useRouter();
  const [pronto, setPronto] = useState(false);
  const [invalido, setInvalido] = useState(false);
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setInvalido(true);
      return;
    }
    const supabase = getSupabase();
    let ativo = true;
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') {
        if (ativo) setPronto(true);
      }
    });
    supabase.auth.getSession().then(({ data }) => {
      if (ativo && data.session) setPronto(true);
    });
    const timer = setTimeout(() => {
      if (ativo) {
        supabase.auth.getSession().then(({ data }) => {
          if (ativo && !data.session) setInvalido(true);
        });
      }
    }, 4000);
    return () => {
      ativo = false;
      sub.subscription.unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    if (senha.length < 6) {
      setErro(t.senhaCurta);
      return;
    }
    if (senha !== confirmacao) {
      setErro(t.senhasNaoConferem);
      return;
    }
    setSalvando(true);
    const { error } = await getSupabase().auth.updateUser({ password: senha });
    if (error) {
      setErro(t.erroRedefinir);
      setSalvando(false);
      return;
    }
    setSucesso(true);
    setTimeout(() => router.push('/haras'), 1500);
  }

  return (
    <>
      <h1>{t.redefinirTitulo}</h1>
      {sucesso ? (
        <p className="ok">{t.senhaRedefinida}</p>
      ) : invalido && !pronto ? (
        <>
          <p className="error">{t.linkRecuperacaoInvalido}</p>
          <p className="muted">
            <Link href="/esqueci-senha">{t.esqueciSenha}</Link>
          </p>
        </>
      ) : !pronto ? (
        <p className="muted">{t.aguardandoLink}</p>
      ) : (
        <form className="form-box" onSubmit={submit}>
          <label>
            {t.novaSenha}
            <CampoSenha
              valor={senha}
              onChange={setSenha}
              minLength={6}
              autoComplete="new-password"
            />
          </label>
          <label>
            {t.confirmarNovaSenha}
            <CampoSenha
              valor={confirmacao}
              onChange={setConfirmacao}
              minLength={6}
              autoComplete="new-password"
            />
          </label>
          {erro && <p className="error">{erro}</p>}
          <button className="btn" type="submit" disabled={salvando}>
            {salvando ? t.salvandoSenha : t.salvarNovaSenha}
          </button>
        </form>
      )}
    </>
  );
}
