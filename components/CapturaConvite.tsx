'use client';

// Captura GLOBAL do código de convite (2026-12-11): os links da bio são
// SEPARADOS — um cai no /cadastro e outro direto no /fazendinha. Sem
// isto, quem chegasse pela Fazendinha perderia o convite (o crédito de
// G$ 200 de quem convidou). Qualquer página com ?convite=CODIGO guarda
// o código no aparelho; o /cadastro usa o código salvo no registro.

import { useEffect } from 'react';

export default function CapturaConvite() {
  useEffect(() => {
    try {
      const daUrl = new URLSearchParams(window.location.search).get('convite');
      if (daUrl) {
        localStorage.setItem(
          'ps_convite',
          daUrl.toUpperCase().slice(0, 12),
        );
      }
    } catch {}
  }, []);
  return null;
}
