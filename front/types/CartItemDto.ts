export interface CartItemDto {
  id: number
  productId: number
  productName: string
  productImage?: string
  unitPrice: number
  salePrice?: number
  quantity: number
  lineTotal: number
  availableStock: number
}