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
  {
    id: 'out-of-limits-vence-pe-troyanos-gavea',
    data: '2026-12-15',
    titulo: 'Out Of Limits vence a Prova Especial Troyanos e chega à quarta vitória seguida na Gávea',
    texto:
      'Ele está impossível na areia carioca! Out Of Limits, do Stud Snob e criação do Haras Santa Rita da Serra, venceu na noite desta segunda-feira (14/12) a Prova Especial Troyanos, nos 1.900 metros de areia da Gávea, em 1min59s — a quarta vitória consecutiva da sua campanha e a mais expressiva até aqui. Com Carlos Lavor no comando, ele deixou Olympic Príncipe em segundo, Zen Life em terceiro e Taking Cash em quarto. Justo demais: Lavor, jóquei ligado à história do próprio Troyanos, celebrou no dorso de um dos melhores cavalos que já montou!',
    fonte: 'Raia Leve',
  },
  {
    id: 'gavea-hoje-terca-nove-pareos-quadrifeta',
    data: '2026-12-15',
    titulo: 'Hoje tem Gávea: nove páreos a partir das 18h e quadrifeta com R$ 20 mil de garantia',
    texto:
      'A festa do turfe carioca continua nesta terça-feira (15/12)! A Gávea fecha o conjunto de programas da semana com nove páreos, das 18h às 22h, em ritmo de meia em meia hora. O Pick 7 começa no 3º páreo, às 19h, o Betting 4 Ex abre no 6º, às 20h30, e o páreo de encerramento, às 22h, tem quadrifeta com garantia de R$ 20 mil. É a última noturna carioca da semana — programe-se e acompanhe ao vivo!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'like-it-hot-vence-oswaldo-aranha-g2',
    data: '2026-12-15',
    titulo: 'Like It Hot bate a favorita e vence o GP Oswaldo Aranha na Gávea',
    texto:
      'As éguas deram show no festival do Linneo! Like It Hot, de 4 anos, criação e propriedade do Haras Estrela Nova, venceu neste domingo (13/12) o GP Oswaldo Aranha (G2), nos 2.000 metros de grama pesada da Gávea, por um pescoço, em 2min03s00, com direção de João Victor e preparo de Luiz Esteves. Foi a quarta vitória em 16 corridas — e a primeira clássica — da filha de Arrocha, que não deu chance para a favorita Oh Promise Me. Estrela Nova em festa!',
    fonte: 'ABCPCC',
  },
  {
    id: 'francisco-leandro-dobradinha-copa-de-plata-pellegrini',
    data: '2026-12-15',
    titulo: 'Dobradinha de Grupo 1: Francisco Leandro também venceu a Copa de Plata em San Isidro',
    texto:
      'O sábado argentino foi ainda mais brasileiro do que parecia! Além de vencer o Gran Premio Carlos Pellegrini (G1) com Stay Tune, o jóquei cearense Francisco Leandro Fernandes Gonçalves levantou outro Grupo 1 no mesmo festival de San Isidro: a Copa de Plata (G1), nos 2.000 metros de grama, no dorso de Se Va Colando, do Stud Jet Set, treinada por Juan Suarez. Dois troféus de Grupo 1 no mesmo dia, em campos com mais de 20 concorrentes — o Leandrinho foi, disparado, o personagem do Pellegrini 2026!',
    fonte: 'Raia Leve / ABCPCC',
  },
];
