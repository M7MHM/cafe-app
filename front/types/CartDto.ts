import { CartItemDto } from "./CartItemDto"

export interface CartDto {
  id: number
  items: CartItemDto[]
  subTotal: number
  totalItems: number
}