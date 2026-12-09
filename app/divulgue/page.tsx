'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';

interface Progresso {
  total: number;
  proximo_marco: number | null;
  faltam: number;
}

interface LinhaRanking {
  haras_nome: string;
  total: number;
}

const MARCOS: { marco: number; premio: string }[] = [
  { marco: 5, premio: `+${formatG(500)}` },
  { marco: 10, premio: `+${formatG(1500)}` },
  { marco: 25, premio: 'VIP por 30 dias 👑' },
  { marco: 50, premio: 'VIP Ouro por 30 dias 👑' },
];

const MEDALHAS = ['🥇', '🥈', '🥉'];

export default function DivulguePage() {
  const [carregando, setCarregando] = useState(true);
  const [logado, setLogado] = useState(false);
  const [codigo, setCodigo] = useState<string | null>(null);
  const [progresso, setProgresso] = useState<Progresso | null>(null);
  const [comissoes, setComissoes] = useState(0);
  const [ranking, setRanking] = useState<LinhaRanking[]>([]);
  const [msg, setMsg] = useState('');

  const carregar = useCallback(async () => {
    const supabase = getSupabase();

    // Ranking público (funciona sem login).
    const { data: rank } = await supabase.rpc('ranking_divulgadores');
    if (rank) setRanking(rank as LinhaRanking[]);

    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) {
      setCarregando(false);
      return;
    }
    setLogado(true);
    const uid = sess.session.user.id;

    const { data: prof } = await supabase
      .from('profiles')
      .select('convite_codigo')
      .eq('id', uid)
      .single();
    if (prof?.convite_codigo) setCodigo(prof.convite_codigo as string);

    const { data: prog } = await supabase.rpc('meu_progresso_divulgador');
    if (prog && (prog as { ok?: boolean }).ok) {
      setProgresso(prog as Progresso);
    }

    // Total de comissões já recebidas (RLS: só as próprias linhas).
    const { data: coms } = await supabase
      .from('divulgador_comissoes')
      .select('g_creditado')
      .eq('indicador_id', uid);
    if (coms) {
      setComissoes(
        (coms as { g_creditado: number }[]).reduce(
          (s, c) => s + (c.g_creditado || 0),
          0,
        ),
      );
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setCarregando(false);
      return;
    }
    carregar();
  }, [carregar]);

  const linkConvite = codigo
    ? `https://www.purosangueharas.com.br/cadastro?convite=${codigo}`
    : '';

  async function copiar() {
    if (!linkConvite) return;
    try {
      await navigator.clipboard.writeText(linkConvite);
      setMsg('🔗 Link copiado! Mande para seus amigos.');
    } catch {
      setMsg(`Seu link de convite: ${linkConvite}`);
    }
  }

  const pctBarra =
    progresso == null
      ? 0
      : progresso.proximo_marco == null
        ? 100
        : Math.min(100, Math.round((progresso.total / progresso.proximo_marco) * 100));

  return (
    <>
      <h1>📣 Divulgue e Ganhe</h1>
      <p className="lead">
        Traga jogadores para o Puro Sangue e seja recompensado em G$ — a
        moeda do jogo. Quem divulga, ganha: por cadastro, por comissão e
        por marcos de convidados.
      </p>

      <div className="grid">
        <div className="card destaque">
          <h3>🎁 {formatG(200)} por cadastro</h3>
          <p>
            Cada amigo que criar a conta pelo <b>seu link de convite</b>{' '}
            rende {formatG(200)} para você, na hora do cadastro.
          </p>
        </div>
        <div className="card destaque">
          <h3>💰 10% de comissão</h3>
          <p>
            Quando um convidado seu compra um <b>pacote de G$</b> na Loja
            oficial, você recebe <b>10% dos G$ do pacote</b> — para sempre,
            em todas as compras dele.
          </p>
        </div>
        <div className="card destaque">
          <h3>🏆 Marcos de divulgador</h3>
          <p>
            Ao acumular convidados, você destrava prêmios cada vez
            maiores — até <b>VIP Ouro grátis</b> por 30 dias.
          </p>
        </div>
      </div>

      <h2>🏆 Escada de marcos</h2>
      <table>
        <thead>
          <tr>
            <th>Convidados</th>
            <th>Prêmio</th>
          </tr>
        </thead>
        <tbody>
          {MARCOS.map((m) => (
            <tr key={m.marco}>
              <td>
                <b>{m.marco}</b> {m.marco === 1 ? 'convidado' : 'convidados'}
              </td>
              <td>{m.premio}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">
        Cada marco é pago uma única vez, automaticamente, assim que o
        convidado de número correspondente se cadastra. Os dias de VIP
        somam ao seu período atual, se você já for assinante.
      </p>

      <h2>🔗 Seu link de divulgador</h2>
      {carregando ? (
        <p className="muted">Carregando...</p>
      ) : !logado ? (
        <div className="card">
          <p>
            Entre na sua conta para ver seu link de convite, seu progresso
            e suas comissões.
          </p>
          <p>
            <Link className="btn" href="/entrar">
              Entrar
            </Link>{' '}
            <Link className="btn secondary" href="/cadastro">
              Criar conta grátis
            </Link>
          </p>
        </div>
      ) : (
        <div className="card destaque">
          <p style={{ wordBreak: 'break-all' }}>
            <b>{linkConvite || 'Gerando seu link...'}</b>
          </p>
          <button className="btn" onClick={copiar} disabled={!linkConvite}>
            🔗 Copiar meu link de convite
          </button>
          {msg && <p className="ok">{msg}</p>}
          {progresso && (
            <div style={{ marginTop: '1rem' }}>
              <p style={{ margin: '0 0 4px' }}>
                Você já trouxe <b>{progresso.total}</b>{' '}
                {progresso.total === 1 ? 'jogador' : 'jogadores'}
                {comissoes > 0 && (
                  <>
                    {' '}
                    e recebeu <b>{formatG(comissoes)}</b> em comissões
                  </>
                )}
                .
              </p>
              {progresso.proximo_marco != null ? (
                <p className="small" style={{ margin: '0 0 4px' }}>
                  Próximo marco: <b>{progresso.proximo_marco} convidados</b>{' '}
                  — faltam <b>{progresso.faltam}</b>.
                </p>
              ) : (
                <p className="small" style={{ margin: '0 0 4px' }}>
                  👑 Você atingiu <b>todos os marcos</b> do programa!
                </p>
              )}
              <div
                style={{
                  background: '#14210f',
                  border: '1px solid #3a4a2a',
                  borderRadius: 8,
                  height: 12,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${pctBarra}%`,
                    background: 'linear-gradient(90deg,#b8860b,#f7c54a)',
                    transition: 'width 0.4s',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      <h2>🏅 Maiores divulgadores</h2>
      {ranking.length === 0 ? (
        <p className="muted">
          Ninguém no ranking ainda — seja o primeiro a divulgar o Puro
          Sangue e garanta o topo! 🐎
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Haras</th>
              <th>Convidados</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((l, i) => (
              <tr key={`${l.haras_nome}-${i}`}>
                <td>{MEDALHAS[i] ?? `${i + 1}º`}</td>
                <td>
                  <b>{l.haras_nome}</b>
                </td>
                <td>{l.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="notice" style={{ marginTop: '1.5rem' }}>
        Todas as recompensas do programa são em <strong>G$</strong>, a
        moeda virtual do jogo — sem valor em dinheiro, sem conversão e sem
        saque. A comissão vale somente para pacotes de G$ comprados por
        jogadores que se cadastraram com o seu convite.
      </p>
    </>
  );
}
