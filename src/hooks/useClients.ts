import { useQuery } from '@tanstack/react-query'
import { fetchClients } from '@/domain/clients/queries'
import type { Client } from '@/domain/clients/types'

export function useClients() {
  return useQuery<Client[]>({
    queryKey: ['clients'],
    queryFn: fetchClients,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })
}
