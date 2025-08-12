import { z } from 'zod'
import { parse, isValid, format } from 'date-fns'

const BR_DATE = /^\d{2}\/\d{2}\/\d{4}$/

function toBR(value: unknown): string | null {
  if (value instanceof Date && isValid(value)) return format(value, 'dd/MM/yyyy')
  if (typeof value !== 'string' || !value.trim()) return null
  if (BR_DATE.test(value)) return value

  const candidates = ['yyyy-MM-dd', 'dd/MM/yyyy', 'yyyy/MM/dd', 'dd-MM-yyyy', 'MM/dd/yyyy']
  for (const f of candidates) {
    try {
      const d = parse(value, f, new Date())
      if (isValid(d)) return format(d, 'dd/MM/yyyy')
    } catch {}
  }
  const d = new Date(value)
  return isValid(d) ? format(d, 'dd/MM/yyyy') : null
}

function isPastOrTodayBR(value: string) {
  const d = parse(value, 'dd/MM/yyyy', new Date())
  const now = new Date()
  d.setHours(0, 0, 0, 0)
  now.setHours(0, 0, 0, 0)
  return d <= now
}

export const saleSchema = z.object({
  id: z.string().min(1, 'ID da venda é obrigatório'),
  value: z.number().positive('Valor deve ser positivo'),
  date: z
    .string({ required_error: 'Data é obrigatória' })
    .refine((v) => !!toBR(v), 'Data inválida (use dd/MM/yyyy)'),
})

export const clientSchema = z.object({
  id: z.string().min(1, 'ID é obrigatório'),
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  birthDate: z.preprocess(
    (v) => toBR(v) ?? v,
    z
      .string({ required_error: 'Data de nascimento é obrigatória' })
      .regex(BR_DATE, 'Data de nascimento inválida (use dd/MM/yyyy)')
      .refine(isPastOrTodayBR, 'Data de nascimento não pode ser futura')
  ),
  sales: z.array(saleSchema).optional(),
})

export const createClientSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  birthDate: z.preprocess(
    (v) => toBR(v) ?? v,
    z
      .string({ required_error: 'Data de nascimento é obrigatória' })
      .regex(BR_DATE, 'Data de nascimento inválida (use dd/MM/yyyy)')
      .refine(isPastOrTodayBR, 'Data de nascimento não pode ser futura')
  ),
})

export type CreateClientForm = z.infer<typeof createClientSchema>
