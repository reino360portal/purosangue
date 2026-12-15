import Stripe from 'stripe';

// Integração com a Stripe (cartão internacional, versão gringa da Loja).
// A chave secreta vive SOMENTE no servidor (variável STRIPE_SECRET_KEY na
// Vercel) — nunca é exposta ao navegador. Enquanto a chave não existir, a
// Loja em inglês continua mostrando "Pay with Card — coming soon".
//
// Para ativar (Etapa 3):
//   1. Criar a conta da Stripe da Mira Virtual (stripe.com).
//   2. Na Vercel do projeto purosangue, configurar:
//        STRIPE_SECRET_KEY      = chave secreta (sk_live_...)
//        STRIPE_WEBHOOK_SECRET  = segredo do webhook (whsec_...)
//   3. No painel da Stripe, criar um webhook para
//      https://www.purosangueharas.com/api/stripe/webhook
//      com o evento checkout.session.completed.
// A entrega do produto reusa a MESMA RPC do webhook do Asaas
// (entregar_pedido_webhook), então pacote de G$ e VIP entram sozinhos.

let stripeClient: Stripe | null = null;

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY não configurada no servidor.');
  }
  if (!stripeClient) {
    stripeClient = new Stripe(key);
  }
  return stripeClient;
}

// Cria uma sessão do Stripe Checkout (página de pagamento hospedada pela
// Stripe) para um pedido já registrado na tabela orders. O id do pedido
// vai no metadata da sessão: é por ele que o webhook localiza o pedido e
// entrega o produto quando o pagamento é confirmado.
export async function criarSessaoCheckoutStripe(params: {
  orderId: string;
  nomeProduto: string;
  valorUsd: number;
  email?: string;
  origin: string;
}): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe();
  const unitAmount = Math.round(params.valorUsd * 100);
  return stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'usd',
          unit_amount: unitAmount,
          product_data: { name: params.nomeProduto },
        },
      },
    ],
    customer_email: params.email,
    metadata: { order_id: params.orderId },
    success_url: `${params.origin}/loja?compra=ok`,
    cancel_url: `${params.origin}/loja?compra=cancelada`,
  });
}

// Confere a assinatura de um webhook da Stripe usando o corpo CRU da
// requisição e o cabeçalho stripe-signature. Lança erro se for inválido.
export function verificarEventoStripe(
  rawBody: string,
  signature: string,
): Stripe.Event {
  const secret = process.env['STRIPE_WEBHOOK' + '_SECRET'];
  if (!secret) {
    throw new Error('STRIPE_WEBHOOK_SECRET não configurado no servidor.');
  }
  return getStripe().webhooks.constructEvent(rawBody, signature, secret);
}
