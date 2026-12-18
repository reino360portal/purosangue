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
  {
    id: 'u-said-i-do-vence-melhor-pareo-gavea-terca',
    data: '2026-12-16',
    titulo: 'U Said I Do volta após 8 meses e vence o melhor páreo da terça na Gávea',
    texto:
      'Que volta triunfal! Depois de oito meses longe das pistas, U Said I Do, criação do Haras Doce Vale e defensor do Stud Ad Victoriam, reapareceu nesta terça-feira (15/12) e venceu o terceiro páreo da Gávea, o melhor da reunião, nos 1.500 metros de grama, em 1min29s23. Com direção de Ruberlei Viana e preparo de Oberdan S. Pereira, o filho de Verrazano atropelou forte para superar Orvalho de Hermon, que formou a dupla, e Salto da Glória, o terceiro — e isso carregando 20 quilos a mais no reaparecimento!',
    fonte: 'Raia Leve',
  },
  {
    id: 'internauta-fatura-271-mil-pick-7-gavea',
    data: '2026-12-16',
    titulo: 'Aposta de R$ 63 vira R$ 271 mil: internauta fatura o Pick 7 da Gávea',
    texto:
      'Natal antecipado para um turfista inspirado! Com uma aposta de apenas R$ 63,00 feita pela internet, ele fez 6 pontos no Pick 7 da reunião de segunda-feira (14/12) na Gávea e levou R$ 271.459,40 da Acumulada Especial, que ainda contou com bonificação extra de R$ 149.362,03. Entre as cravas do bilhete vencedor estavam Ville Black Hill, Out Of Limits, Serramezzana e Nascar Race — uma combinação para entrar para a história da temporada carioca!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'quatro-joqueis-dobradinha-segunda-gavea',
    data: '2026-12-16',
    titulo: 'Noite dos dobros na Gávea: quatro jóqueis vencem dois páreos na segunda-feira',
    texto:
      'A noturna de segunda-feira (14/12) na Gávea foi dos jóqueis! Henderson Fernandes, líder da estatística com 65 vitórias, Wilkley Xavier, o segundo colocado com 58, o aprendiz Nathyel Martins e Carlos Lavor, vencedor da Prova Especial Troyanos, ganharam dois páreos cada um na reunião de nove carreiras. A jornada ainda movimentou R$ 848.961,62 em apostas, superando o domingo clássico — prova de que a segunda carioca segue fortíssima!',
    fonte: 'Raia Leve',
  },
  {
    id: 'gavea-abre-2027-dia-3-turfe-gaucho-janeiro',
    data: '2026-12-16',
    titulo: 'Agenda 2027 já tem data: Gávea abre o ano no dia 3 e o Cristal recebe o Turfe Gaúcho',
    texto:
      'Pode anotar na agenda, amante do turfe! A temporada 2027 começa no domingo, 3 de janeiro, na Gávea, com o GP Roger Guedon (G3) para potrancas e o GP José Buarque de Macedo (G3) para potros, ambos nos 1.600 metros de grama. De 15 a 17 de janeiro, o Hipódromo do Cristal, em Porto Alegre, recebe o Turfe Gaúcho, com a final do 58º GP Turfe Gaúcho no domingo (17), em 700 metros, para produtos de 2 anos inéditos — e no dia 24 a Gávea tem o GP Prefeitura da Cidade do Rio de Janeiro (G3), seletiva para o Latinoamericano de março, em Palermo!',
    fonte: 'Raia Leve',
  },
];
