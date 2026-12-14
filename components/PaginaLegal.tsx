'use client';

// Renderizador simples das páginas legais (Termos de Uso e Política de
// Privacidade): blocos de título, parágrafo e lista, no idioma escolhido.

export type BlocoLegal =
  | { tipo: 'h2'; texto: string }
  | { tipo: 'p'; texto: string }
  | { tipo: 'ul'; itens: string[] };

export default function PaginaLegal({ blocos }: { blocos: BlocoLegal[] }) {
  return (
    <div className="legal-texto">
      {blocos.map((b, i) => {
        if (b.tipo === 'h2') return <h2 key={i}>{b.texto}</h2>;
        if (b.tipo === 'ul')
          return (
            <ul key={i}>
              {b.itens.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        return <p key={i}>{b.texto}</p>;
      })}
    </div>
  );
}
