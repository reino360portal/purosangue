'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';
import { nomeRaca } from '../../lib/racas';
import type { Horse, Profile } from '../../lib/types';

interface Rival {
  nome: string;
  score: number;
}

interface ResultadoCorrida {
  posicao: number;
  premio_g: number;
  ganho_valor_g: number;
  wins: number;
  valor_mercado_g: number;
  rivais: Rival[];
}

interface Faixa {
  nome: string;
  meu: boolean;
  posicao: number;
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

export default function CorridasPage() {
  const [carregando, setCarregando] = useState(true);
  const [logado, setLogado] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [horses, setHorses] = useState<Horse[]>([]);
  const [ranking, setRanking] = useState<RankingItem[]>([]);
  const [historico, setHistorico] = useState<HistoricoItem[]>([]);
  const [erro, setErro] = useState('');

  const [correndo, setCorrendo] = useState(false);
  const [faixas, setFaixas] = useState<Faixa[]>([]);
  const [largou, setLargou] = useState(false);
  const [resultado, setResultado] = useState<ResultadoCorrida | null>(null);
  const [cavaloCorrida, setCavaloCorrida] = useState<Horse | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const carregar = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setCarregando(false);
      return;
    }
    const supabase = getSupabase();
    const { data: sess } = await supabase.auth.getSession();
    const { data: rank } = await supabase.rpc('ranking_temporada');
    if (rank) setRanking(rank as RankingItem[]);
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

  async function correr(cavalo: Horse) {
    setErro('');
    setResultado(null);
    setLargou(false);
    setCorrendo(true);
    setCavaloCorrida(cavalo);
    const supabase = getSupabase();
    const { data, error } = await supabase.rpc('correr_corrida', {
      p_horse_id: cavalo.id,
    });
    if (error || !data) {
      setCorrendo(false);
      setErro(
        error?.message?.replace(/^.*?:\s*/, '') ||
          'Não foi possível realizar a corrida.',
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

  if (carregando) return <p className="muted">Carregando a arena...</p>;

  const nomeDoCavalo = (id: string) =>
    horses.find((h) => h.id === id)?.nome || 'Cavalo';

  return (
    <>
      <div className="hero">
        <h1>
          Arena de <em>Corridas</em>
        </h1>
        <p>
          Ponha seus cavalos na pista: pódio paga prêmio em G$, e o vencedor
          fica mais valioso no mercado. Quem somar mais vitórias leva o
          título de <strong>Cavalo de Ouro</strong> da temporada. As corridas
          não são aposta em dinheiro — prêmios e valorização são em G$.
        </p>
        {profile && (
          <p>
            <span className="badge">Saldo: {formatG(profile.saldo_g)}</span>{' '}
            <span className="badge">{profile.haras_nome}</span>
          </p>
        )}
      </div>

      {erro && <p className="error">{erro}</p>}

      {!logado ? (
        <div className="notice">
          <p>Entre na sua conta para colocar seus cavalos na pista.</p>
          <p>
            <Link className="btn" href="/entrar">
              Entrar
            </Link>{' '}
            <Link className="btn" href="/cadastro">
              Criar conta
            </Link>
          </p>
        </div>
      ) : horses.length === 0 ? (
        <div className="notice">
          <p>Você ainda não tem cavalos no haras.</p>
          <p>
            <Link className="btn" href="/loja">
              Ir para a Loja
            </Link>
          </p>
        </div>
      ) : (
        <section>
          <h2>Meus cavalos na pista</h2>
          <div className="grid">
            {horses.map((h) => (
              <article className="card" key={h.id}>
                <h3>
                  {h.nome}{' '}
                  {h.wins >= 3 && ranking[0]?.horse_nome === h.nome
                    ? '👑'
                    : ''}
                </h3>
                <p className="muted">
                  {nomeRaca(h.breed)} • {h.pelagem} • 🏆 {h.wins} vitória(s) •
                  Valor: {formatG(h.valor_mercado_g)}
                </p>
                <p className="small muted">
                  Velocidade {h.velocidade} • Resistência {h.resistencia} •
                  Arranque {h.arranque}
                </p>
                <button
                  className="btn"
                  disabled={correndo}
                  onClick={() => correr(h)}
                >
                  🏁 Correr com {h.nome}
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {(correndo || (resultado && faixas.length > 0)) && cavaloCorrida && (
        <section style={{ marginTop: '2rem' }}>
          <h2>🏁 Corrida — {cavaloCorrida.nome} em pista!</h2>
          <div>
            {faixas.map((f) => (
              <div key={f.nome} style={{ marginBottom: 10 }}>
                <div
                  className="small"
                  style={{ fontWeight: f.meu ? 800 : 400 }}
                >
                  {f.meu ? '⭐ ' : ''}
                  {f.nome}
                  {largou && !correndo ? ` — ${f.posicao}º` : ''}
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
                {cavaloCorrida.nome} chegou em {resultado.posicao}º lugar!
              </strong>
              {resultado.premio_g > 0 && (
                <span> Prêmio: +{formatG(resultado.premio_g)}.</span>
              )}
              {resultado.posicao === 1 && (
                <span>
                  {' '}
                  Vitória! Valor de mercado subiu +
                  {formatG(resultado.ganho_valor_g)} (agora{' '}
                  {formatG(resultado.valor_mercado_g)}).
                </span>
              )}
            </div>
          )}
        </section>
      )}

      <section style={{ marginTop: '2.5rem' }}>
        <h2>👑 Ranking da Temporada — Cavalo de Ouro</h2>
        {ranking.length === 0 ? (
          <p className="muted">
            Nenhuma corrida ainda. Seja o primeiro a vencer!
          </p>
        ) : (
          <div className="grid">
            {ranking.map((r, i) => (
              <article className="card" key={`${r.horse_nome}-${i}`}>
                <h3>
                  {i === 0 && r.wins >= 3 ? '👑 ' : ''}
                  {i + 1}º — {r.horse_nome}
                </h3>
                <p className="muted">
                  {nomeRaca(r.breed)} • Haras {r.haras_nome}
                </p>
                <p>
                  🏆 {r.wins} vitória(s) • Valor: {formatG(r.valor_mercado_g)}
                </p>
              </article>
            ))}
          </div>
        )}
        <p className="small muted">
          O Cavalo de Ouro é o cavalo com mais vitórias da temporada (mínimo
          de 3 para usar a coroa).
        </p>
      </section>

      {logado && historico.length > 0 && (
        <section style={{ marginTop: '2.5rem' }}>
          <h2>Minhas últimas corridas</h2>
          <div className="grid">
            {historico.map((r) => (
              <article className="card" key={r.id}>
                <h3>
                  {r.posicao <= 3 ? MEDALHAS[r.posicao - 1] : '🏁'}{' '}
                  {nomeDoCavalo(r.horse_id)} — {r.posicao}º lugar
                </h3>
                <p className="muted">
                  {new Date(r.created_at).toLocaleString('pt-BR')}
                </p>
                <p>
                  {r.premio_g > 0
                    ? `Prêmio: +${formatG(r.premio_g)}`
                    : 'Sem prêmio'}
                  {r.ganho_valor_g > 0
                    ? ` • Valor: +${formatG(r.ganho_valor_g)}`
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
