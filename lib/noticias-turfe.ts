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
  {
    id: 'henderson-fernandes-tres-vitorias-noturna-gavea-28-dezembro',
    data: '2026-12-29',
    titulo: 'Henderson Fernandes brilha na noturna da Gávea e vence três páreos na segunda-feira',
    texto:
      'Noite de gala para o líder da estatística carioca! Henderson Fernandes venceu três dos nove páreos da reunião noturna desta segunda-feira (28) na Gávea: abriu a série com Ozark, nos 1.000 metros de grama, em 56s30; seguiu com o favorito Quarterback Boy, nos 1.300 metros de areia, em 1min19s99; e fechou a trinca com Pura Energia, que passeou por quatro corpos nos 1.400 metros, em 1min22s95. O treinador Ad. Menegolo também fez dobradinha na noite, com Ozark e com Zulu Dance, do Haras Doce Vale, vencedora do segundo páreo!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'vip-na-balada-vendida-estados-unidos-haras-valentin',
    data: '2026-12-29',
    titulo: 'Vip Na Balada, craque do Haras Valentin, é vendida e vai correr nos Estados Unidos',
    texto:
      'Mais um talento da criação brasileira de malas prontas para o exterior! Vip Na Balada, uma das melhores potrancas da geração 2023, foi adquirida por proprietários norte-americanos junto ao Haras Valentin e seguirá campanha nos Estados Unidos, em negociação intermediada pela Lopes Bloodstock. A filha de Drosselmeyer, criação do Haras Figueira do Lago, venceu cinco das sete corridas que disputou — quatro em provas de Grupo —, com destaque para o GP Barão de Piracicaba (G1), a primeira prova da quádrupla coroa paulista de potrancas. É a décima ganhadora de prova da quádrupla coroa de São Paulo vendida para o exterior nos últimos dez anos!',
    fonte: 'Raia Leve',
  },
  {
    id: 'vagner-leal-91-vitorias-divide-lideranca-maronas-uruguai',
    data: '2026-12-29',
    titulo: 'Gaúcho Vagner Leal fecha 2026 com 91 vitórias e divide a liderança da estatística de Maroñas',
    texto:
      'Tem brasileiro no topo do turfe uruguaio! O jóquei Vagner Leal, natural de Pelotas (RS), somou 91 vitórias em 2026 e dividiu a liderança da estatística do Hipódromo de Maroñas com o uruguaio Pablo Rodríguez, que só alcançou o empate no último páreo do domingo (27), vencendo de ponta a ponta com Leopardo VIP. Leal tem currículo de respeito: venceu o GP Brasil (G1) de 2007 com L’Amico Steve e o GP Latinoamericano (G1) de 2021 com Aero Trem, justamente em Maroñas, onde está radicado desde 2018!',
    fonte: 'Raia Leve',
  },
  {
    id: 'campos-gps-roger-guedon-jose-buarque-macedo-gavea-3-janeiro',
    data: '2026-12-29',
    titulo: 'JCB divulga os campos dos GPs Roger Guedon e José Buarque de Macedo, dia 3 de janeiro na Gávea',
    texto:
      'A temporada 2027 já tem os seus primeiros protagonistas! O Jockey Club Brasileiro divulgou os campos das duas provas de Grupo 3 que abrem o ano na Gávea, no domingo, 3 de janeiro, ambas em 1.600 metros na grama e preparatórias para as Tríplices Coroas. No GP Roger Guedon, nove potrancas foram inscritas, entre elas Umami, Seductora, Now Go e Joy Forever. No GP José Buarque de Macedo, cinco produtos medem forças, com destaque para Persano, líder da geração e já vencedor de Grupo 1. O domingo ainda divide a programação com a segunda-feira (4), totalizando 16 páreos no primeiro fim de semana do ano!',
    fonte: 'Raia Leve',
  },
  {
    id: 'amor-profundo-invicto-grama-terceira-vitoria-gavea-27-dezembro',
    data: '2026-12-28',
    titulo: 'Amor Profundo segue invicto na grama e emenda a terceira vitória seguida na Gávea',
    texto:
      'Que fase espetacular! Amor Profundo, do Stud JIFE, venceu neste domingo (27) a melhor prova do dia na Gávea, um Handicap em 1.000 metros na grama leve, e manteve a invencibilidade no gramado: já são quatro apresentações na grama e quatro vitórias. O alazão de 4 anos, filho de Tiger Heart, criação do Stud Eterno Amor, brigou pela ponta desde a largada, embalou por fora nos metros finais com Antônio Queiroz e bateu Outdistance por diferença mínima, em 55s88 — terceira vitória consecutiva, a sexta da campanha, com o treinador Lucas Dantas Reis, líder da estatística!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'urgent-matter-vence-abre-domingo-grama-gavea',
    data: '2026-12-28',
    titulo: 'Urgent Matter abre o domingo de grama na Gávea com vitória no Prêmio Ombudsman',
    texto:
      'A festa de domingo (27) na Gávea começou em alto nível! Urgent Matter, potranca de 3 anos do Stud Red Rafa — criação e propriedade da mesma farda —, levou o Prêmio Ombudsman, nos 1.000 metros de grama, com direção de J. Aparecido e preparo de Luiz Esteves. A filha de Can The Man cruzou o disco em 56s40, com um corpo e um quarto de vantagem sobre Nix Et Lux, abrindo uma tarde de oito páreos todos na grama carioca!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'joao-victor-dobradinha-vitality-olympic-qualify-gavea-27-dezembro',
    data: '2026-12-28',
    titulo: 'João Victor faz dobradinha na Gávea com Vitality e Olympic Qualify; Luiz Esteves vence três',
    texto:
      'Domingo de brilho para João Victor na Gávea! O jóquei venceu duas provas neste domingo (27): passeou com Vitality, que ganhou por quatro corpos nos 1.500 metros em 1min29s16, e depois sofreu e vibrou com Olympic Qualify, vencedora por pescoço nos mesmos 1.500 metros, em 1min29s46. Os dois ganhadores, mais Urgent Matter, saíram da cocheira de Luiz Esteves, treinador com três vitórias na reunião — tarde completa para a dupla!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'calendario-classico-2027-gavea-janeiro-triplice-coroa-latinoamericano',
    data: '2026-12-28',
    titulo: 'Calendário Clássico 2027 da Gávea: janeiro abre com Tríplice Coroa e seletiva para o Latinoamericano',
    texto:
      'Prepare a agenda, turfista, porque 2027 já começa pegando fogo na Gávea! No dia 3 de janeiro acontecem os GPs Roger Guedon e José Buarque de Macedo (G3), nos 1.600 metros de grama; no dia 24, o GP Prefeitura da Cidade do Rio de Janeiro (G3), em 1.900 metros na areia, vale vaga para o GP Latinoamericano, em Palermo, Buenos Aires, no dia 6 de março. E no dia 31 de janeiro, a emoção máxima: GP Estado do Rio de Janeiro e GP Henrique Possolo, ambos de Grupo 1, abrindo as Tríplices Coroas de produtos e potrancas!',
    fonte: 'Jockey Club Brasileiro',
  },
];
