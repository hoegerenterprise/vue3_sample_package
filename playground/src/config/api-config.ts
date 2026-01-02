import type { ApiClientConfig } from '@scope/core'

export const apiConfig: ApiClientConfig = {
  defaultService: 'default',
  services: [
    {
      name: 'default',
      baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
      timeout: 10000
    },
    {
      name: 'auth-service',
      baseURL: import.meta.env.VITE_AUTH_API_URL || 'https://auth.example.com',
      timeout: 5000
    },
    {
      name: 'product-service',
      baseURL: import.meta.env.VITE_PRODUCT_API_URL || 'https://products.example.com',
      timeout: 15000
    }
  ],
  interceptors: {
    request: [
      (config) => {
        const token = localStorage.getItem('access_token')
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      }
    ],
    response: {
      error: (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('access_token')
          console.warn('Unauthorized - redirecting to login')
        }

        if (error.response?.status === 500) {
          console.error('Server error:', error.response.data)
        }

        return Promise.reject(error)
      }
    }
  }
}
