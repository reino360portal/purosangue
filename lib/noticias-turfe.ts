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
  {
    id: 'gp-turfe-gaucho-janeiro-2027-cristal-apresentacao-eliminatorias-final',
    data: '2026-12-26',
    titulo: 'GP Turfe Gaúcho abre 2027 no Cristal: apresentação dia 15, eliminatórias dia 16 e final dia 17 de janeiro',
    texto:
      'O ano novo já começa em ritmo de cancha reta! Um dos primeiros grandes eventos de 2027 será o GP Turfe Gaúcho, no Hipódromo do Cristal: apresentação dos animais no dia 15 de janeiro, eliminatórias no dia 16 e a grande final no dia 17, nos eletrizantes 700 metros em linha reta. Foram compradas 30 cotas, por pelo menos 25 criadores e proprietários, e o Haras Rio Iguassu chega como tricampeão da prova, título conquistado com Twist do Iguassu — promessa de um encontro inesquecível entre a cancha reta e um dos hipódromos mais tradicionais do país!',
    fonte: 'Raia Leve',
  },
  {
    id: 'haras-alves-teixeira-decimo-leilao-6-marco-2027',
    data: '2026-12-26',
    titulo: 'Haras Alves Teixeira convida para o seu 10º Leilão, dia 6 de março, em Santo Augusto (RS)',
    texto:
      'Anote na agenda, turfista! O Haras Alves Teixeira, criador de Eletrizante Dollar — ganhador do GP Major Suckow (G1) e recordista dos 1.000 metros na Gávea — realiza seu 10º Leilão no dia 6 de março de 2027, sábado, às 12h, no próprio haras, em Santo Augusto (RS). Serão 33 produtos da geração 2025, 19 fêmeas e 14 machos, com pré-lance aberto em 27 de fevereiro e organização da Agência TBS!',
    fonte: 'Raia Leve',
  },
  {
    id: 'stud-hulk-leilao-oferta-total-plantel-31-marco',
    data: '2026-12-26',
    titulo: 'Stud Hulk anuncia leilão com oferta total do plantel para 31 de março',
    texto:
      'Oferta rara no mercado! O Stud Hulk marcou para 31 de março, quarta-feira, às 20h, o leilão com oferta total do seu plantel, apresentando reprodutoras e as gerações 2025 e 2026. É a chance de adquirir genética de uma das fardas mais conhecidas do turfe nacional, com transmissão pela TV Turfe (Rio) e pela internet para turfistas de todo o Brasil!',
    fonte: 'Raia Leve',
  },
  {
    id: 'haras-niju-sexto-leilao-anual-17-abril-2027-bage',
    data: '2026-12-26',
    titulo: 'Haras Nijú marca o seu 6º Leilão Anual para 17 de abril de 2027, em Bagé (RS)',
    texto:
      'Bagé já se prepara para mais uma grande festa do turfe! O Haras Nijú convida criadores, proprietários e amigos para o seu 6º Leilão Anual, no dia 17 de abril de 2027, sábado, às 12h, no próprio haras, em Bagé (RS). Tradição, boa criação e aquele clima de encontro entre turfistas que só a fronteira gaúcha sabe fazer!',
    fonte: 'Raia Leve',
  },
];
