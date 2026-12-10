'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lib/i18n';

// Música da capa: country acelerado (Jason Shaw — audionautix.com, CC BY).
// O navegador proíbe som automático sem interação: tentamos tocar na
// abertura e, se bloquear, a música começa no primeiro toque/clique.
// O botão flutuante liga/desliga.
export default function MusicaCapa() {
  const { t } = useLang();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.4;

    const ligar = () => setTocando(true);
    audio.addEventListener('play', ligar);

    audio.play().catch(() => {
      // Bloqueado: começa no primeiro toque/clique em qualquer lugar
      const comecar = () => {
        audio.play().catch(() => {});
      };
      window.addEventListener('pointerdown', comecar, { once: true });
      window.addEventListener('keydown', comecar, { once: true });
    });

    return () => audio.removeEventListener('play', ligar);
  }, []);

  function alternar() {
    const audio = audioRef.current;
    if (!audio) return;
    if (tocando) {
      audio.pause();
      setTocando(false);
    } else {
      audio.play().catch(() => {});
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/musica-capa.mp3" loop preload="auto" />
      <button
        onClick={alternar}
        aria-label={tocando ? t.desligarMusica : t.ligarMusica}
        title={tocando ? t.desligarMusica : t.ligarMusica}
        style={{
          position: 'fixed',
          right: 14,
          bottom: 14,
          zIndex: 60,
          width: 46,
          height: 46,
          borderRadius: '50%',
          border: '2px solid #f7b500',
          background: 'rgba(11,31,20,0.9)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.45)',
          fontSize: 20,
          cursor: 'pointer',
        }}
      >
        {tocando ? '🔊' : '🔇'}
      </button>
    </>
  );
}
