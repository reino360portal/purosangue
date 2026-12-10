import type { MetadataRoute } from 'next'

const BASE = 'https://www.purosangueharas.com.br'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const rotas: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
    { path: '/', priority: 1.0, changeFrequency: 'daily' },
    { path: '/loja', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/produtos-reais', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/corridas', priority: 0.8, changeFrequency: 'daily' },
    { path: '/hall', priority: 0.7, changeFrequency: 'daily' },
    { path: '/mercado', priority: 0.7, changeFrequency: 'daily' },
    { path: '/divulgue', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/noticias', priority: 0.8, changeFrequency: 'daily' },
    { path: '/anuncios', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/cadastro', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/entrar', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/visitar', priority: 0.7, changeFrequency: 'daily' },
    { path: '/fazendinha', priority: 0.7, changeFrequency: 'daily' },
  ]
  return rotas.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
