export interface OrderItemDto {
  id: number
  productId: number
  productName: string
  productImage?: string
  quantity: number
  unitPrice: number
  totalPrice: number
}