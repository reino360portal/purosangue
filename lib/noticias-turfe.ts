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
    id: 'leilao-total-haras-sweet-carol-13-14-janeiro-93-lotes',
    data: '2027-01-02',
    titulo: 'Leilão total do Haras Sweet Carol dias 13 e 14 de janeiro: 93 lotes do sangue de London Moon e Persano',
    texto:
      'Quem ama genética campeã já pode preparar o martelo! Nos dias 13 e 14 de janeiro, a partir das 20h, o Haras Sweet Carol — casa de London Moon, vencedor do GP Jockey Club Brasileiro (G1), de Persano e de Night of Rose — colocará todo o plantel à venda em 93 lotes, 61 na primeira noite e 32 na segunda, em leilão organizado pela APPS. Entre as reprodutoras estão ganhadoras clássicas como Happy Bryan, Justice Girl e Lady Rose, além de animais em treinamento e produtos das gerações 2025 e 2026. Os pré-lances abrem em 7 de janeiro, com pagamento em 15 parcelas sem juros ou 6% de desconto à vista e transmissão pela TV Turfe Rio, pela TV Jockey São Paulo e pela internet!',
    fonte: 'Raia Leve',
  },
  {
    id: 'retrospectiva-classica-2026-altair-domingos-280-pontos-joqueis-gavea',
    data: '2027-01-02',
    titulo: 'Retrospectiva Clássica 2026 da Gávea: Altair Domingos lidera os jóqueis com 280 pontos',
    texto:
      'A retrospectiva das provas clássicas de 2026 na Gávea tem um nome no topo entre os jóqueis: Altair Domingos, com 280 pontos somados nas principais carreiras do ano! No caminho dele estão vitórias como o GP Presidente da República, com On The End, o GP Major Suckow, com Eletrizante Dollar, o Derby, com Oderich, e o GP Henrique Possolo, com Veil. Wilkley Xavier ficou em segundo, com 220 pontos, seguido por Valdinei Gil, com 210, e Henderson Fernandes, com 180 — um pódio de craques que fez a festa do turfe carioca em 2026!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'vagner-leal-91-vitorias-lideranca-maronas-2026',
    data: '2027-01-02',
    titulo: 'Gaúcho Vagner Leal fecha 2026 com 91 vitórias e divide a liderança da estatística de Maroñas, no Uruguai',
    texto:
      'Tem brasileiro no topo do turfe uruguaio! O jóquei gaúcho Vagner Leal, natural de Pelotas, encerrou a temporada de 2026 em Maroñas com 91 vitórias, dividindo a liderança da estatística com o uruguaio Pablo Rodríguez, que só alcançou o empate na última carreira do domingo (27), com Leopardo VIP. Atrás deles vieram J. L. Da Silva, com 85, e W. Maciel, com 67. Leal, vencedor do GP Brasil (G1) de 2007 com L’Amico Steve e do Latinoamericano (G1) de 2021 com Aero Trem, está radicado no Uruguai desde 2018 e segue fazendo história!',
    fonte: 'Raia Leve',
  },
  {
    id: 'parana-calendario-2027-estreia-10-janeiro-seletiva-copa-24-janeiro',
    data: '2027-01-02',
    titulo: 'Paraná divulga calendário de 2027: estreia dia 10 de janeiro e seletiva da Copa Precocidade no dia 24',
    texto:
      'O turfe paranaense também já tem agenda para começar 2027 a galope! O Jockey Club do Paraná programou duas reuniões em janeiro: a primeira no domingo (10), com a Prova Especial Newton Slaviero, Rotildo Slaviero e Ricardo Slaviero, em 1.380 metros na grama para produtos de 3 anos e mais. A segunda será no domingo (24), com a Seletiva da Copa Precocidade e Velocidade ABCPCC, em 1.000 metros na grama para produtos de 2 anos, e a Prova Especial Manoel Ribas, em 1.200 metros na areia. É a nova geração começando a mostrar serviço logo no primeiro mês do ano!',
    fonte: 'ABCPCC',
  },
  {
    id: 'preparatorias-gavea-abrem-2027-16-pareos-triplices-coroas',
    data: '2027-01-01',
    titulo: 'Gávea abre 2027 com 16 páreos e as preparatórias das Tríplices Coroas no domingo (3)',
    texto:
      'Feliz Ano Novo, turfista — e o turfe já volta a galope! O primeiro conjunto de programas de 2027 na Gávea terá 16 páreos, oito no domingo (3) e oito na segunda-feira (4), com dois Grupos 3 em 1.600 metros na grama como grandes atrações. Entre os potros, Persano, do Haras Legacy, lidera o campo do GP José Buarque de Macedo, teste para o GP Estado do Rio de Janeiro (G1) de 31 de janeiro. Entre as potrancas, nove nomes disputam o GP Roger Guedon, entre elas Umami, Seductora, Now Go, Abitofgold e Joy Forever, de olho no GP Henrique Possolo (G1), também no dia 31!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'havana-cigar-bravefield-primeira-vitoria-sha-tin-hong-kong',
    data: '2027-01-01',
    titulo: 'Brasileiro Havana Cigar, hoje Bravefield, vence pela primeira vez em Sha Tin, Hong Kong',
    texto:
      'Tem criação brasileira brilhando do outro lado do mundo! Havana Cigar, ganhador do GP Derby Paulista (G1) de 2025 e criação do Haras Old Friends, conquistou no sábado (26) sua primeira vitória em Hong Kong, onde corre como Bravefield: venceu o Erica Handicap, em Sha Tin, nos 2.000 metros de grama em 2min01s25, com um corpo de vantagem, conduzido por Hollie Doyle. Foi a quinta apresentação do filho de Can The Man no turfe asiático, e agora a mira do treinador Danny Shum é a Classic Cup, em 1.800 metros, antes do Derby local!',
    fonte: 'Raia Leve',
  },
  {
    id: 'haras-belmont-leilao-sem-reservas-11-fevereiro-geracoes-2025-2026',
    data: '2027-01-01',
    titulo: 'Haras Belmont fará grande leilão sem reservas em 11 de fevereiro, com gerações 2025 e 2026 e todas as reprodutoras',
    texto:
      'Anote essa data, criador e proprietário! O Haras Belmont, de 82 anos de tradição e dono de 10 vitórias de Grupo 1 nos últimos 30 meses, colocará todo o seu plantel à venda, sem reservas, no dia 11 de fevereiro, às 20h, com transmissão pela TV e internet. Serão apresentados todos os produtos das gerações 2025 e 2026 e todas as reprodutoras, inclusive ganhadoras e mães de ganhadoras de Grupo 1 — e até a lendária Rainha Pioneira, maior ganhadora clássica do Uruguai. O pré-lance abre em 3 de fevereiro, a live da TBS será no dia 7 e o catálogo circula já no início de janeiro!',
    fonte: 'Raia Leve',
  },
  {
    id: 'jorge-ricardo-gp-ramirez-6-janeiro-maronas-maior-caravana-brasileira',
    data: '2027-01-01',
    titulo: 'Jorge Ricardo monta no festival do GP Ramírez, dia 6 de janeiro em Maroñas, com a maior caravana brasileira',
    texto:
      'O turfe brasileiro vai invadir o Uruguai na próxima semana! O campeão Jorge Ricardo, ao lado de Altair Domingos, abrilhanta o festival do Grande Prêmio Ramírez, marcado para 6 de janeiro no Hipódromo de Maroñas, em Montevidéu. Segundo os bastidores da Gávea, a caravana brasileira deste ano deve ser a maior de todos os tempos, com muitos animais brasileiros anotados nas melhores provas do festival. É o Esporte dos Reis abrindo 2027 em grande estilo, dentro e fora do Brasil!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'pick-7-ultimo-2026-turfista-curitiba-66-mil-gavea',
    data: '2026-12-31',
    titulo: 'Último Pick 7 de 2026 paga R$ 66.621,75 a turfista de Curitiba que apostou R$ 1.080 na Gávea',
    texto:
      'Vai ter Ano Novo com bolso cheio em Curitiba! Um turfista que apostou R$ 1.080 na Agência Derby Club, na capital paranaense, acertou sozinho o Pick 7 da reunião de terça-feira (29) na Gávea e faturou R$ 66.621,75. A combinação vencedora passou por True Religion, Queen Bold, Nikoon — beneficiado pela desclassificação de Topázio —, Mark Rohtko, a favoritaça Bitte Bitte, Apsara e Maluma, que atropelou nos metros finais para fechar o ano do Jockey Club Brasileiro em festa!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'henderson-fernandes-lider-estatistica-gavea-71-pontos-fecha-2026',
    data: '2026-12-31',
    titulo: 'Henderson Fernandes vira o ano líder da Gávea com 71 pontos; Cardoso também vence quatro na última semana',
    texto:
      'A estatística carioca tem dono na virada do ano! Nos 25 páreos disputados entre domingo (27) e terça-feira (29), Henderson Fernandes venceu quatro provas — Olympic Peñarol, Ozark, Quarterback Boy e Pura Energia —, somou 71 pontos e manteve a liderança que segura desde o início do ano hípico, em julho, mesmo montando só em dois dos três dias. Wesley da Silva Cardoso também brilhou com quatro vitórias na semana e chegou a 42 pontos, em quinto, enquanto Wilkley Xavier, com 65, segue na vice-liderança e João Victor, com 46, é o terceiro!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'bernardo-pinheiro-hat-trick-jebel-ali-dubai-lider-emirados',
    data: '2026-12-31',
    titulo: 'Bernardo Pinheiro faz hat-trick em Jebel Ali, em Dubai, e chega a 18 vitórias na liderança dos Emirados',
    texto:
      'Show brasileiro em Dubai! No dia 26 de dezembro, no Hipódromo de Jebel Ali, Bernardo Pinheiro venceu três páreos na mesma reunião, todos em parceria com o treinador Salem bin Ghadayer: abriu com Aiglemont, nos 1.000 metros de areia em 59s90, seguiu com Sensatiable, na milha em 1min40s26, e fechou com Awesome Fleet, também na milha, em 1min38s98. Com o hat-trick e mais dois terceiros lugares na jornada, o brasileiro chegou a 18 êxitos e consolidou a liderança da estatística de jóqueis da temporada nos Emirados!',
    fonte: 'ABCPCC',
  },
  {
    id: 'tbs-renova-patrocinio-copa-precocidade-velocidade-abcpcc-2027',
    data: '2026-12-31',
    titulo: 'TBS International renova patrocínio da Copa Precocidade e Velocidade ABCPCC para 2027',
    texto:
      'Parceria forte confirmada para a nova temporada! A TBS International renovou o patrocínio à Copa Precocidade e Velocidade ABCPCC em 2027, prova apontada como a de maior dotação para produtos de 2 anos em toda a América do Sul. Parceira do projeto desde os primeiros movimentos, a agência — fundada em 1984 e referência em leilões de Puro-Sangue Inglês no Brasil e no exterior — segue ao lado da prova que revela os velocistas mais precoces da geração!',
    fonte: 'ABCPCC',
  },
];
