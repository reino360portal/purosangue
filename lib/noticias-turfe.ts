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
  {
    id: 'stay-tune-vence-pellegrini-joquei-brasileiro',
    data: '2026-12-13',
    titulo: 'Stay Tune vence o Pellegrini com jóquei brasileiro e Camadigato chega em terceiro',
    texto:
      'O Brasil brilhou na maior prova da Argentina! Stay Tune, de 3 anos, venceu neste sábado (12/12) o Gran Premio Carlos Pellegrini (G1), nos 2.400 metros de grama de San Isidro, em 2min22s84, conduzido pelo jóquei brasileiro Francisco Leandro Fernandes Gonçalves, natural de Sobral (CE). The Gladiator\'s Hat foi o segundo, e o brasileiro Camadigato, do Haras Legacy e montado por Acedenir Gulart, garantiu um honroso terceiro lugar. A vitória ainda valeu vaga direta na Breeders\' Cup Turf (G1) de 2027, nos Estados Unidos!',
    fonte: 'Raia Leve',
  },
  {
    id: 'royal-straight-vence-san-isidro-rdi',
    data: '2026-12-13',
    titulo: 'Brasileiro Royal Straight, do Stud RDI, vence em San Isidro na festa do Pellegrini',
    texto:
      'Teve vitória brasileira abrindo a festa em San Isidro! Royal Straight, criação do Haras Rio Dois Irmãos e defensor do Stud RDI, venceu neste sábado (12/12) o Prêmio Jockey Club do Rio Grande do Sul, para potros de 3 anos ainda perdedores, nos 1.600 metros de grama, em 1min36s01. Conduzido por Adrián Giannetti e treinado por Carlos Daniel Etchechoury, ele confirmou o favoritismo e deixou a condição de perdedor justamente na prova que homenageava o turfe gaúcho.',
    fonte: 'Raia Leve',
  },
  {
    id: 'xangai-stone-vence-giobbi-cidade-jardim',
    data: '2026-12-13',
    titulo: 'Xangai Stone se impõe no Handicap Francisco Giobbi em Cidade Jardim',
    texto:
      'A favorita não deu chance para ninguém em São Paulo! Xangai Stone, criação e propriedade da Coudelaria Baptista, venceu neste sábado (12/12) o Handicap Especial Francisco Giobbi, nos 1.600 metros — prova transferida da grama para a areia — em 1min36s32, com direção de Altair Domingos e preparo de Márcio Ferreira Gusso. Primeira Classe, montada por Jeane Alves, formou a dupla em sua primeira atuação na areia, e Inside Out completou a trifeta.',
    fonte: 'Raia Leve',
  },
  {
    id: 'porto-alegre-dia-profissionais-turfe-21-novembro',
    data: '2026-12-13',
    titulo: 'Porto Alegre cria o Dia dos Profissionais do Turfe, em 21 de novembro',
    texto:
      'Reconhecimento merecido para quem faz o turfe acontecer! Porto Alegre incluiu no seu calendário oficial o Dia dos Profissionais do Turfe, celebrado em 21 de novembro — data da fundação do Jockey Club do Rio Grande do Sul, em 1907. A homenagem, criada pela Lei Municipal nº 14.570, alcança jóqueis, treinadores, cavalariços, veterinários, ferradores e toda a equipe do Hipódromo do Cristal. Na pista, a celebração continua com o Clássico Profissionais do Turfe, marcado para 17 de dezembro no Cristal.',
    fonte: 'Raia Leve',
  },
];
