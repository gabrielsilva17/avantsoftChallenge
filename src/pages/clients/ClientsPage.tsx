import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ClientsTable } from '@/components/clients/ClientsTable'
import { ClientCard } from '@/components/clients/ClientCard'
import { normalizeClientsData } from '@/domain/clients/normalizer'
import api from '@/services/api'
import type { Client } from '@/domain/clients/types'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { ClientForm } from '@/components/clients/ClientForm'

function norm(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
}

export function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [open, setOpen] = useState(false)
  const pageSize = 10

  const { data: clients = [], isLoading, isError, error, refetch } = useQuery<Client[]>({
    queryKey: ['clients'],
    queryFn: async () => {
      const { data } = await api.get('/clients')
      const raw =
        Array.isArray(data) ? data :
          Array.isArray(data?.data?.clientes) ? data.data.clientes :
            Array.isArray(data?.data) ? data.data :
              Array.isArray(data?.clients) ? data.clients :
                []
      return normalizeClientsData(raw)
    },
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })

  useEffect(() => { setCurrentPage(1) }, [searchTerm])

  const filtered = useMemo(() => {
    const t = norm(searchTerm)
    if (!t) return clients
    return clients.filter(c => norm(c.name).includes(t) || c.email.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [clients, searchTerm])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const start = (currentPage - 1) * pageSize
  const pageClients = filtered.slice(start, start + pageSize)

  if (isError) {
    return (
      <div className="container py-6">
        <div className="text-center">
          <p className="text-destructive">{(error as Error)?.message || 'Erro ao carregar clientes.'}</p>
          <Button onClick={() => refetch()} className="mt-2">Tentar novamente</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container space-y-6 py-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Lista de Clientes</h2>
          <p className="text-sm text-muted-foreground">Gerencie e pesquise seus clientes</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome ou e-mail..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={() => setOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Novo cliente
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <div className="hidden md:block space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
          <div className="grid gap-4 md:hidden">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        </div>
      ) : (
        <>
          <ClientsTable
            clients={pageClients}
            currentPage={currentPage}
            pageSize={pageSize}
            totalItems={filtered.length}
            onPageChange={setCurrentPage}
          />

          <div className="grid gap-4 md:hidden">
            {pageClients.length === 0 ? (
              <div className="py-12 text-center text-muted-foreground">Nenhum cliente encontrado</div>
            ) : (
              pageClients.map((client) => <ClientCard key={client.id} client={client} />)
            )}
          </div>
        </>
      )}

      {filtered.length > pageSize && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Anterior
          </Button>
          <span className="text-sm text-muted-foreground">Página {currentPage} de {totalPages}</span>
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Próxima
          </Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Novo cliente</DialogTitle>
          </DialogHeader>
          <ClientForm onSuccess={() => setOpen(false)} />
          <DialogFooter />
        </DialogContent>
      </Dialog>
    </div>
  )
}
