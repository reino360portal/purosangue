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
import { useLang } from '../../lib/i18n';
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

// Rótulos das seções na versão em inglês (ROTULO_TIPO é o padrão PT).
const ROTULO_EN: Record<string, string> = {
  pacote_g: 'G$ Packs',
  cavalo_elite: 'Elite Horses',
  vip: 'VIP Subscription',
  item_premium: 'Premium Items',
};

function nomeProduto(
  p: { nome: string; nome_en?: string },
  en: boolean,
): string {
  return en && p.nome_en ? p.nome_en : p.nome;
}

function descProduto(
  p: { descricao: string; descricao_en?: string },
  en: boolean,
): string {
  return en && p.descricao_en ? p.descricao_en : p.descricao;
}

export default function LojaPage() {
  const { lang } = useLang();
  const en = lang === 'en';
  const rotulo = (tipo: keyof typeof ROTULO_TIPO) =>
    en ? ROTULO_EN[tipo] : ROTULO_TIPO[tipo];
  const [asaasDisponivel, setAsaasDisponivel] = useState<boolean | null>(null);
  const [stripeDisponivel, setStripeDisponivel] = useState<boolean | null>(null);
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
    fetch('/api/stripe/status')
      .then((r) => r.json())
      .then((d) => setStripeDisponivel(Boolean(d.disponivel)))
      .catch(() => setStripeDisponivel(false));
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
      setErro(en ? 'Log in to buy from the official Store.' : 'Faça login para comprar na Loja oficial.');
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
      if (!res.ok) throw new Error(dataRes.error || (en ? 'Purchase failed.' : 'Falha na compra.'));
      setPix({
        produto: nomeProduto,
        copiaECola: dataRes.pix.copiaECola,
        qrCodeImagem: dataRes.pix.qrCodeImagem,
      });
    } catch (err) {
      setErro(err instanceof Error ? err.message : en ? 'Purchase failed.' : 'Falha na compra.');
    } finally {
      setComprando(null);
    }
  }

  async function comprarCartao(produtoId: string) {
    setErro('');
    setPix(null);
    const { data } = await getSupabase().auth.getSession();
    const token = data.session?.access_token;
    if (!token) {
      setErro('Log in to buy from the official Store.');
      return;
    }
    setComprando(produtoId);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ produtoId }),
      });
      const dataRes = await res.json();
      if (!res.ok) throw new Error(dataRes.error || 'Purchase failed.');
      if (!dataRes.url) throw new Error('Purchase failed.');
      // Vai para a página de pagamento da Stripe (hospedada por ela).
      window.location.href = dataRes.url as string;
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Purchase failed.');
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
      setErro(en ? 'Log in to subscribe.' : 'Faça login para assinar.');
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
      if (!res.ok) throw new Error(dataRes.error || (en ? 'Subscription failed.' : 'Falha na assinatura.'));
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
      setErro(err instanceof Error ? err.message : en ? 'Subscription failed.' : 'Falha na assinatura.');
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
      if (!res.ok) throw new Error(dataRes.error || (en ? 'Cancellation failed.' : 'Falha ao cancelar.'));
      setMinhaAssinatura(null);
    } catch (err) {
      setErro(err instanceof Error ? err.message : en ? 'Cancellation failed.' : 'Falha ao cancelar.');
    } finally {
      setAssinando(null);
    }
  }

  function botaoCompra(id: string, nome: string, tipo?: string) {
    if (en) {
      // Versao gringa: preco em dolar e pagamento com cartao (Stripe).
      // Na v1 da Etapa 3, o cartao vale para os pacotes de G$ (entrega
      // automatica pela mesma RPC do Pix); os demais produtos seguem
      // "coming soon". Sem a chave da Stripe no servidor, tudo fica
      // "coming soon" — o botao acende sozinho quando a conta for ligada.
      if (tipo !== 'pacote_g' || stripeDisponivel === null) {
        return (
          <button className="btn" disabled>
            {stripeDisponivel === null && tipo === 'pacote_g'
              ? 'Checking...'
              : '💳 Pay with Card — coming soon'}
          </button>
        );
      }
      if (!stripeDisponivel) {
        return (
          <button className="btn" disabled>
            💳 Pay with Card — coming soon
          </button>
        );
      }
      if (!logado) {
        return (
          <Link className="btn" href="/entrar">
            Log in to buy
          </Link>
        );
      }
      return (
        <button
          className="btn"
          onClick={() => comprarCartao(id)}
          disabled={comprando === id}
        >
          {comprando === id ? 'Opening payment...' : '💳 Pay with Card'}
        </button>
      );
    }
    if (asaasDisponivel === null) {
      return (
        <button className="btn" disabled>
          {en ? 'Checking...' : 'Verificando...'}
        </button>
      );
    }
    if (!asaasDisponivel) {
      return (
        <button className="btn" disabled>
          {en ? 'Coming soon' : 'Em breve'}
        </button>
      );
    }
    if (!logado) {
      return (
        <Link className="btn" href="/entrar">
          {en ? 'Log in to buy' : 'Entrar para comprar'}
        </Link>
      );
    }
    return (
      <button
        className="btn"
        onClick={() => comprar(id, nome)}
        disabled={comprando === id}
      >
        {comprando === id
          ? en
            ? 'Generating Pix...'
            : 'Gerando Pix...'
          : en
            ? 'Buy with Pix'
            : 'Comprar com Pix'}
      </button>
    );
  }

  return (
    <>
      <h1>{en ? 'Official Store' : 'Loja oficial'}</h1>
      <p className="muted">
        {en
          ? 'Puro Sangue digital products paid via Pix. The product is delivered automatically to your stable as soon as the payment is confirmed.'
          : 'Produtos digitais do Puro Sangue pagos via Pix. O produto é entregue automaticamente no seu haras assim que o pagamento é confirmado.'}
      </p>
      {asaasDisponivel === false && (
        <p className="notice">
          {en
            ? 'Real-money sales will be enabled soon. In the meantime, the G$ Store (below) already works in the game.'
            : 'As vendas com dinheiro real serão ativadas em breve. Enquanto isso, a Loja em G$ (abaixo) já funciona dentro do jogo.'}
        </p>
      )}

      <h2>{en ? 'Real money (Pix)' : 'Dinheiro real (Pix)'}</h2>
      <label
        style={{
          display: 'block', maxWidth: 360, margin: '0.8rem 0', padding: '0.8rem 0.9rem',
          background: 'rgba(247, 197, 74, 0.10)', border: '2px solid #f7c54a',
          borderRadius: 12, color: '#ffe9a8', fontWeight: 800, fontSize: '1.06rem',
          lineHeight: 1.35,
        }}
      >
        {en
          ? '⚠️ To generate the Pix, enter the CPF in the field below!'
          : '⚠️ Para gerar o Pix, coloque o CPF no campo abaixo!'}
        <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#fff3d6', marginTop: 2 }}>
          {en
            ? 'CPF or CNPJ — numbers only!'
            : 'Pode ser CPF ou CNPJ — digite só os números!'}
        </span>
        <input
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          placeholder={en ? 'Enter numbers only' : 'Digite só os números'}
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
          <h3>
            {en ? 'Pix generated' : 'Pix gerado'} — {pix.produto}
          </h3>
          <img
            src={`data:image/png;base64,${pix.qrCodeImagem}`}
            alt={en ? 'Purchase Pix QR Code' : 'QR Code Pix da compra'}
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
              {copiado
                ? en
                  ? 'Code copied!'
                  : 'Código copiado!'
                : en
                  ? 'Copy Pix code'
                  : 'Copiar código Pix'}
            </button>
          </p>
          <p className="pix-codigo">{pix.copiaECola}</p>
          <p className="muted small">
            {en
              ? 'Pay with your bank app. Delivery happens automatically a few minutes after confirmation.'
              : 'Pague com o aplicativo do seu banco. A entrega acontece sozinha alguns minutos após a confirmação.'}
          </p>
        </div>
      )}

      <h3>{rotulo('pacote_g')}</h3>
      <div className="grid">
        {PACOTES_G.map((p) => (
          <div className="card" key={p.id}>
            <h3>{nomeProduto(p, en)}</h3>
            <p>{descProduto(p, en)}</p>
            <p>
              <span className="preco">{(en && p.valor_usd ? 'US$ ' + p.valor_usd.toFixed(2) : formatBRL(p.valor_brl))}</span>{' '}
              <span className="muted">
                {en ? 'for' : 'por'} {formatG(p.creditos_g)}
              </span>
            </p>
            {botaoCompra(p.id, nomeProduto(p, en), 'pacote_g')}
          </div>
        ))}
      </div>

      <h3>{rotulo('cavalo_elite')}</h3>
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
              {p.cavalo.nome}{' '}
              <span className="badge vip">
                {en ? 'Limited edition' : 'Edição limitada'}
              </span>
            </h3>
            <p>{descProduto(p, en)}</p>
            <p className="small muted">
              {nomeRaca(p.cavalo.breed)} — {p.cavalo.pelagem} — Velocidade{' '}
              {p.cavalo.velocidade} · Resistência {p.cavalo.resistencia} ·
              Arranque {p.cavalo.arranque}
            </p>
            <p className="preco">{(en && p.valor_usd ? 'US$ ' + p.valor_usd.toFixed(2) : formatBRL(p.valor_brl))}</p>
            {botaoCompra(p.id, p.nome, 'cavalo_elite')}
          </div>
        ))}
      </div>

      <h3>
        {rotulo('vip')}{' '}
        {en ? '(monthly subscription)' : '(mensal, renova no Pix)'}
      </h3>
      {minhaAssinatura ? (
        <div className="card destaque" style={{ maxWidth: 480, margin: '0.6rem 0' }}>
          <h3>
            {en ? 'Your subscription:' : 'Sua assinatura:'}{' '}
            {(() => {
              const plano = PLANOS_ASSINATURA.find(
                (p) => p.id === minhaAssinatura.plano,
              );
              return plano ? nomeProduto(plano, en) : minhaAssinatura.plano;
            })()}{' '}
            <span className="badge vip">
              {minhaAssinatura.status === 'ativa'
                ? en
                  ? 'Active'
                  : 'Ativa'
                : minhaAssinatura.status === 'inadimplente'
                  ? en
                    ? 'Payment pending'
                    : 'Pagamento pendente'
                  : en
                    ? 'Awaiting first payment'
                    : 'Aguardando 1º pagamento'}
            </span>
          </h3>
          <p className="muted">
            {minhaAssinatura.status === 'ativa'
              ? en
                ? 'Your next monthly payment will be generated automatically via Pix. Cancel anytime — VIP stays valid until the end of the period already paid.'
                : 'Sua próxima mensalidade será gerada automaticamente no Pix. Cancele quando quiser — o VIP vale até o fim do período já pago.'
              : en
                ? 'Pay the Pix generated for the subscription to activate your benefits.'
                : 'Pague o Pix gerado na assinatura para ativar seus benefícios.'}
          </p>
          <button
            className="btn secondary"
            onClick={cancelarAssinatura}
            disabled={assinando === 'cancelar'}
          >
            {assinando === 'cancelar'
              ? en
                ? 'Cancelling...'
                : 'Cancelando...'
              : en
                ? 'Cancel subscription'
                : 'Cancelar assinatura'}
          </button>
        </div>
      ) : (
        <div className="grid">
          {PLANOS_ASSINATURA.map((p) => (
            <div className="card" key={p.id}>
              <h3>
                {nomeProduto(p, en)}{' '}
                <span className="badge vip">
                  {p.nivel === 'ouro' ? (en ? '👑 Gold' : '👑 Ouro') : 'VIP'}
                </span>
              </h3>
              <p>{descProduto(p, en)}</p>
              <p>
                <span className="preco">{(en && p.valor_usd ? 'US$ ' + p.valor_usd.toFixed(2) : formatBRL(p.valor_brl))}</span>{' '}
                <span className="muted">{en ? '/month' : '/mês'}</span>
              </p>
              {!logado ? (
                <Link className="btn" href="/entrar">
                  {en ? 'Log in to subscribe' : 'Entrar para assinar'}
                </Link>
              ) : (
                <button
                  className="btn"
                  onClick={() => assinar(p.id, nomeProduto(p, en))}
                  disabled={assinando === p.id || !asaasDisponivel}
                >
                  {assinando === p.id
                    ? en
                      ? 'Generating Pix...'
                      : 'Gerando Pix...'
                    : en
                      ? 'Subscribe with Pix'
                      : 'Assinar com Pix'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <h3>{rotulo('item_premium')}</h3>
      <div className="grid">
        {ITENS_PREMIUM.map((p) => (
          <div className="card" key={p.id}>
            <h3>{nomeProduto(p, en)}</h3>
            <p>{descProduto(p, en)}</p>
            <p className="preco">{(en && p.valor_usd ? 'US$ ' + p.valor_usd.toFixed(2) : formatBRL(p.valor_brl))}</p>
            {botaoCompra(p.id, nomeProduto(p, en), 'item_premium')}
          </div>
        ))}
      </div>

      <h2>{en ? 'In-game Store (in G$)' : 'Loja do jogo (em G$)'}</h2>
      <p className="muted">
        {en ? (
          <>
            These products are bought with the game&apos;s virtual currency,
            inside{' '}
            <Link href="/haras">your stable panel</Link>.
          </>
        ) : (
          <>
            Estes produtos são comprados com a moeda virtual do jogo, dentro do{' '}
            <Link href="/haras">painel do seu haras</Link>.
          </>
        )}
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
      <h3>{en ? 'Items' : 'Itens'}</h3>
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
