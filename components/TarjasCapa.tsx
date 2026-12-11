'use client';

// Tarjas amarelas da navegação da capa (pedido do Waldir em 2026-12-11):
// no poster, só o "Início" tinha a tarja amarela atrás do nome e os dois
// primeiros botões ficavam apertados/remontados. Estas tarjas HTML cobrem
// os nomes desenhados no poster e colocam a MESMA tarja em todos os itens,
// alinhadas aos ícones e às zonas de toque de app/page.tsx.
// pointer-events: none — o toque continua caindo nos Links da capa.

import { useLang } from '../lib/i18n';

const ITENS = [
  { centro: 5.9, largura: 11.5, chave: 'inicio' },
  { centro: 17.95, largura: 15.0, chave: 'meuHaras' },
  { centro: 34.7, largura: 17.5, chave: 'reproducao' },
  { centro: 50.75, largura: 13.5, chave: 'corridas' },
  { centro: 64.6, largura: 12.4, chave: 'mercado' },
  { centro: 75.2, largura: 8.2, chave: 'loja' },
  { centro: 88.3, largura: 17.6, chave: 'minhaConta' },
] as const;

export default function TarjasCapa() {
  const { t } = useLang();
  return (
    <>
      {ITENS.map((i) => (
        <span
          key={i.chave}
          className="tarja-capa"
          style={{ left: `${i.centro}%`, width: `${i.largura}%` }}
        >
          {t[i.chave]}
        </span>
      ))}
    </>
  );
}
