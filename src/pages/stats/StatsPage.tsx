import { useQuery } from '@tanstack/react-query'
import { StatCard } from '@/components/ui/StatCard'
import { SalesDailyChart } from '@/components/charts/SalesDailyChart'
import { Skeleton } from '@/components/ui/skeleton'
import { fetchDailySales } from '@/domain/stats/queries'
import { fetchClients } from '@/domain/clients/queries'
import { calculateStatsHighlights } from '@/domain/stats/selectors'

function currency(v: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
}

export function StatsPage() {
  const { data: diarias = [], isLoading: loadingDaily, isError: errDaily } = useQuery({
    queryKey: ['stats-daily'],
    queryFn: fetchDailySales,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })

  const { data: clientes = [], isLoading: loadingCli, isError: errCli } = useQuery({
    queryKey: ['clients-for-stats'],
    queryFn: fetchClients,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })

  const carregando = loadingDaily || loadingCli
  const erro = errDaily || errCli

  const highlights = calculateStatsHighlights(clientes)

  const volume = highlights
    ? { nome: highlights.highestVolume.clientName, valor: highlights.highestVolume.totalVolume }
    : null

  const ticket = highlights
    ? { nome: highlights.highestAverageTicket.clientName, valor: highlights.highestAverageTicket.averageTicket }
    : null

  const freq = highlights
    ? { nome: highlights.highestFrequency.clientName, valor: highlights.highestFrequency.purchaseFrequency }
    : null

  if (carregando) {
    return (
      <div className="container space-y-6 py-6">
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (erro) {
    return (
      <div className="container py-6">
        <p className="text-destructive">Não foi possível carregar as estatísticas.</p>
      </div>
    )
  }

  return (
    <div className="container space-y-6 py-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Estatísticas</h1>
        <p className="text-muted-foreground">Indicadores de performance e vendas</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Maior volume de vendas"
          value={volume ? currency(volume.valor) : '—'}
          subtitle={volume?.nome ?? 'Sem dados'}
        />
        <StatCard
          title="Maior ticket médio"
          value={ticket ? currency(ticket.valor) : '—'}
          subtitle={ticket?.nome ?? 'Sem dados'}
        />
        <StatCard
          title="Maior frequência de compras"
          value={freq ? `${freq.valor}` : '—'}
          subtitle={freq?.nome ?? 'Sem dados'}
        />
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <SalesDailyChart data={diarias} />
      </div>
    </div>
  )
}
