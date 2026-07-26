'use client'

import { useEffect, useRef, useState } from 'react'
import { TerminalIcon, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/primitives'
import type { Device } from '@/lib/mock-data'

type Line = { type: 'input' | 'output' | 'error' | 'system'; text: string }

export function Terminal({ device }: { device: Device }) {
  const prompt = `PS C:\\Users\\anna>`
  const [lines, setLines] = useState<Line[]>([
    { type: 'system', text: `Connected to ${device.hostname} — Windows PowerShell (audited)` },
    { type: 'system', text: `Type "help" for available demo commands.` },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIndex, setHistIndex] = useState(-1)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [lines])

  function run(raw: string) {
    const cmd = raw.trim()
    const out: Line[] = [{ type: 'input', text: `${prompt} ${cmd}` }]
    const lower = cmd.toLowerCase()

    if (cmd === '') {
      // noop
    } else if (lower === 'help') {
      out.push({
        type: 'output',
        text: 'Commands: help, whoami, hostname, ipconfig, dir, systeminfo, uptime, cls',
      })
    } else if (lower === 'whoami') {
      out.push({ type: 'output', text: `${device.hostname.toLowerCase()}\\anna` })
    } else if (lower === 'hostname') {
      out.push({ type: 'output', text: device.hostname })
    } else if (lower === 'ipconfig') {
      out.push({
        type: 'output',
        text: `Ethernet adapter Ethernet0:\n   IPv4 Address . . . . : ${device.ip}\n   Subnet Mask  . . . . : 255.255.255.0\n   Default Gateway  . . : 10.0.0.1`,
      })
    } else if (lower === 'dir') {
      out.push({
        type: 'output',
        text: `  Directory: C:\\Users\\anna\n\nMode   LastWriteTime      Length Name\n----   -------------      ------ ----\nd----  12m ago                   Projects\nd----  3h ago                    Downloads\n-a---  yesterday        4200000  quarterly-report.pdf\n-a---  1h ago              8900  deploy.ps1`,
      })
    } else if (lower === 'uptime') {
      out.push({ type: 'output', text: `System uptime: ${device.uptime}` })
    } else if (lower === 'systeminfo') {
      out.push({
        type: 'output',
        text: `Host Name:      ${device.hostname}\nOS:             ${device.os} ${device.osVersion}\nProcessor:      ${device.cpuModel} (${device.cpuCores} cores)\nTotal Memory:   ${device.totalRamGb} GB\nAgent Version:  ${device.agentVersion}`,
      })
    } else if (lower === 'cls' || lower === 'clear') {
      setLines([])
      return
    } else {
      out.push({
        type: 'error',
        text: `'${cmd}' is not recognized in this demo shell. Try "help".`,
      })
    }

    setLines((prev) => [...prev, ...out])
    if (cmd) setHistory((h) => [...h, cmd])
    setHistIndex(-1)
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      run(value)
      setValue('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const idx = histIndex === -1 ? history.length - 1 : Math.max(0, histIndex - 1)
      setHistIndex(idx)
      setValue(history[idx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIndex === -1) return
      const idx = histIndex + 1
      if (idx >= history.length) {
        setHistIndex(-1)
        setValue('')
      } else {
        setHistIndex(idx)
        setValue(history[idx])
      }
    }
  }

  if (device.status === 'offline') {
    return (
      <div className="rounded-lg border border-dashed border-border py-16 text-center">
        <p className="text-sm font-medium text-foreground">Shell unavailable</p>
        <p className="mt-1 text-sm text-muted-foreground">
          The remote shell requires an online agent.
        </p>
      </div>
    )
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border bg-card px-3 py-2">
        <TerminalIcon className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">
          Remote Shell — {device.hostname}
        </span>
        <span className="ml-2 flex items-center gap-1 text-xs text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" /> encrypted
        </span>
        <button
          onClick={() => setLines([])}
          className="ml-auto flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <Trash2 className="h-3.5 w-3.5" /> Clear
        </button>
      </div>

      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-80 overflow-y-auto bg-[oklch(0.14_0.012_260)] p-4 font-mono text-[13px] leading-relaxed"
      >
        {lines.map((line, i) => (
          <div
            key={i}
            className={
              line.type === 'input'
                ? 'text-foreground'
                : line.type === 'error'
                  ? 'text-destructive'
                  : line.type === 'system'
                    ? 'text-muted-foreground'
                    : 'text-chart-2'
            }
          >
            <pre className="font-mono whitespace-pre-wrap">{line.text}</pre>
          </div>
        ))}
        <div className="flex items-center text-foreground">
          <span className="mr-2 shrink-0 text-primary">{prompt}</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            className="w-full flex-1 bg-transparent font-mono text-[13px] text-foreground caret-primary outline-none"
            aria-label="Terminal input"
          />
        </div>
      </div>
    </Card>
  )
}
