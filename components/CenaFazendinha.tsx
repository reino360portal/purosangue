'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import PeixePirarucu from './PeixePirarucu';
import VistaFazendinha, {
  type LoteVista,
  type PlantioVista,
} from './VistaFazendinha';
import {
  CANTEIROS_TOTAL,
  culturaPorSlug,
  fasePeixe,
  progressoPlantio,
  type FasePeixe,
} from '../lib/fazendinha';

// Cena da Fazendinha com ESCOLHA do jogador: a FOTO realista da
// fazenda (com canteiros e peixes sobrepostos, funcionais) ou o
// DESENHO estilo Colheita Feliz (componente VistaFazendinha).
// A preferência fica salva no aparelho (localStorage).

type Cena = 'foto' | 'desenho';
const CHAVE_CENA = 'ps-cena-fazendinha';

interface CenaFazendinhaProps {
  plantios: PlantioVista[];
  lotes: LoteVista[];
  onColher?: (plantio: PlantioVista) => void;
}

// Emoji por ESPÉCIE (a fase muda só o tamanho) — mesmo critério da
// vista desenhada. Pirarucu é o SVG (PeixePirarucu).
const EMOJI_PEIXE_ESPECIE: Record<string, string> = {
  tilapia: '🐟',
  tambaqui: '🐠',
  pirarucu: '🐟',
};

interface PeixeFoto {
  especie: string;
  fase: FasePeixe;
  estilo: CSSProperties;
}

