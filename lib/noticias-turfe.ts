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
  {
    id: 'cristal-fecha-2026-ultima-reuniao-hoje',
    data: '2026-12-17',
    titulo: 'Hoje tem despedida no Cristal: última reunião de 2026 no prado gaúcho',
    texto:
      'É dia de fechar o ano com chave de ouro em Porto Alegre! O Hipódromo do Cristal realiza nesta quinta-feira (17/12) a sua última reunião de 2026, a de número 2447, e o programa Turfe Em Alto Estilo, com Marcos Rizzon, Carlos Mathias Henz e Everaldo Alves, já analisou o retrospecto completo da jornada. Para quem ama o turfe gaúcho, é a chance de acompanhar a despedida da temporada antes da virada do ano!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'latino-2027-palermo-brasil-duas-vagas',
    data: '2026-12-17',
    titulo: 'Latino 2027 será em Palermo no dia 6 de março e o Brasil terá duas vagas',
    texto:
      'Anota aí, turfista: a OSAF confirmou o Hipódromo de Palermo, em Buenos Aires, como sede do Gran Premio Latinoamericano (G1) de 2027! A prova será no sábado, 6 de março, nos 2.100 metros de areia, para cavalos de 3 anos e mais idade, com bolsa de US$ 300 mil e campo máximo de 16 animais. O Brasil terá duas vagas e indica seus representantes até 31 de janeiro — Palermo recebe o Latino pela terceira vez, justamente no ano em que completa 150 anos!',
    fonte: 'Raia Leve',
  },
  {
    id: 'haras-sweet-carol-oferta-total-plantel-janeiro-apps',
    data: '2026-12-17',
    titulo: 'Haras Sweet Carol fará oferta total do plantel em 13 e 14 de janeiro com a APPS',
    texto:
      'Um leilão para entrar para a história! Nos dias 13 e 14 de janeiro de 2027, a partir das 20h, o Haras Sweet Carol fará a oferta total do seu plantel, com organização da APPS: animais em treinamento, potros das gerações 2025 e 2026 e reprodutoras. É o criatório que revelou craques de Grupo 1 como Persano, Oderich, Jorel, Night Of Rose e London Moon — o catálogo sai nos próximos dias e a transmissão será ao vivo pela TV Turfe Rio, TV Jockey São Paulo e internet!',
    fonte: 'Raia Leve',
  },
  {
    id: 'retrospectiva-classica-2026-podapostar-gavea',
    data: '2026-12-17',
    titulo: 'Retrospectiva Clássica 2026: podApostar revisita os 15 Grupos 1 da Gávea',
    texto:
      'Hora de rever um ano inesquecível! A 42ª edição do podApostar, o podcast do Jockey Club Brasileiro, foi ao ar nesta quarta-feira (16/12) com Juliana Dias e Victoria Mot recebendo André Cunha e André Rodrigues para a Retrospectiva Clássica, com todas as 15 provas de Grupo 1 disputadas na Gávea em 2026. O ponto alto foi o 94º Grande Prêmio Brasil, vencido por Zucca Baby, do Haras Doce Vale — e o programa ainda presta uma bonita homenagem ao saudoso Leandro Henrique!',
    fonte: 'Jockey Club Brasileiro',
  },
];
