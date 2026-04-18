import { create } from 'zustand'

interface CartItem {
  id: number
  productId: number
  productName: string
  productImage?: string | null
  unitPrice: number
  salePrice?: number | null
  quantity: number
  lineTotal: number
  availableStock: number
}

interface Cart {
  id: number
  items: CartItem[]
  subTotal: number
  totalItems: number
}

interface CartState {
  cart: Cart | null
  isLoading: boolean
  isOpen: boolean
  fetchCart: () => Promise<void>
  addItem: (productId: number, quantity?: number) => Promise<void>
  updateItem: (itemId: number, quantity: number) => Promise<void>
  removeItem: (itemId: number) => Promise<void>
  clearCart: () => Promise<void>
  toggleDrawer: () => void
  openDrawer: () => void
}

import { STATIC_PRODUCTS } from '@/lib/staticData'

let nextItemId = 1

function calcCart(items: CartItem[]): Cart {
  const subTotal = items.reduce((sum, i) => sum + i.lineTotal, 0)
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  return { id: 1, items, subTotal, totalItems }
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isLoading: false,
  isOpen: false,

  fetchCart: async () => {
    set({ cart: { id: 1, items: [], subTotal: 0, totalItems: 0 } })
  },

  addItem: async (productId, quantity = 1) => {
    const product = STATIC_PRODUCTS.find(p => p.id === productId)
    if (!product) throw new Error('Product not found')

    const currentItems = get().cart?.items ?? []
    const existing = currentItems.find(i => i.productId === productId)

    let newItems: CartItem[]
    if (existing) {
      newItems = currentItems.map(i =>
        i.productId === productId
          ? { ...i, quantity: i.quantity + quantity, lineTotal: (i.salePrice ?? i.unitPrice) * (i.quantity + quantity) }
          : i
      )
    } else {
      const price = product.salePrice ?? product.price
      newItems = [...currentItems, {
        id: nextItemId++,
        productId,
        productName: product.name,
        productImage: product.imageUrl ?? null,
        unitPrice: product.price,
        salePrice: product.salePrice ?? null,
        quantity,
        lineTotal: price * quantity,
        availableStock: product.stock,
      }]
    }

    set({ cart: calcCart(newItems), isOpen: true })
  },

  updateItem: async (itemId, quantity) => {
    const currentItems = get().cart?.items ?? []
    const newItems = currentItems.map(i =>
      i.id === itemId
        ? { ...i, quantity, lineTotal: (i.salePrice ?? i.unitPrice) * quantity }
        : i
    )
    set({ cart: calcCart(newItems) })
  },

  removeItem: async (itemId) => {
    const currentItems = get().cart?.items ?? []
    const newItems = currentItems.filter(i => i.id !== itemId)
    set({ cart: calcCart(newItems) })
  },

  clearCart: async () => {
    set({ cart: { id: 1, items: [], subTotal: 0, totalItems: 0 } })
  },

  toggleDrawer: () => set(s => ({ isOpen: !s.isOpen })),
  openDrawer: () => set({ isOpen: true }),
}))