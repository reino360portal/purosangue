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
  {
    id: 'gavea-29-dezembro-cardoso-xavier-dobradinhas-encerramento-2026',
    data: '2026-12-30',
    titulo: 'Gávea fecha 2026 com dobradinhas de W.S. Cardoso e W. Xavier na reunião de terça-feira',
    texto:
      'O ano turfístico carioca se despediu em grande estilo! Na reunião desta terça-feira (29), com oito páreos na Gávea, W.S. Cardoso e W. Xavier venceram duas provas cada um: Cardoso abriu o programa com o favorito Luck Again, nos 1.400 metros de grama em 1min23s68, e fechou a noite com Maluma, por pescoço, nos 1.000 metros em 56s81. Xavier brilhou com Nikoon, nos 1.200 metros de areia em 1min14s39, e passeou com Bitte Bitte, que disparou cinco corpos e meio nos 1.000 metros de grama, em 55s56. A reunião movimentou R$ 611.162,66 em apostas!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'luan-machado-vence-holiday-cheer-stakes-turfway-park-abcpcc',
    data: '2026-12-30',
    titulo: 'Luan Machado vence stakes de US$ 250 mil nos EUA e lidera o balanço dos brasileiros no exterior',
    texto:
      'Dezembro foi dourado para os jóqueis brasileiros lá fora, no balanço da ABCPCC! O maior brilho foi de Luan Machado, que no dia 12 conduziu Outfielder à vitória no Holiday Cheer Stakes, em Turfway Park, prova de US$ 250 mil: atropelada forte na reta, um corpo e três quartos de vantagem e 1min09s18 no cronômetro. Em 2026, Luan e o irmão Dylan somaram mais de 1.000 montarias, mais de 140 vitórias e mais de US$ 8,53 milhões em prêmios nos Estados Unidos — talento brasileiro exportado com selo de qualidade!',
    fonte: 'ABCPCC',
  },
  {
    id: 'jcsp-assembleia-geral-extraordinaria-28-dezembro-ratifica-eleicao',
    data: '2026-12-30',
    titulo: 'Jockey Club de São Paulo ratifica eleição em Assembleia Geral Extraordinária com 63 votos unânimes',
    texto:
      'Segunda-feira (28) de decisão importante em Cidade Jardim! Na Assembleia Geral Extraordinária do Jockey Club de São Paulo, os associados ratificaram, com 63 votos favoráveis e nenhum contrário em cada item, a anulação da Assembleia Eleitoral de 2 de dezembro de 2025 e a convocação, a realização e o resultado da eleição de 10 de fevereiro de 2026, com a posse do dia seguinte. Também foram ratificados os atos do Conselho de Administração desde 15 de dezembro de 2025, com autorização para registrar a ata e averbar os atos — página virada e gestão confirmada!',
    fonte: 'Raia Leve',
  },
  {
    id: 'gp-turfe-gaucho-15-16-17-janeiro-2027-cristal-700-metros',
    data: '2026-12-30',
    titulo: 'GP Turfe Gaúcho abre 2027 no Cristal: apresentação dia 15, eliminatórias dia 16 e final dia 17 de janeiro',
    texto:
      'Anote na agenda, turfista: um dos primeiros grandes eventos de 2027 já tem data! O GP Turfe Gaúcho, no Hipódromo do Cristal, em Porto Alegre, terá apresentação dos animais e jantar para os interessados nos arremates no dia 15 de janeiro, eliminatórias no dia 16 e a grande final no dia 17, nos eletrizantes 700 metros em linha reta. Foram compradas 30 cotas por pelo menos 25 criadores e proprietários, e o Haras Rio Iguassu chega como tricampeão da prova, título mais recente com Twist do Iguassu!',
    fonte: 'Raia Leve',
  },
];
