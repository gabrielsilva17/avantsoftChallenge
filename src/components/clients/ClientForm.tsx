import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { createClientSchema, type CreateClientForm } from '@/domain/clients/schema'
import type { Client } from '@/domain/clients/types'
import { toast } from 'sonner'

type Props = { onSuccess?: () => void }

export function ClientForm({ onSuccess }: Props) {
  const qc = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreateClientForm>({
    resolver: zodResolver(createClientSchema),
    defaultValues: { name: '', email: '', birthDate: '' },
  })

  const onSubmit = async (data: CreateClientForm) => {
    const novo: Client = {
      id: `cli_${Date.now()}`,
      name: data.name.trim(),
      email: data.email.toLowerCase().trim(),
      birthDate: data.birthDate, // já vem normalizado como dd/MM/yyyy pelo schema
      sales: [],
    }

    qc.setQueryData<Client[]>(['clients'], (old) => {
      const base = Array.isArray(old) ? old : []
      if (base.some((c) => c.email === novo.email)) {
        toast.error('Já existe um cliente com este e-mail.')
        return base
      }
      toast.success('Cliente cadastrado com sucesso.')
      return [novo, ...base]
    })

    reset()
    onSuccess?.()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome completo</Label>
        <Input id="name" placeholder="Digite o nome completo" {...register('name')} />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" type="email" placeholder="email@exemplo.com" {...register('email')} />
        {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="birthDate">Data de nascimento</Label>
        <Input
          id="birthDate"
          type="date"
          className="input-date text-foreground"
          {...register('birthDate')}
        />
        {errors.birthDate && <p className="text-sm text-destructive">{errors.birthDate.message}</p>}
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Salvando...' : 'Cadastrar cliente'}
      </Button>
    </form>
  )
}
