'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { useLang } from '../lib/i18n';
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
  // Cestinhas de coleta (ovos junto ao galinheiro, peixes junto ao
  // lago) — aparecem nas DUAS cenas quando há produção pronta.
  ovosProntosQtd?: number;
  onColetarOvos?: () => void;
  onPescarProntos?: () => void;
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

// Peixinhos da lagoa da maquete: rodízio POR ESPÉCIE (todas
// aparecem), no máximo 6, tamanhos pela fase. Bem sutis —
// pequenos, transparentes, com cor de "embaixo d'água".
function peixesDaLagoa(lotes: LoteVista[]): PeixeFoto[] {
  const filas = new Map<string, LoteVista[]>();
  for (const lote of lotes) {
    const fila = filas.get(lote.especie) ?? [];
    // Cada lote rende até 3 peixinhos na cena.
    const vezes = Math.max(1, Math.min(3, lote.quantidade));
    for (let k = 0; k < vezes; k += 1) fila.push(lote);
    filas.set(lote.especie, fila);
  }
  const especies = Array.from(filas.keys());
  const saida: PeixeFoto[] = [];
  let avancou = true;
  while (saida.length < 6 && avancou) {
    avancou = false;
    for (const especie of especies) {
      const fila = filas.get(especie);
      if (!fila || fila.length === 0) continue;
      avancou = true;
      const lote = fila.shift() as LoteVista;
      const fase = fasePeixe(lote, new Date());
      const idx = saida.length;
      saida.push({
        especie,
        fase,
        estilo: {
          left: `${8 + ((idx * 29) % 62)}%`,
          top: `${16 + ((idx * 37) % 58)}%`,
          animationDuration: `${7 + (idx % 3) * 2.4}s`,
          animationDelay: `${-idx * 1.7}s`,
          fontSize:
            fase === 'alevino'
              ? '0.55rem'
              : fase === 'juvenil'
                ? '0.75rem'
                : '0.95rem',
        },
      });
      if (saida.length >= 6) break;
    }
  }
  return saida;
}

export default function CenaFazendinha({
  plantios,
  lotes,
  onColher,
  ovosProntosQtd = 0,
  onColetarOvos,
  onPescarProntos,
}: CenaFazendinhaProps) {
  const { lang, t } = useLang();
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

  // Peixes ADULTOS esperando pesca (para a cestinha do lago).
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

  return (
    <div>
      <p className="cena-dica">
        {t.cenaDicaA}{' '}
        <strong>{t.cenaMaquete}</strong> ou 🎨 <strong>{t.cenaDesenho}</strong>!
      </p>
      <div
        className="cena-toggle"
        role="group"
        aria-label={t.cenaAria}
      >
        <button
          type="button"
          className={cena === 'foto' ? 'ativo' : ''}
          aria-pressed={cena === 'foto'}
          onClick={() => trocar('foto')}
        >
          🧩 {t.cenaMaquete}
        </button>
        <button
          type="button"
          className={cena === 'desenho' ? 'ativo' : ''}
          aria-pressed={cena === 'desenho'}
          onClick={() => trocar('desenho')}
        >
          🎨 {t.cenaDesenho}
        </button>
      </div>

      {cena === 'desenho' ? (
        <VistaFazendinha
          plantios={plantios}
          lotes={lotes}
          onColher={onColher}
          ovosProntosQtd={ovosProntosQtd}
          onColetarOvos={onColetarOvos}
          onPescarProntos={onPescarProntos}
        />
      ) : (
        <>
          <div className="foto-fazenda">
            {/* A FOTO VIVA: os bichos DA PRÓPRIA FOTO se mexem
                (vídeo gerado a partir da foto, em loop vai-e-volta). */}
            <video
              src="/fazendinha-viva.mp4?v=4"
              poster="/fazendinha-foto.jpg?v=4"
              autoPlay
              muted
              loop
              playsInline
              aria-label={t.cenaFotoAria}
            />

            {/* PEIXINHOS nadando na lagoa da maquete (os peixes
                REAIS do tanque do jogador, por espécie). */}
            {peixesDaLagoa(lotes).length > 0 && (
              <div className="maquete-lagoa" aria-hidden="true">
                {peixesDaLagoa(lotes).map((peixe, idx) => (
                  <span
                    key={idx}
                    className="maquete-peixe"
                    style={peixe.estilo}
                  >
                    {peixe.especie === 'pirarucu' ? (
                      <PeixePirarucu
                        largura={
                          peixe.fase === 'alevino'
                            ? 16
                            : peixe.fase === 'juvenil'
                              ? 24
                              : 32
                        }
                      />
                    ) : (
                      (EMOJI_PEIXE_ESPECIE[peixe.especie] ?? '🐟')
                    )}
                  </span>
                ))}
              </div>
            )}

            {/* CESTINHA DE OVOS junto ao GALINHEIRO da maquete
                (a casinha de telha no centro, com as galinhas ao
                lado): aparece quando há ovos esperando coleta. */}
            {ovosProntosQtd > 0 &&
              (onColetarOvos ? (
                <button
                  type="button"
                  className="cesta-coleta maquete-cesta-ovos"
                  onClick={onColetarOvos}
                  title={t.vistaCestaOvos}
                >
                  {cestinhaOvos}
                </button>
              ) : (
                <span className="cesta-coleta maquete-cesta-ovos" title={t.vistaCestaOvos}>
                  {cestinhaOvos}
                </span>
              ))}

            {/* CESTINHA DE PEIXES na BEIRA DO LAGO da maquete:
                aparece quando há peixes adultos esperando pesca. */}
            {peixesProntosQtd > 0 &&
              (onPescarProntos ? (
                <button
                  type="button"
                  className="cesta-coleta maquete-cesta-peixes"
                  onClick={onPescarProntos}
                  title={t.vistaCestaPeixes}
                >
                  {cestinhaPeixes}
                </button>
              ) : (
                <span className="cesta-coleta maquete-cesta-peixes" title={t.vistaCestaPeixes}>
                  {cestinhaPeixes}
                </span>
              ))}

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
                        <span className="foto-fazenda-mais">＋</span>
                      </div>
                    );
                  }
                  const cultura = culturaPorSlug(plantio.cultura);
                  const progBruto = progressoPlantio(plantio, agora);
                  const prog = {
                    ...progBruto,
                    fracao: Math.round(progBruto.fracao * 20) / 20,
                  };
                  const jovem = prog.fracao < 0.35;
                  const conteudo = (
                    <>
                      <span className="maquete-patch">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={
                            jovem
                              ? '/maquete/broto.jpg'
                              : `/maquete/${plantio.cultura}.jpg`
                          }
                          alt={cultura?.nome ?? plantio.cultura}
                          style={{
                            filter: `saturate(${0.72 + 0.45 * prog.fracao}) brightness(${0.92 + 0.14 * prog.fracao})`,
                          }}
                        />
                      </span>
                      {prog.pronto && (
                        <span className="foto-fazenda-selo-pronto">
                          {t.cenaPronto}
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
                            ? t.vistaToqueColher
                            : ((lang === 'en'
                                ? cultura?.nomeEn
                                : cultura?.nome) ?? plantio.cultura)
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
            {onColher ? t.cenaFotoLegendaToque : t.cenaFotoLegenda}
          </p>
        </>
      )}
    </div>
  );
}
