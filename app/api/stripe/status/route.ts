import { NextResponse } from 'next/server';
import { isStripeConfigured } from '../../../../lib/stripe';

export const dynamic = 'force-dynamic';

// GET /api/stripe/status — diz ao navegador se o pagamento com cartão
// (Stripe) está disponível (STRIPE_SECRET_KEY configurada no servidor).
// A página /loja (versão em inglês) usa isso para mostrar o botão
// "Pay with Card" ou "coming soon", sem nunca expor a chave.
export async function GET() {
  return NextResponse.json({ disponivel: isStripeConfigured() });
}
