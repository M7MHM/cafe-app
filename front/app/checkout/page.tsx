'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cart.store'
import { useAuthStore } from '@/store/auth.store'
import { MapPin, Phone, Package, ArrowLeft, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const { cart, clearCart } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [form, setForm] = useState({
    shippingAddress: '', shippingCity: '', shippingCountry: '', shippingPhone: '', notes: '',
  })

  const shippingCost = (cart?.subTotal ?? 0) >= 50 ? 0 : 5.99
  const total = (cart?.subTotal ?? 0) + shippingCost

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 800))
    const num = `CS-${Date.now().toString().slice(-6)}`
    setOrderNumber(num)
    await clearCart()
    setCompleted(true)
    setIsSubmitting(false)
  }

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  // ── Success Screen ──
  if (completed) {
    return (
      <div style={{
        minHeight: '100vh', paddingTop: '64px',
        background: 'var(--cream-50)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: '#dcfce7',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}>
            <CheckCircle size={40} color="#16a34a" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--espresso)', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
            Order Placed!
          </h1>
          <p style={{ color: 'var(--coffee-500)', marginBottom: '0.5rem' }}>Thank you for your order.</p>
          <p style={{ color: 'var(--coffee-400)', fontSize: '0.875rem', marginBottom: '2rem' }}>
            Order <code style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--coffee-700)' }}>{orderNumber}</code> has been confirmed.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={() => router.push('/shop')} className="btn-primary">Continue Shopping</button>
            <button onClick={() => router.push('/')} className="btn-secondary">Go Home</button>
          </div>
        </div>
      </div>
    )
  }

  const label = (text: string) => (
    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'var(--coffee-600)', marginBottom: '6px' }}>
      {text}
    </label>
  )

  // ── Checkout Form ──
  return (
    <div style={{ minHeight: '100vh', paddingTop: '64px', background: 'var(--cream-50)' }}>

      {/* Header */}
      <div style={{ background: 'var(--espresso)', padding: '2rem 0' }}>
        <div className="container-custom" style={{ maxWidth: '900px' }}>
          <button onClick={() => router.push('/shop')} style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: 'rgba(255,228,160,0.6)', fontSize: '0.875rem', marginBottom: '1rem',
          }}>
            <ArrowLeft size={16} /> Back to Shop
          </button>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--cream-100)', letterSpacing: '0.05em' }}>
            Checkout
          </h1>
        </div>
      </div>

      <div className="container-custom" style={{ maxWidth: '900px', padding: '2rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }} className="checkout-grid">

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <h2 style={{ fontWeight: 600, color: 'var(--espresso)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem', fontSize: '1.1rem' }}>
                <MapPin size={20} color="var(--coffee-500)" /> Shipping Address
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  {label('Street Address')}
                  <input required value={form.shippingAddress}
                    onChange={e => setForm(f => ({ ...f, shippingAddress: e.target.value }))}
                    className="input" placeholder="123 Coffee Street" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    {label('City')}
                    <input required value={form.shippingCity}
                      onChange={e => setForm(f => ({ ...f, shippingCity: e.target.value }))}
                      className="input" placeholder="Cairo" />
                  </div>
                  <div>
                    {label('Country')}
                    <input required value={form.shippingCountry}
                      onChange={e => setForm(f => ({ ...f, shippingCountry: e.target.value }))}
                      className="input" placeholder="Egypt" />
                  </div>
                </div>

                <div>
                  {label('Phone Number')}
                  <input required type="tel" value={form.shippingPhone}
                    onChange={e => setForm(f => ({ ...f, shippingPhone: e.target.value }))}
                    className="input" placeholder="+20 1XX XXX XXXX" />
                </div>

                <div>
                  {label('Notes (optional)')}
                  <textarea value={form.notes}
                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    className="input" placeholder="Delivery instructions..."
                    style={{ minHeight: '80px', resize: 'none' }} />
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary"
              disabled={isSubmitting || !cart?.items.length}
              style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>
              {isSubmitting ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                  <span style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 1s linear infinite', display: 'inline-block' }} />
                  Placing Order...
                </span>
              ) : `Place Order — $${total.toFixed(2)}`}
            </button>
          </form>

          {/* Order Summary */}
          <div className="card" style={{ padding: '1.5rem', alignSelf: 'start' }}>
            <h2 style={{ fontWeight: 600, color: 'var(--espresso)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem', fontSize: '1.1rem' }}>
              <Package size={20} color="var(--coffee-500)" /> Order Summary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1rem' }}>
              {cart?.items.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--coffee-600)', flex: 1, marginRight: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.productName} × {item.quantity}
                  </span>
                  <span style={{ fontWeight: 500, color: 'var(--espresso)', whiteSpace: 'nowrap' }}>
                    ${item.lineTotal.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <hr style={{ borderColor: 'var(--coffee-100)', margin: '1rem 0' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--coffee-500)' }}>Subtotal</span>
                <span>${cart?.subTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--coffee-500)' }}>Shipping</span>
                <span style={{ color: shippingCost === 0 ? '#16a34a' : 'inherit', fontWeight: shippingCost === 0 ? 600 : 400 }}>
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <hr style={{ borderColor: 'var(--coffee-100)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
                <span>Total</span>
                <span style={{ color: 'var(--coffee-700)' }}>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .checkout-grid { grid-template-columns: 3fr 2fr !important; }
        }
      `}</style>
    </div>
  )
}