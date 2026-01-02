import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import { ServiceRegistry } from './service-registry'
import type { ApiClientConfig } from '../../types'

export class ApiClient {
  private axiosInstance: AxiosInstance
  private serviceRegistry: ServiceRegistry

  constructor(config: ApiClientConfig = {}) {
    const defaultServiceConfig = config.services?.find(s => s.name === (config.defaultService || 'default'))

    this.axiosInstance = axios.create({
      baseURL: defaultServiceConfig?.baseURL || 'http://localhost:3000',
      timeout: config.timeout || 10000,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers
      }
    })

    this.serviceRegistry = new ServiceRegistry(config.services, config.defaultService)

    this.setupInterceptors(config)
  }

  private setupInterceptors(config: ApiClientConfig): void {
    if (config.interceptors?.request) {
      config.interceptors.request.forEach(interceptor => {
        this.axiosInstance.interceptors.request.use(interceptor as any)
      })
    }

    if (config.interceptors?.response) {
      this.axiosInstance.interceptors.response.use(
        config.interceptors.response.success as any,
        config.interceptors.response.error
      )
    }
  }

  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.get<T>(url, config).then(res => res.data)
  }

  post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.post<T>(url, data, config).then(res => res.data)
  }

  put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.put<T>(url, data, config).then(res => res.data)
  }

  patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.patch<T>(url, data, config).then(res => res.data)
  }

  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.delete<T>(url, config).then(res => res.data)
  }

  getFromService<T = any>(
    serviceName: string,
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const service = this.serviceRegistry.getService(serviceName)
    if (!service) {
      throw new Error(`Service '${serviceName}' not found`)
    }

    const requestConfig: AxiosRequestConfig = {
      ...config,
      baseURL: service.baseURL,
      timeout: service.timeout || config?.timeout,
      headers: {
        ...service.headers,
        ...config?.headers
      }
    }

    return this.axiosInstance.get<T>(url, requestConfig).then(res => res.data)
  }

  postToService<T = any>(
    serviceName: string,
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const service = this.serviceRegistry.getService(serviceName)
    if (!service) {
      throw new Error(`Service '${serviceName}' not found`)
    }

    const requestConfig: AxiosRequestConfig = {
      ...config,
      baseURL: service.baseURL,
      timeout: service.timeout || config?.timeout,
      headers: {
        ...service.headers,
        ...config?.headers
      }
    }

    return this.axiosInstance.post<T>(url, data, requestConfig).then(res => res.data)
  }

  putToService<T = any>(
    serviceName: string,
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const service = this.serviceRegistry.getService(serviceName)
    if (!service) {
      throw new Error(`Service '${serviceName}' not found`)
    }

    const requestConfig: AxiosRequestConfig = {
      ...config,
      baseURL: service.baseURL,
      timeout: service.timeout || config?.timeout,
      headers: {
        ...service.headers,
        ...config?.headers
      }
    }

    return this.axiosInstance.put<T>(url, data, requestConfig).then(res => res.data)
  }

  patchToService<T = any>(
    serviceName: string,
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const service = this.serviceRegistry.getService(serviceName)
    if (!service) {
      throw new Error(`Service '${serviceName}' not found`)
    }

    const requestConfig: AxiosRequestConfig = {
      ...config,
      baseURL: service.baseURL,
      timeout: service.timeout || config?.timeout,
      headers: {
        ...service.headers,
        ...config?.headers
      }
    }

    return this.axiosInstance.patch<T>(url, data, requestConfig).then(res => res.data)
  }

  deleteFromService<T = any>(
    serviceName: string,
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const service = this.serviceRegistry.getService(serviceName)
    if (!service) {
      throw new Error(`Service '${serviceName}' not found`)
    }

    const requestConfig: AxiosRequestConfig = {
      ...config,
      baseURL: service.baseURL,
      timeout: service.timeout || config?.timeout,
      headers: {
        ...service.headers,
        ...config?.headers
      }
    }

    return this.axiosInstance.delete<T>(url, requestConfig).then(res => res.data)
  }

  getInstance(): AxiosInstance {
    return this.axiosInstance
  }

  getRegistry(): ServiceRegistry {
    return this.serviceRegistry
  }
}

export function createApiClient(config: ApiClientConfig = {}): ApiClient {
  return new ApiClient(config)
}
