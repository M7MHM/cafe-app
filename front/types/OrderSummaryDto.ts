import { OrderStatus } from "./OrderStatus"

export interface OrderSummaryDto {
  id: number
  orderNumber: string
  status: OrderStatus
  total: number
  itemCount: number
  createdAt: string
}