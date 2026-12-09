'use client';

import { useState } from 'react';
import {
  PACOTES_ANUNCIO,
  ANUNCIOS_EMAIL,
  type PacoteAnuncio,
} from '../../lib/anuncios';

// Página de anúncios pagos do Puro Sangue, espelhada na do Reino360.
// Preços definidos por Waldir: destaque R$ 299/mês, cartão na inicial
// R$ 199/mês e página interna R$ 99/mês. Pagamento via Pix (QR Code +
// copia e cola); a liberação é manual: o anunciante envia o comprovante
// e o material (imagem e link) para o e-mail do grupo.
function PixAnuncio({ pacote }: { pacote: PacoteAnuncio }) {
  const [copiado, setCopiado] = useState(false);
  const [falhou, setFalhou] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(pacote.copiaECola);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
      return;
    } catch {
      // continua para o método alternativo
    }
    try {
      const area = document.createElement('textarea');
      area.value = pacote.copiaECola;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.focus();
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    } catch {
      setFalhou(true);
    }
  }

  return (
    <div className="pix-box">
      <h3>
        Pagamento via Pix — {pacote.nome} ({pacote.valor})
      </h3>
      <p>
        Escaneie o QR Code com o aplicativo do seu banco ou copie o código
        abaixo:
      </p>
      <img
        src={pacote.qr}
        alt={`QR Code Pix do pacote ${pacote.nome}`}
        width={220}
        height={220}
      />
      <p>
        <button className="btn" type="button" onClick={copiar}>
          {copiado ? 'Código copiado!' : 'Copiar código Pix'}
        </button>
      </p>
      {falhou && (
        <p className="error">
          Não consegui copiar automaticamente. Aperte e segure o código
          abaixo, toque em &ldquo;Selecionar tudo&rdquo; e depois em
          &ldquo;Copiar&rdquo;.
        </p>
      )}
      <p
        className="pix-codigo"
        onClick={(e) => {
          const range = document.createRange();
          range.selectNodeContents(e.currentTarget);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(range);
        }}
      >
        {pacote.copiaECola}
      </p>
    </div>
  );
}

export default function AnunciosPage() {
  return (
    <div className="container">
      <h1>📣 Anuncie no Puro Sangue</h1>
      <p className="lead">
        O Puro Sangue — Haras &amp; Corridas de Cavalos reúne criadores,
        apaixonados por cavalos e pelo agro de todo o Brasil, todos os dias:
        montando haras, disputando corridas e acompanhando as notícias do
        turfe. Coloque a sua marca diante desse público: haras, lojas de
        ração e equipamentos, selarias, veterinários, leiloeiras e eventos
        equestres são muito bem-vindos.
      </p>

      <h2>Como anunciar</h2>
      <ol>
        <li>Escolha um dos pacotes abaixo.</li>
        <li>Pague pelo Pix (QR Code ou copia e cola) do pacote escolhido.</li>
        <li>
          Envie o <strong>comprovante</strong>, a <strong>imagem</strong> do
          anúncio e o <strong>link</strong> de destino para{' '}
          <strong>{ANUNCIOS_EMAIL}</strong>, dizendo que é anúncio do{' '}
          <strong>Puro Sangue</strong>.
        </li>
        <li>Seu anúncio entra no ar em até 1 dia útil e fica por 30 dias.</li>
      </ol>

      <h2>Pacotes</h2>
      <div className="grid">
        {PACOTES_ANUNCIO.map((p) => (
          <div
            className={p.id === 'destaque' ? 'card destaque' : 'card'}
            key={p.id}
          >
            <h3>{p.nome}</h3>
            <p className="preco">{p.valor}</p>
            <p>
              <strong>Onde:</strong> {p.onde}
            </p>
            <p>{p.descricao}</p>
            <ul>
              {p.inclui.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2>Pagamento</h2>
      {PACOTES_ANUNCIO.map((p) => (
        <PixAnuncio pacote={p} key={p.id} />
      ))}

      <p className="notice">
        Dúvidas? Escreva para <strong>{ANUNCIOS_EMAIL}</strong>. Os espaços
        são limitados (1 destaque grande e 2 cartões na página inicial) —
        quem paga primeiro, garante o mês.
      </p>
    </div>
  );
}
