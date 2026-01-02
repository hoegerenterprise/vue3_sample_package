export interface User {
  id: string
  email: string
  name: string
  role?: string
  permissions?: string[]
  avatar?: string
  createdAt?: string
  updatedAt?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken?: string
  expiresIn?: number
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export type Nullable<T> = T | null
export type Optional<T> = T | undefined
