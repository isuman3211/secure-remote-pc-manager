'use client'

import { useState } from 'react'
import { ShieldCheck, KeyRound, Bell, Users, Copy, Check } from 'lucide-react'
import { Card, Badge } from '@/components/ui/primitives'
import { Button } from '@/components/ui/button'
import { currentUser } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground text-pretty">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-6 w-11 shrink-0 rounded-full transition',
          checked ? 'bg-primary' : 'bg-muted',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-background shadow transition-transform',
            checked && 'translate-x-5',
          )}
        />
      </button>
    </div>
  )
}

export function SettingsPanel() {
  const [twoFa, setTwoFa] = useState(true)
  const [autoLock, setAutoLock] = useState(true)
  const [notifyOffline, setNotifyOffline] = useState(true)
  const [notifyLogin, setNotifyLogin] = useState(false)
  const [copied, setCopied] = useState(false)

  const enrollToken = 'src_9f3a-42be-7c10-eD82'

  function copyToken() {
    navigator.clipboard?.writeText(enrollToken)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage account security, notifications, and agent enrollment
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Account */}
        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Account</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {currentUser.initials}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground">{currentUser.email}</p>
            </div>
            <Badge tone="primary" className="ml-auto">
              {currentUser.role}
            </Badge>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm">
              Edit profile
            </Button>
            <Button variant="outline" size="sm">
              <KeyRound /> Change password
            </Button>
          </div>
        </Card>

        {/* Security */}
        <Card className="p-5">
          <div className="mb-2 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Security</h2>
          </div>
          <div className="divide-y divide-border">
            <Toggle
              checked={twoFa}
              onChange={setTwoFa}
              label="Two-factor authentication"
              description="Require a 6-digit code on every sign in"
            />
            <Toggle
              checked={autoLock}
              onChange={setAutoLock}
              label="Auto-lock idle sessions"
              description="End remote sessions after 10 minutes of inactivity"
            />
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-5">
          <div className="mb-2 flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="divide-y divide-border">
            <Toggle
              checked={notifyOffline}
              onChange={setNotifyOffline}
              label="Device goes offline"
              description="Email me when a managed machine loses connection"
            />
            <Toggle
              checked={notifyLogin}
              onChange={setNotifyLogin}
              label="New sign-in alerts"
              description="Notify me of logins from new locations or devices"
            />
          </div>
        </Card>

        {/* Agent enrollment */}
        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Enroll a new agent</h2>
          </div>
          <p className="text-xs text-muted-foreground text-pretty">
            Run the installer on a Windows machine and paste this one-time token to link it to
            your fleet.
          </p>
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-muted/40 p-2">
            <code className="flex-1 truncate px-1 font-mono text-sm text-foreground">
              {enrollToken}
            </code>
            <Button variant="outline" size="sm" onClick={copyToken}>
              {copied ? <Check /> : <Copy />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            Token expires in 15 minutes · Single use
          </p>
        </Card>
      </div>
    </div>
  )
}
