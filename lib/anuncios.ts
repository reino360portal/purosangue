// Anúncios pagos no Puro Sangue.
// Página espelhada na do Reino360 (pedido do Waldir, 2026-12-09), com os
// mesmos preços definidos por ele em 2026-12-05:
// - Destaque na página inicial: R$ 299/mês (1 espaço grande, o mais visível)
// - Menos destaque: R$ 199/mês (2 espaços menores na página inicial)
// - Página interna: R$ 99/mês (anúncios dentro das páginas do jogo)
// Pagamento via Pix (QR Code estático + copia e cola) na mesma chave do
// grupo: reino360oficial@gmail.com. Payloads BR Code (EMV) gerados e
// validados reproduzindo o payload em produção do Reino360 (CRC confere).
// A liberação do anúncio é manual: o anunciante envia o comprovante e o
// material (imagem e link) para reino360oficial@gmail.com, identificando
// que é anúncio do PURO SANGUE.

export type PacoteAnuncioId = 'destaque' | 'menor-destaque' | 'interna';

export interface PacoteAnuncio {
  id: PacoteAnuncioId;
  nome: string;
  valor: string;
  onde: string;
  descricao: string;
  inclui: string[];
  qr: string;
  copiaECola: string;
}

export const ANUNCIOS_EMAIL = 'reino360oficial@gmail.com';

export const PACOTES_ANUNCIO: PacoteAnuncio[] = [
  {
    id: 'destaque',
    nome: 'Destaque na página inicial',
    valor: 'R$ 299/mês',
    onde: 'Banner grande na página inicial, logo após a capa',
    descricao:
      'O espaço mais visível do Puro Sangue: todo jogador que entra no jogo vê o seu anúncio em primeiro lugar.',
    inclui: [
      'Banner grande na página inicial',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    qr: '/pix-anuncio-ps-299.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com5204000053039865406299.005802BR5911PURO SANGUE6010SANTA ROSA62160512PSANUNCIO299630487AC',
  },
  {
    id: 'menor-destaque',
    nome: 'Cartão na página inicial',
    valor: 'R$ 199/mês',
    onde: 'Cartão de destaque nas seções da página inicial',
    descricao:
      'Seu anúncio em cartão próprio na página inicial, ao lado das seções mais visitadas do jogo.',
    inclui: [
      'Cartão nas seções da página inicial',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    qr: '/pix-anuncio-ps-199.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com5204000053039865406199.005802BR5911PURO SANGUE6010SANTA ROSA62160512PSANUNCIO1996304D6FB',
  },
  {
    id: 'interna',
    nome: 'Página interna',
    valor: 'R$ 99/mês',
    onde: 'Anúncio dentro das páginas internas (notícias, corridas e loja)',
    descricao:
      'Presença garantida nas páginas que os jogadores visitam todos os dias para correr, comprar e acompanhar as notícias.',
    inclui: [
      'Cartão em página interna à escolha',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    qr: '/pix-anuncio-ps-99.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com520400005303986540599.005802BR5911PURO SANGUE6010SANTA ROSA62150511PSANUNCIO9963044E8D',
  },
];
