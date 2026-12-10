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
              aria-label="A fazenda viva do haras: patos nadando, cavalos e galinhas se mexendo"
            />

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
