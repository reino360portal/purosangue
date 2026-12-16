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
  {
    id: 'talento-do-iguassu-vence-linneo-g1-gavea',
    data: '2026-12-14',
    titulo: 'Talento do Iguassu atropela e vence o GP Linneo de Paula Machado na Gávea',
    texto:
      'Que exibição de gala para fechar o ano clássico! Vindo das últimas posições, Talento do Iguassu, do Haras Rio Iguassu, decolou por fora na reta e venceu neste domingo (13/12) o GP Linneo de Paula Machado (G1), nos 2.000 metros de grama pesada da Gávea, em 1min59s96, com Wilkley Xavier no comando. Upson ficou em segundo, a 3 corpos e 3/4, e Turn do Iguassu completou em terceiro. Foi a quarta vitória em sete corridas do alazão, que já desponta como grande nome do turfe brasileiro para 2027!',
    fonte: 'ABCPCC / Jockey Club Brasileiro',
  },
  {
    id: 'olympic-oman-eletrizante-dollar-g2-gavea',
    data: '2026-12-14',
    titulo: 'Olympic Oman e Eletrizante Dollar vencem os Grandes Prêmios de Grupo 2 da Gávea',
    texto:
      'O festival do Linneo teve outros dois campeões de peso neste domingo (13/12) na Gávea! Nos 2.400 metros do GP Almirante Tamandaré (G2), Olympic Oman, do Stud Sampaio e também com Wilkley Xavier, venceu em 2min27s77, por 1 corpo e 1/4 sobre Oderich. Já no quilômetro do GP Cordeiro da Graça (G2), o velocista Eletrizante Dollar, do Haras Rio Iguassu, voou em 56s17 com Altair Domingos e deixou Nuance de Ouro em segundo, a 2 corpos e 1/4. Domingo de festa completa no turfe carioca!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'hong-kong-cup-zebra-moreira-segundo-vase',
    data: '2026-12-14',
    titulo: 'Zebra em Hong Kong: Massive Sovereign vence a Cup e João Moreira é segundo no Vase',
    texto:
      'Domingo de surpresas em Sha Tin! Na Hong Kong Cup (G1), a principal prova do Internacional de Hong Kong, o azarão Massive Sovereign, com Zac Purton, venceu por cabeça em 2min00s94, enquanto o brasileiro João Moreira terminou em quinto com Durezza. Moreira ainda brilhou no Hong Kong Vase (G1), ficando em segundo com Winning Wing, atrás apenas de Numbers, e viu o craque local Ka Ying Rising completar o tricampeonato do Hong Kong Sprint (G1). No Mile (G1), a vitória foi de Little Paradise.',
    fonte: 'Horse-Races.net / Sports Hochi',
  },
  {
    id: 'gavea-hoje-nove-pareos-troyanos',
    data: '2026-12-14',
    titulo: 'Hoje tem Gávea: nove páreos a partir das 18h, com a Prova Especial Troyanos às 20h',
    texto:
      'A semana turfística continua hoje no Rio! A Gávea realiza nesta segunda-feira (14/12) uma reunião com nove páreos, das 18h às 22h, e o destaque é o 5º páreo, às 20h: a Prova Especial Troyanos, nos 1.900 metros de areia, que homenageia um dos grandes craques da história do turfe brasileiro e reúne nomes como Zen Life, Taking Cash e Olympic Príncipe. A noturna ainda tem a bonificação extra do Pick 7. Programe-se e acompanhe!',
    fonte: 'Jockey Club Brasileiro',
  },
];
