import type { Client } from '@/domain/clients/types'
import type { ClientStats, StatsHighlights } from './types'

function compare(a: number, b: number) {
  return a === b ? 0 : a > b ? 1 : -1
}

export function calculateStatsHighlights(clients: Client[]): StatsHighlights | null {
  const withSales = clients.filter(c => c.sales && c.sales.length > 0)
  if (withSales.length === 0) return null

  const stats: ClientStats[] = withSales.map(c => {
    const total = c.sales!.reduce((s, v) => s + v.value, 0)
    const freq = c.sales!.length
    const avg = total / freq
    return { clientId: c.id, clientName: c.name, totalVolume: total, averageTicket: avg, purchaseFrequency: freq }
  })

  const highestVolume = stats.reduce((acc, cur) => {
    const byTotal = compare(cur.totalVolume, acc.totalVolume)
    if (byTotal > 0) return cur
    if (byTotal < 0) return acc
    const byFreq = compare(cur.purchaseFrequency, acc.purchaseFrequency)
    if (byFreq > 0) return cur
    if (byFreq < 0) return acc
    return compare(cur.averageTicket, acc.averageTicket) > 0 ? cur : acc
  })

  const highestAverageTicket = stats.reduce((acc, cur) => {
    const byAvg = compare(cur.averageTicket, acc.averageTicket)
    if (byAvg > 0) return cur
    if (byAvg < 0) return acc
    const byTotal = compare(cur.totalVolume, acc.totalVolume)
    if (byTotal > 0) return cur
    if (byTotal < 0) return acc
    return compare(cur.purchaseFrequency, acc.purchaseFrequency) > 0 ? cur : acc
  })

  const highestFrequency = stats.reduce((acc, cur) => {
    const byFreq = compare(cur.purchaseFrequency, acc.purchaseFrequency)
    if (byFreq > 0) return cur
    if (byFreq < 0) return acc
    const byTotal = compare(cur.totalVolume, acc.totalVolume)
    if (byTotal > 0) return cur
    if (byTotal < 0) return acc
    return compare(cur.averageTicket, acc.averageTicket) > 0 ? cur : acc
  })

  return { highestVolume, highestAverageTicket, highestFrequency }
}
