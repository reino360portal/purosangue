'use client';

import { useEffect, useState } from 'react';
import { useLang } from '../lib/i18n';
import { getSupabase } from '../lib/supabase';

// Contador minúsculo no rodapé da página inicial.
// Regra do Waldir (2026-12-13): em português, completo (acessos,
// online agora e aplicativos baixados); na gringa (inglês), só o
// total de acessos. É UM contador só para o site inteiro — muda só
// o que cada idioma mostra.
interface Stats {
  acessos: number;
  online: number;
  apps: number;
}

function getSessao(): string {
  const chave = 'ps_sessao';
  let s = localStorage.getItem(chave);
  if (!s) {
    s =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `s-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
    localStorage.setItem(chave, s);
  }
  return s;
}

export default function ContadorAcessos() {
  const { t, lang } = useLang();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const sb = getSupabase();
    const sessao = getSessao();
    let vivo = true;

    const aplicar = (data: unknown) => {
      if (vivo && data) setStats(data as Stats);
    };

    sb.rpc('registrar_acesso', { p_sessao: sessao }).then(({ data }) =>
      aplicar(data),
    );

    // Conta a instalação: evento do Chrome ou abertura pelo app instalado
    const contarInstalacao = () => {
      if (localStorage.getItem('ps_app_contado')) return;
      localStorage.setItem('ps_app_contado', '1');
      sb.rpc('registrar_instalacao', { p_sessao: sessao }).then(({ data }) =>
        aplicar(data),
      );
    };
    if (window.matchMedia('(display-mode: standalone)').matches) {
      contarInstalacao();
    }
    window.addEventListener('appinstalled', contarInstalacao);

    const timer = setInterval(() => {
      sb.rpc('stats_ping', { p_sessao: sessao }).then(({ data }) =>
        aplicar(data),
      );
    }, 30000);

    return () => {
      vivo = false;
      clearInterval(timer);
      window.removeEventListener('appinstalled', contarInstalacao);
    };
  }, []);

  if (!stats) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
      <div
        style={{
          border: '1px solid rgba(247,181,0,0.55)',
          borderRadius: 6,
          background: 'rgba(0,0,0,0.25)',
          padding: '1px 6px',
          fontSize: 8,
          lineHeight: 1.25,
          textAlign: 'left',
        }}
      >
        <div>👥 {stats.acessos.toLocaleString('pt-BR')} {t.acessos}</div>
        {lang !== 'en' && (
          <>
            <div>🟢 {stats.online} {t.onlineAgora}</div>
            <div>
              📲 {stats.apps.toLocaleString('pt-BR')} {t.appsBaixados}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
