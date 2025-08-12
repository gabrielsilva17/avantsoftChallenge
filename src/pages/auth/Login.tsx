// src/pages/auth/Login.tsx
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Navigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
})

type LoginForm = z.infer<typeof loginSchema>

export function Login() {
  const { login, isAuthenticated } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@avantsoft.com',
      password: 'admin123',
    },
  })

  if (isAuthenticated) {
    return <Navigate to="/app/clients" replace />
  }

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true)
    try {
      const result = await login(data)
      if (result.success) {
        toast.success('Login realizado com sucesso!')
      } else {
        toast.error(result.error || 'Erro ao fazer login')
      }
    } catch {
      toast.error('Erro inesperado ao fazer login')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-svh bg-background">
      <div className="container min-h-svh grid place-items-center p-4">
        <Card className="w-full max-w-md border border-border bg-card text-foreground shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <LogIn className="h-6 w-6 text-primary" aria-hidden="true" />
              Avantsoft Challenge
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Entre com suas credenciais
            </p>
          </CardHeader>

          <CardContent>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@avantsoft.com"
                  autoComplete="email"
                  {...form.register('email')}
                  className={form.formState.errors.email ? 'border-destructive' : ''}
                />
                {form.formState.errors.email && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="admin123"
                  autoComplete="current-password"
                  {...form.register('password')}
                  className={form.formState.errors.password ? 'border-destructive' : ''}
                />
                {form.formState.errors.password && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.password.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
                aria-busy={isLoading}
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>

            <div className="mt-4 rounded-md bg-primary/10 p-3">
              <p className="text-xs text-muted-foreground">
                <strong>Credenciais de teste:</strong>
                <br />
                E-mail: admin@avantsoft.com
                <br />
                Senha: admin123
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
