'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import PeixePirarucu from '../../components/PeixePirarucu';
import { formatG } from '../../lib/catalogo';
import { energiaEfetiva } from '../../lib/energia';
import {
  CANTEIROS_TOTAL,
  CULTURAS,
  EMOJI_FASE_PEIXE,
  ESPECIES_PEIXE,
  MILHO_PARA_RACAO,
  PRECO_RACAO_PEIXE_G,
  ROTULO_FASE_PEIXE,
  culturaPorSlug,
  especiePorSlug,
  fasePeixe,
  formatarContagem,
  mensagemErroFazendinha,
  progressoPeixe,
  progressoPlantio,
  type PeixeLote,
  type Plantio,
} from '../../lib/fazendinha';
import {
  MAX_GALINHAS,
  PRECO_GALINHA_G,
  PRECO_VENDA_OVO_G,
  TETO_OVOS,
  ovosProntos,
  type Galinheiro,
} from '../../lib/galinheiro';
import type { Horse, Profile } from '../../lib/types';
import CenaFazendinha from '../../components/CenaFazendinha';

// Barra de progresso no mesmo padrão visual do Programa de Divulgadores.
function BarraProgresso({ fracao }: { fracao: number }) {
  return (
    <div
      style={{
        background: '#14210f',
        border: '1px solid #3a4a2a',
        borderRadius: 8,
        height: 10,
        overflow: 'hidden',
        margin: '0.4rem 0',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${Math.round(Math.min(1, Math.max(0, fracao)) * 100)}%`,
          background: 'linear-gradient(90deg,#b8860b,#f7c54a)',
          transition: 'width 0.4s',
        }}
      />
    </div>
  );
}

// Erros das RPCs que usam exceção (ex.: usar_item) chegam como
// "codigo: mensagem" — devolve a mensagem limpa, sem o prefixo.
function mensagemDeExcecao(message: string): string {
  return message.replace(/^.*?:\s*/, '') || 'Não foi possível concluir.';
}

export default function FazendinhaPage() {
  const [carregando, setCarregando] = useState(true);
  const [logado, setLogado] = useState(false);
  const [semMigracao, setSemMigracao] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [plantios, setPlantios] = useState<Plantio[]>([]);
  const [lotes, setLotes] = useState<PeixeLote[]>([]);
  const [galinheiro, setGalinheiro] = useState<Galinheiro | null>(null);
  const [estoque, setEstoque] = useState<Record<string, number>>({});
  const [horses, setHorses] = useState<Horse[]>([]);
  const [cavaloSel, setCavaloSel] = useState('');
  const [qtdCompra, setQtdCompra] = useState<Record<string, string>>({
    tilapia: '5',
    tambaqui: '2',
    pirarucu: '1',
  });
  const [msg, setMsg] = useState('');
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [comprandoSlug, setComprandoSlug] = useState<string | null>(null);
  const [ocupadoGalinha, setOcupadoGalinha] = useState(false);
  const [msgGalinha, setMsgGalinha] = useState<{ texto: string; erro: boolean } | null>(null);

  async function acaoGalinha(fn: () => PromiseLike<{ data: unknown; error: { message: string } | null }>, sucesso: string) {
    setOcupadoGalinha(true);
    setMsgGalinha(null);
    const { data, error } = await fn();
    setOcupadoGalinha(false);
    if (error) {
      setMsgGalinha({ texto: mensagemDeExcecao(error.message), erro: true });
      return;
    }
    const res = data as { ok?: boolean; erro?: string } | null;
    if (res && res.ok === false) {
      setMsgGalinha({ texto: mensagemErroFazendinha(res.erro), erro: true });
      return;
    }
    setMsgGalinha({ texto: sucesso, erro: false });
    carregar();
  }
  const [msgPeixe, setMsgPeixe] = useState<{ slug: string; texto: string; erro: boolean } | null>(null);

  // Compra de alevinos INDEPENDENTE por especie: cada botao tem seu
  // proprio estado (sem travar os outros) e o retorno aparece no cartao.
  async function comprarPeixe(slug: string, nome: string, emoji: string) {
    setComprandoSlug(slug);
    setMsgPeixe(null);
    const { data, error } = await getSupabase().rpc('comprar_alevinos', {
      p_especie: slug,
      p_qtd: Math.max(1, Math.floor(Number(qtdCompra[slug]) || 1)),
    });
    setComprandoSlug(null);
    if (error) {
      setMsgPeixe({ slug, texto: mensagemDeExcecao(error.message), erro: true });
      return;
    }
    const res = data as { ok?: boolean; erro?: string } | null;
    if (res && res.ok === false) {
      setMsgPeixe({ slug, texto: mensagemErroFazendinha(res.erro), erro: true });
      return;
    }
    setMsgPeixe({ slug, texto: `${emoji} Alevinos de ${nome.toLowerCase()} no tanque!`, erro: false });
    carregar();
  }
  const [agora, setAgora] = useState(() => new Date());

  // Relógio da página: atualiza as contagens regressivas a cada 30s.
  useEffect(() => {
    const t = setInterval(() => setAgora(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  const carregar = useCallback(async () => {
    const supabase = getSupabase();
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) {
      setLogado(false);
      setCarregando(false);
      return;
    }
    const uid = sess.session.user.id;
    setLogado(true);

    // Presente de boas-vindas (idempotente): quem já recebeu recebe
    // { ok:false, erro:'ja_recebeu' }, que é ignorado aqui.
    await supabase.rpc('presente_fazenda');

    const [plt, pq, inv, hs, prof, gal] = await Promise.all([
      supabase.from('plantios').select('*').eq('owner_id', uid).order('canteiro'),
      supabase.from('peixes_lotes').select('*').eq('owner_id', uid).order('iniciado_em'),
      supabase.from('inventory').select('*').eq('profile_id', uid),
      supabase.from('horses').select('*').eq('owner_id', uid).order('valor_mercado_g', { ascending: false }),
      supabase.from('profiles').select('*').eq('id', uid).single(),
      supabase.from('galinheiro').select('*').eq('owner_id', uid).maybeSingle(),
    ]);
    // Migration ainda não aplicada: as tabelas não existem → avisa e para.
    if (plt.error || pq.error) {
      setSemMigracao(true);
      setCarregando(false);
      return;
    }
    setPlantios((plt.data as Plantio[]) || []);
    setLotes((pq.data as PeixeLote[]) || []);
    // Galinheiro degrada com elegância: se a tabela ainda não existir
    // (migration do galinheiro pendente), a seção mostra 0 galinhas e
    // os botões devolvem o erro da RPC ao serem clicados.
    setGalinheiro(!gal.error && gal.data ? (gal.data as Galinheiro) : null);
    const mapa: Record<string, number> = {};
    for (const e of (inv.data as { item_id: string; quantidade: number }[]) || []) {
      mapa[e.item_id] = e.quantidade;
    }
    setEstoque(mapa);
    if (hs.data) {
      setHorses(hs.data as Horse[]);
      if (!cavaloSel && hs.data.length) setCavaloSel((hs.data[0] as Horse).id);
    }
    if (prof.data) setProfile(prof.data as Profile);
    setCarregando(false);
    // cavaloSel entra só como leitura inicial; não é dependência do reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setCarregando(false);
      return;
    }
    carregar();
  }, [carregar]);

  // Executa uma RPC da Fazendinha (retorno { ok, erro }) com feedback.
  async function executar(
    fn: () => PromiseLike<{
      data: unknown;
      error: { message: string } | null;
    }>,
    sucesso: string,
  ) {
    setErro('');
    setMsg('');
    setOcupado(true);
    const { data, error } = await fn();
    setOcupado(false);
    if (error) {
      setErro(mensagemDeExcecao(error.message));
      return;
    }
    const res = data as { ok?: boolean; erro?: string } | null;
    if (res && res.ok === false) {
      setErro(mensagemErroFazendinha(res.erro));
      return;
    }
    if (sucesso) setMsg(sucesso);
    carregar();
  }

  // usar_item usa o padrão antigo (exceção com prefixo "codigo: msg").
  async function alimentarCavalo(slug: string) {
    if (!cavaloSel) {
      setErro('Escolha um cavalo para alimentar.');
      return;
    }
    setErro('');
    setMsg('');
    setOcupado(true);
    const { data, error } = await getSupabase().rpc('usar_item', {
      p_slug: slug,
      p_horse_id: cavaloSel,
    });
    setOcupado(false);
    if (error) {
      setErro(mensagemDeExcecao(error.message));
      return;
    }
    const cavalo = horses.find((h) => h.id === cavaloSel);
    const energia = (data as { energia?: number })?.energia;
    setMsg(
      `🐴 ${cavalo?.nome ?? 'Cavalo'} alimentado! Energia agora: ${energia ?? '?'}/100.`,
    );
    carregar();
  }

  if (!isSupabaseConfigured()) {
    return (
      <>
        <h1>🌱 Minha Fazendinha</h1>
        <p className="notice">
          A Fazendinha será ativada quando o banco de dados do Puro Sangue
          for configurado (ver README — checklist de go-live).
        </p>
      </>
    );
  }
  if (carregando) return <p className="muted">Carregando sua fazendinha...</p>;
  if (!logado) {
    return (
      <>
        <h1>🌱 Minha Fazendinha</h1>
        <p className="notice">
          Você precisa entrar para cuidar da sua fazendinha.{' '}
          <Link href="/entrar">Entrar</Link> ou{' '}
          <Link href="/cadastro">criar conta</Link>.
        </p>
      </>
    );
  }
  if (semMigracao) {
    return (
      <>
        <h1>🌱 Minha Fazendinha</h1>
        <p className="notice">
          🌧️ A Fazendinha está sendo plantada... volte em instantes!
        </p>
      </>
    );
  }

  // Colheita a partir da vista visual: tocar num canteiro PRONTO na
  // cena chama a mesma lógica do botão "🧺 Colher" dos cards.
  function colherDaVista(p: { canteiro: number; cultura: string }) {
    const plantio = plantios.find(
      (pl) => pl.canteiro === p.canteiro && pl.cultura === p.cultura,
    );
    if (!plantio) return;
    const cultura = culturaPorSlug(plantio.cultura);
    executar(
      () =>
        getSupabase().rpc('colher_plantio', {
          p_plantio_id: plantio.id,
        }),
      `${cultura?.emoji} Colheita feita! +${cultura?.colheitaQtd} ${cultura?.nome.toLowerCase()} no estoque.`,
    );
  }

  const racaoPeixe = estoque['racao-peixe'] ?? 0;
  const milhoEstoque = estoque['milho'] ?? 0;
  const numGalinhas = galinheiro?.galinhas ?? 0;
  const ovosProntosQtd = galinheiro
    ? ovosProntos(galinheiro.galinhas, galinheiro.ultima_coleta, agora)
    : 0;
  const ovosEstoque = estoque['ovos'] ?? 0;
  const cavaloSelecionado = horses.find((h) => h.id === cavaloSel);

  return (
    <>
      <h1>🌱 Minha Fazendinha</h1>
      <p className="muted">
        Plante, colha e crie peixes: a produção alimenta seus cavalos e o
        excedente vira G$. Saldo atual: <b>{formatG(profile?.saldo_g ?? 0)}</b>
      </p>
      {msg && <p className="notice">{msg}</p>}
      {erro && (
        <p className="notice" style={{ borderColor: '#a33' }}>
          {erro}
        </p>
      )}

      <CenaFazendinha plantios={plantios} lotes={lotes} onColher={colherDaVista} />

      <h2>🌱 Minha Plantação</h2>
      <div className="grid">
        {Array.from({ length: CANTEIROS_TOTAL }, (_, i) => i + 1).map((n) => {
          const plantio = plantios.find((p) => p.canteiro === n);
          if (!plantio) {
            return (
              <div className="card" key={n}>
                <h3>🟫 Canteiro {n} — livre</h3>
                <p className="small muted">O que você quer plantar?</p>
                {CULTURAS.map((c) => (
                  <p key={c.slug} style={{ margin: '0.3rem 0' }}>
                    <button
                      className="btn secondary"
                      disabled={ocupado}
                      onClick={() =>
                        executar(
                          () =>
                            getSupabase().rpc('plantar', {
                              p_canteiro: n,
                              p_cultura: c.slug,
                            }),
                          `${c.emoji} ${c.nome} plantado no canteiro ${n}!`,
                        )
                      }
                    >
                      {c.emoji} {c.nome} — {formatG(c.custoSemente)} · {c.tempoHoras}h
                    </button>
                  </p>
                ))}
              </div>
            );
          }
          const cultura = culturaPorSlug(plantio.cultura);
          const prog = progressoPlantio(plantio, agora);
          return (
            <div className="card" key={n}>
              <h3>
                {cultura?.emoji ?? '🌱'} Canteiro {n} — {cultura?.nome ?? plantio.cultura}
              </h3>
              <BarraProgresso fracao={prog.fracao} />
              {prog.pronto ? (
                <>
                  <p className="small">✅ Pronto para colher: {cultura?.colheitaQtd}{' '}
                    {cultura?.emoji} {cultura?.nome.toLowerCase()}!</p>
                  <button
                    className="btn"
                    disabled={ocupado}
                    onClick={() =>
                      executar(
                        () =>
                          getSupabase().rpc('colher_plantio', {
                            p_plantio_id: plantio.id,
                          }),
                        `${cultura?.emoji} Colheita feita! +${cultura?.colheitaQtd} ${cultura?.nome.toLowerCase()} no estoque.`,
                      )
                    }
                  >
                    🧺 Colher
                  </button>
                </>
              ) : (
                <p className="small muted">
                  ⏳ Falta {formatarContagem(prog.restanteMs)} para colher.
                </p>
              )}
            </div>
          );
        })}
      </div>

      <h2>🐟 Meu Tanque</h2>
      {lotes.length === 0 ? (
        <p className="muted">
          Nenhum peixe no tanque ainda. Compre alevinos abaixo para começar!
        </p>
      ) : (
        <div className="grid">
          {lotes.map((lote) => {
            const especie = especiePorSlug(lote.especie);
            const prog = progressoPeixe(lote, agora);
            const fase = fasePeixe(lote, agora);
            return (
              <div className="card" key={lote.id}>
                <h3>
                  {lote.especie === 'pirarucu' ? (
                    <PeixePirarucu largura={36} />
                  ) : (
                    (especie?.emoji ?? '🐟')
                  )}{' '}
                  {especie?.nome ?? lote.especie} ×{' '}
                  {lote.quantidade}
                </h3>
                <p className="small">
                  {EMOJI_FASE_PEIXE[fase]} Fase: <b>{ROTULO_FASE_PEIXE[fase]}</b>
                  {prog.pronto
                    ? ' — prontos para pescar!'
                    : ` · ⏳ adulto em ${formatarContagem(prog.restanteMs)}`}
                </p>
                <BarraProgresso fracao={prog.fracao} />
                <p style={{ margin: '0.3rem 0' }}>
                  <button
                    className="btn secondary"
                    disabled={ocupado || racaoPeixe < 1}
                    title={
                      racaoPeixe < 1
                        ? 'Sem ração de peixe no estoque'
                        : 'Consome 1 ração e adianta 20% do crescimento'
                    }
                    onClick={() =>
                      executar(
                        () =>
                          getSupabase().rpc('alimentar_peixes', {
                            p_lote_id: lote.id,
                          }),
                        '🐟 Peixes alimentados! Crescimento adiantado.',
                      )
                    }
                  >
                    🍽️ Alimentar (1 ração)
                  </button>{' '}
                  {prog.pronto && (
                    <button
                      className="btn"
                      disabled={ocupado}
                      onClick={() =>
                        executar(
                          () =>
                            getSupabase().rpc('pescar_lote', {
                              p_lote_id: lote.id,
                            }),
                          `🎣 Pescaria feita! ${lote.quantidade} ${especie?.nome.toLowerCase()} vendidos.`,
                        )
                      }
                    >
                      🎣 Pescar ({formatG((especie?.precoVenda ?? 0) * lote.quantidade)})
                    </button>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      )}

      <div className="card" style={{ margin: '1rem 0' }}>
        <h3 style={{ marginTop: 0 }}>🐟 Ração de peixe: {racaoPeixe} no estoque</h3>
        <p className="small muted">
          Produza com o milho da fazenda ({MILHO_PARA_RACAO} 🌽 → 1 ração) ou
          compre na Loja em G$ por {formatG(PRECO_RACAO_PEIXE_G)}.
        </p>
        <button
          className="btn secondary"
          disabled={ocupado || milhoEstoque < MILHO_PARA_RACAO}
          onClick={() =>
            executar(
              () => getSupabase().rpc('produzir_racao_peixe'),
              '🐟 Ração de peixe produzida! (3 🌽 → 1 ração)',
            )
          }
        >
          🌽 Produzir ração ({milhoEstoque} milho no estoque)
        </button>
      </div>

      <h3>Comprar alevinos</h3>
      <div className="grid">
        {ESPECIES_PEIXE.map((e) => (
          <div className="card" key={e.slug}>
            <h3>
              {e.slug === 'pirarucu' ? (
                <PeixePirarucu largura={36} />
              ) : (
                e.emoji
              )}{' '}
              {e.nome}
            </h3>
            <p className="small muted">
              Cresce em {e.tempoHoras}h · adulto vende por {formatG(e.precoVenda)}
            </p>
            <p>
              <label className="small">
                Quantidade{' '}
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={qtdCompra[e.slug] ?? '1'}
                  onChange={(ev) =>
                    setQtdCompra((q) => ({ ...q, [e.slug]: ev.target.value }))
                  }
                  style={{ width: 64 }}
                />
              </label>{' '}
              <button
                className="btn"
                disabled={comprandoSlug === e.slug}
                onClick={() => comprarPeixe(e.slug, e.nome, e.emoji)}
              >
                {comprandoSlug === e.slug
                  ? '⏳ Comprando...'
                  : `Comprar (${formatG(e.precoCompra)}/un)`}
              </button>
            </p>
            {msgPeixe && msgPeixe.slug === e.slug && (
              <p
                className="small"
                style={{
                  fontWeight: 700,
                  color: msgPeixe.erro ? '#ff9c9c' : '#8be89b',
                  margin: '0.2rem 0 0',
                }}
              >
                {msgPeixe.erro ? '⚠️ ' : '✅ '}
                {msgPeixe.texto}
              </p>
            )}
          </div>
        ))}
      </div>

      <h2>🐔 Galinheiro</h2>
      <div className="card" style={{ margin: '1rem 0' }}>
        <h3 style={{ marginTop: 0 }}>
          🐔 {numGalinhas} {numGalinhas === 1 ? 'galinha' : 'galinhas'} · 🥚{' '}
          {ovosProntosQtd} {ovosProntosQtd === 1 ? 'ovo pronto' : 'ovos prontos'}
          {ovosEstoque > 0 && (
            <span className="small muted"> · {ovosEstoque} no estoque</span>
          )}
        </h3>
        <p className="small muted">
          Cada galinha põe 1 ovo a cada 6h, acumulando até {TETO_OVOS} ovos.
          Os ovos coletados vão para o estoque e vendem por{' '}
          {formatG(PRECO_VENDA_OVO_G)}/un. Máximo de {MAX_GALINHAS} galinhas.
        </p>
        <p style={{ margin: '0.3rem 0' }}>
          <button
            className="btn"
            disabled={ocupadoGalinha || numGalinhas >= MAX_GALINHAS}
            title={
              numGalinhas >= MAX_GALINHAS
                ? 'Galinheiro cheio (máximo de 10 galinhas)'
                : 'Compra uma galinha poedeira'
            }
            onClick={() =>
              acaoGalinha(
                () => getSupabase().rpc('comprar_galinha'),
                '🐔 Galinha nova no galinheiro!',
              )
            }
          >
            {ocupadoGalinha
              ? '⏳ Processando...'
              : numGalinhas >= MAX_GALINHAS
                ? `🐔 Galinheiro cheio (${MAX_GALINHAS}/${MAX_GALINHAS})`
                : `🐔 Comprar galinha — ${formatG(PRECO_GALINHA_G)}`}
          </button>{' '}
          <button
            className="btn secondary"
            disabled={ocupadoGalinha || ovosProntosQtd < 1}
            title={
              ovosProntosQtd < 1
                ? 'Ainda não há ovos prontos (1 ovo por galinha a cada 6h)'
                : 'Coleta os ovos prontos para o estoque'
            }
            onClick={() =>
              acaoGalinha(
                () => getSupabase().rpc('coletar_ovos'),
                `🥚 Coletou ${ovosProntosQtd} ${ovosProntosQtd === 1 ? 'ovo' : 'ovos'}! Já estão no estoque.`,
              )
            }
          >
            🥚 Coletar ovos ({ovosProntosQtd})
          </button>
        </p>
        {msgGalinha && (
          <p
            className="small"
            style={{ fontWeight: 700, color: msgGalinha.erro ? '#ff9c9c' : '#8be89b', margin: '0.2rem 0 0' }}
          >
            {msgGalinha.erro ? '⚠️ ' : '✅ '}
            {msgGalinha.texto}
          </p>
        )}
      </div>

      <h2>🎒 Meu Estoque da Fazenda</h2>
      <div className="grid">
        {CULTURAS.map((c) => {
          const qtd = estoque[c.slug] ?? 0;
          return (
            <div className="card" key={c.slug}>
              <h3>
                {c.emoji} {c.nome} × {qtd}
              </h3>
              <p className="small muted">
                Vende por {formatG(c.precoVenda)}/un · alimenta cavalo com +
                {c.energiaCavalo}⚡
              </p>
              <button
                className="btn secondary"
                disabled={ocupado || qtd < 1}
                onClick={() =>
                  executar(
                    () =>
                      getSupabase().rpc('vender_producao', {
                        p_slug: c.slug,
                        p_qtd: qtd,
                      }),
                    `${c.emoji} Vendeu ${qtd} ${c.nome.toLowerCase()} por ${formatG(c.precoVenda * qtd)}!`,
                  )
                }
              >
                💰 Vender tudo ({formatG(c.precoVenda * qtd)})
              </button>
            </div>
          );
        })}
        <div className="card">
          <h3>🥚 Ovos × {ovosEstoque}</h3>
          <p className="small muted">
            Coletados no galinheiro · vende por {formatG(PRECO_VENDA_OVO_G)}/un
          </p>
          <button
            className="btn secondary"
            disabled={ocupado || ovosEstoque < 1}
            onClick={() =>
              executar(
                () =>
                  getSupabase().rpc('vender_producao', {
                    p_slug: 'ovos',
                    p_qtd: ovosEstoque,
                  }),
                `🥚 Vendeu ${ovosEstoque} ovos por ${formatG(PRECO_VENDA_OVO_G * ovosEstoque)}!`,
              )
            }
          >
            💰 Vender tudo ({formatG(PRECO_VENDA_OVO_G * ovosEstoque)})
          </button>
        </div>
      </div>

      <div className="card" style={{ margin: '1rem 0' }}>
        <h3 style={{ marginTop: 0 }}>🐴 Alimentar um cavalo com a colheita</h3>
        {horses.length === 0 ? (
          <p className="muted">Você ainda não tem cavalos no plantel.</p>
        ) : (
          <>
            <p>
              <label className="small">
                Cavalo{' '}
                <select
                  value={cavaloSel}
                  onChange={(ev) => setCavaloSel(ev.target.value)}
                >
                  {horses.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.nome} (⚡ {energiaEfetiva(h)}/100)
                    </option>
                  ))}
                </select>
              </label>
              {cavaloSelecionado && (
                <span className="small muted">
                  {' '}
                  Energia atual: ⚡ {energiaEfetiva(cavaloSelecionado)}/100
                </span>
              )}
            </p>
            <p style={{ margin: '0.3rem 0' }}>
              {CULTURAS.map((c) => (
                <button
                  key={c.slug}
                  className="btn secondary"
                  style={{ marginRight: 8, marginBottom: 8 }}
                  disabled={ocupado || (estoque[c.slug] ?? 0) < 1 || !cavaloSel}
                  onClick={() => alimentarCavalo(c.slug)}
                >
                  {c.emoji} Dar {c.nome.toLowerCase()} (+{c.energiaCavalo}⚡) —{' '}
                  {estoque[c.slug] ?? 0} no estoque
                </button>
              ))}
            </p>
          </>
        )}
      </div>

      <p className="small muted">
        💡 Dica: visite outros haras em <Link href="/visitar">Visitar Haras</Link>{' '}
        e regue a fazendinha deles — você ganha {formatG(5)} e adianta a
        colheita do amigo em 30 minutos!
      </p>
    </>
  );
}
