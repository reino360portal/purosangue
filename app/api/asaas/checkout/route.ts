import { NextResponse } from 'next/server';
import {
  criarClienteAsaas,
  criarCobrancaPixAsaas,
  isAsaasConfigured,
  obterPixDaCobranca,
} from '../../../../lib/asaas';
import { getProdutoReal } from '../../../../lib/produtos-reais';
import {
  getSupabaseServer,
  getSupabaseUser,
  getUserFromRequest,
} from '../../../../lib/supabase-server';

export const dynamic = 'force-dynamic';

interface CheckoutBody {
  produtoId?: string;
  nome?: string;
  cpfCnpj?: string;
}

// POST /api/asaas/checkout — cria o pedido (tabela orders) e a cobrança
// Pix do produto da Loja oficial, devolvendo QR Code + copia e cola.
// Corpo: { produtoId, nome?, cpfCnpj? } e cabeçalho Authorization com o
// token do Supabase Auth do jogador.
//
// Segurança: o preço vem SEMPRE de lib/produtos-reais.ts no servidor —
// o navegador só escolhe QUAL produto, nunca QUANTO custa. O id do
// pedido vai como externalReference da cobrança: é por ele que o webhook
// entrega o produto quando o pagamento é confirmado.
export async function POST(request: Request) {
  if (!isAsaasConfigured()) {
    return NextResponse.json(
      { error: 'A Loja oficial ainda não foi ativada no servidor.' },
      { status: 503 },
    );
  }

  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json(
      { error: 'Faça login para comprar na Loja oficial.' },
      { status: 401 },
    );
  }

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: 'Corpo inválido.' }, { status: 400 });
  }

  const produto = body.produtoId ? getProdutoReal(body.produtoId) : undefined;
  if (!produto) {
    return NextResponse.json(
      { error: 'Produto não encontrado na Loja oficial.' },
      { status: 404 },
    );
  }

  const supabase = getSupabaseUser(request) ?? getSupabaseServer();

  // Nome do pagador: o informado no checkout ou o nome do haras.
  let nome = typeof body.nome === 'string' ? body.nome.trim() : '';
  if (!nome) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('haras_nome')
      .eq('id', user.id)
      .single();
    nome = profile?.haras_nome || 'Jogador Puro Sangue';
  }

  try {
    // 1) Registra o pedido como pendente
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        profile_id: user.id,
        produto_id: produto.id,
        produto_tipo: produto.tipo,
        descricao: `Puro Sangue — ${produto.nome}`,
        valor_brl: produto.valor_brl,
        creditos_g: produto.tipo === 'pacote_g' ? produto.creditos_g : 0,
        status: 'pendente',
      })
      .select('id')
      .single();
    if (orderError || !order) {
      throw new Error(orderError?.message || 'Não foi possível registrar o pedido.');
    }

    // 2) Cria o cliente e a cobrança Pix no Asaas
    const cliente = await criarClienteAsaas({
      nome,
      email: user.email,
      cpfCnpj:
        typeof body.cpfCnpj === 'string'
          ? body.cpfCnpj.replace(/\D/g, '')
          : undefined,
    });
    const cobranca = await criarCobrancaPixAsaas({
      customerId: cliente.id,
      valorBrl: produto.valor_brl,
      descricao: `Puro Sangue — ${produto.nome}`,
      externalReference: order.id,
    });

    // 3) Guarda os ids do Asaas no pedido
    await supabase
      .from('orders')
      .update({
        asaas_payment_id: cobranca.id,
        asaas_customer_id: cliente.id,
      })
      .eq('id', order.id);

    const pix = await obterPixDaCobranca(cobranca.id);

    return NextResponse.json({
      orderId: order.id,
      cobrancaId: cobranca.id,
      invoiceUrl: cobranca.invoiceUrl ?? null,
      pix: { copiaECola: pix.payload, qrCodeImagem: pix.encodedImage },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Não foi possível criar a cobrança no Asaas.',
      },
      { status: 502 },
    );
  }
}
