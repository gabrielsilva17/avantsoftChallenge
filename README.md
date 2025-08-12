# Avantsoft Challenge - React + TypeScript + Vite

Um projeto completo implementando os requisitos do desafio técnico da Avantsoft, desenvolvido com React 18, TypeScript e Vite.

## 🚀 Tecnologias Utilizadas

### Core
- **React 18** com TypeScript
- **Vite** para build e desenvolvimento
- **Tailwind CSS** + **@tailwindcss/forms** para estilização
- **shadcn/ui** como UI kit base
- **Lucide React** para ícones

### Estado e Dados
- **@tanstack/react-query** para cache e sincronização de dados
- **Axios** com interceptors para autenticação e tratamento de erros
- **React Hook Form** + **Zod** para formulários e validação
- **Date-fns** para manipulação de datas

### Gráficos e Visualização
- **Recharts** para gráficos responsivos
- Componentes de estatísticas customizados

### Roteamento e Autenticação
- **React Router DOM** com rotas protegidas
- Sistema de autenticação com expiração de token (30 min)
- Guards de rota implementados

### Desenvolvimento e Qualidade
- **ESLint** + **Prettier** + **typescript-eslint**
- **Vitest** + **@testing-library/react** para testes
- **MSW (Mock Service Worker)** para simulação de APIs
- **jsdom** para testes de componentes

## 🎨 Design System

### Paleta de Cores
O projeto utiliza uma paleta personalizada com tema escuro por padrão:

```typescript
const brand = {
  primary: "#16A34A",     
  primary600: "#16A34A",   
  primary700: "#15803D",   
  primary950: "#052E16",   
  bg: "#0B1220",           
  surface: "#0F172A",      
  border: "#334155",       
  text: "#E5E7EB",         
  muted: "#94A3B8",        
  white: "#FFFFFF",        
  accent: "#22D3EE"        
}
```

### Acessibilidade
- Contraste AA/AAA implementado
- Focus rings visíveis
- Labels apropriadas
- Navegação por teclado
- Semântica HTML correta

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    
│   ├── router.tsx          
│   ├── providers.tsx       
│   ├── AppLayout.tsx       
│   └── ProtectedRoute.tsx  
├── pages/                  
│   ├── auth/Login.tsx
│   ├── clients/ClientsPage.tsx
│   ├── stats/StatsPage.tsx
│   └── NotFound.tsx
├── components/             
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── ui/                 
│   │   ├── AlphabetBadge.tsx
│   │   └── StatCard.tsx
│   ├── charts/
│   │   └── SalesDailyChart.tsx
│   └── clients/
│       ├── ClientForm.tsx
│       ├── ClientsTable.tsx
│       └── ClientCard.tsx
├── domain/                 
│   ├── clients/
│   │   ├── types.ts        
│   │   ├── schema.ts      
│   │   └── normalizer.ts   
│   ├── stats/
│   │   ├── types.ts
│   │   ├── schema.ts
│   │   └── selectors.ts    
│   └── utils/
│       └── missingLetter.ts
├── services/             
│   ├── api.ts            
│   └── auth.ts           
├── hooks/
│   └── useAuth.ts        
├── mocks/                
│   ├── browser.ts
│   ├── worker.ts
│   └── handlers.ts       
├── tests/
│   ├── setup.ts
│   ├── missingLetter.test.ts
│   └── normalizer.test.ts
└── styles/
    └── globals.css       
```

## 🎯 Funcionalidades Implementadas

### ✅ Autenticação
- Tela de login com validação
- Sessão com expiração automática (30 minutos)
- Rotas protegidas com guards
- Interceptors para renovação/invalidação de tokens

**Credenciais de teste:**
- Email: `admin@avantsoft.com`
- Senha: `admin123`

### ✅ Cadastro de Clientes
- Formulário com React Hook Form + Zod
- Validação de nome, email e data de nascimento
- Máscaras e assistentes de data
- Feedback visual (toasts) para sucesso/erro
- Integração com API

### ✅ Listagem de Clientes
- Tabela responsiva (desktop) / Cards (mobile)
- Busca em tempo real por nome e email
- Paginação implementada
- Badge especial com primeira letra ausente do alfabeto
- Loading states e skeletons

### ✅ Badge "Primeira Letra Ausente"
Implementação da função que identifica a primeira letra do alfabeto (A-Z) que não aparece no nome completo do cliente:

```typescript
export function firstMissingLetter(fullName: string): string {
  const letters = new Set(
    fullName
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/[^a-z]/g, '')
      .split('')
  );
  
  for (let c = 97; c <= 122; c++) {
    const ch = String.fromCharCode(c);
    if (!letters.has(ch)) return ch.toUpperCase();
  }
  
  return '-';
}
```

### ✅ Normalização de Dados "Bagunçados"
Sistema robusto para lidar com dados inconsistentes da API:
- Estruturas aninhadas (`client.name`, `profile.name`, etc.)
- Diferentes formatos de data
- Propriedades duplicadas
- Remoção de duplicatas por ID/email
- Validação com Zod
- Tratamento de erros sem quebrar a UI

### ✅ Dashboard de Estatísticas
- Gráfico de vendas diárias (linha/barras) com Recharts
- 3 cards de destaque:
  - Cliente com maior volume de vendas
  - Cliente com maior ticket médio
  - Cliente com maior frequência de compras
- Responsividade completa
- Formatação de moedas em Real (BRL)

### ✅ Responsividade
- Layout fluido com header fixo
- Sidebar colapsável
- Tabelas que viram cards em mobile (≤ md)
- Breakpoints otimizados
- Grid system responsivo

## 🛠️ Como Rodar o Projeto

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone <repo-url>

# Entre no diretório
cd avantsoft-challenge

# Instale as dependências
npm install
```

