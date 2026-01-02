import { BaseApi } from './base-api'
import type { ApiClient } from '../client/axios-instance'
import type { User, PaginatedResponse } from '../../types'

export interface UserQueryParams {
  page?: number
  pageSize?: number
  search?: string
  role?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface UpdateUserDto {
  name?: string
  email?: string
  avatar?: string
  role?: string
  permissions?: string[]
}

export class UserApi extends BaseApi {
  constructor(client: ApiClient, serviceName?: string) {
    super(client, serviceName || 'user-service')
  }

  async getUsers(params?: UserQueryParams): Promise<PaginatedResponse<User>> {
    return this.get<PaginatedResponse<User>>('/users', { params })
  }

  async getUser(id: string): Promise<User> {
    return this.get<User>(`/users/${id}`)
  }

  async updateUser(id: string, data: UpdateUserDto): Promise<User> {
    return this.put<User>(`/users/${id}`, data)
  }

  async deleteUser(id: string): Promise<void> {
    return this.delete<void>(`/users/${id}`)
  }

  async getUserProfile(): Promise<User> {
    return this.get<User>('/users/me')
  }

  async updateUserProfile(data: UpdateUserDto): Promise<User> {
    return this.put<User>('/users/me', data)
  }

  async changePassword(oldPassword: string, newPassword: string): Promise<void> {
    return this.post<void>('/users/me/change-password', {
      oldPassword,
      newPassword
    })
  }

  async uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
    const formData = new FormData()
    formData.append('avatar', file)

    return this.post<{ avatarUrl: string }>('/users/me/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}
