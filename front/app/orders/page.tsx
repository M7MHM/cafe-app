'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth.store'
import { Package, Clock, ChevronRight, ShoppingBag, ArrowLeft } from 'lucide-react'

// Mock orders data
const MOCK_ORDERS = [
  {
    id: 1,
    orderNumber: 'CS-001234',
    status: 'Delivered',
    total: 47.97,
    itemCount: 3,
    createdAt: '2024-03-15T10:30:00Z',
    items: [
      { name: 'Lavazza Crema e Gusto', qty: 2, price: 12.99 },
      { name: 'Al Ain Arabic Coffee', qty: 1, price: 9.99 },
    ],
  },
  {
    id: 2,
    orderNumber: 'CS-001189',
    status: 'Shipped',
    total: 62.48,
    itemCount: 2,
    createdAt: '2024-03-10T14:20:00Z',
    items: [
      { name: 'Lavazza Qualità Rossa', qty: 1, price: 19.99 },
      { name: 'Nescafé Clásico Instant', qty: 1, price: 14.99 },
    ],
  },
  {
    id: 3,
    orderNumber: 'CS-001050',
    status: 'Delivered',
    total: 24.99,
    itemCount: 1,
    createdAt: '2024-02-28T09:15:00Z',
    items: [
      { name: 'Ethiopian Yirgacheffe', qty: 1, price: 24.99 },
    ],
  },
]

const STATUS_COLOR: Record<string, { bg: string; color: string }> = {
  Pending:    { bg: '#fef3c7', color: '#92400e' },
  Confirmed:  { bg: '#dbeafe', color: '#1e40af' },
  Processing: { bg: '#ede9fe', color: '#5b21b6' },
  Shipped:    { bg: '#e0f2fe', color: '#0369a1' },
  Delivered:  { bg: '#dcfce7', color: '#166534' },
  Cancelled:  { bg: '#fee2e2', color: '#991b1b' },
}

export default function OrdersPage() {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const [selectedOrder, setSelectedOrder] = useState<typeof MOCK_ORDERS[0] | null>(null)

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  // Order Detail View
  if (selectedOrder) {
    const statusStyle = STATUS_COLOR[selectedOrder.status] ?? { bg: '#f3f4f6', color: '#374151' }
    return (
      <div style={{ minHeight: '100vh', paddingTop: '64px', background: 'var(--cream-50)' }}>
        <div style={{ background: 'var(--espresso)', padding: '2rem 0' }}>
          <div className="container-custom" style={{ maxWidth: '700px' }}>
            <button onClick={() => setSelectedOrder(null)} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'rgba(255,228,160,0.6)', fontSize: '0.875rem', marginBottom: '1rem',
            }}>
              <ArrowLeft size={16} /> Back to Orders
            </button>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cream-100)', letterSpacing: '0.05em' }}>
              Order {selectedOrder.orderNumber}
            </h1>
          </div>
        </div>

        <div className="container-custom" style={{ maxWidth: '700px', padding: '2rem 1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Status */}
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--coffee-400)', marginBottom: '4px' }}>Status</p>
                  <span style={{ ...statusStyle, padding: '6px 14px', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600 }}>
                    {selectedOrder.status}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--coffee-400)', marginBottom: '4px' }}>Date</p>
                  <p style={{ fontWeight: 500, color: 'var(--espresso)', fontSize: '0.9rem' }}>
                    {new Date(selectedOrder.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 600, color: 'var(--espresso)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Package size={18} color="var(--coffee-500)" /> Items Ordered
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {selectedOrder.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < selectedOrder.items.length - 1 ? '1px solid var(--coffee-100)' : 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: 40, height: 40, borderRadius: '8px', background: 'var(--coffee-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                        ☕
                      </div>
                      <div>
                        <p style={{ fontWeight: 500, color: 'var(--espresso)', fontSize: '0.9rem' }}>{item.name}</p>
                        <p style={{ color: 'var(--coffee-400)', fontSize: '0.8rem' }}>Qty: {item.qty}</p>
                      </div>
                    </div>
                    <p style={{ fontWeight: 600, color: 'var(--coffee-700)' }}>${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Total */}
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--coffee-500)' }}>Subtotal</span>
                  <span>${(selectedOrder.total - 5.99).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--coffee-500)' }}>Shipping</span>
                  <span style={{ color: '#16a34a', fontWeight: 600 }}>FREE</span>
                </div>
                <hr style={{ borderColor: 'var(--coffee-100)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--coffee-700)' }}>${selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button onClick={() => router.push('/shop')} className="btn-primary" style={{ alignSelf: 'flex-start' }}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Orders List
  return (
    <div style={{ minHeight: '100vh', paddingTop: '64px', background: 'var(--cream-50)' }}>
      <div style={{ background: 'var(--espresso)', padding: '3rem 0' }}>
        <div className="container-custom" style={{ maxWidth: '700px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--cream-100)', letterSpacing: '0.05em' }}>
            My Orders
          </h1>
          <p style={{ color: 'rgba(255,228,160,0.6)', marginTop: '0.5rem' }}>
            {MOCK_ORDERS.length} orders total
          </p>
        </div>
      </div>

      <div className="container-custom" style={{ maxWidth: '700px', padding: '2rem 1rem' }}>
        {MOCK_ORDERS.length === 0 ? (
          <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
            <ShoppingBag size={64} color="var(--coffee-200)" style={{ margin: '0 auto 1rem' }} />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--coffee-400)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              No orders yet
            </h2>
            <p style={{ color: 'var(--coffee-300)', marginBottom: '1.5rem' }}>Start your coffee journey!</p>
            <button onClick={() => router.push('/shop')} className="btn-primary">Shop Now</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {MOCK_ORDERS.map(order => {
              const statusStyle = STATUS_COLOR[order.status] ?? { bg: '#f3f4f6', color: '#374151' }
              return (
                <button
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  style={{
                    width: '100%', textAlign: 'left', background: 'transparent',
                    border: 'none', cursor: 'pointer', padding: 0,
                  }}
                >
                  <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: '12px',
                        background: 'var(--coffee-100)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Package size={24} color="var(--coffee-600)" />
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, color: 'var(--espresso)', fontFamily: 'monospace', fontSize: '0.95rem' }}>
                          {order.orderNumber}
                        </p>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--coffee-400)', fontSize: '0.8rem', marginTop: '4px' }}>
                          <Clock size={12} />
                          {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                          <span style={{ color: 'var(--coffee-200)', margin: '0 4px' }}>·</span>
                          {order.itemCount} item{order.itemCount !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontWeight: 700, color: 'var(--coffee-700)', marginBottom: '4px' }}>
                          ${order.total.toFixed(2)}
                        </p>
                        <span style={{ ...statusStyle, padding: '3px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600 }}>
                          {order.status}
                        </span>
                      </div>
                      <ChevronRight size={20} color="var(--coffee-300)" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}