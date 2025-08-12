import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Users, BarChart3, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { name: 'Clientes', href: '/app/clients', icon: Users },
  { name: 'Estatísticas', href: '/app/stats', icon: BarChart3 },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-border bg-card transition-[width] duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex items-center justify-between p-4">
        {!collapsed && <h2 className="text-lg font-semibold text-foreground">Menu</h2>}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed((v) => !v)}
          className="h-8 w-8"
          aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {NAV_ITEMS.map(({ name, href, icon: Icon }) => (
          <NavLink
            key={name}
            to={href}
            title={collapsed ? name : undefined}
            className={({ isActive }) =>
              cn(
                'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                collapsed && 'justify-center px-2',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground/90 hover:bg-muted/60 hover:text-foreground'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'h-5 w-5 flex-shrink-0',
                    isActive ? 'text-primary-foreground' : 'text-foreground/80 group-hover:text-foreground'
                  )}
                />
                {!collapsed && <span className="ml-3 truncate">{name}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
