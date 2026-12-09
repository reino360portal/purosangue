'use client';

import { useEffect } from 'react';

// Registra o service worker (necessário para instalar o app).
export default function RegistrarSW() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        /* sem SW, o site segue normal */
      });
    }
  }, []);
  return null;
}
