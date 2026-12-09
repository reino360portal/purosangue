// Cliente server-side mínimo da API do Asaas (gateway de pagamento).
// Usado pela Loja oficial do Puro Sangue: cria o cliente, cria a cobrança
// Pix avulsa do produto comprado e lê o QR Code/copia e cola. O webhook
// (app/api/asaas/webhook) entrega o produto quando o pagamento cai.
//
// A chave de API é lida SOMENTE da variável de ambiente ASAAS_API_KEY
// (configurada na Vercel, nunca no navegador nem no Git). Sem ela, a
// loja mostra os produtos mas o botão de compra exibe "em breve"
// (ver /api/asaas/status).

const ASAAS_BASE_URL = 'https://api.asaas.com/v3';

export function isAsaasConfigured(): boolean {
  return Boolean(process.env.ASAAS_API_KEY);
}

function apiKey(): string {
  const key = process.env.ASAAS_API_KEY;
  if (!key) {
    throw new Error(
      'ASAAS_API_KEY não configurada no servidor. Configure a variável na Vercel para ativar a Loja oficial.',
    );
  }
  return key;
}

interface AsaasErrorBody {
  errors?: { code?: string; description?: string }[];
}

async function asaasFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${ASAAS_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      access_token: apiKey(),
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });
  const data = (await res.json().catch(() => null)) as
    | (T & AsaasErrorBody)
    | null;
  if (!res.ok) {
    const mensagens = data?.errors
      ?.map((e) => e.description)
      .filter(Boolean)
      .join('; ');
    throw new Error(
      mensagens || `O Asaas respondeu HTTP ${res.status} em ${path}.`,
    );
  }
  return data as T;
}

export interface AsaasCustomer {
  id: string;
  name?: string;
  email?: string;
}

export interface AsaasPayment {
  id: string;
  customer?: string;
  subscription?: string;
  externalReference?: string;
  value: number;
  status: string;
  billingType?: string;
  invoiceUrl?: string;
}

export interface AsaasPixQrCode {
  // Imagem do QR Code em base64 (PNG), pronta para <img src="data:...">.
  encodedImage: string;
  // Código Pix copia e cola.
  payload: string;
  expirationDate?: string;
}

// Cria o cliente (o jogador pagante) no Asaas.
export async function criarClienteAsaas(input: {
  nome: string;
  email?: string;
  cpfCnpj?: string;
}): Promise<AsaasCustomer> {
  return asaasFetch<AsaasCustomer>('/customers', {
    method: 'POST',
    body: JSON.stringify({
      name: input.nome,
      email: input.email || undefined,
      cpfCnpj: input.cpfCnpj || undefined,
    }),
  });
}

// Cria uma cobrança Pix avulsa (compra única da Loja). O externalReference
// é o id do pedido na tabela `orders`: é por ele que o webhook localiza o
// pedido e entrega o produto quando o pagamento é confirmado.
export async function criarCobrancaPixAsaas(input: {
  customerId: string;
  valorBrl: number;
  descricao: string;
  externalReference: string;
}): Promise<AsaasPayment> {
  const hoje = new Date().toISOString().slice(0, 10); // AAAA-MM-DD
  return asaasFetch<AsaasPayment>('/payments', {
    method: 'POST',
    body: JSON.stringify({
      customer: input.customerId,
      billingType: 'PIX',
      value: input.valorBrl,
      dueDate: hoje,
      description: input.descricao,
      externalReference: input.externalReference,
    }),
  });
}

// Consulta uma cobrança para saber se foi paga (RECEIVED/CONFIRMED) e
// recuperar o externalReference.
export async function consultarCobrancaAsaas(
  paymentId: string,
): Promise<AsaasPayment> {
  return asaasFetch<AsaasPayment>(`/payments/${paymentId}`);
}

// Busca o QR Code e o copia e cola do Pix de uma cobrança.
export async function obterPixDaCobranca(
  paymentId: string,
): Promise<AsaasPixQrCode> {
  return asaasFetch<AsaasPixQrCode>(`/payments/${paymentId}/pixQrCode`);
}

// ---------------------------------------------------------------------------
// Assinaturas (recorrência mensal) — planos VIP do Puro Sangue.
// O Asaas gera uma cobrança Pix por mês; cada pagamento confirmado chega
// pelo MESMO webhook das compras avulsas, com payment.subscription
// preenchido — é assim que a rota do webhook renova o VIP do jogador.
// ---------------------------------------------------------------------------

export interface AsaasSubscription {
  id: string;
  customer?: string;
  status?: string;
  externalReference?: string;
}

// Cria a assinatura mensal em Pix. O externalReference é o id da linha na
// tabela `assinaturas` (criada antes, no nosso banco).
export async function criarAssinaturaPixAsaas(input: {
  customerId: string;
  valorBrl: number;
  descricao: string;
  externalReference: string;
}): Promise<AsaasSubscription> {
  const hoje = new Date().toISOString().slice(0, 10); // AAAA-MM-DD
  return asaasFetch<AsaasSubscription>('/subscriptions', {
    method: 'POST',
    body: JSON.stringify({
      customer: input.customerId,
      billingType: 'PIX',
      value: input.valorBrl,
      cycle: 'MONTHLY',
      nextDueDate: hoje,
      description: input.descricao,
      externalReference: input.externalReference,
    }),
  });
}

// Lista as cobranças geradas por uma assinatura (a primeira é a do ato).
export async function listarCobrancasDaAssinatura(
  subscriptionId: string,
): Promise<AsaasPayment[]> {
  const data = await asaasFetch<{ data?: AsaasPayment[] }>(
    `/subscriptions/${subscriptionId}/payments`,
  );
  return data.data ?? [];
}

// Cancela a assinatura no Asaas (o VIP já pago vale até o fim do período).
export async function cancelarAssinaturaAsaas(
  subscriptionId: string,
): Promise<void> {
  await asaasFetch(`/subscriptions/${subscriptionId}`, { method: 'DELETE' });
}
