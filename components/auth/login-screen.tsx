'use client'

import { useRef, useState } from 'react'
import {
  ShieldCheck,
  Mail,
  ArrowRight,
  Loader2,
  KeyRound,
  Lock,
  ArrowLeft,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Step = 'credentials' | 'otp'

export function LoginScreen({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [step, setStep] = useState<Step>('credentials')
  const [email, setEmail] = useState('jordan@sentinelrc.io')
  const [password, setPassword] = useState('demo-password')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [code, setCode] = useState<string[]>(['', '', '', '', '', ''])
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  function submitCredentials(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!email.includes('@') || password.length < 4) {
      setError('Enter a valid email and password.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep('otp')
      setTimeout(() => inputsRef.current[0]?.focus(), 50)
    }, 900)
  }

  function handleCodeChange(index: number, value: string) {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...code]
    next[index] = digit
    setCode(next)
    if (digit && index < 5) inputsRef.current[index + 1]?.focus()
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length) {
      const next = pasted.split('')
      setCode([...next, ...Array(6 - next.length).fill('')])
      inputsRef.current[Math.min(pasted.length, 5)]?.focus()
      e.preventDefault()
    }
  }

  function verifyOtp(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (code.join('').length < 6) {
      setError('Enter the full 6-digit code.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onAuthenticated()
    }, 900)
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* ambient grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--border)_60%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_60%,transparent)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/12 text-primary">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            SentinelRC Console
          </h1>
          <p className="mt-1 text-sm text-muted-foreground text-balance">
            Secure remote access to your machine fleet
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          {step === 'credentials' ? (
            <form onSubmit={submitCredentials} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Work email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm text-foreground outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-10 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm text-foreground outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button type="submit" size="lg" disabled={loading} className="mt-1 w-full">
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" /> Verifying
                  </>
                ) : (
                  <>
                    Continue <ArrowRight />
                  </>
                )}
              </Button>

              <p className="text-center text-xs text-muted-foreground text-pretty">
                Protected by end-to-end encryption and mandatory 2FA.
              </p>
            </form>
          ) : (
            <form onSubmit={verifyOtp} className="flex flex-col gap-5">
              <button
                type="button"
                onClick={() => {
                  setStep('credentials')
                  setError('')
                }}
                className="flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>

              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <KeyRound className="h-5 w-5" />
                </div>
                <h2 className="text-base font-semibold text-foreground">Two-factor code</h2>
                <p className="text-sm text-muted-foreground text-balance">
                  We sent a 6-digit code to{' '}
                  <span className="font-medium text-foreground">{email}</span>
                </p>
              </div>

              <div className="flex justify-center gap-2" onPaste={handlePaste}>
                {code.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      inputsRef.current[i] = el
                    }}
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className={cn(
                      'h-12 w-11 rounded-lg border bg-background text-center font-mono text-lg text-foreground outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40',
                      digit ? 'border-primary/50' : 'border-input',
                    )}
                  />
                ))}
              </div>

              {error && <p className="text-center text-sm text-destructive">{error}</p>}

              <Button type="submit" size="lg" disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" /> Verifying
                  </>
                ) : (
                  <>
                    Verify &amp; sign in <ArrowRight />
                  </>
                )}
              </Button>

              <button
                type="button"
                className="text-center text-xs text-muted-foreground transition hover:text-foreground"
              >
                Didn&apos;t get a code? Resend
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Demo console — any credentials and code will work.
        </p>
      </div>
    </div>
  )
}
