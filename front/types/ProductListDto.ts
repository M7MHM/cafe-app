export interface ProductListDto {
  id: number
  name: string
  slug: string
  price: number
  salePrice?: number
  imageUrl?: string
  isFeatured: boolean
  roastLevel?: string
  rating: number
  reviewCount: number
  stock: number
  categoryName: string
  categoryId: number
}