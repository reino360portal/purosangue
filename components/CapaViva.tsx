'use client';

import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../lib/supabase';

// CAPA VIVA — faixa de "transmissão" logo após o cartão de instalação.
// O vídeo é FILMAGEM REAL de corrida (Pexels, vídeo 37819431, de Dawid
// Tkocz): três cavalos disputando e o cavalo preto — o "Trovão Azul" —
// assumindo a ponta no fim do trecho, em loop contínuo (xfade).

// Próximo domingo às 19:00 em America/Campo_Grande (UTC-4, sem horário
// de verão) como instante absoluto — mesmo padrão do /hall.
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

function formataContagem(ms: number): string {
  if (ms <= 0) return '🏁 acontecendo agora!';
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const seg = s % 60;
  const p = (n: number) => String(n).padStart(2, '0');
  return d > 0
    ? `faltam ${d}d · ${p(h)}:${p(m)}:${p(seg)}`
    : `faltam ${p(h)}:${p(m)}:${p(seg)}`;
}

export default function CapaViva() {
  const [contagem, setContagem] = useState('');
  const [vencedor, setVencedor] = useState<string | null>(null);

  useEffect(() => {
    const alvo = proximoDomingo19h();
    const tick = () => setContagem(formataContagem(alvo.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured()) return;
      try {
        const supabase = getSupabase();
        // Último vencedor do Grande Prêmio (leitura pública). Se ainda
        // não houve GP ou a consulta falhar, fica só o texto fixo.
        const { data: res } = await supabase
          .from('gp_resultados')
          .select('horse_id')
          .eq('posicao', 1)
          .order('domingo', { ascending: false })
          .limit(1);
        if (!res || !res.length) return;
        const { data: h } = await supabase
          .from('horses')
          .select('nome, owner_id')
          .eq('id', res[0].horse_id as string)
          .single();
        if (!h) return;
        let txt = h.nome as string;
        const { data: p } = await supabase
          .from('profiles')
          .select('haras_nome')
          .eq('id', h.owner_id as string)
          .single();
        if (p?.haras_nome) txt += ` (Haras ${p.haras_nome as string})`;
        setVencedor(txt);
      } catch {
        // Degrada graciosamente: o ticker mostra apenas o texto fixo.
      }
    })();
  }, []);

  return (
    <section className="capa-viva" aria-label="Transmissão Puro Sangue">
      <div className="capa-viva-topo">
        <span className="capa-viva-selo">
          <span className="capa-viva-ponto" aria-hidden="true" />
          TRANSMISSÃO PURO SANGUE
        </span>
        <span className="capa-viva-gp">
          🏆 Grande Prêmio domingo 19h{contagem ? ` — ${contagem}` : ''}
        </span>
      </div>
      <div className="capa-viva-pista" aria-hidden="true">
        <video
          className="capa-viva-video"
          src="/galope-v2.mp4"
          poster="/galope-v2-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
      <p className="capa-viva-ticker">
        🏇 Corridas todos os dias · Grande Prêmio domingo às 19h
        {vencedor && (
          <>
            {' '}
            · 🏆 Último vencedor do GP: <strong>{vencedor}</strong>
          </>
        )}
      </p>
    </section>
  );
}
