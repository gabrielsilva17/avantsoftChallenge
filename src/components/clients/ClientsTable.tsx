import type { Client } from '@/domain/clients/types'
import { formatBR } from '@/domain/utils/date'
import { firstMissingLetter } from '@/domain/utils/missingLetter'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Props = {
  clients: Client[]
  currentPage: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
}

function pagesWindow(current: number, total: number, size = 5) {
  const half = Math.floor(size / 2)
  let start = Math.max(1, current - half)
  let end = Math.min(total, start + size - 1)
  if (end - start + 1 < size) start = Math.max(1, end - size + 1)
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

export function ClientsTable({ clients, currentPage, pageSize, totalItems, onPageChange }: Props) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const pages = pagesWindow(currentPage, totalPages)

  return (
    <div className="hidden md:block rounded-lg border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="text-left border-b border-border text-muted-foreground">
        <tr>
          <th className="px-4 py-3">Nome</th>
          <th className="px-4 py-3">E-mail</th>
          <th className="px-4 py-3">Data de nascimento</th>
          <th className="px-4 py-3">Vendas</th>
          <th className="px-4 py-3">Letra ausente</th>
        </tr>
        </thead>
        <tbody>
        {clients.length === 0 ? (
          <tr>
            <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
              Nenhum cliente encontrado
            </td>
          </tr>
        ) : (
          clients.map((c) => (
            <tr key={c.id} className="border-b border-border/60 last:border-0">
              <td className="px-4 py-3">{c.name}</td>
              <td className="px-4 py-3">{c.email}</td>
              <td className="px-4 py-3">{formatBR(c.birthDate)}</td>
              <td className="px-4 py-3">{c.sales?.length ?? 0}</td>
              <td className="px-4 py-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-primary text-xs font-semibold">
                    {firstMissingLetter(c.name)}
                  </span>
              </td>
            </tr>
          ))
        )}
        </tbody>
      </table>

      {totalItems > 0 && (
        <div className="flex items-center justify-between gap-2 px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Mostrando {clients.length} de {totalItems} registros
          </p>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>
                Anterior
              </Button>
              {pages.map((p) => (
                <button
                  key={p}
                  onClick={() => onPageChange(p)}
                  className={cn(
                    'h-8 min-w-8 rounded-md px-2 text-sm',
                    p === currentPage ? 'bg-primary text-primary-foreground' : 'text-foreground/90 hover:bg-muted/60'
                  )}
                >
                  {p}
                </button>
              ))}
              <Button variant="outline" size="sm" onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}>
                Próxima
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
