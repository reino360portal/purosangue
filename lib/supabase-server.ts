import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabase } from './supabase';

// Cliente Supabase SOMENTE para o servidor (rotas app/api). Quando a
// variável SUPABASE_SERVICE_ROLE_KEY está configurada, usa ela: a service
// role ignora o RLS, o que é necessário para tarefas sem usuário logado —
// por exemplo, o webhook do Asaas creditando o produto comprado (G$,
// cavalo de elite, VIP) quando o pagamento é confirmado.
// Sem a service role, cai para o cliente público de lib/supabase.ts
// (nesse caso, o RLS pode bloquear as escritas — ver README, go-live).
// NUNCA importe este arquivo em componentes do navegador.
let serverClient: SupabaseClient | null = null;

export function isServiceRoleConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

export function getSupabaseServer(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && serviceKey) {
    if (!serverClient) {
      serverClient = createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    }
    return serverClient;
  }
  return getSupabase();
}

// Identifica o jogador a partir do token de acesso do Supabase Auth
// enviado pela página no cabeçalho Authorization ("Bearer <token>").
// Usado pela rota de checkout para saber de quem é a compra sem confiar
// em um userId vindo no corpo da requisição.
export async function getUserFromRequest(
  request: Request,
): Promise<{ id: string; email?: string } | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const auth = request.headers.get('authorization') || '';
  const token = auth.toLowerCase().startsWith('bearer ')
    ? auth.slice(7).trim()
    : '';
  if (!url || !anonKey || !token) return null;
  const client = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email ?? undefined };
}

// Cliente com o token do jogador (cabecalho Authorization da requisicao):
// as escritas acontecem como o proprio usuario (role authenticated) e o
// RLS valida que ele so mexe nos dados dele. Usado no checkout da Loja.
export function getSupabaseUser(request: Request): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const auth = request.headers.get('authorization') || '';
  const token = auth.toLowerCase().startsWith('bearer ')
    ? auth.slice(7).trim()
    : '';
  if (!url || !anonKey || !token) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: 'Bearer ' + token } },
  });
}
