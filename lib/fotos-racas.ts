// Fotos REAIS de cada raça (Wikimedia Commons, licença livre),
// servidas pelo Special:FilePath. Uma foto por raça: o comprador
// VISUALIZA o cavalo antes de comprar (pedido do Waldir, 2026-12-08).
const base = 'https://commons.wikimedia.org/wiki/Special:FilePath/';

export const FOTO_RACA: Record<string, string> = {
  'puro-sangue-ingles': `${base}Horseracing%20Churchill%20Downs.jpg?width=900`,
  'puro-sangue-arabe': `${base}WM%20Nafis%20-%20head2.jpg?width=900`,
  'quarto-de-milha': `${base}American%20Quarter%20Horse%20-%2001.jpg?width=900`,
  'mangalarga-marchador': `${base}Mangalarga%20Marchador.jpg?width=900`,
  lusitano: `${base}Lusitano%20stallion1.jpg?width=900`,
  andaluz: `${base}Andalusian%20horse.jpg?width=900`,
  frisio: `${base}Friesian%20Horse%201.jpg?width=900`,
  hanoveriano: `${base}Carde%20noir%20-%20Pauline%20Basquin%20et%20Liaison.JPG?width=900`,
  crioulo: `${base}Criollo%20horse.jpg?width=900`,
  'akhal-teke': `${base}Akhal-Teke%20mare.jpg?width=900`,
};

export function fotoRaca(breed: string): string | undefined {
  return FOTO_RACA[breed];
}
