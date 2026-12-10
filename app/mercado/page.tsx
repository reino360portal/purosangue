'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';
import { nomeRaca } from '../../lib/racas';
import { fotoRaca } from '../../lib/fotos-racas';
import { refPreco } from '../../lib/mercado';
import SeloClasse from '../../components/SeloClasse';
import { useLang } from '../../lib/i18n';
import type { Horse, MarketListing } from '../../lib/types';

interface ListingComCavalo extends MarketListing {
  cavalo?: Horse | null;
  vendedor?: string | null;
}

export default function MercadoPage() {
  const { lang, t } = useLang();
  const [carregando, setCarregando] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [listings, setListings] = useState<ListingComCavalo[]>([]);
  const [msg, setMsg] = useState('');
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);

  const carregar = useCallback(async () => {
    const supabase = getSupabase();
    const { data: sess } = await supabase.auth.getSession();
    const uid = sess.session?.user.id ?? null;
    setUserId(uid);

    const { data: lts } = await supabase
      .from('market_listings')
      .select('*')
      .eq('status', 'ativo')
      .order('created_at', { ascending: false });
    const lista = (lts as MarketListing[]) || [];
    const enriquecidos: ListingComCavalo[] = [];
    for (const l of lista) {
      const [{ data: cavalo }, { data: vend }] = await Promise.all([
        supabase.from('horses').select('*').eq('id', l.horse_id).maybeSingle(),
        supabase.from('profiles').select('haras_nome').eq('id', l.seller_id).maybeSingle(),
      ]);
      enriquecidos.push({
        ...l,
        cavalo: (cavalo as Horse) || null,
        vendedor: (vend?.haras_nome as string) || null,
      });
    }
    setListings(enriquecidos);
    setCarregando(false);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setCarregando(false);
      return;
    }
    carregar();
  }, [carregar]);

  async function comprar(l: ListingComCavalo) {
    setErro('');
    setMsg('');
    setOcupado(true);
    const { error } = await getSupabase().rpc('comprar_anuncio', {
      p_listing_id: l.id,
    });
    setOcupado(false);
    if (error) {
      setErro(error.message.replace(/^.*?:\s*/, '') || t.erroGenerico);
      return;
    }
    setMsg(t.compraMercadoOk);
    carregar();
  }

  if (!isSupabaseConfigured()) {
    return (
      <>
        <h1>
          {t.mercadoTituloA} {t.mercadoTituloB}
        </h1>
        <p className="notice">{t.mercadoNaoConfigurado}</p>
      </>
    );
  }
  if (carregando) return <p className="muted">{t.carregandoMercado}</p>;

  return (
    <>
      <div className="hero">
        <h1>
          {t.mercadoTituloA} <em>{t.mercadoTituloB}</em>
        </h1>
        <p>
          {t.mercadoIntroA} <strong>{t.mercadoIntroB}</strong>
          {t.mercadoIntroC}
        </p>
      </div>

      {msg && <p className="ok">{msg}</p>}
      {erro && <p className="error">{erro}</p>}

      {listings.length === 0 ? (
        <p className="muted">
          {t.mercadoVazioA} <Link href="/haras">{t.meuHaras}</Link>!
        </p>
      ) : (
        <div className="grid">
          {listings.map((l) => {
            const ref = l.cavalo
              ? refPreco(l.preco_g, l.cavalo.valor_mercado_g, lang)
              : null;
            const meu = userId !== null && l.seller_id === userId;
            return (
              <div className="card" key={l.id}>
                {l.cavalo && fotoRaca(l.cavalo.breed) ? (
                  <img
                    className="foto-cavalo"
                    src={fotoRaca(l.cavalo.breed)}
                    alt={`${l.cavalo.nome} — ${nomeRaca(l.cavalo.breed, lang)}`}
                    loading="lazy"
                  />
                ) : null}
                <h3>
                  {l.cavalo?.nome || t.cavalo}{' '}
                  {l.cavalo && <SeloClasse cavalo={l.cavalo} />}
                </h3>
                <p className="small muted">
                  {l.cavalo
                    ? `${nomeRaca(l.cavalo.breed, lang)} — ${l.cavalo.pelagem} — ${l.cavalo.wins} ${l.cavalo.wins === 1 ? t.vitoria : t.vitorias}`
                    : ''}
                  {l.vendedor ? (
                    <>
                      <br />
                      {t.harasPalavra} {l.vendedor}
                    </>
                  ) : null}
                </p>
                <p className="preco">
                  {formatG(l.preco_g)}{' '}
                  {ref && (
                    <span
                      className="badge"
                      style={{
                        background: 'transparent',
                        border: `1px solid ${ref.cor}`,
                        color: ref.cor,
                        marginLeft: 6,
                      }}
                    >
                      {ref.rotulo}
                    </span>
                  )}
                </p>
                {meu ? (
                  <p className="small muted">{t.seuAnuncio}</p>
                ) : userId ? (
                  <button className="btn" disabled={ocupado} onClick={() => comprar(l)}>
                    {t.comprar}
                  </button>
                ) : (
                  <Link className="btn secondary" href="/entrar">
                    {t.entrarComprar}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
