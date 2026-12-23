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
  {
    id: 'porque-te-calas-triplice-coroa-pernambuco-madalena',
    data: '2026-12-21',
    titulo: 'Porque Te Calas é a nova Tríplice Coroada de Pernambuco na Madalena',
    texto:
      'Tem rainha nova no turfe pernambucano! Porque Te Calas, filha de Molengão na Cave, criação do Haras Basano e defensora de Paulo Henrique Pereira, venceu com uma avenida de vantagem o Clássico Maurício de Nassau, nos 1.700 metros do Hipódromo da Madalena, em Recife, em 1min53s2, com A. Maciel e preparo de Marcio Lira Maciel. Como já tinha levado as duas primeiras etapas, em outubro e novembro, a potranca fechou a Tríplice Coroa de 2026 invicta na Madalena — só deu ela!',
    fonte: 'Raia Leve',
  },
  {
    id: 'uba-jorge-ricardo-recorde-13389-vitorias-gavea',
    data: '2026-12-21',
    titulo: 'Ubá vence na Gávea e Jorge Ricardo amplia o recorde mundial: 13.389 vitórias',
    texto:
      'Domingo histórico na Gávea! A tordilha Ubá, filha de Outstrip na Ekans, criação do Stud Eternamente Rio, largou e acabou no 5º páreo da reunião de domingo (20), nos 1.100 metros de areia macia, em 1min06s96. A vitória foi a primeira da potranca, a primeira também do treinador Marcelo Marcarian Cristófaro — e, de quebra, levou o lendário Jorge Ricardo à marca de 13.389 vitórias na carreira, ampliando o próprio recorde mundial!',
    fonte: 'Jockey Club Brasileiro',
  },
  {
    id: 'koran-vence-prova-especial-profissionais-turfe-cidade-jardim',
    data: '2026-12-21',
    titulo: 'Veterano Koran volta a vencer e leva a Prova Especial Profissionais do Turfe em Cidade Jardim',
    texto:
      'Aos 8 anos, ele segue afiado! Koran, filho de Hat Trick na Valsinha, criação do Haras Santa Rita da Serra e defensor do Haras Maria Aparecida, superou Zafar e faturou a Prova Especial Profissionais do Turfe, nos 1.200 metros de areia pesada de Cidade Jardim, em 1min09s87, com A. C. Silva e preparo de Emerson Garcia. Foi a nona vitória em 37 apresentações do velocista, todas em Cidade Jardim — e ele já tem até prova de Grupo 2 no currículo!',
    fonte: 'Raia Leve',
  },
  {
    id: 'la-laitiere-confirma-favoritismo-classico-natal-cidade-jardim',
    data: '2026-12-21',
    titulo: 'La Laitiére confirma o favoritismo e abre a festa vencendo o Clássico Natal',
    texto:
      'Ela abriu a reunião de encerramento paulista em grande estilo! La Laitiére, filha de War Secretary na Bekara, criação do Stud Magia e defensora do Stud Don Honório Py, confirmou o favoritismo e venceu o Clássico Natal, nos 1.900 metros de areia pesada de Cidade Jardim, em 1min57s8, com uma passagem espetacular por dentro na reta final, sob J. Bispo e preparo de Estanislau Petrochinski. Ghiacciata formou a dupla — e foi o quinto triunfo da égua mais velha do páreo, em 27 saídas!',
    fonte: 'Raia Leve',
  },
];
