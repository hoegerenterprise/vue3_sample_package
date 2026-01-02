import type { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'

export interface ServiceConfig {
  name: string
  baseURL: string
  timeout?: number
  headers?: Record<string, string>
}

export interface ApiClientConfig {
  defaultService?: string
  services?: ServiceConfig[]
  timeout?: number
  headers?: Record<string, string>
  interceptors?: {
    request?: Array<(config: AxiosRequestConfig) => AxiosRequestConfig | Promise<AxiosRequestConfig>>
    response?: {
      success?: (response: AxiosResponse) => AxiosResponse | Promise<AxiosResponse>
      error?: (error: AxiosError) => any
    }
  }
}

export interface ApiResponse<T = any> {
  data: T
  message?: string
  status: number
}

export interface PaginatedResponse<T = any> {
  data: T[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export type RequestInterceptor = (
  config: AxiosRequestConfig
) => AxiosRequestConfig | Promise<AxiosRequestConfig>

export type ResponseInterceptor = (
  response: AxiosResponse
) => AxiosResponse | Promise<AxiosResponse>

export type ErrorInterceptor = (error: AxiosError) => any
