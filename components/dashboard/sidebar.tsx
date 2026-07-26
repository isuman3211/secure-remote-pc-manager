'use client'

import {
  ShieldCheck,
  LayoutGrid,
  MonitorSmartphone,
  ScrollText,
  Settings,
  LifeBuoy,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { devices } from '@/lib/mock-data'

export type View = 'overview' | 'devices' | 'audit' | 'settings'

const nav: { id: View; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'devices', label: 'Devices', icon: MonitorSmartphone },
  { id: 'audit', label: 'Audit Log', icon: ScrollText },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({
  view,
  onNavigate,
  className,
}: {
  view: View
  onNavigate: (view: View) => void
  className?: string
}) {
  const onlineCount = devices.filter((d) => d.status === 'online').length

  return (
    <aside
      className={cn(
        'flex h-full w-60 flex-col border-r border-sidebar-border bg-sidebar',
        className,
      )}
    >
      <div className="flex h-14 items-center gap-2.5 border-b border-sidebar-border px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ShieldCheck className="h-4.5 w-4.5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-sidebar-foreground">SentinelRC</p>
          <p className="text-[11px] text-muted-foreground">Remote Console</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        <p className="px-2 pt-2 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
          Manage
        </p>
        {nav.map((item) => {
          const Icon = item.icon
          const active = view === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                'flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition',
                active
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
              {item.id === 'devices' && (
                <span className="ml-auto rounded-full bg-success/15 px-1.5 py-0.5 font-mono text-[11px] text-success">
                  {onlineCount}/{devices.length}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground transition hover:bg-sidebar-accent/60 hover:text-sidebar-foreground">
          <LifeBuoy className="h-4 w-4" />
          Help &amp; Docs
        </button>
        <div className="mt-2 rounded-lg border border-sidebar-border bg-card/50 px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            All systems operational
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Relay latency 24ms · TLS 1.3
          </p>
        </div>
      </div>
    </aside>
  )
}
