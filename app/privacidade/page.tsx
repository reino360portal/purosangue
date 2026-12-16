'use client';

// Política de Privacidade do PURO SANGUE / Golden Thoroughbred — texto aprovado
// pelo Waldir e publicado em 2026-12-14 (rascunho de 2026-12-10, com o
// e-mail de contato definido: prwlenz@gmail.com).

import { useLang } from '../../lib/i18n';
import PaginaLegal, { type BlocoLegal } from '../../components/PaginaLegal';

const PT: BlocoLegal[] = [
  { tipo: 'h2', texto: '1. Quais dados coletamos' },
  {
    tipo: 'ul',
    itens: [
      'Cadastro: nome, e-mail e senha.',
      'Pagamento: CPF/CNPJ quando exigido para gerar o Pix (Brasil) e dados do cartão processados pelo Stripe (internacional — o número do cartão nunca passa pelos nossos servidores).',
      'Uso do jogo: progresso, cavalos, transações em G$, visitas e interações dentro da plataforma.',
      'Técnicos: endereço IP, tipo de aparelho e navegador, para segurança e melhoria do serviço.',
    ],
  },
  { tipo: 'h2', texto: '2. Para que usamos' },
  {
    tipo: 'ul',
    itens: [
      'Criar e manter a conta e o haras do jogador.',
      'Processar pagamentos e entregar os itens comprados.',
      'Evitar fraudes e abusos e cumprir obrigações legais e fiscais.',
      'Enviar avisos do jogo (só para quem ativar).',
    ],
  },
  { tipo: 'h2', texto: '3. Com quem compartilhamos' },
  {
    tipo: 'ul',
    itens: [
      'Asaas (pagamentos Pix no Brasil) e Stripe (cartão internacional), apenas os dados necessários para processar o pagamento.',
      'Não vendemos, alugamos nem compartilhamos dados pessoais com terceiros para propaganda.',
      'Dados podem ser entregues a autoridades somente por ordem legal.',
    ],
  },
  { tipo: 'h2', texto: '4. Seus direitos (LGPD — Lei 13.709/2018)' },
  {
    tipo: 'ul',
    itens: [
      'O jogador pode pedir acesso, correção ou exclusão dos seus dados pessoais, e revogar consentimentos, pelo e-mail de contato da plataforma.',
      'A exclusão da conta apaga os dados pessoais, mantidos apenas os registros exigidos por lei (por exemplo, fiscais).',
    ],
  },
  { tipo: 'h2', texto: '5. Segurança e cookies' },
  {
    tipo: 'ul',
    itens: [
      'Usamos medidas de segurança para proteger os dados. Nenhum sistema é 100% imune, e o jogador deve manter sua senha em sigilo.',
      'O site usa cookies e armazenamento local para manter a sessão e a preferência de idioma (PT/EN).',
    ],
  },
  { tipo: 'h2', texto: '6. Contato' },
  { tipo: 'p', texto: 'Dúvidas sobre privacidade: prwlenz@gmail.com' },
  { tipo: 'p', texto: 'Última atualização: 14 de dezembro de 2026.' },
];

const EN: BlocoLegal[] = [
  { tipo: 'h2', texto: '1. Data we collect' },
  {
    tipo: 'ul',
    itens: [
      'Registration: name, email, and password.',
      'Payment: CPF/CNPJ when required to issue a Pix charge (Brazil), and card data processed by Stripe (international — the card number never passes through our servers).',
      'Gameplay: progress, horses, G$ transactions, visits, and interactions inside the platform.',
      'Technical: IP address, device type, and browser, for security and service improvement.',
    ],
  },
  { tipo: 'h2', texto: '2. How we use it' },
  {
    tipo: 'ul',
    itens: [
      "To create and maintain the player's account and stable.",
      'To process payments and deliver purchased items.',
      'To prevent fraud and abuse and to meet legal and tax obligations.',
      'To send game notices (only to those who opt in).',
    ],
  },
  { tipo: 'h2', texto: '3. Who we share it with' },
  {
    tipo: 'ul',
    itens: [
      'Asaas (Pix payments in Brazil) and Stripe (international card payments), only the data needed to process the payment.',
      'We do not sell, rent, or share personal data with third parties for advertising.',
      'Data may be handed to authorities only by legal order.',
    ],
  },
  { tipo: 'h2', texto: '4. Your rights' },
  {
    tipo: 'ul',
    itens: [
      "Players may request access, correction, or deletion of their personal data, and withdraw consent, via the platform's contact email.",
      'Deleting the account erases personal data, keeping only records required by law (for example, tax records).',
      'Brazilian users are protected by the LGPD (Law 13.709/2018); international users by the applicable law of their country.',
    ],
  },
  { tipo: 'h2', texto: '5. Security and cookies' },
  {
    tipo: 'ul',
    itens: [
      'We use security measures to protect data. No system is 100% immune, and players must keep their password secret.',
      'The site uses cookies and local storage to keep the session and the language preference (PT/EN).',
    ],
  },
  { tipo: 'h2', texto: '6. Contact' },
  { tipo: 'p', texto: 'Privacy questions: prwlenz@gmail.com' },
  { tipo: 'p', texto: 'Last updated: December 14, 2026.' },
];

export default function PrivacidadePage() {
  const { lang } = useLang();
  return (
    <>
      <h1>{lang === 'en' ? 'Privacy Policy' : 'Política de Privacidade'}</h1>
      <PaginaLegal blocos={lang === 'en' ? EN : PT} />
    </>
  );
}
