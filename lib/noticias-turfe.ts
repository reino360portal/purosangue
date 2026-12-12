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
  {
    id: 'maximal-recorde-cristal-2026',
    data: '2026-12-11',
    titulo: 'Maximal volta voando e quebra o recorde dos 1.600 metros no Cristal',
    texto:
      'Que retorno espetacular! Fora das pistas desde julho, o alazão Maximal, de 7 anos, reapareceu nesta quinta-feira (10/12) no Hipódromo do Cristal e venceu o Clássico Tribunal de Justiça do Estado cravando 1min40s nos 1.600 metros — três décimos abaixo do recorde anterior da distância em Porto Alegre. Com Claudinei Farias no comando e preparo de Rogério Arias, o defensor do Stud Rancho Flash ainda derrubou a invencibilidade do favorito Motocycliste, que ficou em segundo. Turfe gaúcho em festa!',
    fonte: 'Raia Leve',
  },
  {
    id: 'leilao-apps-microphone-52500',
    data: '2026-12-11',
    titulo: 'Potranca filha de Microphone é o maior preço do leilão da APPS: R$ 52.500',
    texto:
      'O martelo bateu forte na noite de quarta-feira (09/12) no Leilão Virtual de Reprodução & Treinamento da APPS! O maior preço foi o lote 24, uma potranca castanha filha de Microphone com menos de dois meses de vida, arrematada por R$ 52.500 pelo Haras São Pedro do Alto. No total, o leilão movimentou R$ 736.500, com 44 dos 60 lotes vendidos — sinal de mercado aquecido para quem cria e investe em cavalos de corrida!',
    fonte: 'Raia Leve',
  },
  {
    id: 'linneo-horarios-domingo-1312',
    data: '2026-12-11',
    titulo: 'Anote na agenda: GP Linneo larga às 18h10 neste domingo na Gávea',
    texto:
      'O Jockey Club Brasileiro confirmou os horários do festival de fim de ano na Gávea! No domingo (13/12), a reunião começa às 15h20 e o momento mais esperado, o GP Linneo de Paula Machado (G1), é o 6º páreo, com largada às 18h10. Na segunda (14/12) e na terça (15/12), os nove páreos de cada dia começam às 18h. Programe-se para não perder nenhum metro dessa festa do turfe!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'linneo-campo-seleto-favoritos',
    data: '2026-12-11',
    titulo: 'Estados Unidos e Talento do Iguassu puxam o campo de craques do Linneo',
    texto:
      'O campo do GP Linneo de Paula Machado (G1) deste domingo está de encher os olhos! Estados Unidos, do Stud Quintella, chega credenciado por uma exibição impressionante no GP Sandpit (G3), enquanto Talento do Iguassu, do Haras Rio Iguassu, é o único vencedor de Grupo 1 entre os dez inscritos, dono de três vitórias na campanha. Paid In Full, também com três triunfos, completa o trio de favoritos. Quem leva o último G1 do ano?',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'pellegrini-trio-brasileiro-2026',
    data: '2026-12-10',
    titulo: 'Três cavalos nascidos no Brasil desafiam o Pellegrini neste sábado',
    texto:
      'O Brasil vai torcer forte neste sábado (12/12) em San Isidro, na Argentina! Na maior prova do turfe argentino, o Gran Premio Carlos Pellegrini (G1), em 2.400 metros de grama, três nascidos aqui entram na raia entre os 21 inscritos: Olympic Olympic, do Haras Regina, Camadigato e Phanton. A bolsa gira em torno de US$ 320 mil, com quase US$ 160 mil para o vencedor, e a largada está marcada para as 19h30. Em 2025 quem venceu foi o brasileiro Obataye — será que vem o bi para o nosso turfe?',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'meeting-linneo-27-pareos-2026',
    data: '2026-12-10',
    titulo: 'Festival do Linneo terá 27 páreos e 9 provas clássicas na Gávea',
    texto:
      'Prepare o coração: o Meeting de dezembro da Gávea promete um fim de semana gigante! Serão 27 páreos entre domingo (13/12) e terça-feira (15/12), com nove provas do calendário clássico. Além do GP Linneo de Paula Machado (G1), o domingo do Domingo no Jockey – Especial de Natal ainda traz quatro provas de Grupo 2: Almirante Tamandaré, nos 2.400 metros, Oswaldo Aranha, para as éguas nos 2.000 metros, Julio Cápua, na milha, e Cordeiro da Graça, no tiro curto de 1.000 metros. É turfe de alto nível para fechar 2026 em grande estilo!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'cristal-reuniao-2342-hoje',
    data: '2026-12-10',
    titulo: 'Hoje tem turfe no Cristal: reunião 2342 em Porto Alegre',
    texto:
      'Quinta-feira é dia sagrado para quem ama o turfe gaúcho! O Hipódromo do Cristal, em Porto Alegre, realiza hoje (10/12) a sua reunião de número 2342, e o programa Turfe Em Alto Estilo, com Marcos Rizzon ao lado de Carlos Mathias Henz e Rogério Arias, já analisou o retrospecto completo de cada páreo. Boa oportunidade para acompanhar de perto os cavalos do Sul e aquecer para as grandes provas do fim de semana.',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'sobralense-encerramento-2026',
    data: '2026-12-10',
    titulo: 'Derby Club Sobralense encerra a temporada sábado com dois Grandes Prêmios',
    texto:
      'No sertão do Ceará, a paixão pelo cavalo segue viva e forte! O Derby Club Sobralense, fundado em outubro de 1893 e berço de studs históricos como o Sampaio e o Rancho Flash, faz neste sábado (12/12) a sua festa de encerramento da temporada 2026. Serão quatro páreos com 19 animais inscritos, com destaque para os Grandes Prêmios José Maria Sampaio, nos 1.600 metros, e Ricardo Barreto Dias, nos 1.100 metros, além do Clássico Manoel Klier Sá. Tradição que atravessa gerações!',
    fonte: 'Raia Leve',
  },
];
