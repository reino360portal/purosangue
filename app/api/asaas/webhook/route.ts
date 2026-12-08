import { NextResponse } from 'next/server';
import { consultarCobrancaAsaas } from '../../../../lib/asaas';
import { getProdutoReal } from '../../../../lib/produtos-reais';
import { getRaca } from '../../../../lib/racas';
import { getSupabaseServer } from '../../../../lib/supabase-server';

export const dynamic = 'force-dynamic';

// POST /api/asaas/webhook — recebe os eventos de pagamento do Asaas.
// Configurar no painel do Asaas (Integrações → Webhooks) apontando para
// https://SEU-DOMINIO/api/asaas/webhook, com o mesmo token guardado na
// variável ASAAS_WEBHOOK_TOKEN: o Asaas envia esse token no cabeçalho
// "asaas-access-token" de cada chamada.
//
// Quando uma compra da Loja oficial é confirmada (PAYMENT_CONFIRMED ou
// PAYMENT_RECEIVED), o pedido é localizado pelo externalReference da
// cobrança (= id do pedido na tabela orders) e o produto é entregue com
// a service role:
//   pacote_g     -> soma os G$ em profiles.saldo_g
//   cavalo_elite -> cria o cavalo em horses no haras do comprador
//   vip          -> estende profiles.vip_ate pelos dias do produto
//   item_premium -> adiciona o item em inventory
// A entrega é idempotente: o pedido só é creditado na transição
// pendente -> pago; eventos repetidos do Asaas não duplicam o crédito.

interface AsaasWebhookPayment {
  id?: string;
  externalReference?: string;
  value?: number;
  status?: string;
}

interface AsaasWebhookBody {
  event?: string;
  payment?: AsaasWebhookPayment;
}

const EVENTOS_DE_PAGAMENTO = new Set(['PAYMENT_RECEIVED', 'PAYMENT_CONFIRMED']);

export async function POST(request: Request) {
  const token = process.env.ASAAS_WEBHOOK_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: 'ASAAS_WEBHOOK_TOKEN não configurado no servidor.' },
      { status: 503 },
    );
  }
  if (request.headers.get('asaas-access-token') !== token) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  let body: AsaasWebhookBody;
  try {
    body = (await request.json()) as AsaasWebhookBody;
  } catch {
    // Corpo ilegível: responde 200 para o Asaas não ficar tentando de novo.
    return NextResponse.json({ received: true });
  }

  const payment = body.payment;
  if (!body.event || !EVENTOS_DE_PAGAMENTO.has(body.event) || !payment) {
    return NextResponse.json({ received: true });
  }

  // Acha o id do pedido: externalReference da cobrança; se faltar,
  // consulta a cobrança na API do Asaas.
  let orderId = payment.externalReference?.trim() || '';
  if (!orderId && payment.id) {
    try {
      const cobranca = await consultarCobrancaAsaas(payment.id);
      orderId = cobranca.externalReference?.trim() || '';
    } catch {
      // Sem a cobrança, não há como localizar o pedido.
    }
  }
  if (!orderId) {
    return NextResponse.json({ received: true });
  }

  const supabase = getSupabaseServer();

  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single();
  if (!order) {
    return NextResponse.json({ received: true });
  }
  if (order.status === 'pago') {
    // Evento repetido: produto já entregue, não credita de novo.
    return NextResponse.json({ received: true, alreadyPaid: true });
  }

  // Reivindica o pedido (transição atômica pendente -> pago). Se outra
  // entrega simultânea já reivindicou, nenhuma linha é atualizada.
  const { data: claimed, error: claimError } = await supabase
    .from('orders')
    .update({ status: 'pago', paid_at: new Date().toISOString() })
    .eq('id', order.id)
    .eq('status', 'pendente')
    .select('id');
  if (claimError) {
    return NextResponse.json(
      { error: 'Não foi possível confirmar o pedido.' },
      { status: 500 },
    );
  }
  if (!claimed || claimed.length === 0) {
    return NextResponse.json({ received: true, alreadyPaid: true });
  }

  try {
    await entregarProduto(order.profile_id, order.produto_id, order.creditos_g);
  } catch (err) {
    // Desfaz a reivindicação para o Asaas tentar entregar de novo depois.
    await supabase
      .from('orders')
      .update({ status: 'pendente', paid_at: null })
      .eq('id', order.id);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Não foi possível entregar o produto.',
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ received: true, delivered: order.id });
}

// Entrega o produto comprado ao jogador (service role — ignora o RLS).
async function entregarProduto(
  profileId: string,
  produtoId: string,
  creditosGDaOrder: number,
): Promise<void> {
  const produto = getProdutoReal(produtoId);
  if (!produto) {
    throw new Error(`Produto ${produtoId} não existe mais em lib/produtos-reais.ts.`);
  }
  const supabase = getSupabaseServer();

  if (produto.tipo === 'pacote_g') {
    const creditos = creditosGDaOrder || produto.creditos_g;
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('saldo_g')
      .eq('id', profileId)
      .single();
    if (error || !profile) throw new Error('Perfil do comprador não encontrado.');
    const { error: updError } = await supabase
      .from('profiles')
      .update({
        saldo_g: profile.saldo_g + creditos,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profileId);
    if (updError) throw new Error(updError.message);
    return;
  }

  if (produto.tipo === 'cavalo_elite') {
    const c = produto.cavalo;
    const { error } = await supabase.from('horses').insert({
      owner_id: profileId,
      nome: c.nome,
      breed: c.breed,
      sire_name: c.sire_name,
      dam_name: c.dam_name,
      idade_meses: c.idade_meses,
      sexo: c.sexo,
      pelagem: c.pelagem,
      velocidade: c.velocidade,
      resistencia: c.resistencia,
      arranque: c.arranque,
      temperamento: c.temperamento,
      valor_mercado_g: getRaca(c.breed)?.precoBaseG ?? 10000,
      origem: 'Loja oficial — edição limitada',
    });
    if (error) throw new Error(error.message);
    return;
  }

  if (produto.tipo === 'vip') {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('vip_ate')
      .eq('id', profileId)
      .single();
    if (error || !profile) throw new Error('Perfil do comprador não encontrado.');
    const agora = new Date();
    const base =
      profile.vip_ate && new Date(profile.vip_ate) > agora
        ? new Date(profile.vip_ate)
        : agora;
    base.setDate(base.getDate() + produto.dias);
    const { error: updError } = await supabase
      .from('profiles')
      .update({ vip_ate: base.toISOString(), updated_at: new Date().toISOString() })
      .eq('id', profileId);
    if (updError) throw new Error(updError.message);
    return;
  }

  // item_premium
  const { data: existing } = await supabase
    .from('inventory')
    .select('id, quantidade')
    .eq('profile_id', profileId)
    .eq('item_id', produto.item_id)
    .maybeSingle();
  if (existing) {
    const { error } = await supabase
      .from('inventory')
      .update({ quantidade: existing.quantidade + 1 })
      .eq('id', existing.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from('inventory').insert({
      profile_id: profileId,
      item_id: produto.item_id,
      quantidade: 1,
    });
    if (error) throw new Error(error.message);
  }
}
