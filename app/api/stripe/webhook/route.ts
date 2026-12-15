import { NextResponse } from 'next/server';
import { verificarEventoStripe } from '../../../../lib/stripe';
import { getSupabase } from '../../../../lib/supabase';
import { getSupabaseServer } from '../../../../lib/supabase-server';

export const dynamic = 'force-dynamic';

// POST /api/stripe/webhook — recebe os eventos de pagamento da Stripe.
// Configurar no painel da Stripe (Developers → Webhooks) apontando para
// https://www.purosangueharas.com/api/stripe/webhook, com o evento
// checkout.session.completed, e guardar o segredo (whsec_...) na variável
// STRIPE_WEBHOOK_SECRET da Vercel. A assinatura de cada chamada é
// conferida com o corpo cru da requisição — sem assinatura válida, nada
// é entregue.
//
// Quando um pagamento é confirmado, o pedido é localizado pelo
// metadata.order_id da sessão e entregue pela MESMA RPC do Asaas
// (entregar_pedido_webhook, security definer, com o token guardado em
// config_privada): pacote_g soma os G$ e vip estende o VIP. A entrega é
// idempotente — a RPC só credita na transição pendente -> pago, então
// eventos repetidos da Stripe não duplicam o crédito.
export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: 'Stripe não configurada no servidor.' },
      { status: 503 },
    );
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Sem assinatura.' }, { status: 400 });
  }

  const rawBody = await request.text();
  let event;
  try {
    event = verificarEventoStripe(rawBody, signature);
  } catch {
    return NextResponse.json(
      { error: 'Assinatura inválida.' },
      { status: 400 },
    );
  }

  if (event.type !== 'checkout.session.completed') {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object;
  if (session.payment_status !== 'paid') {
    return NextResponse.json({ received: true });
  }

  const orderId = session.metadata?.order_id?.trim() || '';
  if (!orderId) {
    return NextResponse.json({ received: true });
  }

  const token = process.env.ASAAS_WEBHOOK_TOKEN;
  if (!token) {
    // Sem o token da RPC de entrega, devolve 500 para a Stripe tentar
    // de novo mais tarde (nunca confirmar sem entregar).
    return NextResponse.json(
      { error: 'Token de entrega não configurado.' },
      { status: 500 },
    );
  }

  try {
    const anon = getSupabase();
    const { data: resultado, error } = await anon.rpc(
      'entregar_pedido_webhook',
      { p_order_id: orderId, p_token: token },
    );
    if (error) throw new Error(error.message);
    if (resultado === 'entregue' || resultado === 'ja_entregue') {
      // Guarda o id do pagamento no pedido (best-effort, não bloqueia).
      try {
        const supabase = getSupabaseServer();
        await supabase
          .from('orders')
          .update({
            stripe_payment_id:
              typeof session.payment_intent === 'string'
                ? session.payment_intent
                : null,
          })
          .eq('id', orderId);
      } catch {
        // Registro auxiliar apenas — a entrega já foi feita.
      }
      return NextResponse.json({ received: true, delivered: orderId });
    }
    // Resultado inesperado da RPC: 500 para a Stripe reenviar o evento.
    return NextResponse.json(
      { error: 'Entrega não confirmada.' },
      { status: 500 },
    );
  } catch {
    return NextResponse.json(
      { error: 'Falha ao entregar o pedido.' },
      { status: 500 },
    );
  }
}
