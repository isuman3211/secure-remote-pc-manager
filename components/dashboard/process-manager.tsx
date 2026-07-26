'use client'

import { useEffect, useMemo, useState } from 'react'
import { Search, X, RefreshCw, ArrowUpDown } from 'lucide-react'
import { Card, Badge } from '@/components/ui/primitives'
import { Button } from '@/components/ui/button'
import { processesByDevice, type ProcessInfo } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

type SortKey = 'cpu' | 'memMb' | 'name'

export function ProcessManager() {
  const [rows, setRows] = useState<ProcessInfo[]>(processesByDevice.default)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('cpu')
  const [killed, setKilled] = useState<number[]>([])

  // simulate live CPU/mem fluctuation
  useEffect(() => {
    const id = setInterval(() => {
      setRows((prev) =>
        prev.map((p) => ({
          ...p,
          cpu: Math.max(0, +(p.cpu + (Math.random() - 0.5) * 4).toFixed(1)),
          memMb: Math.max(20, Math.round(p.memMb + (Math.random() - 0.5) * 40)),
        })),
      )
    }, 2000)
    return () => clearInterval(id)
  }, [])

  const visible = useMemo(() => {
    return rows
      .filter((p) => !killed.includes(p.pid))
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name)
        return (b[sort] as number) - (a[sort] as number)
      })
  }, [rows, query, sort, killed])

  const totalCpu = visible.reduce((a, p) => a + p.cpu, 0).toFixed(1)
  const totalMem = visible.reduce((a, p) => a + p.memMb, 0)

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-border p-2">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter processes"
            className="h-8 w-48 rounded-lg border border-input bg-background pr-2 pl-8 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
          />
        </div>
        <div className="ml-auto flex items-center gap-3 text-xs text-muted-foreground">
          <span>
            CPU <span className="font-mono text-foreground">{totalCpu}%</span>
          </span>
          <span>
            RAM{' '}
            <span className="font-mono text-foreground">
              {(totalMem / 1024).toFixed(1)} GB
            </span>
          </span>
          <Button variant="ghost" size="icon-sm" aria-label="Refresh">
            <RefreshCw />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_90px_90px_80px] gap-3 border-b border-border px-4 py-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        <SortHeader label="Process" active={sort === 'name'} onClick={() => setSort('name')} />
        <SortHeader
          label="CPU"
          active={sort === 'cpu'}
          onClick={() => setSort('cpu')}
          className="justify-end"
        />
        <SortHeader
          label="Memory"
          active={sort === 'memMb'}
          onClick={() => setSort('memMb')}
          className="justify-end"
        />
        <span className="text-right">Action</span>
      </div>

      <ul className="divide-y divide-border">
        {visible.map((p) => (
          <li
            key={p.pid}
            className="grid grid-cols-[1fr_90px_90px_80px] items-center gap-3 px-4 py-2.5 transition hover:bg-muted/40"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="font-mono text-sm text-foreground">{p.name}</span>
              <span className="font-mono text-[11px] text-muted-foreground">
                #{p.pid}
              </span>
              <Badge tone={p.status === 'running' ? 'success' : 'muted'}>{p.status}</Badge>
              <span className="hidden text-xs text-muted-foreground sm:inline">{p.user}</span>
            </div>
            <span
              className={cn(
                'text-right font-mono text-sm',
                p.cpu > 20 ? 'text-warning' : 'text-foreground',
              )}
            >
              {p.cpu.toFixed(1)}%
            </span>
            <span className="text-right font-mono text-sm text-foreground">
              {p.memMb >= 1024 ? `${(p.memMb / 1024).toFixed(1)} GB` : `${p.memMb} MB`}
            </span>
            <div className="flex justify-end">
              <Button
                variant="destructive"
                size="xs"
                onClick={() => setKilled((k) => [...k, p.pid])}
              >
                <X /> Kill
              </Button>
            </div>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">
          No matching processes.
        </p>
      )}
    </Card>
  )
}

function SortHeader({
  label,
  active,
  onClick,
  className,
}: {
  label: string
  active: boolean
  onClick: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-1 transition hover:text-foreground',
        active && 'text-foreground',
        className,
      )}
    >
      {label}
      <ArrowUpDown className="h-3 w-3" />
    </button>
  )
}
