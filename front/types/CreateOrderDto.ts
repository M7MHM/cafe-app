export interface CreateOrderDto {
  shippingAddress: string
  shippingCity: string
  shippingCountry: string
  shippingPhone: string
  notes?: string
}