'use client'

import { useState } from 'react'
import {
  Folder,
  FileText,
  ChevronRight,
  Download,
  Upload,
  Trash2,
  Home,
  Search,
  RefreshCw,
} from 'lucide-react'
import { Card } from '@/components/ui/primitives'
import { Button } from '@/components/ui/button'
import { filesByPath, type FileEntry } from '@/lib/mock-data'
import { formatBytes } from '@/lib/format'
import { cn } from '@/lib/utils'

export function FileManager() {
  const [path, setPath] = useState<string[]>(['C:', 'Users', 'anna'])
  const [selected, setSelected] = useState<string | null>(null)
  const [filter, setFilter] = useState('')

  const entries = [...filesByPath].sort((a, b) => {
    if (a.type !== b.type) return a.type === 'folder' ? -1 : 1
    return a.name.localeCompare(b.name)
  })

  const visible = entries.filter((e) =>
    e.name.toLowerCase().includes(filter.toLowerCase()),
  )

  function openEntry(entry: FileEntry) {
    if (entry.type === 'folder') {
      setPath((p) => [...p, entry.name])
      setSelected(null)
    } else {
      setSelected(entry.name)
    }
  }

  return (
    <Card className="overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border p-2">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setPath(['C:', 'Users', 'anna'])}
          aria-label="Home"
        >
          <Home />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Refresh">
          <RefreshCw />
        </Button>
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm">
          {path.map((seg, i) => (
            <span key={i} className="flex shrink-0 items-center gap-1">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
              <button
                onClick={() => setPath(path.slice(0, i + 1))}
                className={cn(
                  'rounded px-1 font-mono transition hover:text-foreground',
                  i === path.length - 1 ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {seg}
              </button>
            </span>
          ))}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter"
            className="h-8 w-32 rounded-lg border border-input bg-background pr-2 pl-8 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 sm:w-40"
          />
        </div>
        <Button variant="outline" size="sm">
          <Upload /> Upload
        </Button>
      </div>

      {/* Column headers */}
      <div className="hidden grid-cols-[1fr_120px_140px] gap-4 border-b border-border px-4 py-2 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:grid">
        <span>Name</span>
        <span className="text-right">Size</span>
        <span className="text-right">Modified</span>
      </div>

      {/* List */}
      <ul className="divide-y divide-border">
        {visible.map((entry) => {
          const isSelected = selected === entry.name
          return (
            <li key={entry.name}>
              <div
                onClick={() => openEntry(entry)}
                className={cn(
                  'grid cursor-pointer grid-cols-[1fr_auto] items-center gap-4 px-4 py-2.5 transition hover:bg-muted/50 sm:grid-cols-[1fr_120px_140px]',
                  isSelected && 'bg-primary/8',
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {entry.type === 'folder' ? (
                    <Folder className="h-5 w-5 shrink-0 fill-primary/20 text-primary" />
                  ) : (
                    <FileText className="h-5 w-5 shrink-0 text-muted-foreground" />
                  )}
                  <span className="truncate text-sm text-foreground">{entry.name}</span>
                  {entry.kind && (
                    <span className="hidden rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground md:inline">
                      {entry.kind}
                    </span>
                  )}
                </div>
                <span className="text-right font-mono text-xs text-muted-foreground">
                  {entry.type === 'folder' ? '—' : formatBytes(entry.size)}
                </span>
                <span className="hidden text-right text-xs text-muted-foreground sm:block">
                  {entry.modified}
                </span>
              </div>
              {isSelected && entry.type === 'file' && (
                <div className="flex items-center gap-2 border-t border-border bg-muted/30 px-4 py-2">
                  <Button variant="outline" size="sm">
                    <Download /> Download
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Trash2 /> Delete
                  </Button>
                  <span className="ml-auto font-mono text-xs text-muted-foreground">
                    {formatBytes(entry.size)} · {entry.modified}
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
        {visible.filter((e) => e.type === 'folder').length} folders ·{' '}
        {visible.filter((e) => e.type === 'file').length} files
      </div>
    </Card>
  )
}
