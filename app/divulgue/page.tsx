'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';
import { useLang } from '../../lib/i18n';

interface Progresso {
  total: number;
  proximo_marco: number | null;
  faltam: number;
}

interface LinhaRanking {
  haras_nome: string;
  total: number;
}



const MEDALHAS = ['🥇', '🥈', '🥉'];

export default function DivulguePage() {
  const { t } = useLang();
  const MARCOS: { marco: number; premio: string }[] = [
    { marco: 5, premio: `+${formatG(500)}` },
    { marco: 10, premio: `+${formatG(1500)}` },
    { marco: 25, premio: t.vip30 },
    { marco: 50, premio: t.vipOuro30 },
  ];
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
      setMsg(t.linkCopiadoDiv);
    } catch {
      setMsg(`${t.seuLink} ${linkConvite}`);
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
      <h1>📣 {t.divulgue}</h1>
      <p className="lead">{t.divulgueLead}</p>

      <div className="grid">
        <div className="card destaque">
          <h3>🎁 {formatG(200)} {t.porCadastro}</h3>
          <p>
            {t.divCard1A} <b>{t.divCard1B}</b> {t.divCard1C} {formatG(200)}{' '}
            {t.divCard1D}
          </p>
        </div>
        <div className="card destaque">
          <h3>{t.comissaoTitulo}</h3>
          <p>
            {t.divCard2A} <b>{t.divCard2B}</b> {t.divCard2C}{' '}
            <b>{t.divCard2D}</b> {t.divCard2E}
          </p>
        </div>
        <div className="card destaque">
          <h3>{t.marcosTitulo}</h3>
          <p>
            {t.divCard3A} <b>{t.divCard3B}</b> {t.divCard3C}
          </p>
        </div>
      </div>

      <h2>{t.escadaTitulo}</h2>
      <table>
        <thead>
          <tr>
            <th>{t.thConvidados}</th>
            <th>{t.thPremio}</th>
          </tr>
        </thead>
        <tbody>
          {MARCOS.map((m) => (
            <tr key={m.marco}>
              <td>
                <b>{m.marco}</b> {m.marco === 1 ? t.convidado : t.convidados}
              </td>
              <td>{m.premio}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">{t.marcosNota}</p>

      <h2>{t.seuLinkTitulo}</h2>
      {carregando ? (
        <p className="muted">{t.carregando}</p>
      ) : !logado ? (
        <div className="card">
          <p>{t.divulgueNaoLogado}</p>
          <p>
            <Link className="btn" href="/entrar">
              {t.entrar}
            </Link>{' '}
            <Link className="btn secondary" href="/cadastro">
              {t.criarContaGratis}
            </Link>
          </p>
        </div>
      ) : (
        <div className="card destaque">
          <p style={{ wordBreak: 'break-all' }}>
            <b>{linkConvite || t.gerandoLink}</b>
          </p>
          <button className="btn" onClick={copiar} disabled={!linkConvite}>
            {t.copiarLink}
          </button>
          {msg && <p className="ok">{msg}</p>}
          {progresso && (
            <div style={{ marginTop: '1rem' }}>
              <p style={{ margin: '0 0 4px' }}>
                {t.voceTrouxe} <b>{progresso.total}</b>{' '}
                {progresso.total === 1 ? t.jogador : t.jogadores}
                {comissoes > 0 && (
                  <>
                    {' '}
                    {t.eRecebeu} <b>{formatG(comissoes)}</b> {t.emComissoes}
                  </>
                )}
                .
              </p>
              {progresso.proximo_marco != null ? (
                <p className="small" style={{ margin: '0 0 4px' }}>
                  {t.marcoProximo.replace('📣 ', '')}{' '}
                  <b>
                    {progresso.proximo_marco} {t.convidados}
                  </b>{' '}
                  {t.marcoFaltam} <b>{progresso.faltam}</b>
                  {t.marcoFaltamPos ? ` ${t.marcoFaltamPos}` : ''}.
                </p>
              ) : (
                <p className="small" style={{ margin: '0 0 4px' }}>
                  {t.todosMarcosA} <b>{t.todosMarcosB}</b>{' '}
                  {t.todosMarcosPrograma}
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

      <h2>{t.maioresDivulgadores}</h2>
      {ranking.length === 0 ? (
        <p className="muted">{t.rankingVazioDiv}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>{t.thHaras}</th>
              <th>{t.thConvidados}</th>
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
        {t.divulgueNotaA} <strong>G$</strong>
        {t.divulgueNotaC}
      </p>
    </>
  );
}
