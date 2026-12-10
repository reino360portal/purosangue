'use client';

// Conteúdo da página inicial abaixo da capa (componente client para os
// textos seguirem o idioma de lib/i18n). A capa em si (poster/vídeo e
// zonas de toque) continua em app/page.tsx (server).
//
// Dados de conteúdo (notícias, nomes de cavalos de elite) vêm das libs
// em português — são dados, não textos de interface. As descrições das
// raças ganham versão em inglês no mapa RACAS_EN abaixo.

import Link from 'next/link';
import InstalarApp from './InstalarApp';
import CapaViva from './CapaViva';
import { useLang } from '../lib/i18n';
import { RACAS } from '../lib/racas';
import { PACOTES_G, CAVALOS_ELITE } from '../lib/produtos-reais';
import { formatBRL, formatG } from '../lib/catalogo';
import { NOTICIAS } from '../lib/noticias';

const RACAS_EN: Record<string, { origem: string; descricao: string }> = {
  crioulo: {
    origem: 'Brazil (South) / South America',
    descricao:
      'The South American country horse: rustic, tough and of legendary courage. Star of the Freio de Ouro, it is the solid foundation of any serious stable.',
  },
  'mangalarga-marchador': {
    origem: 'Brazil (Minas Gerais)',
    descricao:
      'The Brazilian national breed: marcha batida and picada gaits of unmatched comfort, elegance and docility. A genetic heritage of Brazil.',
  },
  'quarto-de-milha': {
    origem: 'United States',
    descricao:
      'The fastest animal in the world over 402 meters. Explosive muscle and a lightning start: the king of short races and cattle work.',
  },
  'puro-sangue-arabe': {
    origem: 'Arabian Peninsula',
    descricao:
      'The oldest breed in the world. Supernatural stamina, a sculpted head and rare intelligence — the blood that founded almost all modern breeds.',
  },
  andaluz: {
    origem: 'Spain (Andalusia)',
    descricao:
      'The horse of the kings of Spain: majestic presence, elevated movements and a noble temperament. Bred for centuries in the royal stables.',
  },
  lusitano: {
    origem: 'Portugal',
    descricao:
      'The bullfighting and high-school horse of Portugal: brave, agile and a nobility you can see from afar. Warrior and artist blood.',
  },
  hanoveriano: {
    origem: 'Germany (Hanover)',
    descricao:
      'The elite of European equestrian sport: Olympic-level jumping and dressage, bred under the strictest pedigree control in the world.',
  },
  'puro-sangue-ingles': {
    origem: 'England',
    descricao:
      'The definitive racehorse. Three hundred years of selection for speed produced the athlete that dominates racetracks all over the planet.',
  },
  frisio: {
    origem: 'Netherlands (Friesland)',
    descricao:
      'The black giant of Friesland: absolute black coat, long manes and a trot that looks like choreography. The most photogenic horse in the world.',
  },
  'akhal-teke': {
    origem: 'Turkmenistan',
    descricao:
      'The golden horse of the Karakum desert: a metallic coat that shines like gold, extreme stamina and absolute rarity — a national treasure of Turkmenistan.',
  },
};

const RARIDADE_EN: Record<string, string> = {
  'clássica': 'classic',
  nobre: 'noble',
  elite: 'elite',
  'lendária': 'legendary',
};

