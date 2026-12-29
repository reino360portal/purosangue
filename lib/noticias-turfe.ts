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
  {
    id: 'bernardo-pinheiro-hat-trick-jebel-ali-aiglemont-sensatiable-awesome-fleet',
    data: '2026-12-27',
    titulo: 'Bernardo Pinheiro faz hat trick em Jebel Ali com Aiglemont, Sensatiable e Awesome Fleet',
    texto:
      'Tarde de gala do Brasil nos Emirados Árabes! Neste sábado (26), o jóquei brasileiro Bernardo Pinheiro levantou três páreos no hipódromo de Jebel Ali, em Dubai, defendendo a farda do Sheikh Hamdan bin Mohammed: abriu a série com Aiglemont na Al Huzaifa Cup, nos 1.000 metros (59s90), seguiu com a égua Sensatiable nos 1.600 metros (1min40s26) e fechou a trinca com Awesome Fleet, também nos 1.600 (1min38s98). É o turfe brasileiro brilhando no deserto!',
    fonte: 'Raia Leve',
  },
  {
    id: 'havana-cigar-bravefield-vence-handicap-sha-tin-hong-kong',
    data: '2026-12-27',
    titulo: 'Brasileiro Havana Cigar (Bravefield) vence handicap de US$ 400 mil em Sha Tin, Hong Kong',
    texto:
      'Tem brasileiro vencendo do outro lado do mundo! Havana Cigar — ganhador do GP Derby Paulista (G1) de 2025 e que em Hong Kong corre com o nome de Bravefield — conquistou neste sábado (26) a sua primeira vitória no turfe asiático: levou o Erica Handicap, classe 2, nos 2.000 metros de grama de Sha Tin, com dotação de US$ 400 mil. Com a joqueta Hollie Doyle, o filho de Can The Man, criação do Haras Old Friends, atropelou por dentro e bateu o favorito Seraph Gabriel por um corpo, em 2min01s25. O próximo alvo é ainda maior: o Hong Kong Derby de 2027!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'haras-sweet-carol-oferta-total-plantel-93-lotes-janeiro-2027',
    data: '2026-12-27',
    titulo: 'Haras Sweet Carol faz oferta total do plantel com 93 lotes em 13 e 14 de janeiro de 2027',
    texto:
      'Oportunidade rara para quem quer sangue de campeão! O Haras Sweet Carol realiza a oferta total do seu plantel nos dias 13 e 14 de janeiro de 2027, a partir das 20h: serão 93 lotes — reprodutoras, geração 2026, geração 2025 e animais em treinamento — com a genética de craques como London Moon e Chronnos. Organização da APPS, pré-lances a partir de 7 de janeiro, pagamento em 15 parcelas sem juros ou 6% de desconto à vista, com transmissão pela TV Turfe, TV Jockey e internet!',
    fonte: 'Raia Leve',
  },
  {
    id: 'joao-victor-22-montarias-ultima-semana-2026-gavea',
    data: '2026-12-27',
    titulo: 'João Victor é o jóquei mais requisitado da última semana de 2026 na Gávea: 22 montarias',
    texto:
      'Ninguém vai trabalhar mais que ele no fechamento do ano! O pernambucano João Victor, terceiro colocado da estatística da Gávea com 43 vitórias e campeão da temporada 2024/2025, assinou 22 montarias nos 25 páreos da última semana de 2026 — domingo (27), segunda (28) e terça (29) —, o mais requisitado entre todos os pilotos do Rio. Logo atrás vem o vice-líder Wilkley Xavier, com 21 compromissos. A Gávea se despede de 2026 em ritmo forte!',
    fonte: 'Jockey Club Brasileiro',
  },
];
