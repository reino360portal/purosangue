'use client';

import type { CSSProperties } from 'react';
import { useLang } from '../lib/i18n';
import PeixePirarucu from './PeixePirarucu';
import {
  CANTEIROS_TOTAL,
  culturaPorSlug,
  fasePeixe,
  formatarContagem,
  progressoPlantio,
  type FasePeixe,
} from '../lib/fazendinha';

// Vista VISUAL da Fazendinha, estilo Colheita Feliz: uma "cena" com
// céu, gramado, cercadinho, os 6 canteiros de terra com as plantas
// crescendo em fases e o tanque com peixinhos nadando. É só a camada
// visual — toda a lógica (plantar/colher/pescar) continua nas páginas.
// Os tipos das props são o mínimo que a cena precisa; as páginas passam
// as linhas completas das tabelas (que têm esses campos e mais).

export interface PlantioVista {
  canteiro: number;
  cultura: string;
  plantado_em: string;
}

export interface LoteVista {
  especie: string;
  quantidade: number;
  iniciado_em: string;
  bonus_horas: number;
}

interface VistaFazendinhaProps {
  plantios: PlantioVista[];
  lotes: LoteVista[];
  onColher?: (plantio: PlantioVista) => void;
  // Cestinhas de coleta da cena: ovos prontos (perto das galinhas) e
  // peixes adultos (perto do tanque). Sem handler, são só o aviso
  // visual (ex.: na visita ao haras de outro jogador).
  ovosProntosQtd?: number;
  onColetarOvos?: () => void;
  onPescarProntos?: () => void;
}

// Emoji por ESPÉCIE (cada peixe se parece com a sua espécie em
// qualquer fase — a fase muda só o TAMANHO). Pirarucu não usa emoji:
// é o SVG desenhado (componente PeixePirarucu).
const EMOJI_PEIXE_ESPECIE: Record<string, string> = {
  tilapia: '🐟',
  tambaqui: '🐠',
  pirarucu: '🐟',
};

interface PeixeCena {
  emoji: string;
  pirarucu?: boolean;
  classe: string;
  estilo: CSSProperties;
}

