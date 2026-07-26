'use client'

import { useState } from 'react'
import { Sidebar, type View } from './sidebar'
import { Topbar } from './topbar'
import { Overview } from './overview'
import { DeviceList } from './device-list'
import { DeviceDetail } from './device-detail'
import { AuditLog } from './audit-log'
import { SettingsPanel } from './settings-panel'
import { cn } from '@/lib/utils'
import type { Device } from '@/lib/mock-data'

const viewLabels: Record<View, string> = {
  overview: 'Overview',
  devices: 'Devices',
  audit: 'Audit Log',
  settings: 'Settings',
}

export function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [view, setView] = useState<View>('overview')
  const [activeDevice, setActiveDevice] = useState<Device | null>(null)
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  function navigate(v: View) {
    setView(v)
    setActiveDevice(null)
    setMobileOpen(false)
  }

  function openDevice(device: Device) {
    setActiveDevice(device)
    setView('devices')
  }

  const breadcrumb = activeDevice
    ? `Devices / ${activeDevice.name}`
    : viewLabels[view]

  return (
    <div className="flex h-svh overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <Sidebar view={view} onNavigate={navigate} className="hidden lg:flex" />

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <Sidebar
            view={view}
            onNavigate={navigate}
            className="absolute inset-y-0 left-0 z-50 shadow-xl"
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onSearch={setQuery}
          onLogout={onLogout}
          onToggleSidebar={() => setMobileOpen((o) => !o)}
          breadcrumb={breadcrumb}
        />
        <main className={cn('flex-1 overflow-y-auto p-4 sm:p-6')}>
          <div className="mx-auto max-w-7xl">
            {view === 'overview' && <Overview onOpenDevice={openDevice} />}
            {view === 'devices' &&
              (activeDevice ? (
                <DeviceDetail
                  device={activeDevice}
                  onBack={() => setActiveDevice(null)}
                />
              ) : (
                <DeviceList query={query} onOpenDevice={openDevice} />
              ))}
            {view === 'audit' && <AuditLog />}
            {view === 'settings' && <SettingsPanel />}
          </div>
        </main>
      </div>
    </div>
  )
}
