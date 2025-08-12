import { useState } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts'
import { Button } from '@/components/ui/button'
import { BarChart3, TrendingUp } from 'lucide-react'
import type { DailySalesData } from '@/domain/stats/types'
import { formatBR } from '@/domain/utils/date'

type Props = { data: DailySalesData[] }

function formatCurrencyBR(v: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
}

export function SalesDailyChart({ data }: Props) {
  const [chartType, setChartType] = useState<'line' | 'bar'>('line')

  if (!data?.length) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Nenhum dado de vendas disponível</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Vendas diárias</h3>
        <div className="flex gap-2">
          <Button variant={chartType === 'line' ? 'default' : 'outline'} size="sm" onClick={() => setChartType('line')}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Linha
          </Button>
          <Button variant={chartType === 'bar' ? 'default' : 'outline'} size="sm" onClick={() => setChartType('bar')}>
            <BarChart3 className="mr-2 h-4 w-4" />
            Barras
          </Button>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer>
          {chartType === 'line' ? (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="date" tickFormatter={formatBR} stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis
                tickFormatter={(v) =>
                  new Intl.NumberFormat('pt-BR', { notation: 'compact', style: 'currency', currency: 'BRL' }).format(
                    Number(v),
                  )
                }
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip
                labelFormatter={formatBR}
                formatter={(v: any) => [formatCurrencyBR(Number(v)), 'Total']}
                contentStyle={{
                  background: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 8,
                  color: 'hsl(var(--foreground))',
                }}
              />
              <Line
                type="monotone"
                dataKey="total"
                stroke="hsl(var(--accent))"
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--accent))', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'hsl(var(--accent))', strokeWidth: 2 }}
              />
            </LineChart>
          ) : (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="date" tickFormatter={formatBR} stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis
                tickFormatter={(v) =>
                  new Intl.NumberFormat('pt-BR', { notation: 'compact', style: 'currency', currency: 'BRL' }).format(
                    Number(v),
                  )
                }
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip
                labelFormatter={formatBR}
                formatter={(v: any) => [formatCurrencyBR(Number(v)), 'Total']}
                contentStyle={{
                  background: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 8,
                  color: 'hsl(var(--foreground))',
                }}
              />
              <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
