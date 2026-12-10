'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import {
  CAVALOS_ELITE,
  ITENS_PREMIUM,
  PACOTES_G,
  PLANOS_ASSINATURA,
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

interface MinhaAssinatura {
  id: string;
  plano: string;
  nivel: string;
  status: string;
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
  const [assinando, setAssinando] = useState<string | null>(null);
  const [minhaAssinatura, setMinhaAssinatura] = useState<MinhaAssinatura | null>(null);

  useEffect(() => {
    fetch('/api/asaas/status')
      .then((r) => r.json())
      .then((d) => setAsaasDisponivel(Boolean(d.disponivel)))
      .catch(() => setAsaasDisponivel(false));
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabase();
    supabase.auth.getSession().then(async ({ data }) => {
      setLogado(Boolean(data.session));
      if (data.session) {
        const { data: rows } = await supabase
          .from('assinaturas')
          .select('id, plano, nivel, status')
          .eq('profile_id', data.session.user.id)
          .order('created_at', { ascending: false });
        const viva = (rows ?? []).find((r) => r.status !== 'cancelada');
        if (viva) setMinhaAssinatura(viva as MinhaAssinatura);
      }
    });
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

  async function assinar(planoId: string, nomePlano: string) {
    setErro('');
    setPix(null);
    setCopiado(false);
    const { data } = await getSupabase().auth.getSession();
    const token = data.session?.access_token;
    if (!token) {
      setErro('Faça login para assinar.');
      return;
    }
    setAssinando(planoId);
    try {
      const res = await fetch('/api/asaas/assinar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          planoId,
          cpfCnpj: cpf.replace(/\D/g, '') || undefined,
        }),
      });
      const dataRes = await res.json();
      if (!res.ok) throw new Error(dataRes.error || 'Falha na assinatura.');
      if (dataRes.pix) {
        setPix({
          produto: nomePlano,
          copiaECola: dataRes.pix.copiaECola,
          qrCodeImagem: dataRes.pix.qrCodeImagem,
        });
      } else if (dataRes.aviso) {
        setErro(dataRes.aviso);
      }
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Falha na assinatura.');
    } finally {
      setAssinando(null);
    }
  }

  async function cancelarAssinatura() {
    if (!minhaAssinatura) return;
    const { data } = await getSupabase().auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    setAssinando('cancelar');
    try {
      const res = await fetch('/api/asaas/assinar', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({ assinaturaId: minhaAssinatura.id }),
      });
      const dataRes = await res.json();
      if (!res.ok) throw new Error(dataRes.error || 'Falha ao cancelar.');
      setMinhaAssinatura(null);
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Falha ao cancelar.');
    } finally {
      setAssinando(null);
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
      <label
        style={{
          display: 'block', maxWidth: 360, margin: '0.8rem 0', padding: '0.8rem 0.9rem',
          background: 'rgba(247, 197, 74, 0.10)', border: '2px solid #f7c54a',
          borderRadius: 12, color: '#ffe9a8', fontWeight: 800, fontSize: '1.06rem',
          lineHeight: 1.35,
        }}
      >
        ⚠️ Para gerar o Pix, coloque o CPF no campo abaixo!
        <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#fff3d6', marginTop: 2 }}>
          Pode ser CPF ou CNPJ — digite só os números!
        </span>
        <input
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          placeholder="Digite só os números"
          inputMode="numeric"
          style={{
            display: 'block', width: '100%', marginTop: '0.5rem', padding: '0.7rem 0.8rem',
            fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.04em',
            border: '2px solid #f7c54a', borderRadius: 8,
            background: '#0d2417', color: '#ffffff',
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

      <h3>{ROTULO_TIPO.vip} (mensal, renova no Pix)</h3>
      {minhaAssinatura ? (
        <div className="card destaque" style={{ maxWidth: 480, margin: '0.6rem 0' }}>
          <h3>
            Sua assinatura:{' '}
            {PLANOS_ASSINATURA.find((p) => p.id === minhaAssinatura.plano)?.nome ??
              minhaAssinatura.plano}{' '}
            <span className="badge vip">
              {minhaAssinatura.status === 'ativa'
                ? 'Ativa'
                : minhaAssinatura.status === 'inadimplente'
                  ? 'Pagamento pendente'
                  : 'Aguardando 1º pagamento'}
            </span>
          </h3>
          <p className="muted">
            {minhaAssinatura.status === 'ativa'
              ? 'Sua próxima mensalidade será gerada automaticamente no Pix. Cancele quando quiser — o VIP vale até o fim do período já pago.'
              : 'Pague o Pix gerado na assinatura para ativar seus benefícios.'}
          </p>
          <button
            className="btn secondary"
            onClick={cancelarAssinatura}
            disabled={assinando === 'cancelar'}
          >
            {assinando === 'cancelar' ? 'Cancelando...' : 'Cancelar assinatura'}
          </button>
        </div>
      ) : (
        <div className="grid">
          {PLANOS_ASSINATURA.map((p) => (
            <div className="card" key={p.id}>
              <h3>
                {p.nome}{' '}
                <span className="badge vip">{p.nivel === 'ouro' ? '👑 Ouro' : 'VIP'}</span>
              </h3>
              <p>{p.descricao}</p>
              <p>
                <span className="preco">{formatBRL(p.valor_brl)}</span>{' '}
                <span className="muted">/mês</span>
              </p>
              {!logado ? (
                <Link className="btn" href="/entrar">
                  Entrar para assinar
                </Link>
              ) : (
                <button
                  className="btn"
                  onClick={() => assinar(p.id, p.nome)}
                  disabled={assinando === p.id || !asaasDisponivel}
                >
                  {assinando === p.id ? 'Gerando Pix...' : 'Assinar com Pix'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <h3>{ROTULO_TIPO.item_premium}</h3>
      <div className="grid">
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
