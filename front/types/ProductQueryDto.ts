export interface ProductQueryDto {
  search?: string
  categoryId?: number
  roastLevel?: string
  minPrice?: number
  maxPrice?: number
  isFeatured?: boolean
  sortBy?: string
  sortDir?: string
  page?: number
  pageSize?: number
}