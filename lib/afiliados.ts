// Produtos REAIS indicados pelo Puro Sangue (links de afiliado).
//
// Espelha o modelo da Loja do Reino360: os produtos são de verdade
// (para cavalos, haras e campo), vendidos pelo TikTok Shop da AgroShop
// (@agroshop22) e catalogados aqui a partir dos links de afiliado
// (vt.tiktok.com) que o Waldir envia. A compra acontece no TikTok Shop,
// no link de cada produto — esta página é só a vitrine.
//
// Como catalogar um produto novo (mesmo fluxo do Reino360):
//   1. Resolver o link vt.tiktok.com (ele redireciona para a página do
//      produto no TikTok Shop);
//   2. Extrair título, imagem, preço e o ID do produto da URL final
//      (/view/product/<id>);
//   3. Deduplicar pelo ID do produto — se o ID já existe no catálogo,
//      NÃO cadastrar de novo (o mesmo produto pode vir de vendedores
//      diferentes; nesse caso, avisar o Waldir antes de decidir);
//   4. Adicionar a entrada em AFILIADOS, na categoria certa.
// Detalhes operacionais: ver a seção "Produtos reais (afiliados)" do
// README.md e a skill reino360_store_intake (projeto Reino360).
//
// `preco`/`precoAntigo` são textos já formatados (ex.: 'R$ 129,90'),
// conferidos no TikTok no momento da catalogação — podem mudar na loja.

export type CategoriaAfiliado =
  | 'Rações e Suplementos'
  | 'Selas e Arreios'
  | 'Equipamentos de Haras'
  | 'Cuidados e Veterinário'
  | 'Vestuário Country'
  | 'Ferramentas e Campo';

export interface AfiliadoProduto {
  /** Slug único do produto neste catálogo (ex.: 'sela-australiana-couro'). */
  id: string;
  nome: string;
  categoria: CategoriaAfiliado;
  /** Link de afiliado (vt.tiktok.com) enviado pelo Waldir. */
  link: string;
  /** URL da imagem real do produto (extraída da página do TikTok Shop). */
  imagem: string;
  /** Preço conferido no TikTok, já formatado (opcional). */
  preco?: string;
  /** Preço antigo, quando havia desconto (opcional). */
  precoAntigo?: string;
}

export const CATEGORIAS_AFILIADOS: CategoriaAfiliado[] = [
  'Rações e Suplementos',
  'Selas e Arreios',
  'Equipamentos de Haras',
  'Cuidados e Veterinário',
  'Vestuário Country',
  'Ferramentas e Campo',
];

// Catálogo de produtos reais afiliados.
// COMEÇA VAZIO de propósito: os produtos entram um a um, a partir dos
// links reais que o Waldir enviar. NÃO inventar produtos nem links.
export const AFILIADOS: AfiliadoProduto[] = [];
