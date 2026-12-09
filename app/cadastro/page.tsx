'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import CampoSenha from '../../components/CampoSenha';

// Cadastro: cria a conta no Supabase Auth informando o nome do haras
// (gravado em raw_user_meta_data; o gatilho handle_new_user cria o
// perfil com G$ 1.000 de boas-vindas). Como garantia, após o cadastro a
// página também atualiza o haras_nome do perfil.
export default function CadastroPage() {
  const router = useRouter();
  const [haras, setHaras] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [convite, setConvite] = useState('');

  // Sistema de convites: o link de convite chega como ?convite=CODIGO.
  // Guardamos no aparelho para não perder o código durante o cadastro.
  useEffect(() => {
    const daUrl = new URLSearchParams(window.location.search).get('convite');
    if (daUrl) {
      const codigo = daUrl.toUpperCase().slice(0, 12);
      setConvite(codigo);
      try {
        localStorage.setItem('ps_convite', codigo);
      } catch {}
    } else {
      try {
        const salvo = localStorage.getItem('ps_convite');
        if (salvo) setConvite(salvo);
      } catch {}
    }
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    setAviso('');
    if (!isSupabaseConfigured()) {
      setErro('O cadastro ainda não foi ativado (banco não configurado).');
      return;
    }
    setEnviando(true);
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha,
      options: { data: { haras_nome: haras } },
    });
    if (error) {
      setErro(error.message || 'Não foi possível criar a conta.');
      setEnviando(false);
      return;
    }
    if (data.user) {
      // Garante o nome do haras no perfil (o gatilho já criou a linha).
      await supabase
        .from('profiles')
        .upsert({ id: data.user.id, haras_nome: haras }, { onConflict: 'id' });
    }
    if (data.session) {
      // Veio por convite? Registra a indicação (quem convidou ganha G$ 200).
      let codigo = convite.trim().toUpperCase();
      if (!codigo) {
        try {
          codigo = (localStorage.getItem('ps_convite') || '').toUpperCase();
        } catch {}
      }
      if (codigo) {
        try {
          await supabase.rpc('registrar_indicacao', { p_codigo: codigo });
          localStorage.removeItem('ps_convite');
        } catch {}
      }
      router.push('/haras');
    } else {
      setAviso(
        'Conta criada! Confirme o e-mail recebido e depois entre para acessar seu haras.',
      );
      setEnviando(false);
    }
  }

  return (
    <>
      <h1>Fundar seu haras</h1>
      <p className="muted">
        Crie sua conta de criador. Você recebe <strong>G$ 1.000</strong> de
        boas-vindas para começar. Já tem conta? <Link href="/entrar">Entrar</Link>
      </p>
      <form className="form-box" onSubmit={submit}>
        <label>
          Nome do haras
          <input
            value={haras}
            onChange={(e) => setHaras(e.target.value)}
            placeholder="Ex.: Haras Vale do Ouro"
            required
          />
        </label>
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
            minLength={6}
            autoComplete="new-password"
          />
        </label>
        <label>
          Código de convite (opcional)
          <input
            value={convite}
            onChange={(e) => setConvite(e.target.value.toUpperCase().slice(0, 12))}
            placeholder="Ex.: 9F3A7C21"
          />
        </label>
        {erro && <p className="error">{erro}</p>}
        {aviso && <p className="ok">{aviso}</p>}
        <button className="btn" type="submit" disabled={enviando}>
          {enviando ? 'Criando...' : 'Criar conta e fundar haras'}
        </button>
      </form>
    </>
  );
}
