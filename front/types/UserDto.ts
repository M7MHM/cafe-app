export interface UserDto {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar?: string
  roles: string[]
  createdAt: string
}