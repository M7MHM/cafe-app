import { ApiResponse } from '@/types/ApiResponse';
import apiClient from './api-client'
import { AuthResponseDto } from '@/types/AuthResponseDto';
import { UserDto } from '@/types/UserDto';
import { CategoryDto } from '@/types/CategoryDto';
import { ProductQueryDto } from '@/types/ProductQueryDto';
import { PagedResult } from '@/types/PagedResult';
import { ProductListDto } from '@/types/ProductListDto';
import { ProductDto } from '@/types/ProductDto';
import { CreateReviewDto } from '@/types/CreateReviewDto';
import { ReviewDto } from '@/types/ReviewDto';
import { CartDto } from '@/types/CartDto';
import { OrderSummaryDto } from '@/types/OrderSummaryDto';
import { OrderDto } from '@/types/OrderDto';
import { CreateOrderDto } from '@/types/CreateOrderDto';
import { LoginDto } from '@/types/LoginDto';
import { RegisterDto } from '@/types/RegisterDto';



// ─── Auth API ─────────────────────────────────────────────────────────────────
export const authApi = {
  login: (data: LoginDto) =>
    apiClient.post<ApiResponse<AuthResponseDto>>('/auth/login', data),
  register: (data: RegisterDto) =>
    apiClient.post<ApiResponse<AuthResponseDto>>('/auth/register', data),
  getProfile: () =>
    apiClient.get<ApiResponse<UserDto>>('/auth/profile'),
  updateProfile: (data: Partial<UserDto>) =>
    apiClient.put<ApiResponse<UserDto>>('/auth/profile', data),
  changePassword: (data: { currentPassword: string; newPassword: string; confirmNewPassword: string }) =>
    apiClient.post<ApiResponse<void>>('/auth/change-password', data),
}

// ─── Categories API ───────────────────────────────────────────────────────────
export const categoriesApi = {
  getAll: () =>
    apiClient.get<ApiResponse<CategoryDto[]>>('/categories'),
  getById: (id: number) =>
    apiClient.get<ApiResponse<CategoryDto>>(`/categories/${id}`),
  create: (data: Partial<CategoryDto>) =>
    apiClient.post<ApiResponse<CategoryDto>>('/categories', data),
  update: (id: number, data: Partial<CategoryDto>) =>
    apiClient.put<ApiResponse<CategoryDto>>(`/categories/${id}`, data),
  delete: (id: number) =>
    apiClient.delete<ApiResponse<void>>(`/categories/${id}`),
}

// ─── Products API ─────────────────────────────────────────────────────────────
export const productsApi = {
  getAll: (query?: ProductQueryDto) =>
    apiClient.get<ApiResponse<PagedResult<ProductListDto>>>('/products', { params: query }),
  getFeatured: (count = 8) =>
    apiClient.get<ApiResponse<ProductListDto[]>>('/products/featured', { params: { count } }),
  getById: (id: number) =>
    apiClient.get<ApiResponse<ProductDto>>(`/products/${id}`),
  getBySlug: (slug: string) =>
    apiClient.get<ApiResponse<ProductDto>>(`/products/slug/${slug}`),
  getReviews: (productId: number) =>
    apiClient.get<ApiResponse<ReviewDto[]>>(`/products/${productId}/reviews`),
  createReview: (productId: number, data: CreateReviewDto) =>
    apiClient.post<ApiResponse<ReviewDto>>(`/products/${productId}/reviews`, data),
  create: (data: unknown) =>
    apiClient.post<ApiResponse<ProductDto>>('/products', data),
  update: (id: number, data: unknown) =>
    apiClient.put<ApiResponse<ProductDto>>(`/products/${id}`, data),
  delete: (id: number) =>
    apiClient.delete<ApiResponse<void>>(`/products/${id}`),
}

// ─── Cart API ─────────────────────────────────────────────────────────────────
export const cartApi = {
  getCart: () =>
    apiClient.get<ApiResponse<CartDto>>('/cart'),
  addItem: (data: { productId: number; quantity: number }) =>
    apiClient.post<ApiResponse<CartDto>>('/cart/items', data),
  updateItem: (itemId: number, data: { quantity: number }) =>
    apiClient.put<ApiResponse<CartDto>>(`/cart/items/${itemId}`, data),
  removeItem: (itemId: number) =>
    apiClient.delete<ApiResponse<CartDto>>(`/cart/items/${itemId}`),
  clearCart: () =>
    apiClient.delete<ApiResponse<void>>('/cart'),
}

// ─── Orders API ───────────────────────────────────────────────────────────────
export const ordersApi = {
  getMyOrders: (page = 1, pageSize = 10) =>
    apiClient.get<ApiResponse<PagedResult<OrderSummaryDto>>>('/orders', { params: { page, pageSize } }),
  getOrder: (id: number) =>
    apiClient.get<ApiResponse<OrderDto>>(`/orders/${id}`),
  checkout: (data: CreateOrderDto) =>
    apiClient.post<ApiResponse<OrderDto>>('/orders/checkout', data),
}