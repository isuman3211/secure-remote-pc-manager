'use client'

import { useState } from 'react'
import { LoginScreen } from '@/components/auth/login-screen'
import { Dashboard } from '@/components/dashboard/dashboard'

export default function Page() {
  const [authed, setAuthed] = useState(false)

  if (!authed) {
    return <LoginScreen onAuthenticated={() => setAuthed(true)} />
  }

  return <Dashboard onLogout={() => setAuthed(false)} />
}
