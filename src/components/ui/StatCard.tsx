import { cn } from '@/lib/utils'

type Props = {
  title: string
  value: string | number
  subtitle?: string
  className?: string
}

export function StatCard({ title, value, subtitle, className }: Props) {
  return (
    <div className={cn('rounded-lg border border-border bg-card p-6 shadow-sm', className)}>
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="truncate text-2xl font-bold text-foreground">{value}</p>
        {subtitle ? <p className="truncate text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
    </div>
  )
}
