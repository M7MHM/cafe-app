'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { ShoppingCart, User, Menu, X, Search, Coffee } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import { useCartStore } from '@/store/cart.store'

const NAV_LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/shop?categoryId=1', label: 'Beans' },
  { href: '/shop?categoryId=3', label: 'Turkish' },
  { href: '/shop?categoryId=2', label: 'Espresso' },
  { href: '/shop?categoryId=6', label: 'Machines' },
]

export function Navbar() {
  const router = useRouter()
  const { isAuthenticated, user, logout } = useAuthStore()
  const { cart, toggleDrawer } = useCartStore()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [activePath, setActivePath] = useState('/shop')

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const totalItems = cart?.totalItems ?? 0

  const go = (href: string) => {
    setIsMenuOpen(false)
    setShowUserMenu(false)
    setActivePath(href)
    router.push(href)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchVal.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchVal.trim())}`)
      setShowSearch(false)
      setSearchVal('')
    }
  }

  const btnStyle: React.CSSProperties = {
    background: 'transparent', border: 'none', cursor: 'pointer',
    color: 'var(--cream-200)', display: 'flex', alignItems: 'center',
    justifyContent: 'center', padding: '8px', borderRadius: '8px',
    fontFamily: 'var(--font-sans)',
  }

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: 'var(--espresso)',
      boxShadow: isScrolled ? 'var(--shadow-coffee)' : 'none',
      transition: 'box-shadow 0.3s',
    }}>
      <div className="container-custom">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

          {/* Logo */}
          <button onClick={() => go('/')} style={{ ...btnStyle, padding: 0, gap: '10px' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--coffee-400)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Coffee size={18} color="var(--espresso)" />
            </div>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              color: 'var(--cream-100)',
              letterSpacing: '0.1em',
            }}>
              Brew & Co
            </span>
          </button>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {NAV_LINKS.map(link => (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                style={{
                  ...btnStyle,
                  padding: '8px 16px',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  background: activePath === link.href ? 'rgba(255,255,255,0.15)' : 'transparent',
                  color: activePath === link.href ? 'var(--coffee-300)' : 'var(--cream-200)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--coffee-300)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = activePath === link.href ? 'var(--coffee-300)' : 'var(--cream-200)'
                  e.currentTarget.style.background = activePath === link.href ? 'rgba(255,255,255,0.15)' : 'transparent'
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>

            {/* Search */}
            {showSearch ? (
              <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input
                  autoFocus
                  type="text"
                  value={searchVal}
                  onChange={e => setSearchVal(e.target.value)}
                  placeholder="Search coffee..."
                  style={{
                    padding: '6px 12px', borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    color: 'var(--cream-100)', fontSize: '0.875rem',
                    outline: 'none', width: '180px',
                    fontFamily: 'var(--font-sans)',
                  }}
                />
                <button type="submit" style={btnStyle}><Search size={18} /></button>
                <button type="button" onClick={() => setShowSearch(false)} style={btnStyle}><X size={18} /></button>
              </form>
            ) : (
              <button onClick={() => setShowSearch(true)} style={btnStyle}>
                <Search size={20} />
              </button>
            )}

            {/* Cart */}
            <button onClick={toggleDrawer} style={{ ...btnStyle, position: 'relative' }}>
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span style={{
                  position: 'absolute', top: '-4px', right: '-4px',
                  width: 20, height: 20, borderRadius: '50%',
                  background: 'var(--coffee-400)', color: 'var(--espresso)',
                  fontSize: '0.7rem', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* User */}
            {isAuthenticated ? (
              <div style={{ position: 'relative' }}>
                <button onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{ ...btnStyle, gap: '8px', padding: '8px 12px' }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: '50%',
                    background: 'var(--coffee-400)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700, color: 'var(--espresso)',
                  }}>
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </div>
                  <span style={{ fontSize: '0.875rem', color: 'var(--cream-200)' }} className="desktop-only">
                    {user?.firstName}
                  </span>
                </button>

                {showUserMenu && (
                  <div style={{
                    position: 'absolute', right: 0, top: '100%', marginTop: '8px',
                    width: 192, background: 'var(--espresso)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px', overflow: 'hidden',
                    boxShadow: 'var(--shadow-coffee)',
                  }}>
                    {[
                      { href: '/profile', label: 'My Profile' },
                      { href: '/orders', label: 'My Orders' },
                    ].map(item => (
                      <button key={item.href} onClick={() => go(item.href)} style={{
                        ...btnStyle, width: '100%', justifyContent: 'flex-start',
                        padding: '12px 16px', fontSize: '0.875rem', borderRadius: 0,
                      }}>
                        {item.label}
                      </button>
                    ))}
                    <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: 0 }} />
                    <button onClick={() => { logout(); setShowUserMenu(false) }} style={{
                      ...btnStyle, width: '100%', justifyContent: 'flex-start',
                      padding: '12px 16px', fontSize: '0.875rem',
                      color: '#f87171', borderRadius: 0,
                    }}>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={() => go('/login')} style={btnStyle}>
                <User size={20} />
              </button>
            )}

            {/* Mobile toggle */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="mobile-only"
              style={{ ...btnStyle, display: 'none' }}>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', paddingBottom: '16px' }}>
            {NAV_LINKS.map(link => (
              <button key={link.href} onClick={() => go(link.href)} style={{
                ...btnStyle, width: '100%', justifyContent: 'flex-start',
                padding: '12px 16px', fontSize: '0.9375rem', borderRadius: '8px',
              }}>
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 768px) {
          .mobile-only { display: none !important; }
          .desktop-only { display: inline !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-only { display: flex !important; }
          .desktop-only { display: none !important; }
        }
      `}</style>
    </header>
  )
}