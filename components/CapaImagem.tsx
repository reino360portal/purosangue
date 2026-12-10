'use client';

// Imagem da capa sensível ao idioma (2026-12-10): em EN usa a arte
// capa-poster-en.png (mesma composição, textos em inglês — "PURE BLOOD",
// "GOLDEN HORSE" etc.); em PT, a arte original aprovada pelo Waldir.
// A geometria (janela do vídeo e zonas de toque) é idêntica nas duas.

import { useLang } from '../lib/i18n';

export default function CapaImagem() {
  const { lang } = useLang();

  return (
    <img
      src={lang === 'en' ? '/capa-poster-en.png' : '/capa-poster.png'}
      alt="Puro Sangue — Haras & Corridas de Cavalos"
      style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 0 }}
    />
  );
}
