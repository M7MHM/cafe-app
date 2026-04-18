import { UserDto } from "./UserDto"

export interface AuthResponseDto {
  token: string
  refreshToken: string
  expiresAt: string
  user: UserDto
}