export default function InicioConteudo() {
  const { lang, t } = useLang();
  const en = lang === 'en';

  return (
    <div className="conteudo">
      <InstalarApp />

      <CapaViva />

      <h2>{t.comoFunciona}</h2>
      <div className="grid">
        <div className="card">
          <h3>{t.passo1Titulo}</h3>
          <p>{t.passo1Texto}</p>
        </div>
        <div className="card">
          <h3>{t.passo2Titulo}</h3>
          <p>{t.passo2Texto}</p>
        </div>
        <div className="card">
          <h3>{t.passo3Titulo}</h3>
          <p>
            {t.passo3TextoA} {formatG(2860)} {t.passo3TextoB}
          </p>
        </div>
      </div>

      <h2>{t.racasPlantel}</h2>
      <div className="grid">
        {RACAS.map((r) => (
          <div className="card" key={r.id}>
            <h3>
              {en ? r.nomeEn : r.nome}{' '}
              <span className="badge">
                {en ? RARIDADE_EN[r.raridade] ?? r.raridade : r.raridade}
              </span>
            </h3>
            <p className="small muted">{en ? RACAS_EN[r.id]?.origem ?? r.origem : r.origem}</p>
            <p>{en ? RACAS_EN[r.id]?.descricao ?? r.descricao : r.descricao}</p>
            <p>
              {t.aPartirDe} <span className="preco-g">{formatG(r.precoBaseG)}</span>
              <br />
              <span className="small muted">
                +{formatG(r.winBonusG)} {t.valorPorVitoria}
              </span>
            </p>
          </div>
        ))}
      </div>

      <h2>{t.ultimasNoticias}</h2>
      <div className="grid">
        {NOTICIAS.slice(0, 3).map((n) => (
          <div className="card" key={n.id}>
            <p style={{ margin: '0 0 0.4rem' }}>
              <span className="badge">{n.tag}</span>
            </p>
            <h3>{n.titulo}</h3>
            <p>{n.texto}</p>
          </div>
        ))}
      </div>
      <p>
        <Link className="btn secondary" href="/noticias">
          {t.verTodasNoticias}
        </Link>
      </p>

      <h2>{t.lojaDestaques}</h2>
      <div className="grid">
        {PACOTES_G.map((p) => (
          <div className="card" key={p.id}>
            <h3>{en && p.nome_en ? p.nome_en : p.nome}</h3>
            <p>{en && p.descricao_en ? p.descricao_en : p.descricao}</p>
            <p className="preco">{formatBRL(p.valor_brl)}</p>
            <Link className="btn secondary" href="/loja">
              {t.verNaLoja}
            </Link>
          </div>
        ))}
        {CAVALOS_ELITE.map((c) => (
          <div className="card destaque" key={c.id}>
            <h3>
              {c.cavalo.nome} <span className="badge vip">{t.edicaoLimitada}</span>
            </h3>
            <p>{en && c.descricao_en ? c.descricao_en : c.descricao}</p>
            <p className="preco">{formatBRL(c.valor_brl)}</p>
            <Link className="btn secondary" href="/loja">
              {t.verNaLoja}
            </Link>
          </div>
        ))}
      </div>

      <h2>{t.prodReaisTitulo}</h2>
      <div className="card">
        <h3>
          {t.prodReaisCardTitulo} <span className="badge">AgroShop</span>
        </h3>
        <p>{t.prodReaisTexto}</p>
        <Link className="btn secondary" href="/produtos-reais">
          {t.verProdutosReais}
        </Link>
      </div>

      <h2>{t.hallSecaoTitulo}</h2>
      <div className="card destaque">
        <h3>
          {t.hallCardTitulo} <span className="badge vip">{t.novo}</span>
        </h3>
        <p>{t.hallTexto}</p>
        <Link className="btn secondary" href="/hall">
          {t.verHall}
        </Link>
      </div>

      <h2>{t.divulgueSecaoTitulo}</h2>
      <div className="card destaque">
        <h3>
          {t.divulgueCardTitulo} <span className="badge vip">{t.novo}</span>
        </h3>
        <p>
          {t.divulgueTextoA} {formatG(200)} {t.divulgueTextoB}{' '}
          <b>{t.divulgueComissao}</b> {t.divulgueTextoC}
        </p>
        <Link className="btn secondary" href="/divulgue">
          {t.verPrograma}
        </Link>
      </div>

      <h2>{t.anuncieSecaoTitulo}</h2>
      <div className="card">
        <h3>
          {t.anuncieCardTitulo} <span className="badge">{t.novo}</span>
        </h3>
        <p>{t.anuncieTexto}</p>
        <Link className="btn secondary" href="/anuncios">
          {t.verPacotesAnuncio}
        </Link>
      </div>

      <h2>{t.transparencia}</h2>
      <p className="notice">
        {t.transpA} <strong>{t.transpLoja}</strong> {t.transpB}{' '}
        <strong>{t.transpForte}</strong> {t.transpC}
      </p>
    </div>
  );
}
