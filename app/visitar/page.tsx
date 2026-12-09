'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';

interface HarasResumo {
  id: string;
  haras_nome: string;
  dono_nome: string | null;
  vip_ate: string | null;
  cavalos: number;
  vitorias: number;
  patrimonio: number;
}

// Lista pública de haras: qualquer pessoa pode visitar o haras dos outros.
export default function VisitarPage() {
  const [haras, setHaras] = useState<HarasResumo[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured()) {
        setCarregando(false);
        return;
      }
      const supabase = getSupabase();
      const [profs, horses] = await Promise.all([
        supabase.from('profiles').select('id, haras_nome, dono_nome, vip_ate'),
        supabase.from('horses').select('owner_id, wins, valor_mercado_g'),
      ]);
      const mapa = new Map<string, HarasResumo>();
      for (const p of (profs.data as { id: string; haras_nome: string; dono_nome: string | null; vip_ate: string | null }[]) || []) {
        mapa.set(p.id, {
          id: p.id,
          haras_nome: p.haras_nome,
          dono_nome: p.dono_nome,
          vip_ate: p.vip_ate,
          cavalos: 0,
          vitorias: 0,
          patrimonio: 0,
        });
      }
      for (const h of (horses.data as { owner_id: string; wins: number; valor_mercado_g: number }[]) || []) {
        const r = mapa.get(h.owner_id);
        if (r) {
          r.cavalos += 1;
          r.vitorias += h.wins;
          r.patrimonio += h.valor_mercado_g;
        }
      }
      setHaras(
        [...mapa.values()].sort(
          (a, b) => b.vitorias - a.vitorias || b.patrimonio - a.patrimonio,
        ),
      );
      setCarregando(false);
    })();
  }, []);

  return (
    <>
      <h1>Visitar Haras</h1>
      <p className="muted">
        Conheça os haras da comunidade: plantel, potros, equipe e conquistas.
        Toque em um haras para visitar.
      </p>
      {carregando ? (
        <p className="muted">Carregando...</p>
      ) : haras.length === 0 ? (
        <p className="notice">Nenhum haras fundado ainda.</p>
      ) : (
        <div className="grid">
          {haras.map((h) => (
            <div className="card" key={h.id}>
              <h3>
                {h.haras_nome}{' '}
                {h.vip_ate && new Date(h.vip_ate) > new Date() ? (
                  <span className="badge vip">VIP</span>
                ) : null}
              </h3>
              {h.dono_nome ? (
                <p className="small" style={{ margin: '0 0 0.3rem' }}>
                  👤 Proprietário: <strong>{h.dono_nome}</strong>
                </p>
              ) : null}
              <p className="small muted">
                🐴 {h.cavalos} cavalos · 🏆 {h.vitorias} vitórias · Patrimônio{' '}
                {formatG(h.patrimonio)}
              </p>
              <p>
                <Link className="btn" href={`/visitar/${h.id}`}>
                  Visitar este haras
                </Link>
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
