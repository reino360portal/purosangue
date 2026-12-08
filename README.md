# Puro Sangue — Haras & Corridas de Cavalos (plataforma web)

Base da plataforma web do jogo **Puro Sangue** (Fases 2 e 3): contas de
jogadores, haras, Loja oficial com pagamento real via Pix (Asaas), Loja e
Mercado em moeda virtual (G$) e estrutura para corridas.

App **Next.js 14 + Supabase**, seguindo os mesmos padrões do projeto
irmão Reino360 (`reino360-publicacao`): `lib/supabase.ts`,
`lib/supabase-server.ts`, migrations em `supabase/migrations/` e
integração Asaas dormente em `lib/asaas.ts` + `app/api/asaas/`.

## O jogo e o modelo de dinheiro (decisões do dono — não mudar sem ele)

- Público adulto/elite, textos em pt-BR, visual escuro/dourado premium,
  imagens realistas (nada infantil/cartunesco).
- **Dinheiro real SÓ entra pela Loja oficial via Pix (Asaas)** comprando:
  1. **Pacotes de G$** — R$ 9,90 / R$ 29,90 / R$ 99,90 (configurável em
     `lib/produtos-reais.ts`);
  2. **Cavalos de elite em edição limitada**;
  3. **Assinatura VIP** mensal (30 dias por compra);
  4. **Itens premium**.
- **Dentro do jogo tudo gira com G$** (moeda virtual): **sem depósito,
  sem saque, sem saldo em dinheiro do jogador**. G$ não converte de
  volta para reais.
- **Negociação entre jogadores só em G$**, no Mercado (comissão de 5%
  em G$, queimada).
- **Corridas NÃO são aposta em dinheiro**: prêmios e valorização do
  cavalo são em G$.

## Estrutura

```
app/
  page.tsx                 Home: apresentação, vitrine de raças e da Loja
  loja/page.tsx            Loja oficial (Pix, gated) + catálogo em G$
  produtos-reais/page.tsx  Vitrine de produtos REAIS afiliados (AgroShop/TikTok)
  cadastro/page.tsx        Supabase Auth — signUp com nome do haras
  entrar/page.tsx          Supabase Auth — signIn
  haras/page.tsx           Painel do jogador: saldo G$, plantel, inventário,
                           compras em G$ (RPC) e Mercado (RPC)
  api/asaas/
    status/route.ts        GET  — a Loja está ativa? (ASAAS_API_KEY existe?)
    checkout/route.ts      POST — cria pedido + cobrança Pix, devolve QR/copia-e-cola
    webhook/route.ts       POST — confirma pagamento e entrega o produto
lib/
  supabase.ts              Cliente público (navegador)
  supabase-server.ts       Service role (servidor) + usuário pelo token
  asaas.ts                 Cliente da API do Asaas (server-side)
  produtos-reais.ts        Catálogo de dinheiro real (preços SÓ no servidor)
  racas.ts                 10 raças: preços em G$ e bônus por vitória
  catalogo.ts              Espelho do catálogo em G$ semeado no banco
  afiliados.ts             Catálogo de produtos REAIS afiliados (editável à mão)
  types.ts                 Tipos do domínio
supabase/
  schema.sql               Schema completo (rode no SQL Editor)
  migrations/001_base.sql  Mesma base, no padrão de migrations do Reino360
```

## Produtos reais (afiliados) — seção `/produtos-reais`

