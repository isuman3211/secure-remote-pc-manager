'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  Activity,
  MonitorPlay,
  FolderTree,
  ListChecks,
  SquareTerminal,
  Power,
  RotateCw,
  Moon,
  Monitor,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, StatusDot, Badge } from '@/components/ui/primitives'
import { MetricsPanel } from './metrics-panel'
import { RemoteDesktop } from './remote-desktop'
import { FileManager } from './file-manager'
import { ProcessManager } from './process-manager'
import { Terminal } from './terminal'
import { cn } from '@/lib/utils'
import type { Device } from '@/lib/mock-data'

type Tab = 'metrics' | 'remote' | 'files' | 'processes' | 'terminal'

const tabs: { id: Tab; label: string; icon: typeof Activity }[] = [
  { id: 'metrics', label: 'Metrics', icon: Activity },
  { id: 'remote', label: 'Remote Desktop', icon: MonitorPlay },
  { id: 'files', label: 'Files', icon: FolderTree },
  { id: 'processes', label: 'Processes', icon: ListChecks },
  { id: 'terminal', label: 'Terminal', icon: SquareTerminal },
]

export function DeviceDetail({
  device,
  onBack,
}: {
  device: Device
  onBack: () => void
}) {
  const [tab, setTab] = useState<Tab>('metrics')

  return (
    <div className="flex flex-col gap-5">
      <button
        onClick={onBack}
        className="flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to devices
      </button>

      {/* Header */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
              <Monitor className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-semibold tracking-tight text-foreground">
                  {device.name}
                </h1>
                <StatusDot status={device.status} withLabel />
              </div>
              <p className="mt-0.5 font-mono text-sm text-muted-foreground">
                {device.hostname} · {device.ip}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span>
                  {device.os} {device.osVersion}
                </span>
                <span>Uptime {device.uptime}</span>
                <span>Agent v{device.agentVersion}</span>
                <span>{device.location}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {device.tags.map((t) => (
                  <Badge key={t} tone="muted">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" disabled={device.status === 'offline'}>
              <Moon /> Sleep
            </Button>
            <Button variant="outline" size="sm" disabled={device.status === 'offline'}>
              <RotateCw /> Restart
            </Button>
            <Button variant="destructive" size="sm" disabled={device.status === 'offline'}>
              <Power /> Shut down
            </Button>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-border">
        {tabs.map((t) => {
          const Icon = t.icon
          const active = tab === t.id
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                '-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition',
                active
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      <div>
        {tab === 'metrics' && <MetricsPanel device={device} />}
        {tab === 'remote' && <RemoteDesktop device={device} />}
        {tab === 'files' && <FileManager />}
        {tab === 'processes' && <ProcessManager />}
        {tab === 'terminal' && <Terminal device={device} />}
      </div>
    </div>
  )
}
