'use client'

import { useMemo } from 'react'
import {
  MonitorSmartphone,
  Cpu,
  MemoryStick,
  Activity,
  ChevronRight,
} from 'lucide-react'
import { Card, StatusDot, MeterBar, Badge, Sparkline } from '@/components/ui/primitives'
import { devices, auditLog, generateSeries, type Device } from '@/lib/mock-data'

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  series,
}: {
  label: string
  value: string
  sub: string
  icon: typeof Cpu
  series: number[]
}) {
  return (
    <Card className="overflow-hidden p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{sub}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>
      <div className="mt-3">
        <Sparkline data={series} height={36} />
      </div>
    </Card>
  )
}

export function Overview({ onOpenDevice }: { onOpenDevice: (device: Device) => void }) {
  const online = devices.filter((d) => d.status === 'online')
  const avgCpu = Math.round(
    online.reduce((a, d) => a + d.cpu, 0) / (online.length || 1),
  )
  const avgRam = Math.round(
    online.reduce((a, d) => a + d.ram, 0) / (online.length || 1),
  )

  const series = useMemo(
    () => ({
      devices: generateSeries(online.length * 10, 40, 4),
      cpu: generateSeries(avgCpu, 40, 10),
      ram: generateSeries(avgRam, 40, 6),
      net: generateSeries(60, 40, 20),
    }),
    [online.length, avgCpu, avgRam],
  )

  const attention = [...devices].sort((a, b) => b.cpu - a.cpu).slice(0, 4)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Fleet Overview</h1>
        <p className="text-sm text-muted-foreground">
          Real-time health across all managed machines
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Machines online"
          value={`${online.length} / ${devices.length}`}
          sub={`${devices.length - online.length} offline or idle`}
          icon={MonitorSmartphone}
          series={series.devices}
        />
        <StatCard
          label="Avg CPU load"
          value={`${avgCpu}%`}
          sub="Across online machines"
          icon={Cpu}
          series={series.cpu}
        />
        <StatCard
          label="Avg memory use"
          value={`${avgRam}%`}
          sub="Across online machines"
          icon={MemoryStick}
          series={series.ram}
        />
        <StatCard
          label="Network throughput"
          value="1.2 Gbps"
          sub="Aggregate relay traffic"
          icon={Activity}
          series={series.net}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Devices needing attention */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold text-foreground">Top load — needs attention</h2>
            <Badge tone="muted">Live</Badge>
          </div>
          <div className="divide-y divide-border">
            {attention.map((d) => (
              <button
                key={d.id}
                onClick={() => onOpenDevice(d)}
                className="flex w-full items-center gap-4 px-4 py-3 text-left transition hover:bg-muted/50"
              >
                <StatusDot status={d.status} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-foreground">{d.name}</p>
                    <span className="font-mono text-xs text-muted-foreground">{d.ip}</span>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">
                    {d.os} {d.osVersion} · {d.location}
                  </p>
                </div>
                <div className="hidden w-28 shrink-0 sm:block">
                  <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
                    <span>CPU</span>
                    <span className="font-mono">{d.cpu}%</span>
                  </div>
                  <MeterBar value={d.cpu} />
                </div>
                <div className="hidden w-28 shrink-0 md:block">
                  <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
                    <span>RAM</span>
                    <span className="font-mono">{d.ram}%</span>
                  </div>
                  <MeterBar value={d.ram} />
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
        </Card>

        {/* Recent activity */}
        <Card>
          <div className="border-b border-border px-4 py-3">
            <h2 className="text-sm font-semibold text-foreground">Recent activity</h2>
          </div>
          <ol className="flex flex-col gap-3 p-4">
            {auditLog.slice(0, 6).map((log) => (
              <li key={log.id} className="flex gap-3">
                <span
                  className={
                    'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ' +
                    (log.level === 'critical'
                      ? 'bg-destructive'
                      : log.level === 'warning'
                        ? 'bg-warning'
                        : 'bg-success')
                  }
                />
                <div className="min-w-0">
                  <p className="text-sm text-foreground text-pretty">{log.action}</p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-mono">{log.time}</span> · {log.target}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  )
}
