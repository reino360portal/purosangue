'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../../lib/supabase';
import { formatG } from '../../../lib/catalogo';
import { energiaEfetiva } from '../../../lib/energia';
import SeloClasse from '../../../components/SeloClasse';
import CenaFazendinha from '../../../components/CenaFazendinha';
import { nomeRaca } from '../../../lib/racas';
import { fotoRaca } from '../../../lib/fotos-racas';
import {
  AJUDA_BONUS_G,
  EMOJI_FASE_PEIXE,
  ROTULO_FASE_PEIXE,
  ROTULO_FASE_PEIXE_EN,
  culturaPorSlug,
  especiePorSlug,
  fasePeixe,
  mensagemErroFazendinha,
  progressoPlantio,
  type PeixeLote,
  type Plantio,
} from '../../../lib/fazendinha';
import type { Horse } from '../../../lib/types';
import { useLang } from '../../../lib/i18n';

interface Cuidador {
  nome: string;
  funcao: string;
  nivel: string;
  descricao: string | null;
}

// Página pública de um haras: o que a visita vê.
export default function VisitarHarasPage({
  params,
}: {
  params: { id: string };
}) {
  const { lang, t } = useLang();
  const [nome, setNome] = useState<string>('');
  const [dono, setDono] = useState<string>('');
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [vip, setVip] = useState(false);
  const [horses, setHorses] = useState<Horse[]>([]);
  const [cuidadores, setCuidadores] = useState<Cuidador[]>([]);
  const [estado, setEstado] = useState<'carregando' | 'ok' | 'nao-encontrado'>(
    'carregando',
  );
  // Fazendinha do haras visitado (se a migration não foi aplicada, a
  // seção simplesmente não aparece).
  const [plantiosVisita, setPlantiosVisita] = useState<Plantio[]>([]);
  const [lotesVisita, setLotesVisita] = useState<PeixeLote[]>([]);
  const [fazendaVisivel, setFazendaVisivel] = useState(false);
  const [visitanteId, setVisitanteId] = useState('');
  const [msgAjuda, setMsgAjuda] = useState('');
  const [erroAjuda, setErroAjuda] = useState('');
  const [ajudando, setAjudando] = useState(false);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured()) {
        setEstado('nao-encontrado');
        return;
      }
      const supabase = getSupabase();
      const [prof, hs, cuid] = await Promise.all([
        supabase
          .from('profiles')
          .select('haras_nome, dono_nome, vip_ate, video_url')
          .eq('id', params.id)
          .single(),
        supabase
          .from('horses')
          .select('*')
          .eq('owner_id', params.id)
          .order('wins', { ascending: false }),
        supabase.from('cuidadores').select('*').eq('owner_id', params.id),
      ]);
      if (!prof.data) {
        setEstado('nao-encontrado');
        return;
      }
      setNome(prof.data.haras_nome as string);
      setDono((prof.data.dono_nome as string) || '');
      setVideoUrl((prof.data.video_url as string) || '');
      setVip(
        !!prof.data.vip_ate && new Date(prof.data.vip_ate as string) > new Date(),
      );
      setHorses((hs.data as Horse[]) || []);
      setCuidadores((cuid.data as Cuidador[]) || []);
      setEstado('ok');

      // Fazendinha (opcional): sessão do visitante + plantios e peixes
      // do dono. Se as tabelas não existirem, a seção fica escondida.
      const { data: sess } = await supabase.auth.getSession();
      if (sess.session) setVisitanteId(sess.session.user.id);
      try {
        const [plt, pq] = await Promise.all([
          supabase.from('plantios').select('*').eq('owner_id', params.id).order('canteiro'),
          supabase.from('peixes_lotes').select('*').eq('owner_id', params.id).order('iniciado_em'),
        ]);
        if (!plt.error && !pq.error) {
          setPlantiosVisita((plt.data as Plantio[]) || []);
          setLotesVisita((pq.data as PeixeLote[]) || []);
          setFazendaVisivel(true);
        }
      } catch {
        setFazendaVisivel(false);
      }
    })();
  }, [params.id]);

  // Regar a fazendinha do haras visitado: +G$ 5 e plantios -30 min.
  async function regar() {
    setMsgAjuda('');
    setErroAjuda('');
    setAjudando(true);
    const { data, error } = await getSupabase().rpc('ajudar_fazenda', {
      p_dono_id: params.id,
    });
    setAjudando(false);
    if (error) {
      setErroAjuda(t.erroRegar);
      return;
    }
    const res = data as { ok?: boolean; erro?: string } | null;
    if (res && res.ok === false) {
      setErroAjuda(mensagemErroFazendinha(res.erro, lang));
      return;
    }
    setMsgAjuda(
      `${t.regouA} ${formatG(AJUDA_BONUS_G)}${t.regouB}`,
    );
  }

  if (estado === 'carregando') return <p className="muted">{t.carregando}</p>;
  if (estado === 'nao-encontrado')
    return (
      <>
        <h1>{t.harasNaoEncontrado}</h1>
        <p className="notice">
          {t.harasNaoExiste} <Link href="/visitar">{t.verTodosHaras}</Link>
        </p>
      </>
    );

  const vitorias = horses.reduce((s, h) => s + h.wins, 0);
  const patrimonio = horses.reduce((s, h) => s + h.valor_mercado_g, 0);

  return (
    <>
      <p className="small">
        <Link href="/visitar">{t.todosHaras}</Link>
      </p>
      <h1>
        {nome} {vip && <span className="badge vip">VIP</span>}
      </h1>
      {dono ? (
        <p style={{ marginTop: '-0.4rem' }}>
          👤 {t.proprietario}: <strong>{dono}</strong>
        </p>
      ) : null}
      <div className="stats">
        <div className="stat">
          <b>{horses.length}</b>
          <span>{t.cavalosPlantel}</span>
        </div>
        <div className="stat">
          <b>{vitorias}</b>
          <span>{t.vitoriasTitulo}</span>
        </div>
        <div className="stat">
          <b>{formatG(patrimonio)}</b>
          <span>{t.patrimonioPlantel}</span>
        </div>
      </div>

      {videoUrl ? (
        <>
          <h2>{t.videoHaras}</h2>
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            controls
            style={{
              width: '100%',
              maxWidth: 430,
              display: 'block',
              margin: '0 auto',
              borderRadius: 14,
              border: '1px solid var(--border)',
              background: '#000',
            }}
          />
          <p className="small muted" style={{ textAlign: 'center' }}>
            {t.toqueSom}
          </p>
        </>
      ) : null}

      <h2>{t.plantel}</h2>
      {horses.length === 0 ? (
        <p className="muted">{t.semCavalosVisita}</p>
      ) : (
        <div className="grid">
          {horses.map((h) => (
            <div className="card" key={h.id}>
              {fotoRaca(h.breed) ? (
                <img
                  className="foto-cavalo"
                  src={fotoRaca(h.breed)}
                  alt={`${h.nome} — ${nomeRaca(h.breed, lang)}`}
                  loading="lazy"
                />
              ) : null}
              <h3>
                {h.nome} <SeloClasse cavalo={h} />{' '}
                {h.idade_meses < 12 && <span className="badge">{t.potro}</span>}{' '}
                {h.wins >= 3 && (
                  <span className="badge vip">{t.cavaloDeOuro}</span>
                )}
              </h3>
              <p className="small muted">
                {nomeRaca(h.breed, lang)} — {h.pelagem} —{' '}
                {h.sexo === 'M' ? t.garanhao : t.egua} —{' '}
                {h.idade_meses < 12
                  ? `${h.idade_meses} ${t.mesesPalavra}`
                  : `${Math.floor(h.idade_meses / 12)} ${t.anosPalavra}`}
              </p>
              <p className="small">
                {t.paiLabel} {h.sire_name || '—'} · {t.maeLabel}{' '}
                {h.dam_name || '—'}
                <br />
                {t.velCurto} {h.velocidade} · {t.resCurto} {h.resistencia} ·{' '}
                {t.arrCurto} {h.arranque} · {t.tempCurto} {h.temperamento}
                <br />
                🏆 {h.wins} {h.wins === 1 ? t.vitoria : t.vitorias} ·{' '}
                {t.valorLabel} {formatG(h.valor_mercado_g)}
                <br />
                ⚡ {t.energiaLabel} {energiaEfetiva(h)}/100
              </p>
            </div>
          ))}
        </div>
      )}

      <h2>{t.equipeTitulo}</h2>
      {cuidadores.length === 0 ? (
        <p className="muted">{t.semCuidadoresVisita}</p>
      ) : (
        <div className="grid">
          {cuidadores.map((c, i) => (
            <div className="card" key={`${c.nome}-${i}`}>
              <h3>
                {c.nome} <span className="badge vip">{c.nivel}</span>
              </h3>
              <p className="small muted">{c.funcao}</p>
              {c.descricao ? <p className="small">{c.descricao}</p> : null}
            </div>
          ))}
        </div>
      )}

      {fazendaVisivel && (
        <>
          <h2>{t.fazendinhaVisita}</h2>
          {(plantiosVisita.length > 0 || lotesVisita.length > 0) && (
            <CenaFazendinha plantios={plantiosVisita} lotes={lotesVisita} />
          )}
          {plantiosVisita.length === 0 && lotesVisita.length === 0 ? (
            <p className="muted">{t.semPlantioVisita}</p>
          ) : (
            <div className="grid">
              {plantiosVisita.map((p) => {
                const cultura = culturaPorSlug(p.cultura);
                const pronto = progressoPlantio(p).pronto;
                return (
                  <div className="card" key={p.id}>
                    <h3>
                      {cultura?.emoji ?? '🌱'} {t.canteiro} {p.canteiro} —{' '}
                      {(lang === 'en' ? cultura?.nomeEn : cultura?.nome) ??
                        p.cultura}
                    </h3>
                    <p className="small muted">
                      {pronto ? t.prontoDono : t.crescendo}
                    </p>
                  </div>
                );
              })}
              {lotesVisita.map((l) => {
                const especie = especiePorSlug(l.especie);
                const fase = fasePeixe(l);
                return (
                  <div className="card" key={l.id}>
                    <h3>
                      {especie?.emoji ?? '🐟'} {t.tanque} —{' '}
                      {(lang === 'en' ? especie?.nomeEn : especie?.nome) ??
                        l.especie}{' '}
                      × {l.quantidade}
                    </h3>
                    <p className="small muted">
                      {EMOJI_FASE_PEIXE[fase]} {t.fase}{' '}
                      {lang === 'en'
                        ? ROTULO_FASE_PEIXE_EN[fase]
                        : ROTULO_FASE_PEIXE[fase]}
                      {fase === 'adulto' ? ` ${t.prontosPescar}` : ''}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
          {visitanteId && visitanteId !== params.id && (
            <p style={{ marginTop: '0.8rem' }}>
              <button className="btn" onClick={regar} disabled={ajudando}>
                {t.regarBotao}
                {formatG(AJUDA_BONUS_G)})
              </button>
            </p>
          )}
          {msgAjuda && <p className="notice">{msgAjuda}</p>}
          {erroAjuda && (
            <p className="notice" style={{ borderColor: '#a33' }}>
              {erroAjuda}
            </p>
          )}
        </>
      )}
    </>
  );
}
