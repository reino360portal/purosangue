'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import {
  CAVALOS_ELITE,
  ITENS_PREMIUM,
  PACOTES_G,
  PRODUTOS_VIP,
  ROTULO_TIPO,
} from '../../lib/produtos-reais';
import { CAVALOS_LOJA_G, ITENS_G, formatBRL, formatG } from '../../lib/catalogo';
import { nomeRaca } from '../../lib/racas';
import { fotoRaca } from '../../lib/fotos-racas';
import type { CatalogHorse, Item } from '../../lib/types';

interface PixState {
  produto: string;
  copiaECola: string;
  qrCodeImagem: string;
}

export default function LojaPage() {
  const [asaasDisponivel, setAsaasDisponivel] = useState<boolean | null>(null);
  const [logado, setLogado] = useState(false);
  const [cpf, setCpf] = useState('');
  const [comprando, setComprando] = useState<string | null>(null);
  const [erro, setErro] = useState('');
  const [pix, setPix] = useState<PixState | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [cavalosG, setCavalosG] = useState<Omit<CatalogHorse, 'id'>[]>(CAVALOS_LOJA_G);
  const [itensG, setItensG] = useState<Item[]>(ITENS_G);

  useEffect(() => {
    fetch('/api/asaas/status')
      .then((r) => r.json())
      .then((d) => setAsaasDisponivel(Boolean(d.disponivel)))
      .catch(() => setAsaasDisponivel(false));
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabase();
    supabase.auth.getSession().then(({ data }) => setLogado(Boolean(data.session)));
    // Catálogo em G$: prefere o banco (fonte oficial); cai para a lib.
    supabase
      .from('catalog_horses')
      .select('*')
      .eq('ativo', true)
      .then(({ data }) => {
        if (data && data.length) setCavalosG(data as CatalogHorse[]);
      });
    supabase
      .from('items')
      .select('*')
      .then(({ data }) => {
        if (data && data.length) setItensG(data as Item[]);
      });
  }, []);

  async function comprar(produtoId: string, nomeProduto: string) {
    setErro('');
    setPix(null);
    setCopiado(false);
    const { data } = await getSupabase().auth.getSession();
    const token = data.session?.access_token;
    if (!token) {
      setErro('Faça login para comprar na Loja oficial.');
      return;
    }
    setComprando(produtoId);
    try {
      const res = await fetch('/api/asaas/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          produtoId,
          cpfCnpj: cpf.replace(/\D/g, '') || undefined,
        }),
      });
      const dataRes = await res.json();
      if (!res.ok) throw new Error(dataRes.error || 'Falha na compra.');
      setPix({
        produto: nomeProduto,
        copiaECola: dataRes.pix.copiaECola,
        qrCodeImagem: dataRes.pix.qrCodeImagem,
      });
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Falha na compra.');
    } finally {
      setComprando(null);
    }
  }

  function botaoCompra(id: string, nome: string) {
    if (asaasDisponivel === null) {
      return (
        <button className="btn" disabled>
          Verificando...
        </button>
      );
    }
    if (!asaasDisponivel) {
      return (
        <button className="btn" disabled>
          Em breve
        </button>
      );
    }
    if (!logado) {
      return (
        <Link className="btn" href="/entrar">
          Entrar para comprar
        </Link>
      );
    }
    return (
      <button
        className="btn"
        onClick={() => comprar(id, nome)}
        disabled={comprando === id}
      >
        {comprando === id ? 'Gerando Pix...' : 'Comprar com Pix'}
      </button>
    );
  }

  return (
    <>
      <h1>Loja oficial</h1>
      <p className="muted">
        Produtos digitais do Puro Sangue pagos via Pix. O produto é entregue
        automaticamente no seu haras assim que o pagamento é confirmado.
      </p>
      {asaasDisponivel === false && (
        <p className="notice">
          As vendas com dinheiro real serão ativadas em breve. Enquanto
          isso, a Loja em G$ (abaixo) já funciona dentro do jogo.
        </p>
      )}

      <h2>Dinheiro real (Pix)</h2>
      <label style={{ display: 'block', maxWidth: 320, margin: '0.6rem 0', color: 'var(--muted)' }}>
        CPF do pagador (pode ser exigido pelo Pix)
        <input
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          placeholder="Somente números"
          style={{
            display: 'block', width: '100%', marginTop: '0.3rem', padding: '0.6rem 0.7rem',
            background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8,
            color: 'var(--text)', fontSize: '1rem',
          }}
        />
      </label>
      {erro && <p className="error">{erro}</p>}
      {pix && (
        <div className="card destaque" style={{ maxWidth: 480, margin: '1rem 0' }}>
          <h3>Pix gerado — {pix.produto}</h3>
          <img
            src={`data:image/png;base64,${pix.qrCodeImagem}`}
            alt="QR Code Pix da compra"
            width={220}
            height={220}
          />
          <p>
            <button
              className="btn"
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(pix.copiaECola);
                setCopiado(true);
              }}
            >
              {copiado ? 'Código copiado!' : 'Copiar código Pix'}
            </button>
          </p>
          <p className="pix-codigo">{pix.copiaECola}</p>
          <p className="muted small">
            Pague com o aplicativo do seu banco. A entrega acontece sozinha
            alguns minutos após a confirmação.
          </p>
        </div>
      )}

      <h3>{ROTULO_TIPO.pacote_g}</h3>
      <div className="grid">
        {PACOTES_G.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.nome}</h3>
            <p>{p.descricao}</p>
            <p>
              <span className="preco">{formatBRL(p.valor_brl)}</span>{' '}
              <span className="muted">por {formatG(p.creditos_g)}</span>
            </p>
            {botaoCompra(p.id, p.nome)}
          </div>
        ))}
      </div>

      <h3>{ROTULO_TIPO.cavalo_elite}</h3>
      <div className="grid">
        {CAVALOS_ELITE.map((p) => (
          <div className="card destaque" key={p.id}>
            {fotoRaca(p.cavalo.breed) ? (
              <img
                className="foto-cavalo"
                src={fotoRaca(p.cavalo.breed)}
                alt={`${p.cavalo.nome} — ${nomeRaca(p.cavalo.breed)}`}
                loading="lazy"
              />
            ) : null}
            <h3>
              {p.cavalo.nome} <span className="badge vip">Edição limitada</span>
            </h3>
            <p>{p.descricao}</p>
            <p className="small muted">
              {nomeRaca(p.cavalo.breed)} — {p.cavalo.pelagem} — Velocidade{' '}
              {p.cavalo.velocidade} · Resistência {p.cavalo.resistencia} ·
              Arranque {p.cavalo.arranque}
            </p>
            <p className="preco">{formatBRL(p.valor_brl)}</p>
            {botaoCompra(p.id, p.nome)}
          </div>
        ))}
      </div>

      <h3>{ROTULO_TIPO.vip} e {ROTULO_TIPO.item_premium}</h3>
      <div className="grid">
        {PRODUTOS_VIP.map((p) => (
          <div className="card" key={p.id}>
            <h3>
              {p.nome} <span className="badge vip">VIP</span>
            </h3>
            <p>{p.descricao}</p>
            <p className="preco">{formatBRL(p.valor_brl)}</p>
            {botaoCompra(p.id, p.nome)}
          </div>
        ))}
        {ITENS_PREMIUM.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.nome}</h3>
            <p>{p.descricao}</p>
            <p className="preco">{formatBRL(p.valor_brl)}</p>
            {botaoCompra(p.id, p.nome)}
          </div>
        ))}
      </div>

      <h2>Loja do jogo (em G$)</h2>
      <p className="muted">
        Estes produtos são comprados com a moeda virtual do jogo, dentro do{' '}
        <Link href="/haras">painel do seu haras</Link>.
      </p>
      <div className="grid">
        {cavalosG.map((c, i) => (
          <div className="card" key={`${c.nome}-${i}`}>
            {fotoRaca(c.breed) ? (
              <img
                className="foto-cavalo"
                src={fotoRaca(c.breed)}
                alt={`${c.nome} — ${nomeRaca(c.breed)}`}
                loading="lazy"
              />
            ) : null}
            <h3>{c.nome}</h3>
            <p className="small muted">
              {nomeRaca(c.breed)} — {c.pelagem} — {c.sexo === 'M' ? 'Garanhão' : 'Égua'} —{' '}
              {Math.floor(c.idade_meses / 12)} anos
            </p>
            <p className="small">
              Pai: {c.sire_name} · Mãe: {c.dam_name}
              <br />
              Velocidade {c.velocidade} · Resistência {c.resistencia} ·
              Arranque {c.arranque} · Temperamento {c.temperamento}
            </p>
            <p className="preco">{formatG(c.preco_g)}</p>
          </div>
        ))}
      </div>
      <h3>Itens</h3>
      <div className="grid">
        {itensG.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.nome}</h3>
            <p>{item.descricao}</p>
            <p className="preco">{formatG(item.preco_g)}</p>
          </div>
        ))}
      </div>
    </>
  );
}
