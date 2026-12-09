'use client';

import { useEffect, useState } from 'react';
import ContadorAcessos from './ContadorAcessos';

// Cartão "Instale o aplicativo" (PWA) — página inicial.
// Android/Chrome: usa o beforeinstallprompt. iPhone: mostra o passo a passo.
interface BIPEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function InstalarApp() {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [instalado, setInstalado] = useState(false);
  const [ehIOS, setEhIOS] = useState(false);
  const [mostrarPassos, setMostrarPassos] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstalado(true);
      return;
    }
    setEhIOS(/iphone|ipad|ipod/i.test(navigator.userAgent));
    const onBIP = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
    };
    const onInstalled = () => setInstalado(true);
    window.addEventListener('beforeinstallprompt', onBIP);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBIP);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function instalar() {
    if (deferred) {
      await deferred.prompt();
      const escolha = await deferred.userChoice;
      if (escolha.outcome === 'accepted') setInstalado(true);
      setDeferred(null);
    } else {
      setMostrarPassos((v) => !v);
    }
  }

  return (
    <div
      style={{
        border: '2px solid #f7b500',
        boxShadow: '0 0 18px rgba(247,181,0,0.45)',
        borderRadius: 14,
        background: 'var(--bg-2)',
        padding: '0.4rem 0.55rem 0.45rem',
        margin: '-1.1rem 0 1rem',
      }}
    >
      <div style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
        <img
          src="/icon-192.png"
          alt="Ícone do aplicativo Puro Sangue"
          width={36}
          height={36}
          style={{ borderRadius: 9, flexShrink: 0 }}
        />
        <div>
          <h3 style={{ margin: '0 0 1px', fontSize: 15 }}>Instale o aplicativo</h3>
          <p
            className="muted"
            style={{ margin: 0, fontSize: 10.5, lineHeight: 1.25 }}
          >
            O Puro Sangue na tela inicial do seu celular: seu haras, as
            corridas e a loja a um toque de distância. É grátis.
          </p>
        </div>
      </div>
      <ContadorAcessos />
      <button
        className="btn"
        onClick={instalar}
        style={{
          width: '100%',
          marginTop: 4,
          padding: '0.4rem',
          fontSize: 14,
        }}
      >
        {instalado ? '✓ Aplicativo instalado' : '📲 Baixar o Aplicativo'}
      </button>
      {mostrarPassos && !instalado && (
        <p className="small" style={{ marginTop: 10 }}>
          {ehIOS ? (
            <>
              No iPhone: toque em <strong>Compartilhar</strong> (o quadrado
              com a seta para cima) e depois em{' '}
              <strong>Adicionar à Tela de Início</strong>.
            </>
          ) : (
            <>
              No menu do navegador (os <strong>três pontinhos</strong>),
              toque em <strong>Instalar app</strong> ou{' '}
              <strong>Adicionar à tela inicial</strong>.
            </>
          )}
        </p>
      )}
    </div>
  );
}
