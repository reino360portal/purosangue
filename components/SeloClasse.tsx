'use client';

import {
  classeCavalo,
  indiceCavalo,
  INFO_CLASSE,
  type AtributosCavalo,
} from '../lib/classes';
import { useLang } from '../lib/i18n';

// Selo de classe + índice do cavalo (Fase 2). Usado nos cartões de
// cavalo do haras, do mercado, da visita e da seleção de corridas.
export default function SeloClasse({ cavalo }: { cavalo: AtributosCavalo }) {
  const { lang, t } = useLang();
  const indice = indiceCavalo(cavalo);
  const info = INFO_CLASSE[classeCavalo(cavalo)];
  return (
    <span
      className="badge"
      style={{
        background: info.fundo,
        border: `1px solid ${info.cor}`,
        color: info.cor,
      }}
      title={`${t.seloIndice} ${indice} ${t.seloMedia}`}
    >
      {lang === 'en' ? info.rotuloEn : info.rotulo} · {indice}
    </span>
  );
}
