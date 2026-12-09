export interface NoticiaTurfe {
  id: string;
  data: string; // ISO yyyy-mm-dd
  titulo: string;
  texto: string;
  fonte: string;
}

// Notícias REAIS do turfe brasileiro e mundial — a mais nova primeiro.
// Atualização diária: pesquisar, reescrever com palavras próprias e
// adicionar no topo desta lista, sempre com a fonte.
export const NOTICIAS_TURFE: NoticiaTurfe[] = [
  {
    id: 'linneo-2026',
    data: '2026-12-09',
    titulo: 'Domingo é dia do GP Linneo de Paula Machado, o último G1 de 2026',
    texto:
      'O Hipódromo da Gávea recebe neste domingo (13/12) o Grande Prêmio Linneo de Paula Machado (G1) – Grande Criterium, a última prova de Grupo 1 da temporada brasileira. São 10 potros de 3 anos nos 2.000 metros de grama, entre eles Paid In Full, do Haras Legacy, que larga da baliza 3. A reunião ainda tem quatro provas de Grupo 2 e clima de festa de Natal no Jockey. Coincidência boa: no mesmo dia, às 19h, acontece o primeiro Grande Prêmio do nosso jogo!',
    fonte: 'Jockey Club Brasileiro / Raia Leve',
  },
  {
    id: 'jorge-ricardo-13388',
    data: '2026-12-08',
    titulo: 'Jorge Ricardo amplia o recorde mundial: 13.388 vitórias',
    texto:
      'O brasileiro Jorge Ricardo, maior vencedor da história do turfe mundial, venceu mais uma na Gávea, montando Gretta Tiger, e elevou seu recorde para 13.388 vitórias na carreira. Uma lenda viva das pistas — e brasileiro!',
    fonte: 'Raia Leve',
  },
  {
    id: 'gp-parana-2026',
    data: '2026-12-06',
    titulo: 'Acesso Negado surpreende e conquista o GP Paraná no Tarumã',
    texto:
      'O festival do 82º Grande Prêmio Paraná, no Hipódromo do Tarumã (Curitiba), terminou com zebra: Acesso Negado, do Stud H.D., surpreendeu os favoritos e ficou com o título da prova máxima do turfe paranaense.',
    fonte: 'Raia Leve',
  },
  {
    id: 'pellegrini-2026',
    data: '2026-12-08',
    titulo: 'GP Carlos Pellegrini tem 21 inscritos e balizas definidas',
    texto:
      'A maior prova do turfe argentino, o Gran Premio Carlos Pellegrini, em San Isidro, já tem 21 inscrições confirmadas e as balizas sorteadas. É a corrida que todo criador sul-americano sonha em vencer — o sonho que inspirou o nosso Cavalo de Ouro.',
    fonte: 'Raia Leve',
  },
  {
    id: 'leilao-apps-0912',
    data: '2026-12-09',
    titulo: 'É hoje: Leilão Reprodução & Treinamento da APPS, às 20h',
    texto:
      'Quem gosta do mundo dos haras de verdade pode acompanhar hoje (09/12), às 20h, o Leilão Reprodução & Treinamento da APPS, com éguas de cria e animais em treinamento. Um bom programa para conhecer pedigrees e se inspirar para montar o plantel dos sonhos — no jogo e na vida real.',
    fonte: 'Raia Leve',
  },
];
