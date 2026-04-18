'use client'

import Link from 'next/link'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { useCartStore } from '@/store/cart.store'
import { useAuthStore } from '@/store/auth.store'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { ProductListDto } from '@/types/ProductListDto'

export function ProductCard({ product }: { product: ProductListDto }) {
  const { addItem } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const [isAdding, setIsAdding] = useState(false)
  const router = useRouter()

  const discount = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : null

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isAuthenticated) { router.push('/login'); return }
    setIsAdding(true)
    try {
      await addItem(product.id)
      toast.success(`${product.name} added to cart!`)
    } catch {
      toast.error('Could not add to cart')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>

        {/* Image Area */}
        <div style={{
          position: 'relative',
          aspectRatio: '1 / 1',
          background: 'var(--coffee-50)',
          overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
          ) : (
            <div style={{
              width: '100%', height: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '4rem',
              background: 'linear-gradient(135deg, var(--coffee-50), var(--coffee-100))',
            }}>
              ☕
            </div>
          )}

          {/* Badges */}
          <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {discount && (
              <span className="badge badge-sale">-{discount}%</span>
            )}
            {product.isFeatured && (
              <span className="badge badge-featured">Featured</span>
            )}
            {product.roastLevel && (
              <span className="badge badge-roast">{product.roastLevel}</span>
            )}
          </div>

          {/* Wishlist */}
          <button style={{
            position: 'absolute', top: '12px', right: '12px',
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.85)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0, transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          >
            <Heart size={14} color="var(--coffee-500)" />
          </button>

          {/* Out of Stock */}
          {product.stock === 0 && (
            <div style={{
              position: 'absolute', inset: 0,
              background: 'rgba(255,255,255,0.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span className="badge" style={{ background: '#e5e7eb', color: '#374151', padding: '6px 12px' }}>
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '1rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--coffee-400)', marginBottom: '4px' }}>
            {product.categoryName}
          </p>
          <h3 style={{
            fontWeight: 500, color: 'var(--espresso)',
            fontSize: '0.9375rem', lineHeight: 1.4,
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {product.name}
          </h3>

          {/* Stars */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
            <div style={{ display: 'flex' }}>
              {[1, 2, 3, 4, 5].map(star => (
                <Star
                  key={star}
                  size={13}
                  fill={star <= Math.round(product.rating) ? '#fbbf24' : 'var(--coffee-200)'}
                  color={star <= Math.round(product.rating) ? '#fbbf24' : 'var(--coffee-200)'}
                />
              ))}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--coffee-400)' }}>({product.reviewCount})</span>
          </div>

          {/* Price + Cart */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
            <div>
              {product.salePrice ? (
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--coffee-600)' }}>
                    ${product.salePrice.toFixed(2)}
                  </span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--coffee-300)', textDecoration: 'line-through' }}>
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              ) : (
                <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--coffee-600)' }}>
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isAdding}
              style={{
                padding: '8px',
                background: product.stock === 0 ? 'var(--coffee-200)' : 'var(--coffee-600)',
                border: 'none', borderRadius: '8px', cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.2s, transform 0.15s',
                opacity: product.stock === 0 ? 0.5 : 1,
              }}
              onMouseEnter={e => { if (product.stock > 0) e.currentTarget.style.background = 'var(--coffee-700)' }}
              onMouseLeave={e => { if (product.stock > 0) e.currentTarget.style.background = 'var(--coffee-600)' }}
            >
              <ShoppingCart size={16} color="white" style={{ animation: isAdding ? 'pulse 1s infinite' : 'none' }} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div className="skeleton" style={{ aspectRatio: '1/1', width: '100%' }} />
      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="skeleton" style={{ height: '12px', width: '60px', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '16px', width: '100%', borderRadius: '4px' }} />
        <div className="skeleton" style={{ height: '16px', width: '75%', borderRadius: '4px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div className="skeleton" style={{ height: '24px', width: '60px', borderRadius: '4px' }} />
          <div className="skeleton" style={{ height: '32px', width: '32px', borderRadius: '8px' }} />
        </div>
      </div>
    </div>
  )
}