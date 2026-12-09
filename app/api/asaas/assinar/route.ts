import { NextResponse } from 'next/server';
import {
  cancelarAssinaturaAsaas,
  criarAssinaturaPixAsaas,
  criarClienteAsaas,
  isAsaasConfigured,
  listarCobrancasDaAssinatura,
  obterPixDaCobranca,
} from '../../../../lib/asaas';
import { getPlanoAssinatura } from '../../../../lib/produtos-reais';
import {
  getSupabaseServer,
  getUserFromRequest,
} from '../../../../lib/supabase-server';

export const dynamic = 'force-dynamic';

// POST /api/asaas/assinar — cria a assinatura mensal (VIP / VIP Ouro) do
// jogador no Asaas e devolve o Pix da PRIMEIRA mensalidade. As próximas
// mensalidades o Asaas gera sozinho; cada pagamento confirmado chega pelo
// webhook (payment.subscription) e renova o VIP por mais 30 dias.
// Corpo: { planoId, cpfCnpj? } + Authorization (token do Supabase Auth).
// Segurança: o valor vem SEMPRE de lib/produtos-reais.ts no servidor.
export async function POST(request: Request) {
  if (!isAsaasConfigured()) {
    return NextResponse.json(
      { error: 'As assinaturas ainda não foram ativadas no servidor.' },
      { status: 503 },
    );
  }

  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json(
      { error: 'Faça login para assinar.' },
      { status: 401 },
    );
  }

  let body: { planoId?: string; cpfCnpj?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Corpo inválido.' }, { status: 400 });
  }

  const plano = body.planoId ? getPlanoAssinatura(body.planoId) : undefined;
  if (!plano) {
    return NextResponse.json(
      { error: 'Plano de assinatura não encontrado.' },
      { status: 404 },
    );
  }

  const supabase = getSupabaseServer();

  // Uma assinatura viva por jogador e plano.
  const { data: existente } = await supabase
    .from('assinaturas')
    .select('id, status')
    .eq('profile_id', user.id)
    .eq('plano', plano.id)
    .in('status', ['pendente', 'ativa'])
    .limit(1);
  if (existente && existente.length > 0) {
    return NextResponse.json(
      { error: 'Você já tem uma assinatura deste plano em andamento.' },
      { status: 409 },
    );
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('haras_nome')
    .eq('id', user.id)
    .single();
  const nome = profile?.haras_nome || 'Jogador Puro Sangue';

  try {
    // 1) Linha da assinatura no nosso banco (o id vira externalReference)
    const { data: assinatura, error: insError } = await supabase
      .from('assinaturas')
      .insert({
        profile_id: user.id,
        plano: plano.id,
        nivel: plano.nivel,
        valor_brl: plano.valor_brl,
        status: 'pendente',
      })
      .select('id')
      .single();
    if (insError || !assinatura) {
      throw new Error(insError?.message || 'Não foi possível registrar a assinatura.');
    }

    // 2) Cliente + assinatura recorrente no Asaas
    const cliente = await criarClienteAsaas({
      nome,
      email: user.email,
      cpfCnpj:
        typeof body.cpfCnpj === 'string'
          ? body.cpfCnpj.replace(/\D/g, '')
          : undefined,
    });
    const sub = await criarAssinaturaPixAsaas({
      customerId: cliente.id,
      valorBrl: plano.valor_brl,
      descricao: `Puro Sangue — ${plano.nome} (mensal)`,
      externalReference: assinatura.id,
    });

    await supabase
      .from('assinaturas')
      .update({
        asaas_customer_id: cliente.id,
        asaas_subscription_id: sub.id,
        updated_at: new Date().toISOString(),
      })
      .eq('id', assinatura.id);

    // 3) Primeira cobrança (o Asaas a gera junto com a assinatura;
    //    uma segunda tentativa cobre um eventual atraso da API)
    let cobrancas = await listarCobrancasDaAssinatura(sub.id);
    if (cobrancas.length === 0) {
      await new Promise((r) => setTimeout(r, 1500));
      cobrancas = await listarCobrancasDaAssinatura(sub.id);
    }
    const primeira = cobrancas[0];
    if (!primeira) {
      return NextResponse.json({
        assinaturaId: assinatura.id,
        invoiceUrl: null,
        pix: null,
        aviso:
          'Assinatura criada! A primeira cobrança Pix está sendo gerada e será enviada pelo Asaas.',
      });
    }

    const pix = await obterPixDaCobranca(primeira.id);
    return NextResponse.json({
      assinaturaId: assinatura.id,
      cobrancaId: primeira.id,
      invoiceUrl: primeira.invoiceUrl ?? null,
      pix: { copiaECola: pix.payload, qrCodeImagem: pix.encodedImage },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Não foi possível criar a assinatura no Asaas.',
      },
      { status: 502 },
    );
  }
}

// DELETE /api/asaas/assinar — cancela a assinatura do próprio jogador.
// O VIP já pago continua valendo até o fim do período (profiles.vip_ate
// não é alterado). Corpo: { assinaturaId } + Authorization.
export async function DELETE(request: Request) {
  if (!isAsaasConfigured()) {
    return NextResponse.json(
      { error: 'As assinaturas ainda não foram ativadas no servidor.' },
      { status: 503 },
    );
  }

  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json(
      { error: 'Faça login para cancelar.' },
      { status: 401 },
    );
  }

  let body: { assinaturaId?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Corpo inválido.' }, { status: 400 });
  }
  if (!body.assinaturaId) {
    return NextResponse.json(
      { error: 'Assinatura não informada.' },
      { status: 400 },
    );
  }

  const supabase = getSupabaseServer();
  const { data: assinatura } = await supabase
    .from('assinaturas')
    .select('id, asaas_subscription_id, status')
    .eq('id', body.assinaturaId)
    .eq('profile_id', user.id)
    .single();
  if (!assinatura) {
    return NextResponse.json(
      { error: 'Assinatura não encontrada.' },
      { status: 404 },
    );
  }
  if (assinatura.status === 'cancelada') {
    return NextResponse.json({ ok: true, alreadyCancelled: true });
  }

  try {
    if (assinatura.asaas_subscription_id) {
      await cancelarAssinaturaAsaas(assinatura.asaas_subscription_id);
    }
    await supabase
      .from('assinaturas')
      .update({ status: 'cancelada', updated_at: new Date().toISOString() })
      .eq('id', assinatura.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Não foi possível cancelar a assinatura.',
      },
      { status: 502 },
    );
  }
}
