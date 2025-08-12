import { format, isValid, parse, parseISO } from 'date-fns'

const INCOMING_FORMATS = [
  'yyyy-MM-dd',
  'dd/MM/yyyy',
  'MM/dd/yyyy',
  'dd-MM-yyyy',
  'MM-dd-yyyy',
  'yyyy/MM/dd',
  "yyyy-MM-dd'T'HH:mm:ssXXX",
  "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
]

export function toISO(value: unknown): string | null {
  if (value instanceof Date && isValid(value)) return format(value, 'yyyy-MM-dd')
  if (typeof value === 'number') {
    const d = new Date(value)
    return isValid(d) ? format(d, 'yyyy-MM-dd') : null
  }
  if (typeof value !== 'string' || !value.trim()) return null
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  for (const f of INCOMING_FORMATS) {
    try {
      const d = parse(value, f, new Date())
      if (isValid(d)) return format(d, 'yyyy-MM-dd')
    } catch {}
  }
  try {
    const d = parseISO(value)
    return isValid(d) ? format(d, 'yyyy-MM-dd') : null
  } catch {
    return null
  }
}

export function formatBR(input: string | Date): string {
  if (input instanceof Date && isValid(input)) return format(input, 'dd/MM/yyyy')
  if (typeof input !== 'string') return ''
  try {
    const d =
      /^\d{4}-\d{2}-\d{2}$/.test(input)
        ? parseISO(input)
        : parse(input, 'dd/MM/yyyy', new Date())
    return isValid(d) ? format(d, 'dd/MM/yyyy') : input
  } catch {
    return input
  }
}
