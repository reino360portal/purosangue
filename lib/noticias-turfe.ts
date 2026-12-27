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
  {
    id: 'jcb-encerra-2026-tres-reunioes-25-pareos-gavea',
    data: '2026-12-25',
    titulo: 'JCB encerra 2026 com três reuniões e 25 páreos na Gávea',
    texto:
      'Enquanto os hipódromos coirmãos descansam depois do Natal, a Gávea acelera até o fim do ano! O Jockey Club Brasileiro formou três programas — domingo (27), segunda (28) e terça (29), somando 25 páreos — com o domingo todo na grama, a partir das 15h35. E a briga da estatística segue quente: Henderson Fernandes lidera com 67 vitórias, Wilkley Xavier vem logo atrás com 62 e João Victor aparece em terceiro, com 43 — na Gávea, o turfe não para!',
    fonte: 'Raia Leve',
  },
  {
    id: 'veil-vence-ponta-a-ponta-estreia-gulfstream-park',
    data: '2026-12-25',
    titulo: 'Veil vence de ponta a ponta na estreia em Gulfstream Park, nos Estados Unidos',
    texto:
      'Égua brasileira brilhando lá fora! Veil, criação de Marcio Cezar Stanicki e campeã dos GPs Henrique Possolo, na Gávea, e OSAF, em Cidade Jardim, ambos de G1, estreou com vitória no turfe americano nesta quinta-feira (24), em Gulfstream Park. Favorita, a filha de Can The Man na Vestida de Noiva dominou os 1.700 metros na grama desde a largada, com John Velazquez no comando e preparo de H. Graham Motion, cravando 1min40s17 para a parceria Team Valor International e Cayton Park Stud!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'canal-tv-jockey-jcsp-volta-youtube',
    data: '2026-12-25',
    titulo: 'Canal da TV Jockey, do Jockey Club de São Paulo, está de volta ao YouTube',
    texto:
      'Boa notícia para quem acompanha Cidade Jardim de casa! O canal oficial da TV Jockey, do Jockey Club de São Paulo, voltou ao ar no YouTube depois que a plataforma, numa segunda análise, concluiu que o canal não viola os Termos de Serviço. O canal, com cerca de 10 mil inscritos, havia sido desativado na segunda-feira (21) por suposto spam — agora os turfistas reencontram os vídeos dos páreos e as transmissões normalmente!',
    fonte: 'Raia Leve',
  },
  {
    id: 'politica-afasta-maiores-proprietarios-derby-club-sobralense',
    data: '2026-12-25',
    titulo: 'Política afasta os maiores proprietários e ameaça o turfe do Derby Club Sobralense, no Ceará',
    texto:
      'Sinal de alerta no sertão cearense! Com 134 anos de história, o Derby Club Sobralense está ficando praticamente sem cavalos: em protesto contra o grupo que comanda a instituição há décadas, os maiores studs locais estão retirando seus animais — o Stud Rancho Flash e o Stud Parente Sobral embarcam para Recife e o Rio de Janeiro, e o Stud Sampaio desistiu de retornar. Sem plantel, a programação regular e até a escola de jóqueis correm risco, e treinadores e jóqueis da casa vivem dias de incerteza!',
    fonte: 'Raia Leve',
  },
];
