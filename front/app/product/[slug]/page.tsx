'use client'

import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { useState } from 'react'
import { Star, ShoppingCart, Minus, Plus, ArrowLeft, Package, Globe, Thermometer } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/store/cart.store'
import { useAuthStore } from '@/store/auth.store'
import toast from 'react-hot-toast'
import { clsx } from 'clsx'
import { useRouter } from 'next/navigation'
import { productsApi } from '@/lib/Api'
import { ReviewSection } from '@/components/products/review.section'

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const { addItem } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => productsApi.getBySlug(slug).then(r => r.data.data!),
    enabled: !!slug,
  })

  const handleAddToCart = async () => {
    if (!isAuthenticated) { router.push('/login'); return }
    try {
      await addItem(product!.id, qty)
      toast.success(`${product!.name} added to cart!`)
    } catch {
      toast.error('Could not add to cart')
    }
  }

  if (isLoading) {
    return (
      <div className="pt-20 container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-square skeleton rounded-2xl" />
          <div className="space-y-4">
            <div className="skeleton h-8 w-48 rounded" />
            <div className="skeleton h-10 w-full rounded" />
            <div className="skeleton h-6 w-32 rounded" />
            <div className="skeleton h-24 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) return (
    <div className="pt-20 container-custom py-20 text-center">
      <p className="font-display text-2xl text-coffee-400">Product not found</p>
      <Link href="/shop" className="btn-primary mt-6 inline-flex">Back to Shop</Link>
    </div>
  )

  const images = product.images.length > 0
    ? product.images
    : [product.imageUrl ?? null].filter(Boolean) as string[]

  const activePrice = product.salePrice ?? product.price
  const discount = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : null

  return (
    <div className="pt-20 bg-cream-50">
      <div className="container-custom py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-coffee-400 mb-8">
          <Link href="/" className="hover:text-coffee-600">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-coffee-600">Shop</Link>
          <span>/</span>
          <Link href={`/shop?categoryId=${product.categoryId}`} className="hover:text-coffee-600">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-espresso">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl bg-coffee-50 overflow-hidden relative">
              {images.length > 0 ? (
                <Image src={images[activeImage]} alt={product.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-8xl">☕</div>
              )}
              {discount && (
                <div className="absolute top-4 left-4 badge badge-sale text-sm px-3 py-1.5">-{discount}%</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
              <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-pressed={activeImage === i}
                  className={clsx(
                    'w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors',
                    activeImage === i ? 'border-coffee-500' : 'border-transparent'
                  )}
                >
                  <Image
                    src={img}
                    alt={`Product image ${i + 1}`}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
              </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <Link href={`/shop?categoryId=${product.categoryId}`} className="text-sm text-coffee-500 hover:text-coffee-700">
                {product.category.name}
              </Link>
              <h1 className="font-display text-4xl text-espresso tracking-wide mt-1">{product.name}</h1>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={clsx('w-5 h-5 fill-current', s <= Math.round(product.rating) ? 'star-filled' : 'star-empty')} />
                  ))}
                </div>
                <span className="text-coffee-500 text-sm">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl text-coffee-600">${activePrice.toFixed(2)}</span>
              {product.salePrice && (
                <span className="text-xl text-coffee-300 line-through">${product.price.toFixed(2)}</span>
              )}
            </div>

            {product.shortDescription && (
              <p className="text-coffee-600 text-lg leading-relaxed">{product.shortDescription}</p>
            )}

            <div className="grid grid-cols-2 gap-3">
              {product.origin && (
                <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-coffee-100">
                  <Globe className="w-4 h-4 text-coffee-500" />
                  <div>
                    <p className="text-xs text-coffee-400">Origin</p>
                    <p className="text-sm font-medium text-espresso">{product.origin}</p>
                  </div>
                </div>
              )}
              {product.roastLevel && (
                <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-coffee-100">
                  <Thermometer className="w-4 h-4 text-coffee-500" />
                  <div>
                    <p className="text-xs text-coffee-400">Roast Level</p>
                    <p className="text-sm font-medium text-espresso">{product.roastLevel}</p>
                  </div>
                </div>
              )}
              {product.weight && (
                <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-coffee-100">
                  <Package className="w-4 h-4 text-coffee-500" />
                  <div>
                    <p className="text-xs text-coffee-400">Weight</p>
                    <p className="text-sm font-medium text-espresso">{product.weight}</p>
                  </div>
                </div>
              )}
              {product.flavorNotes && (
                <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-coffee-100 col-span-2">
                  <span className="text-lg">✨</span>
                  <div>
                    <p className="text-xs text-coffee-400">Flavor Notes</p>
                    <p className="text-sm font-medium text-espresso">{product.flavorNotes}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-coffee-200 rounded-xl overflow-hidden">

                <button
                  type="button"
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="Decrease quantity"
                  className="px-4 py-3 hover:bg-coffee-50 transition-colors disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <span className="px-6 py-3 font-semibold text-lg min-w-[3rem] text-center">
                  {qty}
                </span>

                <button
                  type="button"
                  onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  disabled={qty >= product.stock}
                  aria-label="Increase quantity"
                  className="px-4 py-3 hover:bg-coffee-50 transition-colors disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>

              </div>
            </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary flex-1 py-3 text-base disabled:opacity-50"
              >
                <ShoppingCart className="w-5 h-5" />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            {product.stock > 0 && product.stock <= 10 && (
              <p className="text-sm text-amber-600 font-medium">
                ⚠️ Only {product.stock} left in stock!
              </p>
            )}

            <div className="pt-4 border-t border-coffee-100">
              <h3 className="font-semibold text-espresso mb-3">About this product</h3>
              <p className="text-coffee-600 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>

        <ReviewSection productId={product.id} />
      </div>
  )
}