'use client';

import { useState } from 'react';
import { useLang } from '../lib/i18n';

// Campo de senha com botãozinho de mostrar/ocultar (olhinho).
export default function CampoSenha({
  valor,
  onChange,
  minLength,
  autoComplete,
}: {
  valor: string;
  onChange: (valor: string) => void;
  minLength?: number;
  autoComplete?: string;
}) {
  const { t } = useLang();
  const [visivel, setVisivel] = useState(false);
  return (
    <span className="campo-senha">
      <input
        type={visivel ? 'text' : 'password'}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        minLength={minLength}
        autoComplete={autoComplete}
        required
      />
      <button
        type="button"
        className="btn-ver-senha"
        onClick={() => setVisivel((v) => !v)}
        aria-label={visivel ? t.ocultarSenha : t.mostrarSenha}
        title={visivel ? t.ocultarSenha : t.mostrarSenha}
      >
        {visivel ? '🙈' : '👁️'}
      </button>
    </span>
  );
}
