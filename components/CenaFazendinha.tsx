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
          🧩 Maquete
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
            {/* A FOTO VIVA: os bichos DA PRÓPRIA FOTO se mexem
                (vídeo gerado a partir da foto, em loop vai-e-volta). */}
            <video
              src="/fazendinha-viva.mp4?v=3"
              poster="/fazendinha-foto.jpg?v=3"
              autoPlay
              muted
              loop
              playsInline
              aria-label="A maquete viva do haras: patinhos nadando, cavalinhos e galinhas se mexendo"
            />

            {/* CANTEIROS FUNCIONAIS sobre a horta da maquete:
                terra vazia → brotinhos → a cultura CRESCENDO
                (miniaturas no mesmo estilo da maquete, com as
                bordas dissolvidas pra integrar na cena). */}
            <div className="maquete-canteiros">
              {Array.from({ length: CANTEIROS_TOTAL }, (_, i) => i + 1).map(
                (n) => {
                  const plantio = plantios.find((p) => p.canteiro === n);
                  if (!plantio) {
                    return (
                      <div className="maquete-canteiro" key={n}>
                        <span className="maquete-patch">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/maquete/vazio.jpg" alt="" />
                        </span>
                        <span className="foto-fazenda-mais">＋</span>
                      </div>
                    );
                  }
                  const cultura = culturaPorSlug(plantio.cultura);
                  const prog = progressoPlantio(plantio, agora);
                  const jovem = prog.fracao < 0.35;
                  // Posição da célula na cena (grade 3×2 sobre a
                  // horta): usada pra recortar o pedaço EXATO da
                  // própria maquete na fase de crescimento.
                  const colM = (n - 1) % 3;
                  const rowM = Math.floor((n - 1) / 3);
                  const cenaX = 0.13 + colM * 0.18;
                  const cenaY = 0.46 + rowM * 0.26;
                  const conteudo = (
                    <>
                      {jovem ? (
                        <span className="maquete-patch">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/maquete/broto.jpg"
                            alt={cultura?.nome ?? plantio.cultura}
                            style={{
                              transform: `scale(${0.62 + 0.48 * prog.fracao})`,
                              filter: `saturate(${0.72 + 0.45 * prog.fracao}) brightness(${0.95 + 0.11 * prog.fracao})`,
                            }}
                          />
                        </span>
                      ) : (
                        <span className="maquete-cresce">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/fazendinha-foto.jpg?v=3"
                            alt={cultura?.nome ?? plantio.cultura}
                            style={{
                              width: '556%',
                              height: '385%',
                              left: `${-(cenaX / 0.18) * 100}%`,
                              top: `${-(cenaY / 0.26) * 100}%`,
                              transform: `scale(${0.8 + 0.2 * prog.fracao})`,
                              filter: `saturate(${0.8 + 0.3 * prog.fracao}) brightness(${0.94 + 0.08 * prog.fracao})`,
                            }}
                          />
                        </span>
                      )}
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
                        type="button"
                        key={n}
                        className="maquete-canteiro clicavel"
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
                    <div className="maquete-canteiro" key={n}>
                      {conteudo}
                    </div>
                  );
                },
              )}
            </div>
          </div>
          <p className="foto-fazenda-legenda">
            {onColher
              ? '🧩 A maquete do haras — toque num canteiro pronto para colher'
              : '🧩 A maquete do haras'}
          </p>
        </>
      )}
    </div>
  );
}
