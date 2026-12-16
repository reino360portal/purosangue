'use client';

// Termos de Uso do PURO SANGUE / Golden Thoroughbred — texto aprovado pelo Waldir
// e publicado em 2026-12-14 (rascunho de 2026-12-10, com o e-mail de
// contato definido: prwlenz@gmail.com).

import { useLang } from '../../lib/i18n';
import PaginaLegal, { type BlocoLegal } from '../../components/PaginaLegal';

const PT: BlocoLegal[] = [
  { tipo: 'p', texto: 'Operadora: Mira Virtual Serviços de Internet — CNPJ 12.565.574/0001-96. Contato: prwlenz@gmail.com' },
  { tipo: 'h2', texto: '1. O que é o PURO SANGUE' },
  { tipo: 'p', texto: 'O PURO SANGUE é uma plataforma de entretenimento online: um jogo de haras virtual e corridas de cavalos. O jogador cria seu haras, cuida de cavalos virtuais, treina, compete em corridas, cultiva a Fazendinha e negocia com outros jogadores — tudo dentro do jogo.' },
  { tipo: 'h2', texto: '2. A moeda virtual G$' },
  {
    tipo: 'ul',
    itens: [
      'Dentro do jogo circula a moeda virtual G$, usada para comprar cavalos, itens, ração, participar de atividades e negociar com outros jogadores.',
      'G$ não é dinheiro real: não pode ser comprada com a promessa de resgate, não pode ser sacada, transferida para fora da plataforma nem convertida em dinheiro.',
      'Não há depósito nem saque. Dinheiro real só entra na Loja oficial da plataforma, na compra de pacotes de G$ e assinaturas VIP — essa compra é uma venda de itens virtuais, não um depósito.',
      'G$ e itens virtuais não têm valor monetário fora do jogo e não podem ser vendidos por dinheiro real entre jogadores.',
    ],
  },
  { tipo: 'h2', texto: '3. Corridas não são apostas' },
  {
    tipo: 'ul',
    itens: [
      'As corridas do PURO SANGUE não são apostas: não há aposta em dinheiro, não há prêmio em dinheiro e o resultado não gera pagamento a ninguém.',
      'Os prêmios das corridas são pagos exclusivamente em G$.',
      'O jogo não é jogo de azar: não há sorteio valendo dinheiro nem casa de apostas.',
    ],
  },
  { tipo: 'h2', texto: '4. Compras na Loja oficial' },
  {
    tipo: 'ul',
    itens: [
      'Pacotes de G$ e assinaturas VIP (VIP e VIP Ouro) são vendidos na Loja oficial.',
      'Brasil: pagamento via Pix (processado pelo Asaas). Internacional: pagamento por cartão (Stripe — em implantação; enquanto não estiver ativo, o botão informa "coming soon").',
      'Os preços são exibidos na Loja no momento da compra: em reais para o Brasil e em dólares para visitantes em inglês.',
      'A entrega dos G$ e dos benefícios VIP é automática após a confirmação do pagamento.',
      'A assinatura VIP é mensal e renovada automaticamente até o cancelamento pelo jogador. O cancelamento pode ser feito a qualquer momento e vale a partir do próximo ciclo — não há reembolso proporcional de período já iniciado, salvo falha na entrega.',
    ],
  },
  { tipo: 'h2', texto: '5. Conta do jogador' },
  {
    tipo: 'ul',
    itens: [
      'Cada jogador é responsável pela sua conta, senha e código de acesso do seu haras.',
      'É proibido vender, alugar ou transferir a conta, usar programas de automação (bots), explorar falhas do jogo ou se passar por outro jogador ou pela equipe da plataforma.',
      'A plataforma pode suspender ou encerrar contas que violem estes termos, sem devolução de valores de itens virtuais.',
    ],
  },
  { tipo: 'h2', texto: '6. Conteúdo do jogador' },
  {
    tipo: 'ul',
    itens: [
      'Nomes de haras, cavalos e mensagens do jogador devem respeitar a lei e não podem conter ofensa, discriminação, conteúdo sexual, propaganda enganosa ou marca de terceiros sem autorização.',
      'A plataforma pode remover conteúdo que viole estas regras.',
    ],
  },
  { tipo: 'h2', texto: '7. Disponibilidade e responsabilidade' },
  {
    tipo: 'ul',
    itens: [
      'A plataforma é oferecida "como está". Podem ocorrer manutenções e instabilidades; em caso de falha, a equipe corrige sem que isso gere direito a indenização.',
      'A plataforma não se responsabiliza por perdas de progresso causadas por uso indevido da conta pelo próprio jogador ou por terceiros com acesso à senha dele.',
    ],
  },
  { tipo: 'h2', texto: '8. Menores de idade' },
  { tipo: 'p', texto: 'O serviço é destinado a maiores de 18 anos. Menores só podem jogar com autorização e acompanhamento dos pais ou responsáveis, que respondem pela conta.' },
  { tipo: 'h2', texto: '9. Mudanças nestes termos' },
  { tipo: 'p', texto: 'Estes termos podem ser atualizados. A versão vigente é sempre a publicada nesta página, com a data da última atualização.' },
  { tipo: 'p', texto: 'Última atualização: 14 de dezembro de 2026.' },
];

