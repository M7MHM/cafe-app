'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth.store'
import { User, Mail, Shield, LogOut, Save, Coffee } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuthStore()
  const router = useRouter()

  const [form, setForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    email: user?.email ?? '',
  })
  const [saved, setSaved] = useState(false)

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    toast.success('Profile updated!')
    setTimeout(() => setSaved(false), 2000)
  }

  const handleLogout = () => {
    logout()
    router.push('/')
    toast.success('Signed out successfully')
  }

  return (
    <div style={{ minHeight: '100vh', paddingTop: '64px', background: 'var(--cream-50)' }}>

      {/* Header */}
      <div style={{ background: 'var(--espresso)', padding: '3rem 0' }}>
        <div className="container-custom" style={{ maxWidth: '700px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--cream-100)', letterSpacing: '0.05em' }}>
            My Profile
          </h1>
          <p style={{ color: 'rgba(255,228,160,0.6)', marginTop: '0.5rem' }}>
            Manage your account details
          </p>
        </div>
      </div>

      <div className="container-custom" style={{ maxWidth: '700px', padding: '2rem 1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Avatar Card */}
          <div className="card" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'var(--coffee-400)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem', fontWeight: 700, color: 'var(--espresso)',
              flexShrink: 0,
            }}>
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </div>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--espresso)', letterSpacing: '0.05em' }}>
                {user?.firstName} {user?.lastName}
              </h2>
              <p style={{ color: 'var(--coffee-500)', fontSize: '0.9rem', marginTop: '4px' }}>
                {user?.email}
              </p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                {user?.roles.map(role => (
                  <span key={role} style={{
                    background: role === 'Admin' ? 'var(--coffee-100)' : '#e0f2fe',
                    color: role === 'Admin' ? 'var(--coffee-700)' : '#0369a1',
                    padding: '3px 10px', borderRadius: '9999px',
                    fontSize: '0.75rem', fontWeight: 600,
                  }}>
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontWeight: 600, color: 'var(--espresso)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={18} color="var(--coffee-500)" /> Personal Information
            </h3>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'var(--coffee-600)', marginBottom: '6px' }}>
                    First Name
                  </label>
                  <input
                    value={form.firstName}
                    onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                    className="input"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'var(--coffee-600)', marginBottom: '6px' }}>
                    Last Name
                  </label>
                  <input
                    value={form.lastName}
                    onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                    className="input"
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'var(--coffee-600)', marginBottom: '6px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input"
                  placeholder="your@email.com"
                />
              </div>

              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Save size={16} />
                {saved ? 'Saved!' : 'Save Changes'}
              </button>
            </form>
          </div>

          {/* Account Info */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontWeight: 600, color: 'var(--espresso)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={18} color="var(--coffee-500)" /> Account
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--coffee-100)' }}>
                <div>
                  <p style={{ fontWeight: 500, color: 'var(--espresso)', fontSize: '0.9rem' }}>My Orders</p>
                  <p style={{ color: 'var(--coffee-400)', fontSize: '0.8rem' }}>View your order history</p>
                </div>
                <button onClick={() => router.push('/orders')} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.875rem' }}>
                  View Orders
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--coffee-100)' }}>
                <div>
                  <p style={{ fontWeight: 500, color: 'var(--espresso)', fontSize: '0.9rem' }}>Continue Shopping</p>
                  <p style={{ color: 'var(--coffee-400)', fontSize: '0.8rem' }}>Discover our coffee selection</p>
                </div>
                <button onClick={() => router.push('/shop')} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.875rem' }}>
                  Shop Now
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                <div>
                  <p style={{ fontWeight: 500, color: '#dc2626', fontSize: '0.9rem' }}>Sign Out</p>
                  <p style={{ color: 'var(--coffee-400)', fontSize: '0.8rem' }}>Sign out from your account</p>
                </div>
                <button onClick={handleLogout} style={{
                  padding: '8px 16px', fontSize: '0.875rem',
                  background: 'transparent', border: '1px solid #dc2626',
                  color: '#dc2626', borderRadius: '12px', cursor: 'pointer',
                  fontFamily: 'var(--font-sans)', fontWeight: 500,
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}>
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}