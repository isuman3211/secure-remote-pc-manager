'use client'

import { useState } from 'react'
import { ScrollText, Download } from 'lucide-react'
import { Card, Badge } from '@/components/ui/primitives'
import { Button } from '@/components/ui/button'
import { auditLog, type LogEntry } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const levelTone: Record<LogEntry['level'], 'success' | 'warning' | 'destructive'> = {
  info: 'success',
  warning: 'warning',
  critical: 'destructive',
}

const levels: (LogEntry['level'] | 'all')[] = ['all', 'info', 'warning', 'critical']

export function AuditLog() {
  const [level, setLevel] = useState<LogEntry['level'] | 'all'>('all')
  const visible = auditLog.filter((l) => level === 'all' || l.level === level)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Audit Log</h1>
          <p className="text-sm text-muted-foreground">
            Every privileged action is recorded and immutable
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-sm font-medium capitalize transition',
                  level === l
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm">
            <Download /> Export
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="hidden grid-cols-[90px_1fr_180px_120px_90px] gap-4 border-b border-border px-4 py-2.5 text-xs font-medium tracking-wide text-muted-foreground uppercase md:grid">
          <span>Time</span>
          <span>Action</span>
          <span>Target</span>
          <span>Source IP</span>
          <span>Level</span>
        </div>
        <ul className="divide-y divide-border">
          {visible.map((log) => (
            <li
              key={log.id}
              className="grid grid-cols-1 gap-1 px-4 py-3 transition hover:bg-muted/40 md:grid-cols-[90px_1fr_180px_120px_90px] md:items-center md:gap-4"
            >
              <span className="font-mono text-xs text-muted-foreground">{log.time}</span>
              <span className="text-sm text-foreground text-pretty">
                {log.action}
                <span className="ml-2 text-xs text-muted-foreground md:hidden">
                  · {log.actor}
                </span>
              </span>
              <span className="text-sm text-muted-foreground">{log.target}</span>
              <span className="font-mono text-xs text-muted-foreground">{log.ip}</span>
              <span>
                <Badge tone={levelTone[log.level]}>{log.level}</Badge>
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
        <ScrollText className="h-4 w-4" />
        Logs retained for 90 days · Signed with tamper-evident hash chain
      </div>
    </div>
  )
}
