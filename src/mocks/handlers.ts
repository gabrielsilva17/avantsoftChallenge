import { http, HttpResponse } from 'msw'
import { clientesDesorganizados } from './data'

function totaisPorDia() {
  const mapa = new Map<string, number>()
  const lista = clientesDesorganizados?.data?.clientes ?? []
  for (const c of lista) {
    const vendas = c?.estatisticas?.vendas ?? []
    for (const v of vendas) {
      const d = v?.data
      const valor = typeof v?.valor === 'number' ? v.valor : Number(v?.valor)
      if (!d || !Number.isFinite(valor) || valor < 250) continue
      mapa.set(d, (mapa.get(d) ?? 0) + valor)
    }
  }
  return Array.from(mapa.entries())
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([date, total]) => ({ date, total }))
}

export const handlers = [
  http.post('/auth/login', async ({ request }) => {
    const { email, password } = (await request.json()) as { email: string; password: string }
    if (email === 'admin@avantsoft.com' && password === 'admin123') {
      return HttpResponse.json({ sucesso: true, token: 'token-dev' })
    }
    return HttpResponse.json({ sucesso: false, erro: 'Credenciais inválidas' }, { status: 401 })
  }),

  http.get('/clients', () => HttpResponse.json(clientesDesorganizados)),

  http.get('/stats/sales/daily', () => HttpResponse.json(totaisPorDia())),
]
