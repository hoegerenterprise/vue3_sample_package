import { BaseApi } from './base-api'
import type { ApiClient } from '../client/axios-instance'
import type { LoginCredentials, AuthResponse, User, RefreshTokenRequest } from '../../types'

export class AuthApi extends BaseApi {
  constructor(client: ApiClient, serviceName?: string) {
    super(client, serviceName || 'auth-service')
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return this.post<AuthResponse>('/auth/login', credentials)
  }

  async logout(): Promise<void> {
    return this.post<void>('/auth/logout')
  }

  async refreshToken(request: RefreshTokenRequest): Promise<AuthResponse> {
    return this.post<AuthResponse>('/auth/refresh', request)
  }

  async getCurrentUser(): Promise<User> {
    return this.get<User>('/auth/me')
  }

  async register(userData: Partial<User> & LoginCredentials): Promise<AuthResponse> {
    return this.post<AuthResponse>('/auth/register', userData)
  }

  async forgotPassword(email: string): Promise<void> {
    return this.post<void>('/auth/forgot-password', { email })
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    return this.post<void>('/auth/reset-password', { token, newPassword })
  }

  async verifyEmail(token: string): Promise<void> {
    return this.post<void>('/auth/verify-email', { token })
  }
}
