'use client'

import { useEffect, useRef, useState } from 'react'
import { Cpu, MemoryStick, HardDrive, ArrowDown, ArrowUp } from 'lucide-react'
import { Card, MeterBar, Sparkline } from '@/components/ui/primitives'
import { formatBytes } from '@/lib/format'
import { generateSeries, type Device } from '@/lib/mock-data'

function useLiveSeries(base: number, active: boolean, volatility = 8) {
  const [series, setSeries] = useState<number[]>(() => generateSeries(base, 40, volatility))
  const baseRef = useRef(base)

  useEffect(() => {
    if (!active) {
      setSeries(Array(40).fill(0))
      return
    }
    setSeries(generateSeries(baseRef.current, 40, volatility))
    const id = setInterval(() => {
      setSeries((prev) => {
        const last = prev[prev.length - 1] ?? baseRef.current
        let next = last + (Math.random() - 0.5) * volatility
        next = Math.max(2, Math.min(98, next))
        return [...prev.slice(1), Math.round(next)]
      })
    }, 1500)
    return () => clearInterval(id)
  }, [active, volatility])

  return series
}

function MetricCard({
  label,
  icon: Icon,
  series,
  unit = '%',
  detail,
  colorClass,
}: {
  label: string
  icon: typeof Cpu
  series: number[]
  unit?: string
  detail: string
  colorClass: { stroke: string; fill: string }
}) {
  const current = series[series.length - 1] ?? 0
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
        <span className="font-mono text-lg font-semibold text-foreground">
          {current}
          <span className="text-sm text-muted-foreground">{unit}</span>
        </span>
      </div>
      <div className="px-4 pt-2">
        <MeterBar value={current} />
        <p className="mt-1.5 text-xs text-muted-foreground">{detail}</p>
      </div>
      <div className="mt-2">
        <Sparkline
          data={series}
          height={44}
          strokeClass={colorClass.stroke}
          fillClass={colorClass.fill}
        />
      </div>
    </Card>
  )
}

export function MetricsPanel({ device }: { device: Device }) {
  const active = device.status !== 'offline'
  const cpu = useLiveSeries(device.cpu, active, 12)
  const ram = useLiveSeries(device.ram, active, 6)
  const netDown = useLiveSeries(device.netDownMbps, active, 20)
  const netUp = useLiveSeries(device.netUpMbps, active, 14)

  const diskUsedPct = Math.round((device.usedDiskGb / device.totalDiskGb) * 100)

  if (!active) {
    return (
      <div className="rounded-lg border border-dashed border-border py-16 text-center">
        <p className="text-sm font-medium text-foreground">Machine is offline</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Live metrics resume when the agent reconnects. Last seen {device.lastSeen}.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          label="CPU"
          icon={Cpu}
          series={cpu}
          detail={`${device.cpuModel} · ${device.cpuCores} cores`}
          colorClass={{ stroke: 'stroke-chart-1', fill: 'fill-chart-1/10' }}
        />
        <MetricCard
          label="Memory"
          icon={MemoryStick}
          series={ram}
          detail={`${Math.round((ram[ram.length - 1] / 100) * device.totalRamGb)} GB of ${device.totalRamGb} GB in use`}
          colorClass={{ stroke: 'stroke-chart-2', fill: 'fill-chart-2/10' }}
        />
        <MetricCard
          label="Disk (C:)"
          icon={HardDrive}
          series={Array(40).fill(diskUsedPct)}
          detail={`${device.usedDiskGb} GB of ${device.totalDiskGb} GB used`}
          colorClass={{ stroke: 'stroke-chart-3', fill: 'fill-chart-3/10' }}
        />
      </div>

      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Network throughput</h3>
          <div className="flex items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1.5 text-chart-1">
              <ArrowDown className="h-4 w-4" />
              <span className="font-mono">{netDown[netDown.length - 1]}</span> Mbps
            </span>
            <span className="inline-flex items-center gap-1.5 text-chart-2">
              <ArrowUp className="h-4 w-4" />
              <span className="font-mono">{netUp[netUp.length - 1]}</span> Mbps
            </span>
          </div>
        </div>
        <div className="relative">
          <Sparkline
            data={netDown}
            height={96}
            strokeClass="stroke-chart-1"
            fillClass="fill-chart-1/10"
          />
          <div className="absolute inset-0">
            <Sparkline
              data={netUp}
              height={96}
              strokeClass="stroke-chart-2"
              fillClass="fill-transparent"
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Session total: {formatBytes(device.netDownMbps * 1_000_000 * 42)} received ·{' '}
          {formatBytes(device.netUpMbps * 1_000_000 * 42)} sent
        </p>
      </Card>
    </div>
  )
}