export default function CenaFazendinha({
  plantios,
  lotes,
  onColher,
}: CenaFazendinhaProps) {
  // Começa em 'foto' (também no SSR) e hidrata a preferência salva.
  const [cena, setCena] = useState<Cena>('foto');

  useEffect(() => {
    try {
      const salvo = window.localStorage.getItem(CHAVE_CENA);
      if (salvo === 'foto' || salvo === 'desenho') setCena(salvo);
    } catch {
      // localStorage indisponível: fica na foto.
    }
  }, []);

  function trocar(nova: Cena) {
    setCena(nova);
    try {
      window.localStorage.setItem(CHAVE_CENA, nova);
    } catch {
      // sem persistência, sem problema.
    }
  }

  const agora = new Date();
  const totalPeixes = lotes.reduce((s, l) => s + l.quantidade, 0);

  // Peixes da foto: no máximo 8, em RODÍZIO POR ESPÉCIE (igual à
  // vista desenhada: toda espécie presente aparece no lago).
  const peixes: PeixeFoto[] = [];
  const filasPorEspecie = new Map<
    string,
    { lote: LoteVista; restantes: number }[]
  >();
  for (const lote of lotes) {
    const arr = filasPorEspecie.get(lote.especie) ?? [];
    arr.push({ lote, restantes: lote.quantidade });
    filasPorEspecie.set(lote.especie, arr);
  }
  const filas = [...filasPorEspecie.values()].map((arr) => ({
    atual: arr[0] as { lote: LoteVista; restantes: number } | undefined,
    resto: arr.slice(1),
  }));
  while (peixes.length < 8) {
    let adicionou = false;
    for (const fila of filas) {
      if (peixes.length >= 8) break;
      while (fila.atual && fila.atual.restantes <= 0) {
        fila.atual = fila.resto.shift();
      }
      if (!fila.atual) continue;
      fila.atual.restantes--;
      const lote = fila.atual.lote;
      adicionou = true;
      const idx = peixes.length;
      peixes.push({
        especie: lote.especie,
        fase: fasePeixe(lote, agora),
        estilo: {
          left: `${(idx * 37) % 78}%`,
          top: `${22 + ((idx * 29) % 55)}%`,
          animationDuration: `${6 + (idx % 4) * 1.4}s`,
          animationDelay: `${-idx * 1.2}s`,
          ['--nado' as string]: '22px',
        } as CSSProperties,
      });
    }
    if (!adicionou) break;
  }

  return (
    <div>
      <div
        className="cena-toggle"
        role="group"
        aria-label="Escolher a vista da fazendinha"
      >
        <button
          type="button"
          className={cena === 'foto' ? 'ativo' : ''}
          aria-pressed={cena === 'foto'}
          onClick={() => trocar('foto')}
        >
          📸 Foto
        </button>
        <button
          type="button"
          className={cena === 'desenho' ? 'ativo' : ''}
          aria-pressed={cena === 'desenho'}
          onClick={() => trocar('desenho')}
        >
          🎨 Desenho
        </button>
      </div>

      {cena === 'desenho' ? (
        <VistaFazendinha plantios={plantios} lotes={lotes} onColher={onColher} />
      ) : (
        <>
          <div className="foto-fazenda">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fazendinha-foto.jpg?v=2"
              alt="A fazenda do haras: casa sede, horta, lago e estábulo"
            />

            {/* Canteiros sobre a horta da foto (esquerda/centro). */}
            <div className="foto-fazenda-canteiros">
              {Array.from({ length: CANTEIROS_TOTAL }, (_, i) => i + 1).map(
                (n) => {
                  const plantio = plantios.find((p) => p.canteiro === n);
                  if (!plantio) {
                    return (
                      <div className="foto-fazenda-canteiro vazio" key={n}>
                        <span>＋</span>
                      </div>
                    );
                  }
                  const cultura = culturaPorSlug(plantio.cultura);
                  const prog = progressoPlantio(plantio, agora);
                  const tamanho = prog.pronto
                    ? '1.7rem'
                    : prog.fracao >= 0.5
                      ? '1.4rem'
                      : '1.1rem';
                  const conteudo = (
                    <>
                      <span
                        className="foto-fazenda-emoji"
                        style={{ fontSize: tamanho }}
                      >
                        {cultura?.emoji ?? '🌾'}
                      </span>
                      {prog.pronto && (
                        <span className="foto-fazenda-selo-pronto">
                          ✓ PRONTO
                        </span>
                      )}
                    </>
                  );
                  if (onColher) {
                    return (
                      <button
                        key={n}
                        type="button"
                        className={`foto-fazenda-canteiro${
                          prog.pronto ? ' clicavel' : ''
                        }`}
                        onClick={
                          prog.pronto ? () => onColher(plantio) : undefined
                        }
                        title={
                          prog.pronto
                            ? 'Toque para colher!'
                            : (cultura?.nome ?? plantio.cultura)
                        }
                      >
                        {conteudo}
                      </button>
                    );
                  }
                  return (
                    <div className="foto-fazenda-canteiro" key={n}>
                      {conteudo}
                    </div>
                  );
                },
              )}
            </div>

            {/* Peixes sobre o lago da foto (direita). */}
            <div className="foto-fazenda-lago" aria-hidden="true">
              {peixes.map((p, i) => (
                <span
                  key={i}
                  className={`foto-fazenda-peixe ${p.fase}`}
                  style={p.estilo}
                >
                  {p.especie === 'pirarucu' ? (
                    <PeixePirarucu
                      largura={
                        p.fase === 'adulto' ? 42 : p.fase === 'juvenil' ? 30 : 20
                      }
                    />
                  ) : (
                    (EMOJI_PEIXE_ESPECIE[p.especie] ?? '🐟')
                  )}
                </span>
              ))}
              {totalPeixes > 0 && (
                <span className="foto-fazenda-badge">
                  🐟 {totalPeixes} {totalPeixes === 1 ? 'peixe' : 'peixes'}
                </span>
              )}
            </div>

            {/* Cavalos galopando junto ao estábulo da foto (canto superior direito). */}
            <div className="foto-fazenda-cavalos" aria-hidden="true">
              <span className="foto-fazenda-cavalo">🐎</span>
              <span className="foto-fazenda-cavalo cavalo-2">🐎</span>
            </div>

            {/* Família de galinhas passeando na grama, na margem do lago. */}
            <div className="foto-fazenda-familia" aria-hidden="true">
              <span className="vista-fazenda-galinha-corpo" style={{ fontSize: '1.05rem' }}>🐓</span>
              <span className="vista-fazenda-hen" style={{ fontSize: '0.85rem' }}>🐓</span>
              <span className="vista-fazenda-pintinho" style={{ fontSize: '0.55rem' }}>🐤</span>
              <span className="vista-fazenda-pintinho" style={{ animationDelay: '-0.45s', fontSize: '0.48rem' }}>🐤</span>
              <span className="vista-fazenda-pintinho" style={{ animationDelay: '-0.95s', fontSize: '0.42rem' }}>🐤</span>
            </div>
          </div>
          <p className="foto-fazenda-legenda">
            {onColher
              ? '📸 A fazenda do haras — toque num canteiro pronto para colher'
              : '📸 A fazenda do haras'}
          </p>
        </>
      )}
    </div>
  );
}
