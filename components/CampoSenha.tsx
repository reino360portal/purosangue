'use client';

import { useState } from 'react';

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
        aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
        title={visivel ? 'Ocultar senha' : 'Mostrar senha'}
      >
        {visivel ? '🙈' : '👁️'}
      </button>
    </span>
  );
}
