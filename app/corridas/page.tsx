'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';
import { energiaEfetiva, ENERGIA_MINIMA_CORRIDA } from '../../lib/energia';
import {
  classeCavalo,
  DISTANCIAS,
  INFO_CLASSE,
  PREMIOS_POR_CLASSE,
} from '../../lib/classes';
import SeloClasse from '../../components/SeloClasse';
import { useLang } from '../../lib/i18n';
import { nomeRaca } from '../../lib/racas';
import type { Horse, Profile } from '../../lib/types';

interface Rival {
  nome: string;
  score: number;
  haras?: string;
  real?: boolean;
}

interface ResultadoCorrida {
  posicao: number;
  premio_g: number;
  ganho_valor_g: number;
  wins: number;
  valor_mercado_g: number;
  classe?: string;
  distancia?: number;
  rivais: Rival[];
}

interface Faixa {
  nome: string;
  meu: boolean;
  posicao: number;
  haras?: string;
  real?: boolean;
}

interface RankingItem {
  horse_nome: string;
  haras_nome: string;
  breed: string;
  wins: number;
  valor_mercado_g: number;
}

interface HistoricoItem {
  id: string;
  horse_id: string;
  posicao: number;
  premio_g: number;
  ganho_valor_g: number;
  created_at: string;
}

const MEDALHAS = ['🥇', '🥈', '🥉'];

interface GPResultadoItem {
  posicao: number;
  horse_nome: string;
  haras_nome: string;
  premio_g: number;
}

// Domingo do próximo Grande Prêmio (19h, America/Campo_Grande) em AAAA-MM-DD
function proximoDomingoGP(): string {
  const tz = 'America/Campo_Grande';
  const agora = new Date();
  const dataLocal = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(agora);
  const diaSemana = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'short',
  }).format(agora);
  const hora = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(agora),
  );
  const dowMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const dow = dowMap[diaSemana] ?? 0;
  let add = (7 - dow) % 7;
  if (dow === 0 && hora >= 19) add = 7;
  const [y, m, d] = dataLocal.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + add)).toISOString().slice(0, 10);
}

