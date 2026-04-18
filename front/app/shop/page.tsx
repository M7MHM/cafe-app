'use client'

import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { ProductCard, ProductCardSkeleton } from '@/components/products/ProductCart'
import { STATIC_CATEGORIES, STATIC_PRODUCTS } from '@/lib/staticData'

const ROAST_LEVELS = ['Light', 'Medium', 'Medium-Dark', 'Dark', 'Espresso']

const SORT_OPTIONS = [
  { value: 'newest',     label: 'Newest' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
]

export default function ShopPage() {
  const [search,     setSearch]     = useState('')
  const [categoryId, setCategoryId] = useState<number | null>(null)
  const [roast,      setRoast]      = useState<string | null>(null)
  const [minPrice,   setMinPrice]   = useState('')
  const [maxPrice,   setMaxPrice]   = useState('')
  const [sortBy,     setSortBy]     = useState('newest')
  const [showFilter, setShowFilter] = useState(false)
  const [page,       setPage]       = useState(1)
  const PAGE_SIZE = 12

  const filtered = useMemo(() => {
    let list = [...STATIC_PRODUCTS]
    if (search)     list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    if (categoryId) list = list.filter(p => p.categoryId === categoryId)
    if (roast)      list = list.filter(p => p.roastLevel === roast)
    if (minPrice)   list = list.filter(p => p.price >= Number(minPrice))
    if (maxPrice)   list = list.filter(p => p.price <= Number(maxPrice))
    if (sortBy === 'price-asc')  list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating')     list.sort((a, b) => b.rating - a.rating)
    return list
  }, [search, categoryId, roast, minPrice, maxPrice, sortBy])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const activeFilters = [search, categoryId, roast, minPrice, maxPrice].filter(Boolean).length

  const clearFilters = () => {
    setSearch(''); setCategoryId(null); setRoast(null)
    setMinPrice(''); setMaxPrice(''); setPage(1)
  }

  return (
      <div style={{ paddingTop: '64px', minHeight: '100vh', background: 'var(--espresso)' }}>
        <div style={{ background: 'var(--espresso)', padding: '3rem 0', marginTop: '-5xp' }}>
          <div className="container-custom">
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--cream-100)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            Coffee Shop
          </h1>
          <p style={{ color: 'rgba(255,228,160,0.6)', fontSize: '0.9rem' }}>
            {filtered.length} products available
          </p>
        </div>
      </div>

      <div className="container-custom" style={{ paddingTop: '2rem', paddingBottom: '4rem', background: 'var(--cream-50)' }}>

        {/* Search + Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--coffee-400)' }} />
            <input
              type="text"
              placeholder="Search coffees, tools..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              className="input"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <button
            onClick={() => setShowFilter(!showFilter)}
            className="btn-secondary"
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: showFilter ? 'var(--coffee-50)' : 'transparent' }}
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeFilters > 0 && (
              <span style={{ background: 'var(--coffee-600)', color: '#fff', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 700, padding: '2px 7px' }}>
                {activeFilters}
              </span>
            )}
          </button>

          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="input"
            style={{ width: 'auto', minWidth: '180px' }}
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Filter Panel */}
        {showFilter && (
          <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem', animation: 'slideUp 0.3s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontWeight: 600, color: 'var(--espresso)' }}>Filter Products</h3>
              {activeFilters > 0 && (
                <button onClick={clearFilters} className="btn-ghost" style={{ fontSize: '0.875rem', color: 'var(--coffee-500)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <X size={14} /> Clear all
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>

              {/* Category */}
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--coffee-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Category
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button onClick={() => { setCategoryId(null); setPage(1) }}
                    style={{ textAlign: 'left', padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '0.875rem', background: !categoryId ? 'var(--coffee-600)' : 'transparent', color: !categoryId ? '#fff' : 'var(--coffee-700)', fontFamily: 'var(--font-sans)' }}>
                    All Categories
                  </button>
                  {STATIC_CATEGORIES.map(cat => (
                    <button key={cat.id} onClick={() => { setCategoryId(cat.id); setPage(1) }}
                      style={{ textAlign: 'left', padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '0.875rem', background: categoryId === cat.id ? 'var(--coffee-600)' : 'transparent', color: categoryId === cat.id ? '#fff' : 'var(--coffee-700)', fontFamily: 'var(--font-sans)' }}>
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Roast */}
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--coffee-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Roast Level
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button onClick={() => { setRoast(null); setPage(1) }}
                    style={{ textAlign: 'left', padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '0.875rem', background: !roast ? 'var(--coffee-600)' : 'transparent', color: !roast ? '#fff' : 'var(--coffee-700)', fontFamily: 'var(--font-sans)' }}>
                    All Roasts
                  </button>
                  {ROAST_LEVELS.map(r => (
                    <button key={r} onClick={() => { setRoast(r); setPage(1) }}
                      style={{ textAlign: 'left', padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '0.875rem', background: roast === r ? 'var(--coffee-600)' : 'transparent', color: roast === r ? '#fff' : 'var(--coffee-700)', fontFamily: 'var(--font-sans)' }}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--coffee-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Price Range
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input type="number" placeholder="Min price" value={minPrice}
                    onChange={e => { setMinPrice(e.target.value); setPage(1) }}
                    className="input" style={{ padding: '8px 12px', fontSize: '0.875rem' }} />
                  <input type="number" placeholder="Max price" value={maxPrice}
                    onChange={e => { setMaxPrice(e.target.value); setPage(1) }}
                    className="input" style={{ padding: '8px 12px', fontSize: '0.875rem' }} />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Products Grid */}
        {paginated.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>☕</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--coffee-400)', letterSpacing: '0.05em' }}>
              No products found
            </h3>
            <p style={{ color: 'var(--coffee-300)', marginTop: '0.5rem' }}>Try adjusting your filters</p>
            <button onClick={clearFilters} className="btn-primary" style={{ marginTop: '1.5rem' }}>Clear Filters</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {paginated.map(p => <ProductCard key={p.id} product={p as any} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '3rem' }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary" style={{ padding: '8px 16px' }}>
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                style={{ width: '36px', height: '36px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.875rem', background: page === p ? 'var(--coffee-600)' : 'transparent', color: page === p ? '#fff' : 'var(--coffee-700)', fontFamily: 'var(--font-sans)' }}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-secondary" style={{ padding: '8px 16px' }}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}