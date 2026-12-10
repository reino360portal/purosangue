'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { CAVALOS_LOJA_G, ITENS_G, formatG } from '../../lib/catalogo';
import { energiaEfetiva } from '../../lib/energia';
import SeloClasse from '../../components/SeloClasse';
import {
  ATRIBUTO_MAXIMO,
  ATRIBUTOS_TREINAVEIS,
  CUSTO_ENERGIA_TREINO,
  ENERGIA_MINIMA_TREINO,
  temTreino,
  treinosHoje,
  TREINOS_MAX_DIA,
} from '../../lib/treino';
import {
  CUSTO_COBERTURA_G,
  idadeEfetivaMeses,
  motivoMae,
  motivoPai,
  temCobertura,
  textoIdade,
} from '../../lib/cobertura';
import { refPreco } from '../../lib/mercado';
import { nomeRaca, winBonusDaRaca } from '../../lib/racas';
import { fotoRaca } from '../../lib/fotos-racas';
import type {
  CatalogHorse,
  Horse,
  Item,
  MarketListing,
  Profile,
} from '../../lib/types';

interface ListingComCavalo extends MarketListing {
  cavalo?: Horse | null;
  vendedor?: string | null;
}

export default function HarasPage() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(true);
  const [logado, setLogado] = useState(false);
  const [userId, setUserId] = useState<string>('');
  const [convidados, setConvidados] = useState(0);
  const [progressoDiv, setProgressoDiv] = useState<{
    total: number;
    proximo_marco: number | null;
    faltam: number;
  } | null>(null);
  const [totalJogadores, setTotalJogadores] = useState<number | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [horses, setHorses] = useState<Horse[]>([]);
  const [inventario, setInventario] = useState<{ item: Item; quantidade: number }[]>([]);
  const [catalogo, setCatalogo] = useState<CatalogHorse[]>([]);
  const [itens, setItens] = useState<Item[]>(ITENS_G);
  const [listings, setListings] = useState<ListingComCavalo[]>([]);
  const [cuidadores, setCuidadores] = useState<
    { nome: string; funcao: string; nivel: string; descricao: string | null }[]
  >([]);
  const [precos, setPrecos] = useState<Record<string, string>>({});
  const [paiSel, setPaiSel] = useState('');
  const [maeSel, setMaeSel] = useState('');
  const [nomePotro, setNomePotro] = useState('');
  const [msg, setMsg] = useState('');
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);

  const carregar = useCallback(async () => {
    const supabase = getSupabase();
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) {
      setLogado(false);
      setCarregando(false);
      return;
    }
    const uid = sess.session.user.id;
    // Painel do dono: só a conta do Waldir (Trovão Azul) enxerga o total
    // de jogadores cadastrados na plataforma. Ninguém mais vê esse número.
    if (uid === '9970971d-3345-415e-a293-f540aacdec8c') {
      const tot = await supabase
        .from('profiles')
        .select('id', { count: 'exact', head: true });
      if (typeof tot.count === 'number') setTotalJogadores(tot.count);
    }
    setLogado(true);
    setUserId(uid);

    const [prof, hs, inv, cat, its, lts, cuid, conv] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', uid).single(),
      supabase.from('horses').select('*').eq('owner_id', uid).order('valor_mercado_g', { ascending: false }),
      supabase.from('inventory').select('*').eq('profile_id', uid),
      supabase.from('catalog_horses').select('*').eq('ativo', true),
      supabase.from('items').select('*'),
      supabase.from('market_listings').select('*').order('created_at', { ascending: false }),
      supabase.from('cuidadores').select('*').eq('owner_id', uid),
      supabase
        .from('profiles')
        .select('id', { count: 'exact', head: true })
        .eq('convidado_por', uid),
    ]);
    if (typeof conv.count === 'number') setConvidados(conv.count);
    // Progresso no Programa de Divulgadores (RPC da migration
    // divulgadores.sql; se ainda não aplicada, fica sem a barra).
    const prog = await supabase.rpc('meu_progresso_divulgador');
    if (prog.data && (prog.data as { ok?: boolean }).ok) {
      setProgressoDiv(
        prog.data as { total: number; proximo_marco: number | null; faltam: number },
      );
    }
    if (cuid.data) setCuidadores(cuid.data as typeof cuidadores);
    if (prof.data) setProfile(prof.data as Profile);
    if (hs.data) setHorses(hs.data as Horse[]);
    const itensDb = (its.data as Item[]) || [];
    if (itensDb.length) setItens(itensDb);
    const mapaItens = new Map(itensDb.map((i) => [i.id, i]));
    if (inv.data) {
      setInventario(
        (inv.data as { item_id: string; quantidade: number }[])
          .map((e) => ({ item: mapaItens.get(e.item_id), quantidade: e.quantidade }))
          .filter((e) => e.item) as { item: Item; quantidade: number }[],
      );
    }
    if (cat.data && cat.data.length) {
      setCatalogo(cat.data as CatalogHorse[]);
    } else {
      // Sem banco semeado: mostra o espelho da lib (compra exige o banco)
      setCatalogo(CAVALOS_LOJA_G.map((c, i) => ({ ...c, id: `lib-${i}` })));
    }
    // Enriquece os anúncios com o cavalo e o nome do haras vendedor
    const lista = (lts.data as MarketListing[]) || [];
    const enriquecidos: ListingComCavalo[] = [];
    for (const l of lista) {
      const { data: cavalo } = await supabase
        .from('horses')
        .select('*')
        .eq('id', l.horse_id)
        .maybeSingle();
      enriquecidos.push({ ...l, cavalo: (cavalo as Horse) || null });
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

  async function acao(fn: () => PromiseLike<{ error: { message: string } | null }>, sucesso: string) {
    setErro('');
    setMsg('');
    setOcupado(true);
    const { error } = await fn();
    setOcupado(false);
    if (error) {
      setErro(error.message.replace(/^.*?:\s*/, '') || 'Não foi possível concluir.');
      return;
    }
    setMsg(sucesso);
    carregar();
  }

  async function cruzar() {
    setErro('');
    setMsg('');
    setOcupado(true);
    const { data, error } = await getSupabase().rpc('cruzar_cavalos', {
      p_pai_id: paiSel,
      p_mae_id: maeSel,
      p_nome: nomePotro.trim(),
    });
    setOcupado(false);
    if (error) {
      setErro(error.message.replace(/^.*?:\s*/, '') || 'Não foi possível cruzar.');
      return;
    }
    const potro = (
      data as {
        potro?: { nome: string; sexo: string; velocidade: number; resistencia: number; arranque: number };
      }
    )?.potro;
    setMsg(
      potro
        ? `🐴 Nasceu ${potro.sexo === 'M' ? 'o potro' : 'a potra'} ${potro.nome}! Vel. ${potro.velocidade} · Res. ${potro.resistencia} · Arr. ${potro.arranque} — estreia nas pistas aos 12 meses.`
        : '🐴 O potro nasceu! Veja no plantel abaixo.',
    );
    setPaiSel('');
    setMaeSel('');
    setNomePotro('');
    carregar();
  }

  async function sair() {
    await getSupabase().auth.signOut();
    router.push('/');
  }

  if (!isSupabaseConfigured()) {
    return (
      <>
        <h1>Meu Haras</h1>
        <p className="notice">
          O painel será ativado quando o banco de dados do Puro Sangue for
          configurado (ver README — checklist de go-live).
        </p>
      </>
    );
  }
  if (carregando) return <p className="muted">Carregando seu haras...</p>;
  if (!logado) {
    return (
      <>
        <h1>Meu Haras</h1>
        <p className="notice">
          Você precisa entrar para ver seu haras. <Link href="/entrar">Entrar</Link> ou{' '}
          <Link href="/cadastro">criar conta</Link>.
        </p>
      </>
    );
  }

  const vipAtivo = profile?.vip_ate ? new Date(profile.vip_ate) > new Date() : false;
  const vipOuro = vipAtivo && profile?.vip_nivel === 'ouro';
  const descPct = vipAtivo ? (vipOuro ? 20 : 10) : 0;
  const precoG = (p: number) => Math.floor((p * (100 - descPct)) / 100);
  const mesadaValor = vipOuro ? 250 : 100;
  const mesadaHoje =
    vipAtivo &&
    profile?.mesada_em &&
    new Date(profile.mesada_em).toDateString() === new Date().toDateString();

  async function resgatarMesada() {
    setErro('');
    setMsg('');
    setOcupado(true);
    const { data, error } = await getSupabase().rpc('resgatar_mesada');
    setOcupado(false);
    if (error) {
      setErro(error.message.replace(/^.*?:\s*/, '') || 'Não foi possível resgatar.');
      return;
    }
    const res = data as { ok: boolean; valor_g?: number; motivo?: string };
    if (res.ok) {
      setMsg(`🎁 Mesada resgatada: +${formatG(res.valor_g ?? 0)} no seu saldo!`);
    } else if (res.motivo === 'ja_resgatou') {
      setErro('Você já resgatou a mesada de hoje. Volte amanhã!');
    } else {
      setErro('Mesada disponível apenas para assinantes VIP.');
    }
    carregar();
  }

  async function copiarConvite() {
    const link = `https://www.purosangueharas.com.br/cadastro?convite=${profile?.convite_codigo ?? ''}`;
    try {
      await navigator.clipboard.writeText(link);
      setMsg('🔗 Link de convite copiado! Mande para seus amigos.');
    } catch {
      setMsg(`Seu link de convite: ${link}`);
    }
  }
  const meusAnuncios = listings.filter((l) => l.seller_id === userId);
  const mercado = listings.filter((l) => l.status === 'ativo' && l.seller_id !== userId);
  const anunciados = new Set(
    listings.filter((l) => l.status === 'ativo').map((l) => l.horse_id),
  );
  // Cobertura (Fase 3): a seção só aparece com a migration aplicada
  const coberturaAtiva = horses.length > 0 && temCobertura(horses[0]);
  const garanhoes = horses.filter((h) => h.sexo === 'M');
  const eguas = horses.filter((h) => h.sexo === 'F');
  const nomePotroOk =
    nomePotro.trim().length >= 2 && nomePotro.trim().length <= 40;
  const podeCruzar =
    Boolean(paiSel) &&
    Boolean(maeSel) &&
    nomePotroOk &&
    (profile?.saldo_g ?? 0) >= CUSTO_COBERTURA_G;

  return (
    <>
      <h1>
        {profile?.haras_nome || 'Meu Haras'}{' '}
        {vipAtivo && (
          <span className="badge vip">{vipOuro ? '👑 VIP OURO' : 'VIP'}</span>
        )}
      </h1>
      {profile?.dono_nome ? (
        <p style={{ marginTop: '-0.4rem' }}>
          👤 Proprietário: <strong>{profile.dono_nome}</strong>
        </p>
      ) : null}
      <div className="stats">
        {totalJogadores !== null && (
          <div className="stat" style={{ borderColor: 'var(--gold)' }}>
            <b>🏇 {totalJogadores}</b>
            <span>Jogadores cadastrados (só você vê)</span>
          </div>
        )}
        <div className="stat">
          <b>{formatG(profile?.saldo_g ?? 0)}</b>
          <span>Saldo (moeda do jogo)</span>
        </div>
        <div className="stat">
          <b>{horses.length}</b>
          <span>Cavalos no plantel</span>
        </div>
        <div className="stat">
          <b>{horses.reduce((s, h) => s + h.wins, 0)}</b>
          <span>Vitórias do haras</span>
        </div>
        <div className="stat">
          <b>{vipAtivo ? new Date(profile!.vip_ate!).toLocaleDateString('pt-BR') : '—'}</b>
          <span>VIP até</span>
        </div>
      </div>
      <p>
        <button className="btn secondary" onClick={sair}>
          Sair da conta
        </button>{' '}
        <Link className="btn secondary" href={`/visitar/${userId}`}>
          👀 Ver meu haras como visita
        </Link>
      </p>

      <div className="card destaque" style={{ margin: '1rem 0' }}>
        <h2 style={{ marginTop: 0 }}>🌱 Minha Fazendinha</h2>
        <p>
          Plante cenoura, milho, aveia e alfafa, crie peixes no tanque e
          produza a ração do seu haras: a colheita alimenta os cavalos e o
          excedente vira G$!
        </p>
        <Link className="btn" href="/fazendinha">
          🌱 Cuidar da fazendinha
        </Link>
      </div>
      {vipAtivo && (
        <p>
          <button className="btn" onClick={resgatarMesada} disabled={ocupado || Boolean(mesadaHoje)}>
            {mesadaHoje
              ? '🎁 Mesada de hoje já resgatada'
              : `🎁 Resgatar mesada do dia (${formatG(mesadaValor)})`}
          </button>{' '}
          <span className="muted small">
            Assinante {vipOuro ? 'VIP Ouro' : 'VIP'}: {descPct}% de desconto já aplicado
            nos preços da Loja em G$.
          </span>
        </p>
      )}

      {profile?.convite_codigo && (
        <div className="card destaque" style={{ margin: '1rem 0' }}>
          <h2 style={{ marginTop: 0 }}>🎁 Convide e ganhe {formatG(200)}</h2>
          <p>
            Para cada amigo que se cadastrar com o seu link, você ganha{' '}
            <b>{formatG(200)}</b> na hora. Você já trouxe <b>{convidados}</b>{' '}
            {convidados === 1 ? 'jogador' : 'jogadores'} para o Puro Sangue.
          </p>
          <p style={{ wordBreak: 'break-all' }}>
            <b>
              www.purosangueharas.com.br/cadastro?convite=
              {profile.convite_codigo}
            </b>
          </p>
          <button className="btn" onClick={copiarConvite}>
            🔗 Copiar meu link de convite
          </button>
          {progressoDiv && (
            <div style={{ marginTop: '1rem' }}>
              {progressoDiv.proximo_marco != null ? (
                <p className="small" style={{ margin: '0 0 4px' }}>
                  📣 Próximo marco: <b>{progressoDiv.proximo_marco} convidados</b>{' '}
                  — faltam <b>{progressoDiv.faltam}</b>. Você também ganha{' '}
                  <b>10% de comissão</b> sobre os pacotes de G$ dos seus
                  convidados!
                </p>
              ) : (
                <p className="small" style={{ margin: '0 0 4px' }}>
                  👑 Você atingiu <b>todos os marcos</b> do Programa de
                  Divulgadores!
                </p>
              )}
              <div
                style={{
                  background: '#14210f',
                  border: '1px solid #3a4a2a',
                  borderRadius: 8,
                  height: 12,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${
                      progressoDiv.proximo_marco == null
                        ? 100
                        : Math.min(
                            100,
                            Math.round(
                              (progressoDiv.total / progressoDiv.proximo_marco) * 100,
                            ),
                          )
                    }%`,
                    background: 'linear-gradient(90deg,#b8860b,#f7c54a)',
                    transition: 'width 0.4s',
                  }}
                />
              </div>
              <p style={{ marginTop: 8 }}>
                <Link className="btn secondary" href="/divulgue">
                  📣 Ver o Programa de Divulgadores
                </Link>
              </p>
            </div>
          )}
        </div>
      )}

      {profile?.video_url ? (
        <>
          <h2>🎬 Vídeo do haras</h2>
          <video
            src={profile.video_url}
            autoPlay
            muted
            loop
            playsInline
            controls
            style={{
              width: '100%',
              maxWidth: 430,
              display: 'block',
              margin: '0 auto',
              borderRadius: 14,
              border: '1px solid var(--border)',
              background: '#000',
            }}
          />
          <p className="small muted" style={{ textAlign: 'center' }}>
            Toque no 🔊 do vídeo para assistir com som.
          </p>
        </>
      ) : null}

      <h2>Equipe do haras</h2>
      {cuidadores.length === 0 ? (
        <p className="muted">
          Nenhum cuidador contratado ainda. Em breve: contrate tratadores e
          treinadores para cuidar do seu plantel.
        </p>
      ) : (
        <div className="grid">
          {cuidadores.map((c, i) => (
            <div className="card" key={`${c.nome}-${i}`}>
              <h3>
                {c.nome} <span className="badge vip">{c.nivel}</span>
              </h3>
              <p className="small muted">{c.funcao}</p>
              {c.descricao ? <p className="small">{c.descricao}</p> : null}
            </div>
          ))}
        </div>
      )}
      {msg && <p className="ok">{msg}</p>}
      {erro && <p className="error">{erro}</p>}

      <h2>Meu plantel</h2>
      {horses.length === 0 ? (
        <p className="muted">Nenhum cavalo ainda. Compre o primeiro exemplar na Loja abaixo.</p>
      ) : (
        <div className="grid">
          {horses.map((h) => {
            const energia = energiaEfetiva(h);
            const temEnergia = typeof h.energia === 'number';
            const idadeEf = idadeEfetivaMeses(h);
            const nascidoNoJogo = Boolean(h.pai_id || h.mae_id);
            const nomePai =
              (h.pai_id && horses.find((x) => x.id === h.pai_id)?.nome) ||
              h.sire_name ||
              '—';
            const nomeMae =
              (h.mae_id && horses.find((x) => x.id === h.mae_id)?.nome) ||
              h.dam_name ||
              '—';
            const qtdRacao =
              inventario.find((e) => e.item.id === 'racao-premium')?.quantidade ?? 0;
            const qtdSupl =
              inventario.find((e) => e.item.id === 'suplemento-performance')
                ?.quantidade ?? 0;
            return (
            <div className="card" key={h.id}>
              {fotoRaca(h.breed) ? (
                <img
                  className="foto-cavalo"
                  src={fotoRaca(h.breed)}
                  alt={`${h.nome} — ${nomeRaca(h.breed)}`}
                  loading="lazy"
                />
              ) : null}
              <h3>
                {h.nome} <SeloClasse cavalo={h} />{' '}
                {idadeEf < 12 &&
                  (nascidoNoJogo ? (
                    <span className="badge">
                      🐣 Potro — {idadeEf} meses (estreia aos 12)
                    </span>
                  ) : (
                    <span className="badge">Potro</span>
                  ))}{' '}
                {h.wins >= 3 && <span className="badge vip">Cavalo de Ouro</span>}
              </h3>
              <p className="small muted">
                {nomeRaca(h.breed)} — {h.pelagem} — {h.sexo === 'M' ? 'Garanhão' : 'Égua'} —{' '}
                {textoIdade(idadeEf)}
              </p>
              <p className="small">
                {nascidoNoJogo ? (
                  <>
                    {h.sexo === 'M' ? 'Filho' : 'Filha'} de {nomePai} × {nomeMae}
                  </>
                ) : (
                  <>Pai: {h.sire_name || '—'} · Mãe: {h.dam_name || '—'}</>
                )}
                <br />
                Vel. {h.velocidade} · Res. {h.resistencia} · Arr. {h.arranque} · Temp.{' '}
                {h.temperamento}
                <br />
                Vitórias: {h.wins} (+{formatG(winBonusDaRaca(h.breed))} por vitória)
              </p>
              <p>
                Valor de mercado: <span className="preco-g">{formatG(h.valor_mercado_g)}</span>
              </p>
              {temEnergia && (
                <div style={{ margin: '0.4rem 0 0.7rem' }}>
                  <p className="small" style={{ margin: '0 0 4px' }}>
                    ⚡ Energia: <b>{energia}</b>/100
                    {energia < 30 ? (
                      <span style={{ color: '#f87171' }}>
                        {' '}
                        — precisa descansar (mín. 30 p/ correr)
                      </span>
                    ) : (
                      <span className="muted"> — pronto para correr</span>
                    )}
                  </p>
                  <div
                    style={{
                      background: '#14210f',
                      border: '1px solid #3a4a2a',
                      borderRadius: 8,
                      height: 12,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${energia}%`,
                        background:
                          energia >= 30
                            ? 'linear-gradient(90deg,#b8860b,#f7c54a)'
                            : 'linear-gradient(90deg,#7f1d1d,#f87171)',
                        transition: 'width 0.4s',
                      }}
                    />
                  </div>
                  {energia < 100 && (qtdRacao > 0 || qtdSupl > 0) && (
                    <p style={{ marginTop: 8 }}>
                      {qtdRacao > 0 && (
                        <button
                          className="btn secondary"
                          disabled={ocupado}
                          onClick={() =>
                            acao(
                              () =>
                                getSupabase().rpc('usar_item', {
                                  p_slug: 'racao-premium',
                                  p_horse_id: h.id,
                                }),
                              `🍽️ ${h.nome} comeu a ração: energia restaurada!`,
                            )
                          }
                        >
                          🍽️ Usar ração (+30) · x{qtdRacao}
                        </button>
                      )}{' '}
                      {qtdSupl > 0 && (
                        <button
                          className="btn secondary"
                          disabled={ocupado}
                          onClick={() =>
                            acao(
                              () =>
                                getSupabase().rpc('usar_item', {
                                  p_slug: 'suplemento-performance',
                                  p_horse_id: h.id,
                                }),
                              `💊 ${h.nome} tomou o suplemento: energia restaurada!`,
                            )
                          }
                        >
                          💊 Usar suplemento (+60) · x{qtdSupl}
                        </button>
                      )}
                    </p>
                  )}
                  {energia < 100 && qtdRacao === 0 && qtdSupl === 0 && (
                    <p className="small muted" style={{ marginTop: 6 }}>
                      Sem ração/suplemento no inventário — compre na Loja em G$
                      abaixo ou deixe o cavalo descansar (a energia volta
                      sozinha, +10 por hora).
                    </p>
                  )}
                </div>
              )}
              {temTreino(h) &&
                (() => {
                  const feitos = treinosHoje(h);
                  const semEnergia = energia < ENERGIA_MINIMA_TREINO;
                  const noLimite = feitos >= TREINOS_MAX_DIA;
                  return (
                    <div style={{ margin: '0.2rem 0 0.7rem' }}>
                      <p className="small" style={{ margin: '0 0 4px' }}>
                        🏋️ <b>Treinar</b>{' '}
                        <span className="muted">
                          · treinos hoje: {feitos}/{TREINOS_MAX_DIA} · cada
                          treino +1 no atributo e ⚡{CUSTO_ENERGIA_TREINO}
                        </span>
                      </p>
                      <p style={{ margin: 0 }}>
                        {ATRIBUTOS_TREINAVEIS.map((a) => (
                          <button
                            key={a.id}
                            className="btn secondary"
                            style={{ marginRight: 6, marginBottom: 6 }}
                            disabled={
                              ocupado ||
                              semEnergia ||
                              noLimite ||
                              h[a.id] >= ATRIBUTO_MAXIMO
                            }
                            onClick={() =>
                              acao(
                                () =>
                                  getSupabase().rpc('treinar_cavalo', {
                                    p_horse_id: h.id,
                                    p_atributo: a.id,
                                  }),
                                `🏋️ ${h.nome} treinou ${a.rotulo}: ${h[a.id]} → ${h[a.id] + 1}!`,
                              )
                            }
                          >
                            {a.rotulo} +1 · ⚡{CUSTO_ENERGIA_TREINO}
                          </button>
                        ))}
                      </p>
                      {noLimite ? (
                        <p className="small muted" style={{ margin: 0 }}>
                          Limite de treinos de hoje atingido — volte amanhã!
                        </p>
                      ) : semEnergia ? (
                        <p className="small muted" style={{ margin: 0 }}>
                          Energia baixa para treinar (mín.{' '}
                          {ENERGIA_MINIMA_TREINO}) — descanse ou use
                          ração/suplemento.
                        </p>
                      ) : null}
                    </div>
                  );
                })()}
              {anunciados.has(h.id) ? (
                <p className="small muted">Anunciado no Mercado</p>
              ) : (
                <p>
                  <input
                    type="number"
                    min={1}
                    placeholder="Preço em G$"
                    value={precos[h.id] || ''}
                    onChange={(e) => setPrecos({ ...precos, [h.id]: e.target.value })}
                    style={{ width: 130, padding: '0.45rem', marginRight: 8, background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }}
                  />
                  <button
                    className="btn secondary"
                    disabled={ocupado}
                    onClick={() =>
                      acao(
                        () =>
                          getSupabase().rpc('anunciar_cavalo', {
                            p_horse_id: h.id,
                            p_preco_g: Number(precos[h.id] || 0),
                          }),
                        'Cavalo anunciado no Mercado.',
                      )
                    }
                  >
                    Anunciar
                  </button>
                </p>
              )}
            </div>
            );
          })}
        </div>
      )}

      {coberturaAtiva && (
        <>
          <h2>🐴 Cobertura — criar um potro</h2>
          <div className="card" style={{ maxWidth: 560 }}>
            <p className="small muted" style={{ marginTop: 0 }}>
              Cruze um garanhão e uma égua do seu plantel — os dois adultos
              (24 meses ou mais, contando o tempo de jogo). O potro herda a
              genética dos pais e só estreia nas corridas aos 12 meses. A
              égua gasta 30 de energia e descansa 7 dias entre coberturas.
            </p>
            <p className="small" style={{ margin: '0.4rem 0' }}>
              <label>
                Garanhão (pai)
                <select
                  value={paiSel}
                  onChange={(e) => setPaiSel(e.target.value)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '0.45rem',
                    marginTop: 4,
                    background: 'var(--bg-2)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    color: 'var(--text)',
                  }}
                >
                  <option value="">Selecione o garanhão…</option>
                  {garanhoes.map((h) => {
                    const motivo = motivoPai(h);
                    return (
                      <option key={h.id} value={h.id} disabled={Boolean(motivo)}>
                        {h.nome} — {textoIdade(idadeEfetivaMeses(h))}
                        {motivo ? ` · ${motivo}` : ''}
                      </option>
                    );
                  })}
                </select>
              </label>
            </p>
            <p className="small" style={{ margin: '0.4rem 0' }}>
              <label>
                Égua (mãe)
                <select
                  value={maeSel}
                  onChange={(e) => setMaeSel(e.target.value)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '0.45rem',
                    marginTop: 4,
                    background: 'var(--bg-2)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    color: 'var(--text)',
                  }}
                >
                  <option value="">Selecione a égua…</option>
                  {eguas.map((h) => {
                    const motivo = motivoMae(h);
                    return (
                      <option key={h.id} value={h.id} disabled={Boolean(motivo)}>
                        {h.nome} — {textoIdade(idadeEfetivaMeses(h))} · ⚡{' '}
                        {energiaEfetiva(h)}
                        {motivo ? ` · ${motivo}` : ''}
                      </option>
                    );
                  })}
                </select>
              </label>
            </p>
            <p className="small" style={{ margin: '0.4rem 0' }}>
              <label>
                Nome do potro
                <input
                  type="text"
                  value={nomePotro}
                  maxLength={40}
                  placeholder="Ex.: Herdeiro do Trovão"
                  onChange={(e) => setNomePotro(e.target.value)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '0.45rem',
                    marginTop: 4,
                    background: 'var(--bg-2)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    color: 'var(--text)',
                  }}
                />
              </label>
            </p>
            <p style={{ margin: '0.6rem 0 0' }}>
              <button className="btn" disabled={ocupado || !podeCruzar} onClick={cruzar}>
                🐴 Cruzar — {formatG(CUSTO_COBERTURA_G)}
              </button>{' '}
              {(profile?.saldo_g ?? 0) < CUSTO_COBERTURA_G && (
                <span className="small" style={{ color: '#f87171' }}>
                  Saldo insuficiente (você tem {formatG(profile?.saldo_g ?? 0)}).
                </span>
              )}
            </p>
            {garanhoes.length === 0 && (
              <p className="small muted">Você não tem nenhum garanhão no plantel.</p>
            )}
            {eguas.length === 0 && (
              <p className="small muted">Você não tem nenhuma égua no plantel.</p>
            )}
          </div>
        </>
      )}

      <h2>Inventário</h2>
      {inventario.length === 0 ? (
        <p className="muted">Nenhum item ainda.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Item</th><th>Quantidade</th></tr>
          </thead>
          <tbody>
            {inventario.map((e) => (
              <tr key={e.item.id}>
                <td>{e.item.nome}</td>
                <td>{e.quantidade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Loja em G$ — cavalos</h2>
      <div className="grid">
        {catalogo.map((c) => (
          <div className="card" key={c.id}>
            <h3>
              {c.nome} <SeloClasse cavalo={c} />
            </h3>
            <p className="small muted">
              {nomeRaca(c.breed)} — {c.pelagem} — Pai: {c.sire_name} · Mãe: {c.dam_name}
            </p>
            <p className="small">
              Vel. {c.velocidade} · Res. {c.resistencia} · Arr. {c.arranque} · Temp. {c.temperamento}
            </p>
            <p className="preco">{formatG(precoG(c.preco_g))}</p>
            <button
              className="btn"
              disabled={ocupado || c.id.startsWith('lib-')}
              onClick={() =>
                acao(
                  () => getSupabase().rpc('comprar_cavalo_g', { p_catalog_id: c.id }),
                  `${c.nome} agora é do seu haras!`,
                )
              }
            >
              Comprar com G$
            </button>
          </div>
        ))}
      </div>

      <h2>Loja em G$ — itens</h2>
      <div className="grid">
        {itens.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.nome}</h3>
            <p>{item.descricao}</p>
            <p className="preco">{formatG(precoG(item.preco_g))}</p>
            <button
              className="btn"
              disabled={ocupado}
              onClick={() =>
                acao(
                  () => getSupabase().rpc('comprar_item_g', { p_item_id: item.id }),
                  `${item.nome} adicionado ao inventário.`,
                )
              }
            >
              Comprar com G$
            </button>
          </div>
        ))}
      </div>

      <h2>Mercado entre jogadores (G$)</h2>
      <p className="muted small">
        Comissão do Mercado: 5% em G$ sobre a venda (queimada — não é
        dinheiro real). Negociações são somente em G$.
      </p>
      {mercado.length === 0 ? (
        <p className="muted">Nenhum cavalo de outros criadores à venda no momento.</p>
      ) : (
        <div className="grid">
          {mercado.map((l) => {
            const ref = l.cavalo
              ? refPreco(l.preco_g, l.cavalo.valor_mercado_g)
              : null;
            return (
            <div className="card" key={l.id}>
              <h3>
                {l.cavalo?.nome || 'Cavalo'}{' '}
                {l.cavalo && <SeloClasse cavalo={l.cavalo} />}
              </h3>
              <p className="small muted">
                {l.cavalo ? `${nomeRaca(l.cavalo.breed)} — ${l.cavalo.pelagem} — ${l.cavalo.wins} vitórias` : ''}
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
              <button
                className="btn"
                disabled={ocupado}
                onClick={() =>
                  acao(
                    () => getSupabase().rpc('comprar_anuncio', { p_listing_id: l.id }),
                    'Compra concluída no Mercado!',
                  )
                }
              >
                Comprar
              </button>
            </div>
            );
          })}
        </div>
      )}
      {meusAnuncios.filter((l) => l.status === 'ativo').length > 0 && (
        <>
          <h3>Meus anúncios ativos</h3>
          <table>
            <thead>
              <tr><th>Cavalo</th><th>Preço</th><th></th></tr>
            </thead>
            <tbody>
              {meusAnuncios
                .filter((l) => l.status === 'ativo')
                .map((l) => (
                  <tr key={l.id}>
                    <td>{l.cavalo?.nome || l.horse_id}</td>
                    <td>{formatG(l.preco_g)}</td>
                    <td>
                      <button
                        className="btn secondary"
                        disabled={ocupado}
                        onClick={() =>
                          acao(
                            () => getSupabase().rpc('cancelar_anuncio', { p_listing_id: l.id }),
                            'Anúncio cancelado.',
                          )
                        }
                      >
                        Cancelar
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </>
      )}
    </>
  );
}
