import Link from 'next/link';
import SeletorIdiomaCapa from '../components/SeletorIdiomaCapa';
import MusicaCapa from '../components/MusicaCapa';
import InicioConteudo from '../components/InicioConteudo';

// Página inicial: apresentação do jogo, vitrine das raças e dos produtos
// da Loja oficial. Conteúdo estático (vem das libs) — funciona mesmo sem
// o Supabase configurado.
export default function HomePage() {
  return (
    <>
      <MusicaCapa />
      <section className="hero hero-capa" style={{ padding: 0, border: 'none', boxShadow: 'none' }}>
        {/* CAPA v2 (aprovada pelo Waldir em 2026-12-09): logotipo mais
            estreito e mais alto, cavalo mais alto e a CORRIDA AO VIVO
            embutida na capa — o <video> abaixo cobre exatamente a tela
            desenhada no poster (moldura dourada). Zonas de toque
            recalculadas para a nova altura (1080x1989).
            No computador, a .capa-wrap centraliza a capa (ver globals.css). */}
        <div className="capa-wrap" style={{ position: 'relative', width: '100%' }}>
          <img
            src="/capa-poster.png"
            alt="Puro Sangue — Haras & Corridas de Cavalos"
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 0 }}
          />
          <SeletorIdiomaCapa />
          <video
            src="/galope-v2.mp4"
            poster="/galope-v2-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Corrida ao vivo — Trovão Azul na ponta"
            style={{ position: 'absolute', left: '3.70%', top: '53.94%', width: '92.59%', height: '11.80%', objectFit: 'cover', borderRadius: 4, display: 'block' }}
          />
          <Link key={'Criação'} href="/loja" aria-label="Criação" style={{ position: 'absolute', left: '2.41%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Corridas'} href="/haras" aria-label="Corridas" style={{ position: 'absolute', left: '21.67%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Reprodução'} href="/haras" aria-label="Reprodução" style={{ position: 'absolute', left: '40.93%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Mercado'} href="/mercado" aria-label="Mercado" style={{ position: 'absolute', left: '60.19%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Loja'} href="/loja" aria-label="Loja" style={{ position: 'absolute', left: '79.44%', top: '75.24%', width: '18.15%', height: '6.99%' }} />
          <Link key={'Conheça Nosso Haras  ›'} href="/cadastro" aria-label="Conheça Nosso Haras  ›" style={{ position: 'absolute', left: '6.48%', top: '83.72%', width: '87.04%', height: '3.24%' }} />
          <Link key={'Assista Às Corridas  ›'} href="/corridas" aria-label="Assista Às Corridas  ›" style={{ position: 'absolute', left: '6.48%', top: '87.78%', width: '87.04%', height: '3.24%' }} />
          <Link key={'Nav Início'} href="/" aria-label="Nav Início" style={{ position: 'absolute', left: '0.96%', top: '90.58%', width: '8.84%', height: '8.62%' }} />
          <Link key={'Nav Meu Haras'} href="/haras" aria-label="Nav Meu Haras" style={{ position: 'absolute', left: '10.73%', top: '90.58%', width: '14.44%', height: '8.62%' }} />
          <Link key={'Nav Reprodução'} href="/haras" aria-label="Nav Reprodução" style={{ position: 'absolute', left: '26.09%', top: '90.58%', width: '17.22%', height: '8.62%' }} />
          <Link key={'Nav Corridas'} href="/corridas" aria-label="Nav Corridas" style={{ position: 'absolute', left: '44.24%', top: '90.58%', width: '13.01%', height: '8.62%' }} />
          <Link key={'Nav Mercado'} href="/mercado" aria-label="Nav Mercado" style={{ position: 'absolute', left: '58.18%', top: '90.58%', width: '12.85%', height: '8.62%' }} />
          <Link key={'Nav Loja'} href="/loja" aria-label="Nav Loja" style={{ position: 'absolute', left: '71.96%', top: '90.58%', width: '6.56%', height: '8.62%' }} />
          <Link key={'Nav Minha Conta'} href="/entrar" aria-label="Nav Minha Conta" style={{ position: 'absolute', left: '79.44%', top: '90.58%', width: '17.75%', height: '8.62%' }} />
        </div>
      </section>
      <InicioConteudo />
    </>
  );
}
