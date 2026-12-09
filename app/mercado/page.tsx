'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatG } from '../../lib/catalogo';
import { nomeRaca } from '../../lib/racas';
import { fotoRaca } from '../../lib/fotos-racas';
import { refPreco } from '../../lib/mercado';
import SeloClasse from '../../components/SeloClasse';
import type { Horse, MarketListing } from '../../lib/types';

interface ListingComCavalo extends MarketListing {
  cavalo?: Horse | null;
  vendedor?: string | null;
}

export default function MercadoPage() {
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
      setErro(error.message.replace(/^.*?:\s*/, '') || 'Não foi possível concluir.');
      return;
    }
    setMsg('Compra concluída no Mercado! O cavalo já está no seu plantel.');
    carregar();
  }

  if (!isSupabaseConfigured()) {
    return (
      <>
        <h1>Mercado entre jogadores</h1>
        <p className="notice">O Mercado será ativado com o banco de dados.</p>
      </>
    );
  }
  if (carregando) return <p className="muted">Carregando o Mercado...</p>;

  return (
    <>
      <div className="hero">
        <h1>
          Mercado entre <em>jogadores</em>
        </h1>
        <p>
          Criadores negociam cavalos entre si — <strong>sempre em G$</strong>,
          a moeda virtual do jogo. Comissão de 5% em G$ sobre a venda
          (queimada — não é dinheiro real). O selo em cada anúncio compara o
          preço com o valor de mercado do cavalo: verde é preço justo,
          vermelho está acima do valor.
        </p>
      </div>

      {msg && <p className="ok">{msg}</p>}
      {erro && <p className="error">{erro}</p>}

      {listings.length === 0 ? (
        <p className="muted">
          Nenhum cavalo à venda no momento. Anuncie o seu em{' '}
          <Link href="/haras">Meu Haras</Link>!
        </p>
      ) : (
        <div className="grid">
          {listings.map((l) => {
            const ref = l.cavalo
              ? refPreco(l.preco_g, l.cavalo.valor_mercado_g)
              : null;
            const meu = userId !== null && l.seller_id === userId;
            return (
              <div className="card" key={l.id}>
                {l.cavalo && fotoRaca(l.cavalo.breed) ? (
                  <img
                    className="foto-cavalo"
                    src={fotoRaca(l.cavalo.breed)}
                    alt={`${l.cavalo.nome} — ${nomeRaca(l.cavalo.breed)}`}
                    loading="lazy"
                  />
                ) : null}
                <h3>
                  {l.cavalo?.nome || 'Cavalo'}{' '}
                  {l.cavalo && <SeloClasse cavalo={l.cavalo} />}
                </h3>
                <p className="small muted">
                  {l.cavalo
                    ? `${nomeRaca(l.cavalo.breed)} — ${l.cavalo.pelagem} — ${l.cavalo.wins} vitórias`
                    : ''}
                  {l.vendedor ? (
                    <>
                      <br />
                      Haras {l.vendedor}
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
                  <p className="small muted">Seu anúncio</p>
                ) : userId ? (
                  <button className="btn" disabled={ocupado} onClick={() => comprar(l)}>
                    Comprar
                  </button>
                ) : (
                  <Link className="btn secondary" href="/entrar">
                    Entrar para comprar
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
