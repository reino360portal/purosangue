'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';
import { nomeRaca } from '../../lib/racas';
import { useLang } from '../../lib/i18n';

interface Campeao {
  domingo: string;
  horse_nome: string;
  breed: string;
  haras_nome: string;
  premio_g: number;
}

interface Lider {
  horse_nome: string;
  haras_nome: string;
  breed: string;
  wins: number;
  valor_mercado_g: number;
}

// Próximo domingo às 19:00 em America/Campo_Grande (UTC-4, sem horário
// de verão) como instante absoluto — alvo da contagem regressiva.
function proximoDomingo19h(): Date {
  const tz = 'America/Campo_Grande';
  const agora = new Date();
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(agora);
  const get = (t: string) => partes.find((p) => p.type === t)?.value ?? '';
  const dowMap: Record<string, number> = {
    Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
  };
  const dow = dowMap[get('weekday')] ?? 0;
  const hora = Number(get('hour'));
  let add = (7 - dow) % 7;
  if (dow === 0 && hora >= 19) add = 7;
  const base = new Date(`${get('year')}-${get('month')}-${get('day')}T12:00:00Z`);
  base.setUTCDate(base.getUTCDate() + add);
  const iso = base.toISOString().slice(0, 10);
  return new Date(`${iso}T19:00:00-04:00`);
}

function formataContagem(ms: number, acontecendo: string): string {
  if (ms <= 0) return acontecendo;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const seg = s % 60;
  const p = (n: number) => String(n).padStart(2, '0');
  return d > 0
    ? `${d}d · ${p(h)}:${p(m)}:${p(seg)}`
    : `${p(h)}:${p(m)}:${p(seg)}`;
}

export default function HallPage() {
  const { lang, t } = useLang();
  const acontecendoRef = useRef(t.hallAcontecendo);
  acontecendoRef.current = t.hallAcontecendo;
  const [carregando, setCarregando] = useState(true);
  const [campeoes, setCampeoes] = useState<Campeao[]>([]);
  const [lider, setLider] = useState<Lider | null>(null);
  const [restante, setRestante] = useState('');

  useEffect(() => {
    const alvo = proximoDomingo19h();
    const tick = () =>
      setRestante(
        formataContagem(alvo.getTime() - Date.now(), acontecendoRef.current),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured()) {
        setCarregando(false);
        return;
      }
      const supabase = getSupabase();
      const { data: rank } = await supabase.rpc('ranking_temporada');
      if (rank && rank.length) setLider(rank[0] as Lider);

      // Campeões: 1º lugar de cada GP já executado
      const { data: res } = await supabase
        .from('gp_resultados')
        .select('domingo, horse_id, premio_g')
        .eq('posicao', 1)
        .order('domingo', { ascending: false });
      if (res && res.length) {
        const ids = res.map((r) => r.horse_id as string);
        const { data: hs } = await supabase
          .from('horses')
          .select('id, nome, breed, owner_id')
          .in('id', ids);
        const donos = [...new Set((hs ?? []).map((h) => h.owner_id as string))];
        const { data: ps } = await supabase
          .from('profiles')
          .select('id, haras_nome')
          .in('id', donos);
        const cavalo = new Map(
          (hs ?? []).map((h) => [h.id as string, h]),
        );
        const haras = new Map(
          (ps ?? []).map((p) => [p.id as string, p.haras_nome as string]),
        );
        setCampeoes(
          res.map((r) => {
            const h = cavalo.get(r.horse_id as string);
            return {
              domingo: r.domingo as string,
              horse_nome: (h?.nome as string) ?? 'Horse',
              breed: (h?.breed as string) ?? '',
              haras_nome: haras.get((h?.owner_id as string) ?? '') ?? '',
              premio_g: r.premio_g as number,
            };
          }),
        );
      }
      setCarregando(false);
    })();
  }, []);

  return (
    <>
      <div className="hero">
        <h1>
          {t.hallTituloA} <em>{t.hallTituloB}</em>
        </h1>
        <p>
          {t.hallHeroA} <strong>{t.hallHeroB}</strong>
          {t.hallHeroC}
        </p>
      </div>

      <section className="card destaque" style={{ textAlign: 'center' }}>
        <p className="small muted" style={{ margin: 0 }}>
          {t.proximoGP}
        </p>
        <p
          style={{
            fontSize: '2rem',
            fontWeight: 800,
            margin: '0.4rem 0',
            color: 'var(--gold)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {restante || '...'}
        </p>
        <p style={{ marginBottom: 0 }}>
          <Link className="btn" href="/corridas">
            {t.inscreverCavalo}
          </Link>
        </p>
      </section>

      {lider && (
        <section style={{ marginTop: '2rem' }}>
          <h2>{t.cavaloOuroAtual}</h2>
          <div className="card destaque">
            <h3 style={{ marginTop: 0 }}>
              👑 {lider.horse_nome}
              {lider.wins >= 3 ? '' : ` ${t.liderProvisorio}`}
            </h3>
            <p className="muted">
              {nomeRaca(lider.breed, lang)} • {t.harasPalavra}{' '}
              {lider.haras_nome}
            </p>
            <p>
              🏆 {lider.wins} {t.vitoriasTemporadaValor}{' '}
              {formatG(lider.valor_mercado_g)}
            </p>
            {lider.wins < 3 && (
              <p className="small muted">
                {t.coroaNota}
              </p>
            )}
          </div>
        </section>
      )}

      <section style={{ marginTop: '2rem' }}>
        <h2>{t.galeriaTitulo}</h2>
        {carregando ? (
          <p className="muted">{t.carregandoLendas}</p>
        ) : campeoes.length === 0 ? (
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '2.2rem', margin: '0.5rem 0' }}>🐎</p>
            <h3>{t.primeiraLenda}</h3>
            <p className="muted">
              {t.primeiraLendaTexto}
            </p>
            <p>
              <Link className="btn secondary" href="/corridas">
                {t.irArena}
              </Link>
            </p>
          </div>
        ) : (
          <div className="grid">
            {campeoes.map((c) => (
              <article className="card destaque" key={c.domingo}>
                <h3 style={{ marginTop: 0 }}>🏆 {c.horse_nome}</h3>
                <p className="muted">
                  {c.breed ? `${nomeRaca(c.breed, lang)} • ` : ''}
                  {t.harasPalavra} {c.haras_nome}
                </p>
                <p>
                  {t.campeaoDe}{' '}
                  {new Date(c.domingo + 'T12:00:00').toLocaleDateString(
                    lang === 'en' ? 'en-US' : 'pt-BR',
                    { day: '2-digit', month: 'long', year: 'numeric' },
                  )}{' '}
                  · {t.premioLabel} {formatG(c.premio_g)}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
