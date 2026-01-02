import type { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'
import type { RequestInterceptor, ResponseInterceptor, ErrorInterceptor } from '../../types'

export function createAuthInterceptor(
  getToken: () => string | null
): RequestInterceptor {
  return (config: AxiosRequestConfig) => {
    const token = getToken()
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  }
}

export function createErrorInterceptor(
  onError?: (error: AxiosError) => void
): ErrorInterceptor {
  return (error: AxiosError) => {
    const status = error.response?.status

    if (status === 401) {
      console.warn('Unauthorized request - token may be expired')
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
      }
    }

    if (status === 403) {
      console.warn('Forbidden - insufficient permissions')
    }

    if (status === 500) {
      console.error('Server error:', error.response?.data)
    }

    if (onError) {
      onError(error)
    }

    return Promise.reject(error)
  }
}

export function createLoggingInterceptor(
  enabled: boolean = process.env.NODE_ENV === 'development'
): RequestInterceptor {
  return (config: AxiosRequestConfig) => {
    if (enabled) {
      console.log('[API Request]', {
        method: config.method?.toUpperCase(),
        url: config.url,
        baseURL: config.baseURL,
        params: config.params,
        data: config.data
      })
    }
    return config
  }
}

export function createResponseLoggingInterceptor(
  enabled: boolean = process.env.NODE_ENV === 'development'
): ResponseInterceptor {
  return (response: AxiosResponse) => {
    if (enabled) {
      console.log('[API Response]', {
        status: response.status,
        statusText: response.statusText,
        url: response.config.url,
        data: response.data
      })
    }
    return response
  }
}

export function createTimestampInterceptor(): RequestInterceptor {
  return (config: AxiosRequestConfig) => {
    if (config.headers) {
      config.headers['X-Request-Time'] = new Date().toISOString()
    }
    return config
  }
}
