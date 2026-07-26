import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { DeviceStatus } from '@/lib/mock-data'

export function Card({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-card text-card-foreground',
        className,
      )}
    >
      {children}
    </div>
  )
}

const statusStyles: Record<DeviceStatus, { dot: string; label: string; text: string }> = {
  online: { dot: 'bg-success', label: 'Online', text: 'text-success' },
  idle: { dot: 'bg-warning', label: 'Idle', text: 'text-warning' },
  offline: { dot: 'bg-muted-foreground', label: 'Offline', text: 'text-muted-foreground' },
}

export function StatusDot({
  status,
  withLabel = false,
  className,
}: {
  status: DeviceStatus
  withLabel?: boolean
  className?: string
}) {
  const s = statusStyles[status]
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative flex h-2.5 w-2.5">
        {status === 'online' && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
        )}
        <span className={cn('relative inline-flex h-2.5 w-2.5 rounded-full', s.dot)} />
      </span>
      {withLabel && <span className={cn('text-sm font-medium', s.text)}>{s.label}</span>}
    </span>
  )
}

type Tone = 'default' | 'primary' | 'success' | 'warning' | 'destructive' | 'muted'

const badgeTones: Record<Tone, string> = {
  default: 'bg-secondary text-secondary-foreground border-border',
  primary: 'bg-primary/12 text-primary border-primary/25',
  success: 'bg-success/12 text-success border-success/25',
  warning: 'bg-warning/15 text-warning border-warning/30',
  destructive: 'bg-destructive/12 text-destructive border-destructive/25',
  muted: 'bg-muted text-muted-foreground border-transparent',
}

export function Badge({
  children,
  tone = 'default',
  className,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium',
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

function meterColor(value: number): string {
  if (value >= 85) return 'bg-destructive'
  if (value >= 65) return 'bg-warning'
  return 'bg-primary'
}

export function MeterBar({
  value,
  className,
  colored = true,
}: {
  value: number
  className?: string
  colored?: boolean
}) {
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}>
      <div
        className={cn(
          'h-full rounded-full transition-all duration-500 ease-out',
          colored ? meterColor(value) : 'bg-primary',
        )}
        style={{ width: `${Math.max(2, Math.min(100, value))}%` }}
      />
    </div>
  )
}

export function Sparkline({
  data,
  className,
  strokeClass = 'stroke-primary',
  fillClass = 'fill-primary/10',
  height = 48,
}: {
  data: number[]
  className?: string
  strokeClass?: string
  fillClass?: string
  height?: number
}) {
  const width = 100
  const max = Math.max(...data, 100)
  const min = Math.min(...data, 0)
  const range = max - min || 1
  const step = width / (data.length - 1)
  const points = data.map((d, i) => {
    const x = i * step
    const y = height - ((d - min) / range) * height
    return `${x.toFixed(2)},${y.toFixed(2)}`
  })
  const line = points.join(' ')
  const area = `0,${height} ${line} ${width},${height}`
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={cn('w-full', className)}
      style={{ height }}
      aria-hidden="true"
    >
      <polygon points={area} className={fillClass} stroke="none" />
      <polyline
        points={line}
        fill="none"
        className={strokeClass}
        strokeWidth={1.75}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
