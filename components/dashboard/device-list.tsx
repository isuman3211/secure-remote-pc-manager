'use client'

import { useMemo, useState } from 'react'
import { Monitor, MapPin, Clock, ChevronRight } from 'lucide-react'
import { Card, StatusDot, MeterBar, Badge } from '@/components/ui/primitives'
import { devices, type Device, type DeviceStatus } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const filters: { id: DeviceStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'online', label: 'Online' },
  { id: 'idle', label: 'Idle' },
  { id: 'offline', label: 'Offline' },
]

export function DeviceList({
  query,
  onOpenDevice,
}: {
  query: string
  onOpenDevice: (device: Device) => void
}) {
  const [filter, setFilter] = useState<DeviceStatus | 'all'>('all')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return devices.filter((d) => {
      const matchFilter = filter === 'all' || d.status === filter
      const matchQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.hostname.toLowerCase().includes(q) ||
        d.ip.includes(q) ||
        d.tags.some((t) => t.includes(q))
      return matchFilter && matchQuery
    })
  }, [filter, query])

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Devices</h1>
          <p className="text-sm text-muted-foreground">
            {visible.length} of {devices.length} machines
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium transition',
                filter === f.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((d) => (
          <Card
            key={d.id}
            className="group flex cursor-pointer flex-col p-4 transition hover:border-primary/40"
          >
            <button
              onClick={() => onOpenDevice(d)}
              className="flex flex-1 flex-col text-left"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
                    <Monitor className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{d.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{d.hostname}</p>
                  </div>
                </div>
                <StatusDot status={d.status} />
              </div>

              <div className="mt-4 flex flex-col gap-2.5">
                <MetricRow label="CPU" value={d.cpu} disabled={d.status === 'offline'} />
                <MetricRow label="Memory" value={d.ram} disabled={d.status === 'offline'} />
                <MetricRow label="Disk" value={d.disk} disabled={false} />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {d.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {d.lastSeen}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {d.tags.map((t) => (
                  <Badge key={t} tone="muted">
                    {t}
                  </Badge>
                ))}
              </div>
            </button>

            <button
              onClick={() => onOpenDevice(d)}
              className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-border py-2 text-sm font-medium text-foreground transition hover:bg-muted group-hover:border-primary/40"
            >
              Manage device <ChevronRight className="h-4 w-4" />
            </button>
          </Card>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border py-16 text-center">
          <p className="text-sm font-medium text-foreground">No devices match your filters</p>
          <p className="text-sm text-muted-foreground">Try a different search or status filter.</p>
        </div>
      )}
    </div>
  )
}

function MetricRow({
  label,
  value,
  disabled,
}: {
  label: string
  value: number
  disabled: boolean
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono text-foreground">{disabled ? '—' : `${value}%`}</span>
      </div>
      <MeterBar value={disabled ? 0 : value} />
    </div>
  )
}