### Configuração do Ambiente
Crie um arquivo `.env.local` na raiz do projeto:

```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_USE_MSW=true
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Testes
npm run test      
npm run test:watch

# Linting
npm run lint

# Configurar MSW
npm run msw
```

### 🎭 Usando MSW (Mock Service Worker)

O projeto incluí MSW configurado para simular APIs. Para ativá-lo:

1. Configure `VITE_USE_MSW=true` no arquivo `.env.local`
2. Execute `npm run msw` (apenas na primeira vez)
3. Execute `npm run dev`

O MSW irá interceptar requests para `/api/*` e retornar dados simulados.

### Endpoints Simulados:
- `POST /api/auth/login` - Autenticação
- `GET /api/clients` - Lista clientes (com dados "bagunçados" simulados)
- `POST /api/clients` - Cria novo cliente
- `GET /api/stats/sales/daily` - Dados de vendas diárias

## 🧪 Testes

O projeto inclui testes abrangentes:

```bash
# Executar todos os testes
npm run test

# Testes em modo watch
npm run test:watch
```

### Testes Implementados:
- **`missingLetter.test.ts`**: Testa a lógica da primeira letra ausente
- **`normalizer.test.ts`**: Testa a normalização de dados bagunçados
- **`statsSelectors.test.ts`**: Garante que os *seletores de estatísticas* calculam corretamente os três destaques —
  **maior volume**, **maior ticket médio** e **maior frequência** — a partir das vendas dos clientes, e aplicam regras
  de desempate determinísticas. O teste usa um conjunto com totais empatados para validar que:
  - em empate de **volume**, vence quem tem **maior frequência** de compras;
  - o **ticket médio** é o maior valor médio por venda;
  - a **frequência** é a maior contagem de vendas.


Casos testados incluem:
- Nomes com acentos e caracteres especiais
- Estruturas de dados aninhadas e duplicadas
- Diferentes formatos de data
- Validação de dados inválidos
- Edge cases e cenários extremos

## 📋 Decisões Técnicas

### 1. **Normalização de Dados**
Optei por criar um sistema robusto de normalização que:
- Tenta múltiplos caminhos para encontrar dados (`name`, `full_name`, `profile.name`)
- Converte datas de diferentes formatos para ISO
- Remove duplicatas por ID e email
- Valida com Zod sem quebrar a aplicação

### 2. **Gerenciamento de Estado**
- **React Query**: Para cache, sincronização e estados de loading
- **React Hook Form**: Para formulários performáticos
- **Zod**: Para validação type-safe

### 3. **Autenticação**
- Token JWT simulado com expiração
- Interceptors Axios para controle automático
- Guards de rota impermeáveis

### 4. **Responsividade**
- Mobile-first design
- Componentes adaptativos (Table → Cards)
- Sidebar colapsável para diferentes viewports

### 5. **Acessibilidade**
- Contraste AA/AAA
- Focus management
- Navegação por teclado
- Labels semânticas

### 6. **Performance**
- Code splitting automático com React Router
- Lazy loading de componentes
- Otimizações React Query (staleTime, cacheTime)
- Componentes memorização quando necessário

## 🎨 Padrões de Design

### Atomic Design
- **Atoms**: Button, Input, Badge
- **Molecules**: StatCard, AlphabetBadge
- **Organisms**: ClientForm, ClientsTable
- **Templates**: AppLayout
- **Pages**: ClientsPage, StatsPage

### Tema Consistente
- CSS Variables para cores
- Spacing system consistente (múltiplos de 8px)
- Typography scale harmonioso
- Border radius e shadows padronizados

---

### PRINTS DO SISTEMA

- Login

![Tela de login](docs/login.png)

- Listagem de usuários
![Tela de usuarios](docs/listagemUsuarios.png)

- Estatísticas
![Tela de estatisticas](docs/estatisticas.png)

- Resultado dos testes
  ![Tela de testes](docs/resultadosTestes.png)