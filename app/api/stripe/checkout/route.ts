import { NextResponse } from 'next/server';
import {
  criarSessaoCheckoutStripe,
  isStripeConfigured,
} from '../../../../lib/stripe';
import { getProdutoReal } from '../../../../lib/produtos-reais';
import {
  getSupabaseServer,
  getSupabaseUser,
  getUserFromRequest,
} from '../../../../lib/supabase-server';

export const dynamic = 'force-dynamic';

interface CheckoutBody {
  produtoId?: string;
}

// POST /api/stripe/checkout — cria o pedido (tabela orders) e a sessão do
// Stripe Checkout (pagamento com cartão, em dólar) de um produto da Loja
// oficial, devolvendo a URL da página de pagamento da Stripe.
// Corpo: { produtoId } e cabeçalho Authorization com o token do Supabase
// Auth do jogador.
//
// Segurança: o preço vem SEMPRE de lib/produtos-reais.ts no servidor
// (valor_usd) — o navegador só escolhe QUAL produto, nunca QUANTO custa.
// O id do pedido vai no metadata da sessão: é por ele que o webhook
// entrega o produto quando o pagamento é confirmado.
//
// Escopo da Etapa 3 (v1): pacotes de G$ — a entrega automática reusa a
// RPC entregar_pedido_webhook, que cobre pacote_g e vip. Cavalos de elite
// e itens premium seguem "em breve" na vitrine em inglês.
export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: 'Card payments are not enabled yet.' },
      { status: 503 },
    );
  }

  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json(
      { error: 'Log in to buy from the official Store.' },
      { status: 401 },
    );
  }

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: 'Invalid body.' }, { status: 400 });
  }

  const produto = body.produtoId ? getProdutoReal(body.produtoId) : undefined;
  if (!produto) {
    return NextResponse.json(
      { error: 'Product not found in the official Store.' },
      { status: 404 },
    );
  }
  if (produto.tipo !== 'pacote_g') {
    return NextResponse.json(
      { error: 'This product is not available for card payment yet.' },
      { status: 400 },
    );
  }
  if (!produto.valor_usd || produto.valor_usd <= 0) {
    return NextResponse.json(
      { error: 'Product has no USD price.' },
      { status: 400 },
    );
  }

  const supabase = getSupabaseUser(request) ?? getSupabaseServer();
  const nomeProduto = `Golden Thoroughbred — ${produto.nome_en || produto.nome}`;

  try {
    // 1) Registra o pedido como pendente
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        profile_id: user.id,
        produto_id: produto.id,
        produto_tipo: produto.tipo,
        descricao: nomeProduto,
        valor_brl: produto.valor_brl,
        valor_usd: produto.valor_usd,
        creditos_g: produto.tipo === 'pacote_g' ? produto.creditos_g : 0,
        status: 'pendente',
      })
      .select('id')
      .single();
    if (orderError || !order) {
      throw new Error(orderError?.message || 'Could not register the order.');
    }

    // 2) Cria a sessão de pagamento na Stripe
    const origin = new URL(request.url).origin;
    const sessao = await criarSessaoCheckoutStripe({
      orderId: order.id,
      nomeProduto,
      valorUsd: produto.valor_usd,
      email: user.email,
      origin,
    });

    // 3) Guarda o id da sessão no pedido (best-effort)
    await supabase
      .from('orders')
      .update({ stripe_session_id: sessao.id })
      .eq('id', order.id);

    if (!sessao.url) {
      throw new Error('Stripe did not return a payment URL.');
    }
    return NextResponse.json({ orderId: order.id, url: sessao.url });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Could not start the card payment.',
      },
      { status: 502 },
    );
  }
}
