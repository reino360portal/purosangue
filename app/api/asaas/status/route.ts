import { NextResponse } from 'next/server';
import { isAsaasConfigured } from '../../../../lib/asaas';

export const dynamic = 'force-dynamic';

// GET /api/asaas/status — diz ao navegador se a Loja oficial (pagamento
// via Asaas) está disponível (ASAAS_API_KEY configurada no servidor).
// A página /loja usa isso para mostrar o botão de compra ou "em breve",
// sem nunca expor a chave.
export async function GET() {
  return NextResponse.json({ disponivel: isAsaasConfigured() });
}
