import {
  classeCavalo,
  indiceCavalo,
  INFO_CLASSE,
  type AtributosCavalo,
} from '../lib/classes';

// Selo de classe + índice do cavalo (Fase 2). Usado nos cartões de
// cavalo do haras, do mercado, da visita e da seleção de corridas.
export default function SeloClasse({ cavalo }: { cavalo: AtributosCavalo }) {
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
      title={`Índice ${indice} (média de velocidade, resistência e arranque)`}
    >
      {info.rotulo} · {indice}
    </span>
  );
}
