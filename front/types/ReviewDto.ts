export interface ReviewDto {
  id: number
  userId: string
  userName: string
  userAvatar?: string
  productId: number
  rating: number
  title?: string
  comment?: string
  isVerified: boolean
  createdAt: string
}