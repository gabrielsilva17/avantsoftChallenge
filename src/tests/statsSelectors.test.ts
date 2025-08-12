import { describe, it, expect } from 'vitest'
import { calculateStatsHighlights } from '@/domain/stats/selectors'
import type { Client } from '@/domain/clients/types'

const c = (id: string, name: string, sales: number[], date = '2024-01-01'): Client => ({
  id, name, email: `${id}@ex.com`, birthDate: '1990-01-01',
  sales: sales.map((v, i) => ({ id: `${id}-${i}`, value: v, date }))
})

describe('seletores de estatísticas', () => {
  it('calcula destaques e desempata corretamente', () => {
    const clients: Client[] = [
      c('1', 'Ana',   [300, 300, 300]),
      c('2', 'Bruno', [900]),
      c('3', 'Caio',  [400, 250, 300]),
      c('4', 'Duda',  [475, 475]),
    ]

    const r = calculateStatsHighlights(clients)!
    expect(r.highestVolume.clientName).toBe('Caio')
    expect(r.highestAverageTicket.clientName).toBe('Bruno')
    expect(r.highestFrequency.clientName).toBe('Caio')
  })
})
