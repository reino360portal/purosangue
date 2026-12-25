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
];
