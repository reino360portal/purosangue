'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../../lib/supabase';
import { formatG } from '../../../lib/catalogo';
import { energiaEfetiva } from '../../../lib/energia';
import SeloClasse from '../../../components/SeloClasse';
import VistaFazendinha from '../../../components/VistaFazendinha';
import { nomeRaca } from '../../../lib/racas';
import { fotoRaca } from '../../../lib/fotos-racas';
import {
  AJUDA_BONUS_G,
  EMOJI_FASE_PEIXE,
  ROTULO_FASE_PEIXE,
  culturaPorSlug,
  especiePorSlug,
  fasePeixe,
  mensagemErroFazendinha,
  progressoPlantio,
  type PeixeLote,
  type Plantio,
} from '../../../lib/fazendinha';
import type { Horse } from '../../../lib/types';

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
      setErroAjuda('Não foi possível regar agora. Tente de novo.');
      return;
    }
    const res = data as { ok?: boolean; erro?: string } | null;
    if (res && res.ok === false) {
      setErroAjuda(mensagemErroFazendinha(res.erro));
      return;
    }
    setMsgAjuda(
      `💧 Você regou a fazendinha e ganhou ${formatG(AJUDA_BONUS_G)}! Os plantios foram adiantados em 30 minutos.`,
    );
  }

  if (estado === 'carregando') return <p className="muted">Carregando...</p>;
  if (estado === 'nao-encontrado')
    return (
      <>
        <h1>Haras não encontrado</h1>
        <p className="notice">
          Este haras não existe ou ainda não é público.{' '}
          <Link href="/visitar">Ver todos os haras</Link>
        </p>
      </>
    );

  const vitorias = horses.reduce((s, h) => s + h.wins, 0);
  const patrimonio = horses.reduce((s, h) => s + h.valor_mercado_g, 0);

  return (
    <>
      <p className="small">
        <Link href="/visitar">← Todos os haras</Link>
      </p>
      <h1>
        {nome} {vip && <span className="badge vip">VIP</span>}
      </h1>
      {dono ? (
        <p style={{ marginTop: '-0.4rem' }}>
          👤 Proprietário: <strong>{dono}</strong>
        </p>
      ) : null}
      <div className="stats">
        <div className="stat">
          <b>{horses.length}</b>
          <span>Cavalos no plantel</span>
        </div>
        <div className="stat">
          <b>{vitorias}</b>
          <span>Vitórias</span>
        </div>
        <div className="stat">
          <b>{formatG(patrimonio)}</b>
          <span>Patrimônio do plantel</span>
        </div>
      </div>

      {videoUrl ? (
        <>
          <h2>🎬 Vídeo do haras</h2>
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
            Toque no 🔊 do vídeo para assistir com som.
          </p>
        </>
      ) : null}

      <h2>Plantel</h2>
      {horses.length === 0 ? (
        <p className="muted">Este haras ainda não tem cavalos.</p>
      ) : (
        <div className="grid">
          {horses.map((h) => (
            <div className="card" key={h.id}>
              {fotoRaca(h.breed) ? (
                <img
                  className="foto-cavalo"
                  src={fotoRaca(h.breed)}
                  alt={`${h.nome} — ${nomeRaca(h.breed)}`}
                  loading="lazy"
                />
              ) : null}
              <h3>
                {h.nome} <SeloClasse cavalo={h} />{' '}
                {h.idade_meses < 12 && <span className="badge">Potro</span>}{' '}
                {h.wins >= 3 && (
                  <span className="badge vip">Cavalo de Ouro</span>
                )}
              </h3>
              <p className="small muted">
                {nomeRaca(h.breed)} — {h.pelagem} —{' '}
                {h.sexo === 'M' ? 'Garanhão' : 'Égua'} —{' '}
                {h.idade_meses < 12
                  ? `${h.idade_meses} meses`
                  : `${Math.floor(h.idade_meses / 12)} anos`}
              </p>
              <p className="small">
                Pai: {h.sire_name || '—'} · Mãe: {h.dam_name || '—'}
                <br />
                Vel. {h.velocidade} · Res. {h.resistencia} · Arr. {h.arranque}{' '}
                · Temp. {h.temperamento}
                <br />
                🏆 {h.wins} vitórias · Valor {formatG(h.valor_mercado_g)}
                <br />
                ⚡ Energia: {energiaEfetiva(h)}/100
              </p>
            </div>
          ))}
        </div>
      )}

      <h2>Equipe do haras</h2>
      {cuidadores.length === 0 ? (
        <p className="muted">Este haras ainda não tem cuidadores.</p>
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
          <h2>🌱 Fazendinha</h2>
          {(plantiosVisita.length > 0 || lotesVisita.length > 0) && (
            <>
              <figure className="fazendinha-foto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/fazendinha-foto.jpg" alt="A fazenda deste haras: casa sede, horta, lago e estábulo" />
                <figcaption>📸 A fazenda do haras</figcaption>
              </figure>
              <VistaFazendinha plantios={plantiosVisita} lotes={lotesVisita} />
            </>
          )}
          {plantiosVisita.length === 0 && lotesVisita.length === 0 ? (
            <p className="muted">
              Este haras ainda não plantou nada nem criou peixes.
            </p>
          ) : (
            <div className="grid">
              {plantiosVisita.map((p) => {
                const cultura = culturaPorSlug(p.cultura);
                const pronto = progressoPlantio(p).pronto;
                return (
                  <div className="card" key={p.id}>
                    <h3>
                      {cultura?.emoji ?? '🌱'} Canteiro {p.canteiro} —{' '}
                      {cultura?.nome ?? p.cultura}
                    </h3>
                    <p className="small muted">
                      {pronto
                        ? '✅ Pronto para o dono colher!'
                        : '🌱 Crescendo...'}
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
                      {especie?.emoji ?? '🐟'} Tanque — {especie?.nome ?? l.especie}{' '}
                      × {l.quantidade}
                    </h3>
                    <p className="small muted">
                      {EMOJI_FASE_PEIXE[fase]} Fase: {ROTULO_FASE_PEIXE[fase]}
                      {fase === 'adulto' ? ' — prontos para pescar!' : ''}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
          {visitanteId && visitanteId !== params.id && (
            <p style={{ marginTop: '0.8rem' }}>
              <button className="btn" onClick={regar} disabled={ajudando}>
                💧 Regar e ajudar (+{formatG(AJUDA_BONUS_G)})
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
