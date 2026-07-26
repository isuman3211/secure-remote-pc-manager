'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  Play,
  Power,
  Maximize2,
  Keyboard,
  MousePointer2,
  Loader2,
  Lock,
  Gauge,
  WifiOff,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'
import type { Device } from '@/lib/mock-data'

type Session = 'idle' | 'connecting' | 'connected'

export function RemoteDesktop({ device }: { device: Device }) {
  const [session, setSession] = useState<Session>('idle')
  const [quality, setQuality] = useState<'auto' | 'high' | 'low'>('auto')
  const [latency, setLatency] = useState(28)

  useEffect(() => {
    if (session !== 'connected') return
    const id = setInterval(() => {
      setLatency(18 + Math.round(Math.random() * 30))
    }, 2000)
    return () => clearInterval(id)
  }, [session])

  function connect() {
    setSession('connecting')
    setTimeout(() => setSession('connected'), 1600)
  }

  if (device.status === 'offline') {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border py-20 text-center">
        <WifiOff className="h-8 w-8 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">Machine unreachable</p>
        <p className="max-w-sm text-sm text-muted-foreground text-pretty">
          A remote session can only be started when the agent is online. Last seen{' '}
          {device.lastSeen}.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-2">
        <div className="flex items-center gap-2 px-1">
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              session === 'connected'
                ? 'bg-success'
                : session === 'connecting'
                  ? 'bg-warning'
                  : 'bg-muted-foreground',
            )}
          />
          <span className="text-sm font-medium text-foreground">
            {session === 'connected'
              ? 'Session active'
              : session === 'connecting'
                ? 'Establishing tunnel…'
                : 'Not connected'}
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {session === 'connected' && (
            <>
              <Badge tone="success">
                <Lock className="h-3 w-3" /> AES-256
              </Badge>
              <Badge tone={latency > 40 ? 'warning' : 'muted'}>
                <Gauge className="h-3 w-3" /> {latency}ms
              </Badge>
              <div className="flex items-center overflow-hidden rounded-lg border border-border">
                {(['auto', 'high', 'low'] as const).map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuality(q)}
                    className={cn(
                      'px-2.5 py-1 text-xs font-medium capitalize transition',
                      quality === q
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {q}
                  </button>
                ))}
              </div>
              <Button variant="outline" size="sm">
                <Keyboard /> Ctrl+Alt+Del
              </Button>
              <Button variant="outline" size="sm">
                <Maximize2 /> Fullscreen
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setSession('idle')}
              >
                <Power /> Disconnect
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Screen */}
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
        {session === 'connected' ? (
          <>
            <Image
              src="/remote-desktop.png"
              alt={`Live remote screen of ${device.name}`}
              fill
              className="object-cover"
              priority
              unoptimized
            />
            <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-md bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
              LIVE · {device.hostname}
            </div>
            <div className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur">
              <MousePointer2 className="h-3.5 w-3.5" /> Control enabled
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-secondary/40 to-background">
            {session === 'connecting' ? (
              <>
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">
                    Negotiating encrypted tunnel
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    relay-eu-central-1 · handshake TLS 1.3
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-primary/25 bg-primary/12 text-primary">
                  <MousePointer2 className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">
                    Start a secure remote session
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-muted-foreground text-pretty">
                    Full keyboard and mouse control over an end-to-end encrypted channel.
                    All actions are audited.
                  </p>
                </div>
                <Button size="lg" onClick={connect}>
                  <Play /> Connect to {device.name}
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
