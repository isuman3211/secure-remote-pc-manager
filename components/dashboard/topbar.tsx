'use client'

import { useEffect, useState } from 'react'
import { Search, Sun, Moon, Bell, LogOut, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { currentUser } from '@/lib/mock-data'

export function Topbar({
  onSearch,
  onLogout,
  onToggleSidebar,
  breadcrumb,
}: {
  onSearch: (q: string) => void
  onLogout: () => void
  onToggleSidebar: () => void
  breadcrumb: string
}) {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', dark)
    root.classList.toggle('light', !dark)
  }, [dark])

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur">
      <Button
        variant="ghost"
        size="icon-sm"
        className="lg:hidden"
        onClick={onToggleSidebar}
        aria-label="Toggle navigation"
      >
        <Menu />
      </Button>

      <div className="hidden text-sm text-muted-foreground sm:block">{breadcrumb}</div>

      <div className="relative ml-auto w-full max-w-xs">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search devices, IPs, tags…"
          onChange={(e) => onSearch(e.target.value)}
          className="h-9 w-full rounded-lg border border-input bg-card pr-3 pl-9 text-sm text-foreground outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </div>

      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => setDark((d) => !d)}
        aria-label="Toggle theme"
      >
        {dark ? <Sun /> : <Moon />}
      </Button>

      <Button variant="ghost" size="icon-sm" className="relative" aria-label="Notifications">
        <Bell />
        <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-destructive" />
      </Button>

      <div className="relative">
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="flex items-center gap-2 rounded-lg py-1 pr-1 pl-1.5 transition hover:bg-muted"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            {currentUser.initials}
          </div>
          <span className="hidden text-sm font-medium text-foreground md:block">
            {currentUser.name}
          </span>
        </button>
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
            <div className="absolute top-full right-0 z-20 mt-2 w-56 rounded-lg border border-border bg-popover p-1 shadow-lg">
              <div className="border-b border-border px-3 py-2">
                <p className="text-sm font-medium text-popover-foreground">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground">{currentUser.email}</p>
                <span className="mt-1.5 inline-block rounded-full bg-primary/12 px-2 py-0.5 text-[11px] font-medium text-primary">
                  {currentUser.role}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground transition hover:bg-muted"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