const EN: BlocoLegal[] = [
  { tipo: 'p', texto: 'Operator: Mira Virtual Serviços de Internet — CNPJ 12.565.574/0001-96 (Brazil). Contact: prwlenz@gmail.com' },
  { tipo: 'h2', texto: '1. What Golden Thoroughbred is' },
  { tipo: 'p', texto: 'Golden Thoroughbred is an online entertainment platform: a virtual stud farm and horse racing game. Players create their stable, care for virtual horses, train, race, farm, and trade with other players — all inside the game.' },
  { tipo: 'h2', texto: '2. The virtual currency G$' },
  {
    tipo: 'ul',
    itens: [
      'The game uses the virtual currency G$ to buy horses, items, feed, join activities, and trade with other players.',
      'G$ is not real money: it cannot be redeemed, withdrawn, transferred outside the platform, or converted into cash.',
      'There are no deposits or withdrawals. Real money only enters through the Official Store, when buying G$ packs and VIP subscriptions — a purchase of virtual items, not a deposit.',
      'G$ and virtual items have no monetary value outside the game and may not be sold for real money between players.',
    ],
  },
  { tipo: 'h2', texto: '3. Races are not betting' },
  {
    tipo: 'ul',
    itens: [
      'Golden Thoroughbred races are not betting: there is no money wagered, no cash prize, and no payout of any kind.',
      'Race prizes are paid exclusively in G$.',
      'The game is not gambling: there are no money lotteries and no bookmaker.',
    ],
  },
  { tipo: 'h2', texto: '4. Official Store purchases' },
  {
    tipo: 'ul',
    itens: [
      'G$ packs and VIP subscriptions (VIP and VIP Gold) are sold in the Official Store.',
      'Brazil: payment by Pix (processed by Asaas). International: payment by card (Stripe — being set up; until it is live, the button says "coming soon").',
      'Prices are shown in the Store at the time of purchase: in reais for Brazil, in US dollars for visitors in English.',
      'G$ and VIP benefits are delivered automatically after payment is confirmed.',
      'VIP is a monthly subscription, renewed automatically until cancelled by the player. Cancellation can be done at any time and applies from the next cycle — no pro-rata refund for a period already started, except when delivery fails.',
    ],
  },
  { tipo: 'h2', texto: '5. Player account' },
  {
    tipo: 'ul',
    itens: [
      'Each player is responsible for their account, password, and stable access code.',
      'Selling, renting, or transferring accounts, using automation (bots), exploiting game bugs, or impersonating another player or the platform team is prohibited.',
      'The platform may suspend or close accounts that violate these terms, without refund of virtual items.',
    ],
  },
  { tipo: 'h2', texto: '6. Player content' },
  {
    tipo: 'ul',
    itens: [
      'Stable names, horse names, and player messages must respect the law and must not contain offense, discrimination, sexual content, misleading advertising, or third-party trademarks without authorization.',
      'The platform may remove content that violates these rules.',
    ],
  },
  { tipo: 'h2', texto: '7. Availability and liability' },
  {
    tipo: 'ul',
    itens: [
      'The platform is provided "as is". Maintenance and outages may occur; in case of failure, the team will fix it, without this giving rise to compensation.',
      'The platform is not liable for loss of progress caused by misuse of the account by the player or by third parties with access to their password.',
    ],
  },
  { tipo: 'h2', texto: '8. Minors' },
  { tipo: 'p', texto: 'The service is intended for users 18 or older. Minors may only play with the authorization and supervision of parents or guardians, who are responsible for the account.' },
  { tipo: 'h2', texto: '9. Changes to these terms' },
  { tipo: 'p', texto: 'These terms may be updated. The current version is always the one published on this page, with the date of the last update.' },
  { tipo: 'p', texto: 'Last updated: December 14, 2026.' },
];

export default function TermosPage() {
  const { lang } = useLang();
  return (
    <>
      <h1>{lang === 'en' ? 'Terms of Use' : 'Termos de Uso'}</h1>
      <PaginaLegal blocos={lang === 'en' ? EN : PT} />
    </>
  );
}
