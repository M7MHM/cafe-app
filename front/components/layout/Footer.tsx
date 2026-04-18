'use client'

import Link from 'next/link'
import { Coffee, Instagram, Twitter, Facebook, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer style={{ background: 'var(--espresso)', color: 'var(--cream-200)', marginTop: '5rem' }}>
      <div className="container-custom" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2.5rem',
        }}>

          {/* Brand */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', marginBottom: '1rem' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'var(--coffee-400)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Coffee size={16} color="var(--espresso)" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream-100)', letterSpacing: '0.1em' }}>
                Brew & Co
              </span>
            </Link>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,228,160,0.6)', lineHeight: 1.7 }}>
              Sourcing the world's finest coffees since 2010. From farm to your cup.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '1.5rem' }}>
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36, height: 36, borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--cream-200)', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', color: 'var(--cream-100)', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Shop
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Coffee Beans', 'Espresso', 'Turkish Coffee', 'Specialty', 'Machines', 'Tools'].map(item => (
                <li key={item}>
                  <Link href="/shop" style={{ fontSize: '0.875rem', color: 'rgba(255,228,160,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', color: 'var(--cream-100)', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Info
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['About Us', 'Blog', 'Brewing Guides', 'Sustainability', 'Wholesale'].map(item => (
                <li key={item}>
                  <Link href="#" style={{ fontSize: '0.875rem', color: 'rgba(255,228,160,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', color: 'var(--cream-100)', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
              Newsletter
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,228,160,0.6)', marginBottom: '1rem' }}>
              Get brewing tips & exclusive offers.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  flex: 1, padding: '8px 12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px', fontSize: '0.875rem',
                  color: 'var(--cream-100)', outline: 'none',
                  fontFamily: 'var(--font-sans)',
                }}
              />
              <button
                onClick={(e) => e.preventDefault()}
                style={{
                  padding: '8px 12px',
                  background: 'var(--coffee-500)',
                  border: 'none', borderRadius: '8px',
                  cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s',
                }}
              >
                <Mail size={16} color="white" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '2.5rem 0' }} />
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', fontSize: '0.875rem', color: 'rgba(255,228,160,0.4)' }}>
          <p>© 2024 Brew & Co. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="#" style={{ color: 'rgba(255,228,160,0.4)', textDecoration: 'none' }}>Privacy Policy</Link>
            <Link href="#" style={{ color: 'rgba(255,228,160,0.4)', textDecoration: 'none' }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}