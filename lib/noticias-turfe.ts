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
    id: 'luiz-esteves-lucas-dantas-reis-empate-ranking-treinadores-gavea',
    data: '2026-12-24',
    titulo: 'Empate na ponta: Luiz Esteves e Lucas Dantas Reis dividem a liderança dos treinadores na Gávea',
    texto:
      'Que disputa boa entre gerações no turfe carioca! Com 47 vitórias cada em praticamente seis meses de estatística, o consagrado Luiz Esteves e a revelação Lucas Dantas Reis, filho do tricampeão Leonardo Reis, estão empatados na liderança do ranking de treinadores da Gávea. Esteves leva vantagem no aproveitamento e tem o plantel clássico mais forte, mas Lucas vem colado semana após semana — e, logo atrás, Adélcio Menegolo aparece em terceiro, com 32 triunfos!',
    fonte: 'Raia Leve',
  },
  {
    id: 'chapa-2-vence-eleicao-conselho-jockey-club-pelotas',
    data: '2026-12-24',
    titulo: 'Chapa 2 vence por 51 a 37 a eleição do Conselho Deliberativo do Jockey Club de Pelotas',
    texto:
      'Noite de decisão na Tablada! A Chapa 2, dos proponentes Willibaldo Hellwig e Denis da Silva Lopes, venceu a eleição para o Conselho Deliberativo do Jockey Club de Pelotas, realizada na terça-feira (22), com 51 votos contra 37 da Chapa 1, de Fábio da Silva Borba. Os eleitos — 30 conselheiros efetivos e 10 suplentes — terão mandato de 23 de dezembro de 2026 a 30 de junho de 2028, e caberá ao novo Conselho escolher a presidência e a vice da Diretoria Executiva!',
    fonte: 'Raia Leve',
  },
  {
    id: 'cristal-reajusta-premios-ate-16-por-cento-temporada-2027',
    data: '2026-12-24',
    titulo: 'Cristal reajusta os prêmios em até 16% e valoriza os proprietários para a temporada 2027',
    texto:
      'Presente de Natal para o turfe gaúcho! O Jockey Club do Rio Grande do Sul anunciou que todas as categorias do Hipódromo do Cristal terão aumento de 15% a 16,10% no prêmio ao proprietário do vencedor em 2027, já valendo nas primeiras reuniões do ano. Nas provas clássicas, o valor sobe de R$ 8.800 para R$ 10.200; os páreos de 2 anos passam a pagar R$ 7.600, e os de 4 anos e mais e os claiming chegam a R$ 5.300 — mais atratividade para proprietários, criadores e profissionais!',
    fonte: 'Raia Leve',
  },
  {
    id: 'turfista-leva-93-mil-betting-4ex-gavea-natal',
    data: '2026-12-24',
    titulo: 'Turfista antecipa o Natal e fatura sozinho mais de R$ 93 mil no Betting 4EX da Gávea',
    texto:
      'O Natal chegou mais cedo em Caxias! Um apostador da Agência Bar – Vila São Luiz transformou uma aposta de R$ 576 em R$ 93.868 ao acertar sozinho o Betting 4 EX da reunião noturna de segunda-feira (21), na Gávea. A combinação vencedora passou por Usyk Oleksandr, Une Chanson, Village People e One Way Ticket, que resistiu aos ataques de Jack Sparrow na prova de fechamento — que fim de ano feliz para esse turfista!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'intelectual-exportado-emirados-decimo-derby-paulista',
    data: '2026-12-23',
    titulo: 'Intelectual é exportado para os Emirados e vira o 10º vencedor do Derby Paulista vendido em 11 anos',
    texto:
      'O Brasil segue exportando craques! Intelectual, filho de Sangarius na Zuzu Bem, criação do Haras Old Friends e defensor do Stud Orit, vencedor do Derby Paulista (G1) em novembro, em Cidade Jardim, deve prosseguir a campanha nos Emirados Árabes Unidos. Ele é o décimo ganhador do Derby paulista exportado nos últimos 11 anos — prova de que a clássica milha e meia de São Paulo segue como uma das maiores vitrines do turfe brasileiro para o mundo!',
    fonte: 'ABCPCC',
  },
  {
    id: 'tbs-renova-patrocinio-copa-precocidade-velocidade-2027',
    data: '2026-12-23',
    titulo: 'TBS renova o patrocínio e a Copa Precocidade e Velocidade 2027 já tem parceira confirmada',
    texto:
      'Boa notícia para a nova geração! A TBS International confirmou que volta a patrocinar, em 2027, a Copa Precocidade e Velocidade da ABCPCC, a prova de maior dotação para produtos de 2 anos em toda a América do Sul. Parceira do projeto desde os primeiros passos, a agência reafirma o apoio a uma disputa que estimula criadores, proprietários e profissionais e ajuda a revelar os velocistas do futuro!',
    fonte: 'ABCPCC',
  },
  {
    id: 'jcb-libera-entrada-animais-parana-janeiro-2027',
    data: '2026-12-23',
    titulo: 'JCB volta a receber animais de haras do Paraná a partir de 1º de janeiro',
    texto:
      'Portas reabrindo na Gávea! A Comissão de Corridas do Jockey Club Brasileiro autorizou, a partir de 1º de janeiro de 2027, a entrada de animais vindos de haras e criatórios do Paraná, tanto no hipódromo quanto nos Centros de Treinamento. Para entrar, cada cavalo precisará apresentar dois exames negativos de Anemia Infecciosa Equina (AIE), com intervalo mínimo de 30 dias entre as coletas — a medida, publicada no Boletim Oficial nº 196, revoga a proibição temporária que estava em vigor desde outubro!',
    fonte: 'Raia Leve',
  },
  {
    id: 'wilkley-xavier-nathyel-martins-dominio-gavea-estatistica',
    data: '2026-12-23',
    titulo: 'Wilkley Xavier e Nathyel Martins dominam de novo a semana e esquentam a estatística da Gávea',
    texto:
      'A briga pelo título promete pegar fogo em 2027! Nas reuniões de domingo (20) e segunda (21) na Gávea, Wilkley Xavier brilhou com Agora Vai, Great Family e Une Chanson e chegou a 62 vitórias, na vice-liderança, só cinco atrás do líder Henderson Fernandes, que soma 67. Logo atrás, o aprendiz Nathyel Martins, revelação da Escola de Profissionais do JCB, venceu com Uriah Lius, Usyk Oleksandr e One Way Ticket, alcançou 42 triunfos e segue firme no quarto posto!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'olympic-orkut-vence-gp-encerramento-tablada-pelotas',
    data: '2026-12-22',
    titulo: 'Olympic Orkut conquista o GP Encerramento e fecha 2026 na Tablada, em Pelotas',
    texto:
      'Despedida em grande estilo no turfe gaúcho! Olympic Orkut, de 4 anos, filho de Verrazano na Our Charm, criação do Haras Regina e defensor da Coudelaria San Paolo, venceu o Grande Prêmio Encerramento, principal prova da última reunião do ano no Hipódromo da Tablada, em Pelotas, no domingo (20). Com V. Ferreira e preparo de C. A. Garcia, ele tomou conta da prova nos 150 metros finais, bateu Total Magic por 2 corpos e 1/4 e cravou 1min43s40 para a milha na areia!',
    fonte: 'ABCPCC',
  },
  {
    id: 'winstar-farm-vence-gp-sergio-paiva-madalena-recife',
    data: '2026-12-22',
    titulo: 'Winstar Farm emplaca a segunda seguida e leva o GP Sérgio Paiva na Madalena',
    texto:
      'Ele está tinindo no Recife! Winstar Farm, de 6 anos, filho de Verrazano na Point Taken, criação do Haras Fronteira e defensor do Stud Rancho Flash, conquistou o Grande Prêmio Sérgio Paiva, nos 2.000 metros de areia macia da Madalena, no sábado (19), na última reunião de 2026 do Jockey Club de Pernambuco. Com João Victor e preparo de M. L. Maciel, o castanho embalou rente aos paus na reta, passou por Trovão da Lagoa e venceu por cerca de 2 corpos e 3/4, em 2min13s10 — a segunda vitória clássica seguida, depois do GP Edísio Pereira!',
    fonte: 'ABCPCC',
  },
  {
    id: 'nucleo-terrestre-quarta-vitoria-seguida-gavea',
    data: '2026-12-22',
    titulo: 'Núcleo Terrestre atropela no fim, bate Day Champ e soma a quarta vitória seguida na Gávea',
    texto:
      'Que fase do alazão! Núcleo Terrestre, filho de Hofburg na Bella Vida, criação do Haras Santa Maria de Araras e defensor de Clodoaldo Griep de Lima, abriu a noturna de segunda-feira (21) na Gávea vencendo o 1º páreo, nos 1.400 metros de areia macia, em 1min25s59, com Antônio Queiroz e preparo de Mauricio Chaves. Day Champ liderou quase todo o percurso, mas Núcleo Terrestre avançou nos metros finais e garantiu a quarta vitória consecutiva — sequência que já vinha de julho, novembro e do início de dezembro!',
    fonte: 'Raia Leve',
  },
  {
    id: 'one-way-ticket-confirma-favoritismo-premio-feliz-natal-gavea',
    data: '2026-12-22',
    titulo: 'One Way Ticket confirma o favoritismo e vence o Prêmio Feliz Natal na Gávea',
    texto:
      'Favorita não deu chance na despedida da noite carioca! One Way Ticket, de 4 anos, filha de Hofburg na Rescue Force, criação e propriedade do Haras Santa Maria de Araras, venceu o 9º páreo de segunda-feira (21) na Gávea, o Prêmio Feliz Natal, nos 1.200 metros de areia macia, em 1min13s42. A condução foi do aprendiz Nathyel Martins, que segue no top 5 da estatística carioca, com Jack Sparrow formando a dupla — um Natal ainda mais feliz para a equipe do Araras!',
    fonte: 'Raia Leve',
  },
];
