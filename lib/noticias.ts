export interface Noticia {
  id: string;
  data: string; // ISO yyyy-mm-dd
  tag: string;
  titulo: string;
  texto: string;
}

// Notícias do Puro Sangue — a mais nova primeiro.
// Para publicar: adicionar um item no topo desta lista e republicar o site.
export const NOTICIAS: Noticia[] = [
  {
    id: 'convide-ganhe-200',
    data: '2026-12-09',
    tag: 'Novidade',
    titulo: 'Convide amigos e ganhe G$ 200 por cadastro',
    texto:
      'Agora cada jogador tem um link de convite exclusivo: ele fica no seu haras, na seção "Convide e ganhe". Cada amigo que se cadastrar pelo seu link rende G$ 200 para você, direto na conta. Chame os amigos e faça seu haras crescer mais rápido!',
  },
  {
    id: 'grande-premio-domingo',
    data: '2026-12-09',
    tag: 'Grande Prêmio',
    titulo: 'Primeiro Grande Prêmio: domingo, 13/12, às 19h',
    texto:
      'Estão abertas as inscrições para o primeiro Grande Prêmio Semanal do Puro Sangue! Inscreva seu melhor cavalo na página de Corridas e dispute os prêmios de G$ 5.000 (1º), G$ 2.000 (2º) e G$ 1.000 (3º). O campeão ainda valoriza no mercado e entra para a história como o primeiro vencedor do GP. Não fique de fora!',
  },
  {
    id: 'corridas-jogadores-reais',
    data: '2026-12-09',
    tag: 'Corridas',
    titulo: 'Corridas agora são contra cavalos de jogadores reais',
    texto:
      'As corridas ficaram muito mais emocionantes: seus adversários agora são, primeiro, os cavalos de outros jogadores de verdade. Vença, suba no ranking da temporada e lute pelo título de Cavalo de Ouro!',
  },
  {
    id: 'planos-vip',
    data: '2026-12-09',
    tag: 'Loja',
    titulo: 'Chegaram os planos VIP e VIP Ouro',
    texto:
      'Assine o VIP (mesada de G$ 100 por dia e 10% de desconto na loja em G$) ou o VIP Ouro (G$ 250 por dia, 20% de desconto e selo dourado no haras). Os planos estão na Loja Oficial, com renovação mensal pelo Pix.',
  },
  {
    id: 'lancamento',
    data: '2026-12-09',
    tag: 'Lançamento',
    titulo: 'Puro Sangue está no ar: crie seu haras hoje mesmo',
    texto:
      'O Puro Sangue — Haras & Corridas de Cavalos abriu as porteiras! Cadastre-se grátis, receba G$ 1.000 de bônus de boas-vindas, monte seu plantel com raças nobres, negocie no mercado e dispute corridas emocionantes. Seja um dos primeiros criadores do Brasil!',
  },
  {
    id: 'dominio-oficial',
    data: '2026-12-08',
    tag: 'Lançamento',
    titulo: 'Endereço oficial: purosangueharas.com.br',
    texto:
      'O Puro Sangue ganhou endereço próprio na internet: www.purosangueharas.com.br. Salve nos favoritos e baixe o aplicativo para jogar direto da tela inicial do seu celular.',
  },
];
