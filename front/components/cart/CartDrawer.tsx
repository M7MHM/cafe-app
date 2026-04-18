'use client'

import { useCartStore } from '@/store/cart.store'
import { useAuthStore } from '@/store/auth.store'
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export function CartDrawer() {
  const { cart, isOpen, toggleDrawer, updateItem, removeItem } = useCartStore()
  const { isAuthenticated } = useAuthStore()

  const handleUpdateQty = async (itemId: number, qty: number) => {
    try { await updateItem(itemId, qty) }
    catch { toast.error('Could not update quantity') }
  }

  const handleRemove = async (itemId: number) => {
    try { await removeItem(itemId); toast.success('Item removed') }
    catch { toast.error('Could not remove item') }
  }

  const shipping = (cart?.subTotal ?? 0) >= 50 ? 0 : 5.99
  const total = (cart?.subTotal ?? 0) + shipping

  return (
    <>
      {/* Backdrop */}
      <div onClick={toggleDrawer} style={{
        position: 'fixed', inset: 0, zIndex: 40,
        background: 'rgba(26,10,0,0.6)',
        backdropFilter: 'blur(4px)',
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'auto' : 'none',
        transition: 'opacity 0.3s',
      }} />

      {/* Drawer */}
      <aside style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 50,
        width: '100%', maxWidth: '420px',
        background: 'var(--cream-50)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 0 40px rgba(0,0,0,0.3)',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
      }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1.25rem 1.5rem',
          background: 'var(--espresso)', color: 'var(--cream-100)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShoppingBag size={20} color="var(--coffee-300)" />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', letterSpacing: '0.05em' }}>
              Your Cart
            </span>
            {cart && cart.totalItems > 0 && (
              <span style={{
                background: 'var(--coffee-400)', color: 'var(--espresso)',
                borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700,
                padding: '2px 8px',
              }}>
                {cart.totalItems}
              </span>
            )}
          </div>
          <button onClick={toggleDrawer} style={{
            padding: '8px', borderRadius: '8px', border: 'none',
            background: 'transparent', cursor: 'pointer', color: 'var(--cream-200)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>

          {!isAuthenticated ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1rem', textAlign: 'center' }}>
              <ShoppingBag size={64} color="var(--coffee-200)" />
              <p style={{ color: 'var(--coffee-400)' }}>Sign in to view your cart</p>
              <Link href="/login" className="btn-primary" onClick={toggleDrawer}>Sign In</Link>
            </div>

          ) : !cart || cart.items.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1rem', textAlign: 'center' }}>
              <ShoppingBag size={64} color="var(--coffee-200)" />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--coffee-400)', letterSpacing: '0.05em' }}>
                Your cart is empty
              </p>
              <p style={{ fontSize: '0.875rem', color: 'var(--coffee-300)' }}>Discover our amazing coffee selection</p>
              <Link href="/shop" className="btn-primary" onClick={toggleDrawer}>Start Shopping</Link>
            </div>

          ) : cart.items.map(item => (
            <div key={item.id} className="card" style={{ padding: '1rem', display: 'flex', gap: '12px', animation: 'fadeIn 0.3s ease' }}>

              {/* Image */}
              <div style={{
                width: 64, height: 64, borderRadius: '8px',
                background: 'var(--coffee-100)', overflow: 'hidden', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {item.productImage
                  ? <img src={item.productImage} alt={item.productName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span style={{ fontSize: '1.5rem' }}>☕</span>
                }
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontWeight: 500, color: 'var(--espresso)', fontSize: '0.875rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.productName}
                </p>
                <p style={{ color: 'var(--coffee-500)', fontSize: '0.875rem', marginTop: '2px' }}>
                  ${(item.salePrice ?? item.unitPrice).toFixed(2)}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                  {/* Qty controls */}
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--coffee-200)', borderRadius: '8px', overflow: 'hidden' }}>
                    <button onClick={() => handleUpdateQty(item.id, item.quantity - 1)} disabled={item.quantity <= 1}
                      style={{ padding: '6px', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', opacity: item.quantity <= 1 ? 0.4 : 1 }}>
                      <Minus size={12} />
                    </button>
                    <span style={{ padding: '0 12px', fontSize: '0.875rem', fontWeight: 500, minWidth: '2rem', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button onClick={() => handleUpdateQty(item.id, item.quantity + 1)} disabled={item.quantity >= item.availableStock}
                      style={{ padding: '6px', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', opacity: item.quantity >= item.availableStock ? 0.4 : 1 }}>
                      <Plus size={12} />
                    </button>
                  </div>

                  {/* Price + Remove */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: 600, color: 'var(--coffee-700)', fontSize: '0.875rem' }}>
                      ${item.lineTotal.toFixed(2)}
                    </span>
                    <button onClick={() => handleRemove(item.id)}
                      style={{ padding: '6px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#f87171', borderRadius: '6px', display: 'flex' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {cart && cart.items.length > 0 && (
          <div style={{ borderTop: '1px solid var(--coffee-100)', padding: '1.5rem', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--coffee-500)' }}>Subtotal</span>
                <span style={{ fontWeight: 500 }}>${cart.subTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--coffee-500)' }}>Shipping</span>
                <span style={{ fontWeight: 500, color: shipping === 0 ? '#16a34a' : 'inherit' }}>
                  {shipping === 0 ? 'FREE' : '$5.99'}
                </span>
              </div>
              {cart.subTotal < 50 && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coffee-400)' }}>
                  Add ${(50 - cart.subTotal).toFixed(2)} more for free shipping
                </p>
              )}
              <hr style={{ borderColor: 'var(--coffee-100)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.125rem' }}>
                <span>Total</span>
                <span style={{ color: 'var(--coffee-700)' }}>${total.toFixed(2)}</span>
              </div>
            </div>

            <Link href="/checkout" className="btn-primary" onClick={toggleDrawer}
              style={{ textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
              Checkout <ArrowRight size={16} />
            </Link>
            <Link href="/shop" className="btn-secondary" onClick={toggleDrawer}
              style={{ textAlign: 'center', fontSize: '0.875rem' }}>
              Continue Shopping
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}