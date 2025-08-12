import { api } from '@/services/api';
import { normalizeClientsData } from '@/domain/clients/normalizer';
import type { Client } from '@/domain/clients/types';

function extrairLista(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  const p = payload as any;
  if (Array.isArray(p?.data?.clientes)) return p.data.clientes;
  if (Array.isArray(p?.data)) return p.data;
  if (Array.isArray(p?.clients)) return p.clients;
  return [];
}

export async function fetchClients(): Promise<Client[]> {
  const res = await api.get('/clients');
  return normalizeClientsData(extrairLista(res.data));
}
