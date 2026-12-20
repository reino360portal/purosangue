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
    id: 'terra-roxa-goleia-gp-jose-bonifacio-coutinho-nogueira-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Terra Roxa dá show e vence o GP José Bonifácio Coutinho Nogueira por dez corpos e meio',
    texto:
      'Que apresentação de gala em Cidade Jardim! Terra Roxa, potranca de 3 anos do Haras Fazenda Boa Vista, filha de Salto na Artemia, não tomou conhecimento das rivais no Grande Prêmio Presidente José Bonifácio Coutinho Nogueira (G2), nos 2.400 metros de grama encharcada, e cruzou o disco com dez corpos e meio de vantagem, em 2min37s03. Com Jeane Alves no dorso e preparo de Emerson Garcia, ela bateu a favorita Hall da Fama e conquistou a segunda vitória em seis saídas — a primeira em prova de Grupo!',
    fonte: 'Raia Leve',
  },
  {
    id: 'pivot-central-conquista-copa-dos-campeoes-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Pivot Central volta em grande estilo e conquista a Copa dos Campeões em Cidade Jardim',
    texto:
      'Ele voltou — e voltou vencendo! Pivot Central, do Haras Fazenda Boa Vista, filho de Salto na Jinndah, faturou a Copa dos Campeões (G2), nos 2.000 metros de grama pesada de Cidade Jardim, em 2min08s73, com Jeane Alves e preparo de Emerson Garcia. Sem correr desde abril, quando defendeu o Brasil no Latino em Monterrico, o craque chegou à quinta vitória em apenas oito apresentações, escoltado por Kuarup e Open The Door!',
    fonte: 'Raia Leve',
  },
  {
    id: 'quero-te-mucho-bicampeao-gp-consagracao-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Quero Te Mucho é bicampeão do GP Consagração em Cidade Jardim',
    texto:
      'Fundista de respeito! Quero Te Mucho, castanho de 7 anos do Haras Phillipson, filho de Going Somewhere na Gateaux, repetiu o feito de 2025 e venceu de novo o Grande Prêmio Consagração (G3), nos 2.800 metros de grama pesada, em 3min01s45, com Anderson Paiva e preparo de Vitor Barbosa. Foi a nona vitória em 23 saídas — a quarta em prova de Grupo, numa campanha que já tem até o GP São Paulo (G1) deste ano!',
    fonte: 'Raia Leve',
  },
  {
    id: 'favorita-da-lagoa-vence-classico-encerramento-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Favorita da Lagoa vence o duelo de velocistas e fica com o Clássico Encerramento',
    texto:
      'Velocidade pura no encerramento paulista! Favorita da Lagoa, filha de Bold Start na Alegoria, criação do Haras Paraíso da Lagoa e defensora do Stud Legacy Five, travou um duelo eletrizante com Niamore desde a largada e levou a melhor no Clássico Encerramento, nos 1.200 metros de areia, em 1min09s58, com Anderson Paiva e preparo de Mauro Teixeira da Costa. Já são 13 vitórias em 33 apresentações para essa velocista incansável!',
    fonte: 'Raia Leve',
  },
  {
    id: 'haras-belmont-grande-leilao-fevereiro-sem-reservas',
    data: '2026-12-19',
    titulo: 'Haras Belmont anuncia grande leilão sem reservas em 11 de fevereiro',
    texto:
      'Um dos criatórios mais vitoriosos do país vai abrir as porteiras para o mercado! O Haras Belmont, com 82 anos de tradição e 10 vitórias de Grupo 1 nos últimos 30 meses, fará um grande leilão sem reservas no dia 11 de fevereiro, às 20h, com transmissão pela TV e internet: serão todos os produtos das gerações 2025 e 2026 e todas as reprodutoras, inclusive a lendária Rainha Pioneira, maior ganhadora clássica do Uruguai. O catálogo sai no início de janeiro, o pré-lance começa em 3 de fevereiro e a live da TBS será no dia 7 — oportunidade rara para quem sonha com genética de Grupo 1!',
    fonte: 'Raia Leve',
  },
  {
    id: 'pelotas-reuniao-encerramento-domingo-tablada',
    data: '2026-12-19',
    titulo: 'Domingo de despedida em Pelotas: Tablada fecha 2026 com o GP Encerramento',
    texto:
      'O turfe gaúcho tem mais uma festa neste fim de semana! Neste domingo (20), o Jockey Club de Pelotas realiza a sua reunião de encerramento de 2026 no Hipódromo da Tablada, com 5 páreos em pista de areia, das 14h30 às 18h10. O destaque é o Grande Prêmio Encerramento, nos 1.600 metros, às 17h10, para produtos de 3 anos e mais idade, com sete concorrentes no campo — e o melhor: entrada e estacionamento gratuitos, com praça de alimentação para toda a família!',
    fonte: 'Raia Leve',
  },
  {
    id: 'uirapuru-recordista-gavea-exportado',
    data: '2026-12-19',
    titulo: 'Recordista da Gávea, o tordilho Uirapuru é exportado',
    texto:
      'O turfe brasileiro se despede de mais um craque! Uirapuru, o tordilho do Stud Eternamente Rio que encantou a Gávea com vitórias fáceis e autoridade de sobra, foi exportado, segundo a ABCPCC. A despedida dele das pistas cariocas foi em grande estilo: na última apresentação, ele cravou a marca recorde dos 1.500 metros na Gávea — um nome que fica para sempre na história do hipódromo carioca!',
    fonte: 'ABCPCC',
  },
  {
    id: 'wilkley-xavier-nathyel-martins-seis-vitorias-gavea',
    data: '2026-12-19',
    titulo: 'Show dos jóqueis na Gávea: Wilkley Xavier e Nathyel Martins vencem seis páreos cada',
    texto:
      'Que fim de semana dos pilotos na Gávea! No conjunto de programas de 13, 14 e 15 de dezembro, Wilkley Xavier e o aprendiz Nathyel Martins ganharam seis páreos cada um. Xavier, vice-líder da estatística com 59 vitórias, brilhou no dorso de Talento do Iguassu, no GP Linneo de Paula Machado (G1), e de Olympic Oman, no GP Almirante Tamandaré (G2); já Martins, a revelação da Escola de Profissionais do Turfe do JCB, chegou a 39 vitórias e subiu para a quarta colocação. Talento de sobra na raia carioca!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'una-cocagne-quarta-vitoria-classico-profissionais-turfe-cristal',
    data: '2026-12-18',
    titulo: 'Una Cocagne emenda a quarta vitória e fica com o Clássico Profissionais do Turfe no Cristal',
    texto:
      'Teve emoção até depois do disco no Cristal! No Clássico Profissionais do Turfe, nos 1.200 metros de areia, Nayara cruzou na frente, mas a Comissão de Corridas entendeu que ela prejudicou Una Cocagne na reta final e a distanciou para segundo. A vitória ficou com Una Cocagne, filha de Alpha, criação do Haras Di Cellius e propriedade de José Vecchio Filho, que marcou 1min13s20, com Marcelo Bruno Souza no dorso e preparo de C. A. Sagaz — a quarta vitória seguida da potranca de apenas 3 anos, a mais jovem do páreo!',
    fonte: 'Raia Leve',
  },
  {
    id: 'kempes-love-vence-classico-pinheiro-borda-cristal',
    data: '2026-12-18',
    titulo: 'De ponta a ponta: Kempes Love domina o Clássico Presidente José Pinheiro Borda no Cristal',
    texto:
      'Ninguém pegou o Kempes Love! No Clássico Presidente José Pinheiro Borda – Encerramento, nos 2.200 metros de areia do Cristal, o filho de Put It Back largou na frente e foi embora, inalcançável do partir ao disco, em 2min23s80. Criação do Haras Nijú e da Coudelaria Família Monteiro, defensor de Alberto J. Tiellet Miorim, com Jacob Garcia no comando e preparo de Elziar Santos, o cavalo de 6 anos se recuperou em grande estilo do quinto lugar no GP Paraná — e fechou a reunião gaúcha em festa!',
    fonte: 'Raia Leve',
  },
  {
    id: 'asas-loucas-fecha-ultima-reuniao-ano-cristal',
    data: '2026-12-18',
    titulo: 'Asas Loucas fecha a última reunião do ano no Cristal com vitória de ponta a ponta',
    texto:
      'A despedida de 2026 no prado gaúcho teve nome: Asas Loucas! A potranca do Stud La Luce, filha de Verrazano, venceu o 9º e último páreo da reunião de encerramento desta quinta-feira (17/12) no Cristal, sempre na ponta, em 1min15s40, com Marcelo Bruno Souza e preparo de Anderson S. Garcia. A jornada movimentou R$ 454.036,84 em apostas e o Pick 7 teve três acertadores, cada um levando R$ 21.666,66 — um fecho de ano daqueles para o turfe do Sul!',
    fonte: 'Raia Leve',
  },
  {
    id: 'turfe-paulista-encerra-2026-sabado-seis-classicas-cidade-jardim',
    data: '2026-12-18',
    titulo: 'Sábado de gala em Cidade Jardim: turfe paulista encerra 2026 com 6 provas clássicas',
    texto:
      'Prepare a torcida, porque o encerramento do ano em São Paulo promete! Neste sábado, Cidade Jardim recebe 10 páreos, das 13h30 às 17h55, com seis provas clássicas: na grama, o GP Consagração (G3, 2.800m), o GP José Bonifácio Coutinho Nogueira (G2, 2.400m) e a Copa dos Campeões (G2, 2.000m); na areia, os Clássicos Natal e Encerramento e a Prova Especial Profissionais do Turfe. Mesmo com a semana de chuvas fortes na capital, a expectativa da diretoria do JCSP é de um meeting daqueles!',
    fonte: 'Raia Leve',
  },
];
