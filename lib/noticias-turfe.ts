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
  {
    id: 'pellegrini-hoje-1930-san-isidro',
    data: '2026-12-12',
    titulo: 'É hoje! Pellegrini larga às 19h30 em San Isidro com três brasileiros na raia',
    texto:
      'Chegou o grande dia do turfe sul-americano! O Gran Premio Carlos Pellegrini (G1) reúne hoje, às 19h30, 21 puros-sangues nos 2.400 metros de grama de San Isidro, com bolsa de US$ 360 mil. O Brasil torce por três nascidos aqui: Olympic Olympic, do Haras Regina, Camadigato e Phanton — todos tentando repetir o feito de Obataye, vencedor em 2025. Entre os favoritos da casa estão Honest Boy, ganhador da Copa de Oro, e a égua Charm, única fêmea do campo, que tenta quebrar uma escrita de 33 anos sem vitória das éguas. Imperdível!',
    fonte: 'Raia Leve',
  },
  {
    id: 'giobbi-cidade-jardim-hoje',
    data: '2026-12-12',
    titulo: 'Hoje em Cidade Jardim: éguas disputam o Handicap Francisco Giobbi',
    texto:
      'Sábado também é dia de turfe em São Paulo! Cidade Jardim realiza hoje uma reunião de oito páreos, das 13h55 às 17h26, e a prova central é o Handicap Especial Francisco Giobbi, nos 1.600 metros de grama, exclusivo para éguas de 3 anos e mais idade. Oito competidoras formam um campo equilibrado, com destaque para Primeira Classe, conduzida por Jeane Alves e defensora do Stud Boa Orlândia. Vale acompanhar!',
    fonte: 'Raia Leve',
  },
  {
    id: 'joao-moreira-hong-kong-quatro-g1',
    data: '2026-12-12',
    titulo: 'João Moreira terá quatro montarias de Grupo 1 neste domingo em Hong Kong',
    texto:
      'O "Magic Man" brasileiro vai brilhar do outro lado do mundo! Neste domingo (13/12), João Moreira monta nas quatro provas de Grupo 1 do Internacional de Hong Kong, em Sha Tin: Winning Wing no Vase (2.400m), Red Mon Reve no Sprint (1.200m), Galaxy Patch no Mile (1.600m) e Durezza na Cup (2.000m). Quem quiser acompanhar ao vivo precisa madrugar: com Hong Kong 11 horas à frente de Brasília, o Mile, por exemplo, larga às 5h da manhã de domingo por aqui.',
    fonte: 'Raia Leve',
  },
  {
    id: 'calendario-2027-gavea-cristal',
    data: '2026-12-12',
    titulo: 'Calendário 2027 já tem datas: Gávea abre dia 3 e Cristal recebe o Turfe Gaúcho',
    texto:
      'O ano novo do turfe já está desenhado! A temporada 2027 começa no domingo, 3 de janeiro, na Gávea, com dois Grandes Prêmios de Grupo 3 na milha: o Roger Guedon, para potrancas, e o José Buarque de Macedo, para potros. De 15 a 17 de janeiro, o Hipódromo do Cristal, em Porto Alegre, recebe o Turfe Gaúcho, com a final do 58º GP Turfe Gaúcho no domingo (17) — prova de 700 metros para produtos de 2 anos inéditos, com o Haras Legacy como homenageado desta edição. Anote aí!',
    fonte: 'Raia Leve',
  },
];
