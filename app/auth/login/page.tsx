'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError('Имэйл эсвэл нууц үг буруу байна.')
      setLoading(false)
      return
    }

    router.push('/account')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <Link href="/" className="text-xl font-bold tracking-[0.3em] uppercase">EXILE</Link>
          <p className="text-xs text-muted-foreground tracking-widest uppercase mt-2">Нэвтрэх</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Имэйл</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="example@email.com"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Нууц үг</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <Button type="submit" className="w-full tracking-widest uppercase" disabled={loading}>
            {loading ? 'УНШИЖ БАЙНА...' : 'НЭВТРЭХ'}
          </Button>
        </form>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Бүртгэл байхгүй юу?{' '}
          <Link href="/auth/register" className="text-foreground hover:text-muted-foreground transition-colors">
            Бүртгүүлэх
          </Link>
        </p>
      </div>
    </div>
  )
}
