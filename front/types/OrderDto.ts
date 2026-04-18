import { OrderItemDto } from "./OrderItemDto"
import { OrderStatus } from "./OrderStatus"

export interface OrderDto {
  id: number
  orderNumber: string
  status: OrderStatus
  subTotal: number
  shippingCost: number
  total: number
  notes?: string
  shippingAddress: string
  shippingCity: string
  shippingCountry: string
  shippingPhone: string
  items: OrderItemDto[]
  createdAt: string
}