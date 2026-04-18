import { CategoryDto } from "./CategoryDto"
import { ProductListDto } from "./ProductListDto"

export interface ProductDto extends ProductListDto {
  description: string
  shortDescription?: string
  images: string[]
  origin?: string
  flavorNotes?: string
  weight?: string
  category: CategoryDto
  createdAt: string
}