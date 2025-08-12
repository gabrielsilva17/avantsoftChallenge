import type { Client } from '@/domain/clients/types'
import { firstMissingLetter } from '@/domain/utils/missingLetter'
import { formatBR } from '@/domain/utils/date'

type Props = { client: Client }

export function ClientCard({ client }: Props) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{client.name}</h3>
          <p className="text-sm text-muted">{client.email}</p>
        </div>
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary text-sm font-semibold">
          {firstMissingLetter(client.name)}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-md bg-muted/40 p-2">
          <p className="text-muted">Nascimento</p>
          <p className="font-medium">{formatBR(client.birthDate)}</p>
        </div>
        <div className="rounded-md bg-muted/40 p-2">
          <p className="text-muted">Vendas</p>
          <p className="font-medium">{client.sales?.length ?? 0}</p>
        </div>
      </div>
    </div>
  )
}