export default function CorridasPage() {
  const { lang, t } = useLang();
  const [carregando, setCarregando] = useState(true);
  const [logado, setLogado] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [horses, setHorses] = useState<Horse[]>([]);
  const [ranking, setRanking] = useState<RankingItem[]>([]);
  const [historico, setHistorico] = useState<HistoricoItem[]>([]);
  const [erro, setErro] = useState('');

  const [correndo, setCorrendo] = useState(false);
  const [distancia, setDistancia] = useState(1400);
  const [faixas, setFaixas] = useState<Faixa[]>([]);
  const [largou, setLargou] = useState(false);
  const [resultado, setResultado] = useState<ResultadoCorrida | null>(null);
  const [cavaloCorrida, setCavaloCorrida] = useState<Horse | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [gpDomingo, setGpDomingo] = useState('');
  const [gpInscritos, setGpInscritos] = useState(0);
  const [gpMeuCavalo, setGpMeuCavalo] = useState<string | null>(null);
  const [gpUltimo, setGpUltimo] = useState<GPResultadoItem[]>([]);
  const [gpUltimoDomingo, setGpUltimoDomingo] = useState('');
  const [gpSel, setGpSel] = useState('');
  const [gpMsg, setGpMsg] = useState('');
  const [gpErro, setGpErro] = useState('');

  const carregar = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setCarregando(false);
      return;
    }
    const supabase = getSupabase();
    const { data: sess } = await supabase.auth.getSession();
    const { data: rank } = await supabase.rpc('ranking_temporada');
    if (rank) setRanking(rank as RankingItem[]);
    await carregarGP(supabase, sess.session?.user.id ?? null);
    if (!sess.session) {
      setLogado(false);
      setCarregando(false);
      return;
    }
    const uid = sess.session.user.id;
    setLogado(true);
    const [prof, hs, hist] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', uid).single(),
      supabase
        .from('horses')
        .select('*')
        .eq('owner_id', uid)
        .order('valor_mercado_g', { ascending: false }),
      supabase
        .from('race_results')
        .select('*')
        .eq('owner_id', uid)
        .order('created_at', { ascending: false })
        .limit(8),
    ]);
    if (prof.data) setProfile(prof.data as Profile);
    if (hs.data) setHorses(hs.data as Horse[]);
    if (hist.data) setHistorico(hist.data as HistoricoItem[]);
    setCarregando(false);
  }, []);

  useEffect(() => {
    carregar();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [carregar]);

  async function carregarGP(
    supabase: ReturnType<typeof getSupabase>,
    uid: string | null,
  ) {
    // Se o domingo das 19h já passou, a corrida roda aqui (idempotente)
    await supabase.rpc('executar_gp_se_devido');
    const dom = proximoDomingoGP();
    setGpDomingo(dom);
    const { count } = await supabase
      .from('gp_inscricoes')
      .select('id', { count: 'exact', head: true })
      .eq('domingo', dom);
    setGpInscritos(count ?? 0);
    if (uid) {
      const { data: minha } = await supabase
        .from('gp_inscricoes')
        .select('horse_id')
        .eq('domingo', dom)
        .eq('profile_id', uid)
        .limit(1);
      setGpMeuCavalo(minha && minha.length ? (minha[0].horse_id as string) : null);
    }
    const { data: ult } = await supabase
      .from('gp_corridas')
      .select('domingo')
      .order('domingo', { ascending: false })
      .limit(1);
    if (ult && ult.length) {
      const d = ult[0].domingo as string;
      setGpUltimoDomingo(d);
      const { data: res } = await supabase
        .from('gp_resultados')
        .select('*')
        .eq('domingo', d)
        .order('posicao')
        .limit(5);
      if (res && res.length) {
        const ids = res.map((r) => r.horse_id as string);
        const { data: hs } = await supabase
          .from('horses')
          .select('id, nome, owner_id')
          .in('id', ids);
        const donos = [...new Set((hs ?? []).map((h) => h.owner_id as string))];
        const { data: ps } = await supabase
          .from('profiles')
          .select('id, haras_nome')
          .in('id', donos);
        const nomeCavalo = new Map((hs ?? []).map((h) => [h.id as string, h.nome as string]));
        const donoDoCavalo = new Map(
          (hs ?? []).map((h) => [h.id as string, h.owner_id as string]),
        );
        const nomeHaras = new Map(
          (ps ?? []).map((p) => [p.id as string, p.haras_nome as string]),
        );
        setGpUltimo(
          res.map((r) => ({
            posicao: r.posicao as number,
            horse_nome: nomeCavalo.get(r.horse_id as string) ?? 'Horse',
            haras_nome:
              nomeHaras.get(donoDoCavalo.get(r.horse_id as string) ?? '') ?? '',
            premio_g: r.premio_g as number,
          })),
        );
      }
    }
  }

  async function inscreverGP() {
    setGpErro('');
    setGpMsg('');
    const cavaloId = gpSel || horses[0]?.id;
    if (!cavaloId) return;
    const { error } = await getSupabase().rpc('inscrever_gp', {
      p_horse_id: cavaloId,
    });
    if (error) {
      setGpErro(error.message.replace(/^.*?:\s*/, '') || t.gpFalha);
      return;
    }
    setGpMsg(t.gpMsgOk);
    carregar();
  }

  async function correr(cavalo: Horse) {
    setErro('');
    setResultado(null);
    setLargou(false);
    setCorrendo(true);
    setCavaloCorrida(cavalo);
    const supabase = getSupabase();
    const { data, error } = await supabase.rpc('correr_corrida', {
      p_horse_id: cavalo.id,
      p_distancia: distancia,
    });
    if (error || !data) {
      setCorrendo(false);
      setErro(
        error?.message?.replace(/^.*?:\s*/, '') || t.erroCorrida,
      );
      return;
    }
    const res = data as ResultadoCorrida;
    // Posições restantes (1..6 sem a do jogador) vão pros rivais, do mais forte ao mais fraco
    const restantes = [1, 2, 3, 4, 5, 6].filter((p) => p !== res.posicao);
    const lista: Faixa[] = res.rivais.map((r, i) => ({
      nome: r.nome,
      meu: false,
      posicao: restantes[i],
      haras: r.haras,
      real: r.real,
    }));
    lista.push({ nome: cavalo.nome, meu: true, posicao: res.posicao });
    // Ordem das raias embaralhada (posição na tela não entrega o resultado)
    lista.sort(() => Math.random() - 0.5);
    setFaixas(lista);
    setResultado(res);
    // Larga no próximo frame (dispara a transição das barras)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setLargou(true)),
    );
    const duracao = 3000 + 6 * 450 + 500;
    timerRef.current = setTimeout(async () => {
      setCorrendo(false);
      await carregar();
    }, duracao);
  }

  if (carregando) return <p className="muted">{t.carregandoArena}</p>;

  const ordinal = (n: number) => {
    if (lang !== 'en') return `${n}º`;
    const sfx = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (sfx[(v - 20) % 10] || sfx[v] || sfx[0]);
  };

  const nomeDoCavalo = (id: string) =>
    horses.find((h) => h.id === id)?.nome || t.cavalo;

  return (
    <>
      <div className="hero">
        <h1>
          {t.arenaTituloA} <em>{t.arenaTituloB}</em>
        </h1>
        <p>
          {t.arenaTextoA} <strong>{t.cavaloDeOuro}</strong> {t.arenaTextoB}{' '}
          <strong>{t.arenaTextoC}</strong> {t.arenaTextoD}
        </p>
        {profile && (
          <p>
            <span className="badge">{t.saldo} {formatG(profile.saldo_g)}</span>{' '}
            <span className="badge">{profile.haras_nome}</span>
          </p>
        )}
      </div>

      {erro && <p className="error">{erro}</p>}

      <section
        className="card destaque"
        style={{ margin: '0 0 1.5rem', padding: '1rem 1.2rem' }}
      >
        <h2 style={{ marginTop: 0 }}>{t.gpTitulo}</h2>
        <p>
          {t.gpTextoA} <strong>{t.gpTextoB}</strong> {t.gpTextoC} 🥇{' '}
          {formatG(5000)} · 🥈 {formatG(2000)} · 🥉 {formatG(1000)}. A corrida
          roda sozinha no domingo, às 19h — e o resultado aparece aqui.
        </p>
        <p className="muted">
          {t.proximaCorrida}{' '}
          <strong>
            {gpDomingo
              ? new Date(gpDomingo + 'T12:00:00').toLocaleDateString(
                  lang === 'en' ? 'en-US' : 'pt-BR',
                  {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long',
                  },
                )
              : '...'}
          </strong>{' '}
          · {gpInscritos} {t.cavalosInscritos}
        </p>
        {gpMsg && <p className="ok">{gpMsg}</p>}
        {gpErro && <p className="error">{gpErro}</p>}
        {logado ? (
          gpMeuCavalo ? (
            <p>
              ✅{' '}
              <strong>
                {horses.find((h) => h.id === gpMeuCavalo)?.nome ?? t.seuCavalo}
              </strong>{' '}
              {t.gpInscritoPos}
            </p>
          ) : horses.length > 0 ? (
            <p>
              <select
                value={gpSel}
                onChange={(e) => setGpSel(e.target.value)}
                style={{
                  padding: '0.6rem 0.7rem',
                  background: 'var(--bg-2)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  color: 'var(--text)',
                  fontSize: '1rem',
                  maxWidth: '100%',
                }}
              >
                {horses.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.nome} · {t.energiaPalavra} {energiaEfetiva(h)}
                    {energiaEfetiva(h) < ENERGIA_MINIMA_CORRIDA
                      ? ` ${t.cansado}`
                      : ''}
                  </option>
                ))}
              </select>{' '}
              <button className="btn" onClick={inscreverGP}>
                {t.inscreverGP}
              </button>
            </p>
          ) : (
            <p className="muted">{t.precisaCavalo}</p>
          )
        ) : (
          <p>
            <Link className="btn" href="/cadastro">
              {t.criarContaParticipar}
            </Link>
          </p>
        )}
        {gpUltimo.length > 0 && (
          <>
            <h3>
              {t.resultadoUltimoGP}
              {new Date(gpUltimoDomingo + 'T12:00:00').toLocaleDateString(
                lang === 'en' ? 'en-US' : 'pt-BR',
              )}
              )
            </h3>
            <ol style={{ marginTop: '0.4rem' }}>
              {gpUltimo.map((r) => (
                <li key={r.posicao}>
                  <strong>{r.horse_nome}</strong> — {r.haras_nome}
                  {r.premio_g > 0 ? ` · +${formatG(r.premio_g)}` : ''}
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      {!logado ? (
        <div className="notice">
          <p>{t.entrarArena}</p>
          <p>
            <Link className="btn" href="/entrar">
              {t.entrar}
            </Link>{' '}
            <Link className="btn" href="/cadastro">
              {t.criarConta}
            </Link>
          </p>
        </div>
      ) : horses.length === 0 ? (
        <div className="notice">
          <p>{t.semCavalosArena}</p>
          <p>
            <Link className="btn" href="/loja">
              {t.irLoja}
            </Link>
          </p>
        </div>
      ) : (
        <section>
          <h2>{t.meusCavalosPista}</h2>
          <div style={{ marginBottom: '1rem' }}>
            <p
              className="small"
              style={{ margin: '0 0 6px', fontWeight: 700 }}
            >
              {t.distanciaProva}
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {DISTANCIAS.map((d) => (
                <button
                  key={d.metros}
                  className={distancia === d.metros ? 'btn' : 'btn secondary'}
                  onClick={() => setDistancia(d.metros)}
                  disabled={correndo}
                >
                  {lang === 'en' ? d.rotuloEn : d.rotulo} ·{' '}
                  {lang === 'en' ? d.apelidoEn : d.apelido}
                </button>
              ))}
            </div>
            <p className="small muted" style={{ margin: '6px 0 0' }}>
              {t.distNotaA} <strong>{t.distNotaB}</strong>
              {t.distNotaC} <strong>{t.distNotaD}</strong>
              {t.distNotaE} <strong>{t.distNotaF}</strong> {t.distNotaG}
            </p>
          </div>
          <div className="grid">
            {horses.map((h) => {
              const energia = energiaEfetiva(h);
              const apto = energia >= ENERGIA_MINIMA_CORRIDA;
              const classe = classeCavalo(h);
              const premios = PREMIOS_POR_CLASSE[classe];
              return (
              <article className="card" key={h.id}>
                <h3>
                  {h.nome} <SeloClasse cavalo={h} />{' '}
                  {h.wins >= 3 && ranking[0]?.horse_nome === h.nome
                    ? '👑'
                    : ''}
                </h3>
                <p className="muted">
                  {nomeRaca(h.breed, lang)} • {h.pelagem} • 🏆 {h.wins}{' '}
                  {h.wins === 1 ? t.vitoria : t.vitorias} • {t.valorLabel}{' '}
                  {formatG(h.valor_mercado_g)}
                </p>
                <p className="small muted">
                  {t.provaDa}{' '}
                  {lang === 'en'
                    ? INFO_CLASSE[classe].rotuloEn
                    : INFO_CLASSE[classe].rotulo}{' '}
                  · {t.premiosLabel} 🥇{' '}
                  {formatG(premios[0])} · 🥈 {formatG(premios[1])} · 🥉{' '}
                  {formatG(premios[2])}
                </p>
                <p className="small muted">
                  {t.velocidade} {h.velocidade} • {t.resistencia}{' '}
                  {h.resistencia} • {t.arranque} {h.arranque}
                </p>
                <p className="small" style={{ fontWeight: 600, color: apto ? '#4ade80' : '#f87171' }}>
                  {apto
                    ? `${t.podeCorrer} ${energia}`
                    : `${t.precisaDescansarCorrida} ${energia} ${t.minEnergia} ${ENERGIA_MINIMA_CORRIDA})`}
                </p>
                <button
                  className="btn"
                  disabled={correndo || !apto}
                  onClick={() => correr(h)}
                >
                  {apto
                    ? `${t.correrCom} ${h.nome}`
                    : `😴 ${h.nome} ${t.estaDescansando}`}
                </button>
              </article>
              );
            })}
          </div>
        </section>
      )}

      {(correndo || (resultado && faixas.length > 0)) && cavaloCorrida && (
        <section style={{ marginTop: '2rem' }}>
          <h2>{t.corridaTitulo} {cavaloCorrida.nome} {t.emPista}</h2>
          <div>
            {faixas.map((f, i) => (
              <div key={`${f.nome}-${i}`} style={{ marginBottom: 10 }}>
                <div
                  className="small"
                  style={{ fontWeight: f.meu ? 800 : 400 }}
                >
                  {f.meu ? '⭐ ' : ''}
                  {f.nome}
                  {!f.meu && f.real && f.haras ? ` · ${f.haras}` : ''}
                  {largou && !correndo ? ` — ${ordinal(f.posicao)}` : ''}
                </div>
                <div
                  style={{
                    background: '#14210f',
                    border: '1px solid #3a4a2a',
                    borderRadius: 8,
                    height: 18,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: largou ? '100%' : '4%',
                      background: f.meu
                        ? 'linear-gradient(90deg,#b8860b,#f7c54a)'
                        : 'linear-gradient(90deg,#3f6212,#84cc16)',
                      transitionProperty: 'width',
                      transitionDuration: `${3000 + f.posicao * 450}ms`,
                      transitionTimingFunction: 'cubic-bezier(.25,.7,.3,1)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          {!correndo && resultado && (
            <div
              className={resultado.posicao === 1 ? 'ok' : 'notice'}
              style={{ marginTop: 16, padding: '12px 16px', borderRadius: 10 }}
            >
              <strong>
                {resultado.posicao <= 3
                  ? MEDALHAS[resultado.posicao - 1]
                  : '🏁'}{' '}
                {cavaloCorrida.nome} {t.chegouEm} {ordinal(resultado.posicao)}{' '}
                {t.lugar}
              </strong>
              {resultado.classe && resultado.distancia && (
                <div className="small" style={{ marginTop: 4 }}>
                  {t.corridaClasseA} {resultado.classe} {t.corridaClasseB} ·{' '}
                  {resultado.distancia.toLocaleString(
                    lang === 'en' ? 'en-US' : 'pt-BR',
                  )}{' '}
                  m
                </div>
              )}
              {resultado.premio_g > 0 && (
                <span> {t.premioLabel} +{formatG(resultado.premio_g)}.</span>
              )}
              {resultado.posicao === 1 && (
                <span>
                  {' '}
                  {t.vitoriaTextoA}
                  {formatG(resultado.ganho_valor_g)} {t.agoraTexto}{' '}
                  {formatG(resultado.valor_mercado_g)}).
                </span>
              )}
            </div>
          )}
        </section>
      )}

      <section style={{ marginTop: '2.5rem' }}>
        <h2>{t.rankingTitulo}</h2>
        {ranking.length === 0 ? (
          <p className="muted">{t.rankingVazio}</p>
        ) : (
          <div className="grid">
            {ranking.map((r, i) => (
              <article className="card" key={`${r.horse_nome}-${i}`}>
                <h3>
                  {i === 0 && r.wins >= 3 ? '👑 ' : ''}
                  {ordinal(i + 1)} — {r.horse_nome}
                </h3>
                <p className="muted">
                  {nomeRaca(r.breed, lang)} • {t.harasPalavra} {r.haras_nome}
                </p>
                <p>
                  🏆 {r.wins} {r.wins === 1 ? t.vitoria : t.vitorias} •{' '}
                  {t.valorLabel} {formatG(r.valor_mercado_g)}
                </p>
              </article>
            ))}
          </div>
        )}
        <p className="small muted">
          {t.rankingNota}
        </p>
      </section>

      {logado && historico.length > 0 && (
        <section style={{ marginTop: '2.5rem' }}>
          <h2>{t.minhasCorridas}</h2>
          <div className="grid">
            {historico.map((r) => (
              <article className="card" key={r.id}>
                <h3>
                  {r.posicao <= 3 ? MEDALHAS[r.posicao - 1] : '🏁'}{' '}
                  {nomeDoCavalo(r.horse_id)} — {ordinal(r.posicao)}{' '}
                  {t.lugar.replace('!', '')}
                </h3>
                <p className="muted">
                  {new Date(r.created_at).toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR')}
                </p>
                <p>
                  {r.premio_g > 0
                    ? `${t.premioLabel} +${formatG(r.premio_g)}`
                    : t.semPremio}
                  {r.ganho_valor_g > 0
                    ? ` • ${t.valorLabel} +${formatG(r.ganho_valor_g)}`
                    : ''}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
