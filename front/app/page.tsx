'use client'

import Link from 'next/link'
import { ArrowRight, Star, Package, Truck, Shield, Coffee } from 'lucide-react'
import { ProductCard, ProductCardSkeleton } from '@/components/products/ProductCart'
import { STATIC_CATEGORIES, STATIC_PRODUCTS } from '@/lib/staticData'

const ROASTS = [
  { level: 'Light',    desc: 'Bright & Fruity',  bg: '#F5CFA0', emoji: '🌅' },
  { level: 'Medium',   desc: 'Balanced & Sweet',  bg: '#E48C30', emoji: '☀️' },
  { level: 'Dark',     desc: 'Bold & Smoky',      bg: '#5e3113', emoji: '🌑' },
  { level: 'Espresso', desc: 'Intense & Rich',    bg: '#1A0A00', emoji: '⚡' },
]

const TRUST = [
  { Icon: Truck,   title: 'Free Shipping',     desc: 'On orders over $50' },
  { Icon: Shield,  title: 'Quality Guarantee', desc: '100% satisfaction or refund' },
  { Icon: Coffee,  title: 'Freshly Roasted',   desc: 'Roasted weekly to order' },
  { Icon: Package, title: 'Eco Packaging',     desc: 'Sustainable & recyclable' },
]

const featured = STATIC_PRODUCTS.filter(p => p.isFeatured)

export default function HomePage() {
  return (
    <div style={{ paddingTop: '64px' }}>

      {/* ── Hero ── */}
      <section style={{
        minHeight: '90vh', display: 'flex', alignItems: 'center',
        background: 'var(--espresso)', overflow: 'hidden', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, var(--roast) 0%, var(--espresso) 60%, rgba(61,32,9,0.8) 100%)',
        }} />

        <div className="container-custom" style={{ position: 'relative', zIndex: 1, paddingTop: '6rem', paddingBottom: '6rem' }}>
          <div style={{ maxWidth: '720px' }}>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '8px 16px', borderRadius: '9999px',
              border: '1px solid rgba(228,140,48,0.3)',
              background: 'rgba(228,140,48,0.1)',
              color: 'var(--coffee-300)', fontSize: '0.875rem',
              marginBottom: '2rem',
            }}>
              <Star size={14} fill="currentColor" />
              <span>Over 20 premium coffee origins</span>
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 7vw, 5rem)',
              color: 'var(--cream-100)',
              lineHeight: 1.05,
              letterSpacing: '0.05em',
              marginBottom: '1.5rem',
            }}>
              The World's<br />
              <span style={{ color: 'var(--coffee-400)' }}>Finest</span>{' '}
              <span style={{ color: 'var(--coffee-300)' }}>Coffee</span>
            </h1>

            <p style={{
              fontSize: '1.125rem',
              color: 'rgba(255,240,200,0.7)',
              maxWidth: '520px', lineHeight: 1.7,
              marginBottom: '2.5rem',
            }}>
              From Ethiopian highlands to Turkish bazaars — discover hand-selected beans,
              authentic blends, and professional brewing tools delivered to your door.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '4rem' }}>
              <Link href="/shop" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>
                Shop Collection <ArrowRight size={18} />
              </Link>
              <Link href="/shop" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '0.875rem 2rem', borderRadius: '12px',
                border: '1px solid rgba(255,240,200,0.2)',
                color: 'var(--cream-200)', textDecoration: 'none',
                fontSize: '1rem', fontWeight: 500,
              }}>
                Featured Picks
              </Link>
            </div>

            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '2rem',
              paddingTop: '2.5rem',
              borderTop: '1px solid rgba(255,255,255,0.1)',
            }}>
              {[
                { value: '50+',  label: 'Coffee Origins' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '4.9★', label: 'Average Rating' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--coffee-300)', letterSpacing: '0.05em' }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,228,160,0.5)', marginTop: '2px' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section style={{ padding: '5rem 0', background: '#fff' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">Browse by Category</h2>
            <p style={{ color: 'var(--coffee-400)', marginTop: '0.75rem' }}>Find your perfect coffee experience</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem' }}>
            {STATIC_CATEGORIES.map(cat => (
              <Link key={cat.id} href={`/shop?categoryId=${cat.id}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '1.5rem', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{cat.icon}</div>
                  <h3 style={{ fontWeight: 500, color: 'var(--espresso)', fontSize: '0.875rem' }}>{cat.name}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--coffee-400)', marginTop: '4px' }}>{cat.productCount} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section style={{ padding: '5rem 0', background: 'var(--cream-100)' }}>
        <div className="container-custom">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3rem' }}>
            <div>
              <h2 className="section-title">Featured Picks</h2>
              <p style={{ color: 'var(--coffee-400)', marginTop: '0.5rem' }}>Hand-curated by our coffee experts</p>
            </div>
            <Link href="/shop" className="btn-ghost" style={{ color: 'var(--coffee-600)', fontWeight: 500 }}>
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {featured.map(p => <ProductCard key={p.id} product={p as any} />)}
          </div>
        </div>
      </section>

      {/* ── Roast Levels ── */}
      <section style={{ padding: '5rem 0', background: 'var(--espresso)' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--cream-100)', letterSpacing: '0.05em' }}>
              Find Your Roast
            </h2>
            <p style={{ color: 'rgba(255,240,200,0.6)', marginTop: '0.75rem' }}>Every palate has its perfect roast level</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {ROASTS.map(r => (
              <Link key={r.level} href={`/shop?roastLevel=${r.level}`} style={{ textDecoration: 'none' }}>
                <div
                  style={{ background: r.bg, padding: '1.5rem', borderRadius: '12px', cursor: 'pointer', transition: 'transform 0.3s' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{r.emoji}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#fff', letterSpacing: '0.05em' }}>{r.level}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', marginTop: '4px' }}>{r.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.75rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
                    <span>Explore</span><ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <section style={{ padding: '4rem 0', background: '#fff', borderTop: '1px solid var(--coffee-100)' }}>
        <div className="container-custom">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '2rem' }}>
            {TRUST.map(({ Icon, title, desc }) => (
              <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '10px',
                  background: 'var(--coffee-100)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon size={20} color="var(--coffee-600)" />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, color: 'var(--espresso)', fontSize: '0.9rem' }}>{title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--coffee-400)', marginTop: '4px' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}