export default function VistaFazendinha({
  plantios,
  lotes,
  onColher,
  ovosProntosQtd = 0,
  onColetarOvos,
  onPescarProntos,
}: VistaFazendinhaProps) {
  const { lang, t } = useLang();
  const agora = new Date();

  // Peixes ADULTOS (prontos para pescar) somados de todos os lotes.
  const peixesProntosQtd = lotes
    .filter((l) => fasePeixe(l, agora) === 'adulto')
    .reduce((s, l) => s + l.quantidade, 0);

  const cestinhaOvos = (
    <>
      <span className="cesta-emoji">🧺</span>
      <span className="cesta-extra">🥚</span>
      <span className="cesta-num">{ovosProntosQtd}</span>
    </>
  );
  const cestinhaPeixes = (
    <>
      <span className="cesta-emoji">🧺</span>
      <span className="cesta-extra">🐟</span>
      <span className="cesta-num">{peixesProntosQtd}</span>
    </>
  );

  // Peixinhos da cena: no máximo 8 nadando. A distribuição é em
  // RODÍZIO por ESPÉCIE (não por lote!): quem compra tilápia em
  // 20 lotinhos de 5 não pode esconder o tambaqui e o pirarucu —
  // TODA espécie presente aparece no tanque.
  const totalPeixes = lotes.reduce((s, l) => s + l.quantidade, 0);
  const peixes: PeixeCena[] = [];
  const filasPorEspecie = new Map<
    string,
    { lote: LoteVista; restantes: number }[]
  >();
  for (const lote of lotes) {
    const arr = filasPorEspecie.get(lote.especie) ?? [];
    arr.push({ lote, restantes: lote.quantidade });
    filasPorEspecie.set(lote.especie, arr);
  }
  const filas: {
    atual: { lote: LoteVista; restantes: number } | undefined;
    resto: { lote: LoteVista; restantes: number }[];
  }[] = [...filasPorEspecie.values()].map((arr) => ({
    atual: arr[0],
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
      const filaUsada = fila.atual;
      adicionou = true;
      const lote = filaUsada.lote;
      const fase: FasePeixe = fasePeixe(lote, agora);
      const idx = peixes.length;
      // A CARA é da espécie (em toda fase); a fase muda só o tamanho.
      const emoji = EMOJI_PEIXE_ESPECIE[lote.especie] ?? '🐟';
      let classe = 'vista-fazenda-peixe medio';
      if (fase === 'alevino') {
        classe = 'vista-fazenda-peixe pequeno';
      } else if (fase === 'adulto') {
        classe = 'vista-fazenda-peixe grande';
      }
      peixes.push({
        emoji,
        pirarucu: lote.especie === 'pirarucu',
        classe,
        estilo: {
          top: `${10 + ((idx * 29) % 58)}%`,
          left: `${3 + ((idx * 11) % 22)}%`,
          animationDuration: `${7.5 + (idx % 4) * 1.6}s`,
          animationDelay: `${-idx * 1.35}s`,
          ['--nado' as string]: `${110 + ((idx * 41) % 120)}px`,
        } as CSSProperties,
      });
    }
    if (!adicionou) break;
  }

  const plantados = plantios.length;

  return (
    <div className="vista-fazenda" aria-label={t.vistaAria}>
      <div className="vista-fazenda-ceu">
        <span className="vista-fazenda-sol">🌞</span>
        <span className="vista-fazenda-nuvem nuvem-1">☁️</span>
        <span className="vista-fazenda-nuvem nuvem-2">☁️</span>
      </div>

      {/* Morro da fazenda (só decoração): casinha, cachorro, árvores
          e flores sobre colinas em camadas — o "fundo" da Colheita
          Feliz. Nada aqui é interativo. */}
      <div className="vista-fazenda-morro" aria-hidden="true">
        <div className="vista-fazenda-caminho" />
        <span className="vista-fazenda-arvore arvore-1">🌲</span>
        <span className="vista-fazenda-arvore arvore-2">🌳</span>
        <span className="vista-fazenda-flor flor-1">🌼</span>
        <span className="vista-fazenda-flor flor-3">🌻</span>
        <span className="vista-fazenda-flor flor-2">🌷</span>
        <div className="vista-fazenda-casa-grupo">
          <span className="vista-fazenda-casinha">🛖</span>
          <span className="vista-fazenda-casa">🏠</span>
          <span className="vista-fazenda-cao">🐕</span>
        </div>
        <span className="vista-fazenda-arvore arvore-3">🌲</span>
      </div>

      <div className="vista-fazenda-campo">
        {/* Família passeando junto à cerca: galo, galinha e 3 pintinhos. */}
        <span className="vista-fazenda-galinha" aria-hidden="true">
          <span className="vista-fazenda-galinha-corpo">🐓</span>
          <span className="vista-fazenda-hen">🐓</span>
          <span className="vista-fazenda-pintinho">🐤</span>
          <span className="vista-fazenda-pintinho" style={{ animationDelay: '-0.45s', fontSize: '0.7rem' }}>🐤</span>
          <span className="vista-fazenda-pintinho" style={{ animationDelay: '-0.95s', fontSize: '0.6rem' }}>🐤</span>
        </span>
        {/* CESTINHA DE OVOS: aparece junto às galinhas quando há
            ovos esperando coleta. */}
        {ovosProntosQtd > 0 &&
          (onColetarOvos ? (
            <button
              type="button"
              className="cesta-coleta vista-cesta-ovos"
              onClick={onColetarOvos}
              title={t.vistaCestaOvos}
            >
              {cestinhaOvos}
            </button>
          ) : (
            <span className="cesta-coleta vista-cesta-ovos" title={t.vistaCestaOvos}>
              {cestinhaOvos}
            </span>
          ))}
        <div className="vista-fazenda-cerca" aria-hidden="true" />
        <div className="vista-fazenda-palco">
        <div className="vista-fazenda-grade">
          {Array.from({ length: CANTEIROS_TOTAL }, (_, i) => i + 1).map((n) => {
            const plantio = plantios.find((p) => p.canteiro === n);
            if (!plantio) {
              return (
                <div className="vista-fazenda-canteiro vazio" key={n}>
                  <span className="vista-fazenda-vazio-mais">＋</span>
                </div>
              );
            }
            const cultura = culturaPorSlug(plantio.cultura);
            const prog = progressoPlantio(plantio, agora);
            const pronto = prog.pronto;
            // Fase visual da planta: broto → muda → planta da cultura.
            const faseClasse = pronto
              ? 'grande'
              : prog.fracao < 0.35
                ? 'broto'
                : prog.fracao <= 0.75
                  ? 'muda'
                  : 'grande';
            const emojiPlanta = pronto
              ? (cultura?.emoji ?? '🌾')
              : prog.fracao < 0.35
                ? '🌱'
                : prog.fracao <= 0.75
                  ? '🌿'
                  : (cultura?.emoji ?? '🌾');
            const clicavel = pronto && !!onColher;
            // Compensação de perspectiva: na fileira de BAIXO, os
            // canteiros dos cantos "vazam" pra fora — puxa o tufo
            // 14px de volta pro centro do canteiro.
            const linhaB = Math.floor((n - 1) / 3);
            const colunaB = (n - 1) % 3;
            const bbClasse =
              linhaB === 1 && colunaB === 0
                ? ' bb-dir'
                : linhaB === 1 && colunaB === 2
                  ? ' bb-esq'
                  : '';
            return (
              <div
                className={`vista-fazenda-canteiro${pronto ? ' pronto' : ''}${
                  clicavel ? ' clicavel' : ''
                }`}
                key={n}
                onClick={clicavel ? () => onColher(plantio) : undefined}
                role={clicavel ? 'button' : undefined}
                title={
                  pronto
                    ? clicavel
                      ? t.vistaToqueColher
                      : t.vistaProntoColher
                    : undefined
                }
              >
                <div className={`vista-fazenda-bb${bbClasse}`}>
                  {pronto && (
                    <span className="vista-fazenda-selo-pronto">{t.vistaPronto}</span>
                  )}
                  <span className={`vista-fazenda-plantas ${faseClasse}`}>
                    {Array.from({ length: 15 }, (_, k) => (
                      <span className="vista-fazenda-plantinha" key={k}>
                        {emojiPlanta}
                      </span>
                    ))}
                  </span>
                  <span className="vista-fazenda-legenda">
                    {(lang === 'en' ? cultura?.nomeEn : cultura?.nome) ?? plantio.cultura}
                    {pronto
                      ? ''
                      : ` · ${formatarContagem(prog.restanteMs)}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        </div>
        <div className="vista-fazenda-cerca" aria-hidden="true" />

        <div className="vista-fazenda-tanque">
          {/* Patinho passeando na superfície do tanque. */}
          <span className="vista-fazenda-patos" aria-hidden="true">
            <span className="patos-grande">🦆</span>
            <span className="patos-grande">🦆</span>
            <span className="patos-pequeno">🐤</span>
            <span className="patos-pequeno">🐤</span>
            <span className="patos-pequeno">🐤</span>
            <span className="patos-pequeno">🐤</span>
            <span className="patos-pequeno">🐤</span>
          </span>
          <span className="vista-fazenda-tanque-planta">🪷</span>
          {/* CESTINHA DE PEIXES: aparece na beira do tanque quando
              há peixes adultos esperando a pesca. */}
          {peixesProntosQtd > 0 &&
            (onPescarProntos ? (
              <button
                type="button"
                className="cesta-coleta vista-cesta-peixes"
                onClick={onPescarProntos}
                title={t.vistaCestaPeixes}
              >
                {cestinhaPeixes}
              </button>
            ) : (
              <span className="cesta-coleta vista-cesta-peixes" title={t.vistaCestaPeixes}>
                {cestinhaPeixes}
              </span>
            ))}
          {peixes.length === 0 ? (
            <span className="vista-fazenda-tanque-vazio">{t.vistaSemPeixes}</span>
          ) : (
            peixes.map((p, i) => (
              <span className={p.classe} style={p.estilo} key={i}>
                {p.pirarucu ? (
                  <PeixePirarucu
                    largura={
                      p.classe.includes('grande')
                        ? 46
                        : p.classe.includes('pequeno')
                          ? 24
                          : 34
                    }
                  />
                ) : (
                  p.emoji
                )}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="vista-fazenda-rodape">
        🌱 {plantados} {plantados === 1 ? 'canteiro plantado' : 'canteiros plantados'}
        {' · '}🐟 {totalPeixes} {totalPeixes === 1 ? 'peixe' : 'peixes'} no tanque
      </div>
    </div>
  );
}