Espelha a Loja de produtos do **Reino360**: uma vitrine de produtos
**de verdade** (para cavalos, haras e campo) vendidos pelo **TikTok
Shop da AgroShop (@agroshop22)** por links de afiliado. A compra
acontece no TikTok, no link de cada produto (botão **"APERTE AQUI
PARA COMPRAR"**) — o Puro Sangue não processa esse pagamento; é outro
fluxo, separado da Loja oficial em Pix/G$.

- **Onde editar**: `lib/afiliados.ts` (tipo `AfiliadoProduto`, lista
  `CATEGORIAS_AFILIADOS` e o catálogo `AFILIADOS`). A página
  `app/produtos-reais/page.tsx` lê dessa lib e filtra por categoria;
  o link "Produtos Reais" está no header e há um bloco na home.
- **Categorias**: Rações e Suplementos · Selas e Arreios ·
  Equipamentos de Haras · Cuidados e Veterinário · Vestuário Country ·
  Ferramentas e Campo.
- **Como os produtos entram** (mesmo fluxo da Loja do Reino360):
  1. O Waldir envia os links de afiliado `vt.tiktok.com` da AgroShop
     (em lote, como faz para o Reino360);
  2. Cada link é resolvido (o redirect leva à página do produto no
     TikTok Shop) e dele são extraídos **título, imagem, preço e o ID
     do produto** (`/view/product/<id>`);
  3. **Deduplicação pelo ID do produto**: ID repetido não entra duas
     vezes (o mesmo produto pode aparecer com vendedores diferentes —
     nesse caso, avisar o Waldir antes de decidir);
  4. A entrada é adicionada em `AFILIADOS` com `preco`/`precoAntigo`
     conferidos no TikTok naquele momento (os preços podem mudar na
     loja depois).
- O catálogo **começa vazio** de propósito (estado "Catálogo em
  preparação" na página): nenhum produto nem link é inventado. O fluxo
  operacional detalhado é o da skill `reino360_store_intake`
  (`~/workspace/custom-skills/reino360_store_intake/SKILL.md`, do
  projeto Reino360).

## Segurança do saldo (importante)

`profiles.saldo_g` **nunca** é alterado pelo navegador diretamente:

1. Compras em G$ e o Mercado passam pelas funções RPC `security
   definer` do schema (`comprar_item_g`, `comprar_cavalo_g`,
   `anunciar_cavalo`, `cancelar_anuncio`, `comprar_anuncio`), que
   conferem `auth.uid()` e saldo dentro do banco;
2. Entregas de compras em dinheiro real são feitas pelo **webhook do
   Asaas** com a **service role** (ignora o RLS), de forma idempotente
   (o pedido só credita na transição `pendente -> pago`);
3. O preço de produtos reais é lido **só no servidor**
   (`lib/produtos-reais.ts`); o navegador escolhe o produto, nunca o valor;
4. O checkout identifica o comprador pelo **token do Supabase Auth**
   (`Authorization: Bearer`), nunca por um userId no corpo.

> Melhoria recomendada no go-live: a política de `UPDATE` de `profiles`
> hoje permite ao dono editar a própria linha (usada para o nome do
> haras). Antes de divulgar em massa, restrinja essa política (ex.:
> revogar update direto e criar uma RPC `renomear_haras`) para blindar
> `saldo_g`/`vip_ate` também contra clientes modificados.

## Como rodar localmente

```bash
npm install
cp .env.example .env.local   # preencha com as chaves do SEU Supabase
npm run dev                  # http://localhost:3000
```

Sem as chaves do Supabase/Asaas o site abre em modo vitrine: as páginas
mostram o conteúdo das libs e a Loja exibe "em breve" nos botões de
dinheiro real.

## CHECKLIST DE GO-LIVE

### Depende do Waldir (dono)

- [ ] **Criar o projeto Supabase do Puro Sangue** (supabase.com → New
      project, região São Paulo) e passar as 3 chaves: `Project URL`,
      `anon public` e `service_role`.
- [ ] **Rodar o schema**: no projeto novo, SQL Editor → colar
      `supabase/schema.sql` → Run. (Confere se as tabelas, seeds e
      funções foram criados.)
- [ ] **Colar as chaves** em `.env.local` (dev) e nas Environment
      Variables da **Vercel** (produção): `NEXT_PUBLIC_SUPABASE_URL`,
      `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
      `ASAAS_API_KEY`, `ASAAS_WEBHOOK_TOKEN` (inventar um token forte e
      usar o mesmo no painel do Asaas).
- [ ] **Registrar o webhook no Asaas**: painel Asaas → Integrações →
      Webhooks → URL `https://SEU-DOMINIO/api/asaas/webhook`, eventos
      `PAYMENT_CONFIRMED` e `PAYMENT_RECEIVED`, token = o mesmo
      `ASAAS_WEBHOOK_TOKEN`.
- [ ] **Confirmar a conta Asaas** da empresa (MIRA VIRTUAL) apta a
      receber Pix (conta bancária cadastrada no painel).
- [ ] **Domínio próprio do jogo**: registrar uma variação disponível
      (ex.: `purosanguejogo.com.br` — `purosangue.com.br` já é de uma
      marca de moda country) e apontar para a Vercel. Recomendado
      consultar a marca "Puro Sangue" no INPI antes de investir no nome.
- [ ] **Criar o repositório GitHub** do projeto e conectar na Vercel
      (este repositório local ainda não tem remoto — nenhum push foi feito).
- [ ] Decidir se o checkout vai **exigir CPF** do pagador (o Asaas pode
      exigir para Pix; o campo já existe na página da Loja, opcional).
- [ ] **Enviar os primeiros links de afiliado da AgroShop**
      (`vt.tiktok.com`) para popular a seção `/produtos-reais`
      (ver "Produtos reais (afiliados)" acima).

### Depende do desenvolvimento (pós-chaves)

- [ ] Teste ponta a ponta: cadastro → compra de pacote G$ em sandbox do
      Asaas → webhook credita o saldo no `/haras`.
- [ ] Teste dos outros 3 tipos de produto (cavalo elite, VIP, item).
- [ ] Restringir a política de UPDATE de `profiles` (ver nota acima).
- [ ] Motor de corridas gravando em `race_results` e aplicando prêmio +
      valorização por raça (`winBonusG` de `lib/racas.ts`) — a tabela e
      os campos já estão prontos; a corrida em si vive hoje no protótipo
      (Space) e será portada para cá.
- [ ] Página pública de vitrine do Mercado (hoje o Mercado aparece
      dentro de `/haras` para quem está logado).

## Diferenças em relação ao Reino360 (adaptações)

- Checkout do Asaas é de **cobrança avulsa** (`/payments`), não
  assinatura: os produtos do Puro Sangue são compras únicas; o "VIP
  mensal" é vendido como compra de 30 dias (renovação manual). Se um dia
  quiser recorrência automática, o padrão de `/subscriptions` do
  Reino360 pode ser portado.
- Sem web-push, sem Vercel Analytics e sem `lib/pix.ts` (Pix manual):
  no Puro Sangue o pagamento real é só o automático via Asaas.
