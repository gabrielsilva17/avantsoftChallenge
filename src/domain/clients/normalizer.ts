import { clientSchema } from './schema'
import type { Client } from './types'
import { toISO } from '@/domain/utils/date'
import { parse, isValid } from 'date-fns'

export function normalizeClientsData(rawData: unknown): Client[] {
  if (!Array.isArray(rawData)) {
    console.warn('Era esperado um array de clientes, mas outro tipo foi recebido.')
    return []
  }

  const bucket = new Map<string, Client>()
  const erros: string[] = []

  for (const item of rawData) {
    try {
      const c = normalizeClient(item)
      if (!c) continue
      const key = (c.email ?? `id:${c.id}`).toLowerCase()
      if (!bucket.has(key)) bucket.set(key, c)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'erro desconhecido'
      erros.push(`Falha ao normalizar cliente: ${msg}`)
    }
  }

  if (erros.length) console.warn('Erros na normalização de clientes:', erros)
  return Array.from(bucket.values())
}

function normalizeClient(raw: unknown): Client | null {
  const src = toRecord(raw)
  if (!src) return null

  const idRaw = pick(src, ['id', 'clientId', 'client_id', 'uuid'])
  const name =
    (pick(src, ['name', 'fullName', 'full_name', 'clientName', 'client_name']) as string | null) ??
    (pick(src, ['info.nomeCompleto']) as string | null)

  const email =
    (pick(src, ['email', 'emailAddress', 'email_address', 'contact.email']) as string | null) ??
    (pick(src, ['info.detalhes.email']) as string | null)

  const birthISO =
    toISO(
      pick(src, [
        'birthDate',
        'birth_date',
        'dateOfBirth',
        'date_of_birth',
        'birthday',
        'born',
      ])
    ) ?? toISO(pick(src, ['info.detalhes.nascimento']))

  const sales = extractSales(src)

  if (!name || !email || !birthISO) return null

  const id = idRaw ? String(idRaw) : `cli_${hash(`${name}|${email}|${birthISO}`)}`

  const candidate: Client = {
    id,
    name: name.trim(),
    email: String(email).toLowerCase().trim(),
    birthDate: birthISO,
    ...(sales.length ? { sales } : {}),
  }

  const parsed = clientSchema.safeParse(candidate)
  if (!parsed.success) return null
  return parsed.data
}

function extractSales(data: Record<string, unknown>): Array<{ id: string; value: number; date: string }> {
  const raw = pick(data, ['estatisticas.vendas', 'sales', 'purchases', 'orders', 'transactions'])
  if (!Array.isArray(raw)) return []

  const out: Array<{ id: string; value: number; date: string }> = []
  raw.forEach((s, idx) => {
    const sale = toRecord(s)
    if (!sale) return

    const id =
      (pick(sale, ['id', 'saleId', 'sale_id', 'orderId', 'order_id']) as string | number | null) ?? null

    const valueRaw = pick(sale, ['value', 'amount', 'total', 'price', 'valor'])
    const value = typeof valueRaw === 'number' ? valueRaw : Number(valueRaw)

    const dateRaw = pick(sale, ['date', 'saleDate', 'sale_date', 'createdAt', 'created_at', 'data'])
    const dateISO = toISO(dateRaw)

    if (!dateISO || !Number.isFinite(value) || value <= 0) return

    out.push({
      id: id !== null ? String(id) : `sale_${hash(`${dateISO}|${value}|${idx}`)}`,
      value: Number(value),
      date: dateISO,
    })
  })

  return out
}

function pick(obj: unknown, paths: string[]): unknown {
  for (const p of paths) {
    const v = get(obj, p)
    if (v !== undefined && v !== null && v !== '') return v
  }
  return null
}

function get(obj: unknown, path: string): unknown {
  if (!obj || typeof obj !== 'object') return undefined
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, obj as Record<string, unknown>)
}

function toRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null
}

function hash(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = (h * 33) ^ s.charCodeAt(i)
  return (h >>> 0).toString(16)
}
