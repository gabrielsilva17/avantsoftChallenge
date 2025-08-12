import { describe, it, expect } from 'vitest'
import { normalizeClientsData } from '@/domain/clients/normalizer'

describe('normalizar dados de clientes', () => {
  it('deve normalizar os dados do cliente aninhados', () => {
    const messyData = [
      {
        id: '1',
        info: {
          nomeCompleto: 'João Silva',
          detalhes: { email: 'joao@example.com', nascimento: '1990-01-01' },
        },
      },
    ]
    const result = normalizeClientsData(messyData)
    expect(result).toHaveLength(1)
    expect(result[0]).toEqual({
      id: '1',
      name: 'João Silva',
      email: 'joao@example.com',
      birthDate: '01/01/1990',
    })
  })

  it('deve lidar com diferentes formatos de data', () => {
    const messyData = [
      { id: '1', name: 'Maria', email: 'maria@example.com', birthDate: '01/01/1990' },
      { id: '2', name: 'José', email: 'jose@example.com', birth_date: '25/12/1990' },
    ]
    const result = normalizeClientsData(messyData)
    expect(result).toHaveLength(2)
    expect(result[0].birthDate).toBe('01/01/1990')
    expect(result[1].birthDate).toBe('25/12/1990')
  })

  it('deve remover duplicatas por id', () => {
    const messyData = [
      { id: '1', name: 'João Silva', email: 'joao@example.com', birthDate: '01/01/1990' },
      { id: '1', name: 'João Silva Santos', email: 'joao@example.com', birthDate: '01/01/1990' },
    ]
    const result = normalizeClientsData(messyData)
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('João Silva')
  })

  it('deve remover duplicatas por e-mail', () => {
    const messyData = [
      { id: '1', name: 'João Silva', email: 'joao@example.com', birthDate: '01/01/1990' },
      { id: '2', name: 'João Santos', email: 'joao@example.com', birthDate: '01/01/1990' },
    ]
    const result = normalizeClientsData(messyData)
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })

  it('deve lidar com vários candidatos a nomes de campo', () => {
    const messyData = [
      { clientId: '1', full_name: 'Maria Santos', email_address: 'maria@example.com', date_of_birth: '20/05/1986' },
      { id: '2', name: 'Carlos Oliveira', email: 'carlos@example.com', birthDate: '18/05/1986' },
    ]
    const result = normalizeClientsData(messyData)
    expect(result).toHaveLength(2)
    expect(result[0]).toEqual({
      id: '1',
      name: 'Maria Santos',
      email: 'maria@example.com',
      birthDate: '20/05/1986',
    })
    expect(result[1]).toEqual({
      id: '2',
      name: 'Carlos Oliveira',
      email: 'carlos@example.com',
      birthDate: '18/05/1986',
    })
  })

  it('deve lidar com a normalização dos dados de vendas', () => {
    const messyData = [
      {
        id: '1',
        name: 'João Silva',
        email: 'joao@example.com',
        birthDate: '01/01/1990',
        sales: [
          { id: '1', value: 1500, date: '15/01/2024' },
          { saleId: '2', amount: 2300, saleDate: '20/01/2024' },
        ],
      },
    ]
    const result = normalizeClientsData(messyData)
    expect(result).toHaveLength(1)
    expect(result[0].sales).toBeDefined()
    expect(result[0].sales).toHaveLength(2)
    expect(result[0].sales![0]).toEqual({ id: '1', value: 1500, date: '2024-01-15' })
    expect(result[0].sales![1]).toEqual({ id: '2', value: 2300, date: '2024-01-20' })
  })


  it('deve pular dados inválidos e continuar processando', () => {
    const messyData = [
      { name: 'Incomplete Client' },
      { id: '1', name: 'Valid Client', email: 'valid@example.com', birthDate: '01/01/1990' },
    ]
    const result = normalizeClientsData(messyData)
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Valid Client')
  })

  it('deve lidar com entradas não matriciais com elegância', () => {
    expect(normalizeClientsData(null as any)).toEqual([])
    expect(normalizeClientsData(undefined as any)).toEqual([])
    expect(normalizeClientsData({} as any)).toEqual([])
    expect(normalizeClientsData('string' as any)).toEqual([])
  })
})
