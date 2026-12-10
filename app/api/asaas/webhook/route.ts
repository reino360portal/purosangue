import { NextResponse } from 'next/server';
import { consultarCobrancaAsaas } from '../../../../lib/asaas';
import {
  getPlanoAssinatura,
  getProdutoReal,
} from '../../../../lib/produtos-reais';
import { getRaca } from '../../../../lib/racas';
import { getSupabase } from '../../../../lib/supabase';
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
// Programa de Divulgadores: na compra de um PACOTE DE G$, quem convidou
// o comprador (profiles.convidado_por) recebe comissão de 10% dos G$ do
// pacote, via RPC creditar_comissao_divulgador (idempotente por
// payment_id — ver supabase/divulgadores.sql).

interface AsaasWebhookPayment {
  id?: string;
  externalReference?: string;
  value?: number;
  status?: string;
  subscription?: string; // preenchido quando a cobrança é de uma assinatura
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
  if (!body.event || !payment) {
    return NextResponse.json({ received: true });
  }

  // Cobrança de ASSINATURA (VIP mensal): renova o VIP do jogador.
  if (payment.subscription) {
    const supabaseSub = getSupabaseServer();
    if (EVENTOS_DE_PAGAMENTO.has(body.event)) {
      try {
        const renovou = await renovarAssinatura(supabaseSub, payment);
        return NextResponse.json({ received: true, subscription: renovou });
      } catch {
        // 500 faz o Asaas tentar de novo depois.
        return NextResponse.json(
          { error: 'Falha ao renovar a assinatura.' },
          { status: 500 },
        );
      }
    }
    if (body.event === 'PAYMENT_OVERDUE') {
      await supabaseSub
        .from('assinaturas')
        .update({ status: 'inadimplente', updated_at: new Date().toISOString() })
        .eq('asaas_subscription_id', payment.subscription)
        .eq('status', 'ativa');
    }
    return NextResponse.json({ received: true });
  }

  if (!EVENTOS_DE_PAGAMENTO.has(body.event)) {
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

  // Caminho principal (2026-12-10): RPC security definer com o token do
  // webhook — entrega pacote_g/vip SEM depender da service role.
  try {
    const anon = getSupabase();
    const { data: resultado } = await anon.rpc('entregar_pedido_webhook', {
      p_order_id: orderId,
      p_token: token,
    });
    if (resultado === 'entregue' || resultado === 'ja_entregue') {
      return NextResponse.json({ received: true, delivered: orderId, via: 'rpc' });
    }
  } catch {
    // Se a RPC nao existir/falhar, cai para o caminho legado abaixo.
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
    await entregarProduto(
      order.profile_id,
      order.produto_id,
      order.creditos_g,
      payment.id || order.asaas_payment_id || null,
    );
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
  paymentId?: string | null,
): Promise<void> {
  const produto = getProdutoReal(produtoId);
  if (!produto) {
    throw new Error(`Produto ${produtoId} não existe mais em lib/produtos-reais.ts.`);
  }
  const supabase = getSupabaseServer();

  if (produto.tipo === 'pacote_g') {
    const creditos = creditosGDaOrder || produto.creditos_g;
    // Comissão do divulgador ANTES de creditar o comprador: a RPC é
    // atômica e idempotente por payment_id, então uma nova tentativa de
    // entrega (se o crédito do comprador falhar adiante) não paga a
    // comissão duas vezes. É best-effort: um erro aqui nunca pode
    // bloquear a entrega do pacote ao comprador.
    await creditarComissaoDivulgador(
      supabase,
      profileId,
      produto.id,
      creditos,
      paymentId ?? null,
    );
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

// Programa de Divulgadores: paga 10% dos G$ de um pacote ao jogador que
// convidou o comprador. Vale SÓ para pacotes de G$ — esta função só é
// chamada no ramo pacote_g de entregarProduto. Best-effort: qualquer
// falha é registrada no log do servidor, nunca lançada, para não
// bloquear a entrega ao comprador. A idempotência (uma comissão por
// pagamento) é garantida no banco: divulgador_comissoes.payment_id é
// UNIQUE e a RPC creditar_comissao_divulgador ignora repetições.
async function creditarComissaoDivulgador(
  supabase: ReturnType<typeof getSupabaseServer>,
  compradorId: string,
  pacoteId: string,
  creditosG: number,
  paymentId: string | null,
): Promise<void> {
  try {
    if (!paymentId) return; // sem id do pagamento, sem trava de idempotência
    const comissao = Math.floor(creditosG * 0.1);
    if (comissao <= 0) return;

    const { data: comprador } = await supabase
      .from('profiles')
      .select('convidado_por')
      .eq('id', compradorId)
      .single();
    const indicadorId = (comprador?.convidado_por as string | null) ?? null;
    if (!indicadorId || indicadorId === compradorId) return;

    const { error } = await supabase.rpc('creditar_comissao_divulgador', {
      p_indicador: indicadorId,
      p_comprador: compradorId,
      p_pacote: pacoteId,
      p_g: comissao,
      p_payment_id: paymentId,
    });
    if (error) {
      console.error(
        `Comissão de divulgador não creditada (pagamento ${paymentId}): ${error.message}`,
      );
    }
  } catch (err) {
    console.error('Falha ao processar comissão de divulgador:', err);
  }
}

// Renova o VIP de um pagamento de assinatura (service role).
// Idempotente: cada cobrança (payment.id) gera no máximo UM pedido pago
// na tabela orders — eventos repetidos do Asaas não renovam duas vezes.
// Retorna true quando renovou (ou já estava renovado).
async function renovarAssinatura(
  supabase: ReturnType<typeof getSupabaseServer>,
  payment: AsaasWebhookPayment,
): Promise<boolean> {
  const { data: assinatura } = await supabase
    .from('assinaturas')
    .select('*')
    .eq('asaas_subscription_id', payment.subscription as string)
    .single();
  if (!assinatura) return false; // assinatura de outra origem: ignora

  const plano = getPlanoAssinatura(assinatura.plano);
  if (!plano) return false;

  if (payment.id) {
    const { data: jaPago } = await supabase
      .from('orders')
      .select('id')
      .eq('asaas_payment_id', payment.id)
      .eq('status', 'pago')
      .limit(1);
    if (jaPago && jaPago.length > 0) return true; // já renovado
  }

  const agora = new Date();
  await supabase.from('orders').insert({
    profile_id: assinatura.profile_id,
    produto_id: assinatura.plano,
    produto_tipo: 'vip',
    descricao: `Puro Sangue — ${plano.nome} (mensalidade)`,
    valor_brl: assinatura.valor_brl,
    creditos_g: 0,
    status: 'pago',
    paid_at: agora.toISOString(),
    asaas_payment_id: payment.id ?? null,
    asaas_customer_id: assinatura.asaas_customer_id,
  });

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('vip_ate')
    .eq('id', assinatura.profile_id)
    .single();
  if (error || !profile) throw new Error('Perfil do assinante não encontrado.');
  const base =
    profile.vip_ate && new Date(profile.vip_ate) > agora
      ? new Date(profile.vip_ate)
      : agora;
  base.setDate(base.getDate() + 30);
  const { error: updError } = await supabase
    .from('profiles')
    .update({
      vip_ate: base.toISOString(),
      vip_nivel: plano.nivel,
      updated_at: agora.toISOString(),
    })
    .eq('id', assinatura.profile_id);
  if (updError) throw new Error(updError.message);

  await supabase
    .from('assinaturas')
    .update({ status: 'ativa', updated_at: agora.toISOString() })
    .eq('id', assinatura.id);
  return true;
}
