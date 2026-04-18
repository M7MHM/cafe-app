'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Coffee, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const { login, isLoading } = useAuthStore()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login(email, password)
      toast.success('Welcome back!')
      router.push('/')
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Invalid credentials')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      paddingTop: '64px',
      background: 'var(--espresso)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'var(--coffee-400)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1rem',
          }}>
            <Coffee size={32} color="var(--espresso)" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cream-100)', letterSpacing: '0.1em' }}>
            Welcome Back
          </h1>
          <p style={{ color: 'rgba(255,228,160,0.6)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Sign in to your Brew & Co account
          </p>
        </div>

        {/* Card */}
        <div className="card" style={{ padding: '2rem', borderRadius: '16px' }}>

          {/* Demo credentials */}
          <div style={{
            marginBottom: '1.5rem', padding: '1rem',
            background: 'var(--coffee-50)',
            borderRadius: '12px',
            border: '1px solid var(--coffee-200)',
            fontSize: '0.875rem',
          }}>
            <p style={{ fontWeight: 600, color: 'var(--coffee-700)', marginBottom: '6px' }}>Demo Accounts:</p>
            <p style={{ color: 'var(--coffee-600)' }}>
              User: <code style={{ fontFamily: 'monospace' }}>user@coffeestore.com</code> / <code style={{ fontFamily: 'monospace' }}>User@123456</code>
            </p>
            <p style={{ color: 'var(--coffee-600)', marginTop: '4px' }}>
              Admin: <code style={{ fontFamily: 'monospace' }}>admin@coffeestore.com</code> / <code style={{ fontFamily: 'monospace' }}>Admin@123456</code>
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'var(--coffee-700)', marginBottom: '6px' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="input"
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'var(--coffee-700)', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  style={{ paddingRight: '3rem' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: 'transparent', border: 'none', cursor: 'pointer',
                    color: 'var(--coffee-400)', display: 'flex', alignItems: 'center',
                  }}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary"
              disabled={isLoading}
              style={{ width: '100%', padding: '0.875rem', fontSize: '1rem', marginTop: '0.5rem' }}
            >
              {isLoading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 1s linear infinite', display: 'inline-block' }} />
                  Signing in...
                </span>
              ) : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                  Sign In <ArrowRight size={18} />
                </span>
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--coffee-500)', marginTop: '1.5rem' }}>
            Don't have an account?{' '}
            <Link href="/register" style={{ color: 'var(--coffee-600)', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}