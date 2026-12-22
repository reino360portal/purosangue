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
  {
    id: 'terra-roxa-goleia-gp-jose-bonifacio-coutinho-nogueira-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Terra Roxa dá show e vence o GP José Bonifácio Coutinho Nogueira por dez corpos e meio',
    texto:
      'Que apresentação de gala em Cidade Jardim! Terra Roxa, potranca de 3 anos do Haras Fazenda Boa Vista, filha de Salto na Artemia, não tomou conhecimento das rivais no Grande Prêmio Presidente José Bonifácio Coutinho Nogueira (G2), nos 2.400 metros de grama encharcada, e cruzou o disco com dez corpos e meio de vantagem, em 2min37s03. Com Jeane Alves no dorso e preparo de Emerson Garcia, ela bateu a favorita Hall da Fama e conquistou a segunda vitória em seis saídas — a primeira em prova de Grupo!',
    fonte: 'Raia Leve',
  },
  {
    id: 'pivot-central-conquista-copa-dos-campeoes-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Pivot Central volta em grande estilo e conquista a Copa dos Campeões em Cidade Jardim',
    texto:
      'Ele voltou — e voltou vencendo! Pivot Central, do Haras Fazenda Boa Vista, filho de Salto na Jinndah, faturou a Copa dos Campeões (G2), nos 2.000 metros de grama pesada de Cidade Jardim, em 2min08s73, com Jeane Alves e preparo de Emerson Garcia. Sem correr desde abril, quando defendeu o Brasil no Latino em Monterrico, o craque chegou à quinta vitória em apenas oito apresentações, escoltado por Kuarup e Open The Door!',
    fonte: 'Raia Leve',
  },
  {
    id: 'quero-te-mucho-bicampeao-gp-consagracao-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Quero Te Mucho é bicampeão do GP Consagração em Cidade Jardim',
    texto:
      'Fundista de respeito! Quero Te Mucho, castanho de 7 anos do Haras Phillipson, filho de Going Somewhere na Gateaux, repetiu o feito de 2025 e venceu de novo o Grande Prêmio Consagração (G3), nos 2.800 metros de grama pesada, em 3min01s45, com Anderson Paiva e preparo de Vitor Barbosa. Foi a nona vitória em 23 saídas — a quarta em prova de Grupo, numa campanha que já tem até o GP São Paulo (G1) deste ano!',
    fonte: 'Raia Leve',
  },
  {
    id: 'favorita-da-lagoa-vence-classico-encerramento-cidade-jardim',
    data: '2026-12-20',
    titulo: 'Favorita da Lagoa vence o duelo de velocistas e fica com o Clássico Encerramento',
    texto:
      'Velocidade pura no encerramento paulista! Favorita da Lagoa, filha de Bold Start na Alegoria, criação do Haras Paraíso da Lagoa e defensora do Stud Legacy Five, travou um duelo eletrizante com Niamore desde a largada e levou a melhor no Clássico Encerramento, nos 1.200 metros de areia, em 1min09s58, com Anderson Paiva e preparo de Mauro Teixeira da Costa. Já são 13 vitórias em 33 apresentações para essa velocista incansável!',
    fonte: 'Raia Leve',
  },
];
