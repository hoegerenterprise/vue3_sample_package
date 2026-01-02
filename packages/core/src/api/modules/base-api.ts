import type { AxiosRequestConfig } from 'axios'
import type { ApiClient } from '../client/axios-instance'

export class BaseApi {
  constructor(
    protected client: ApiClient,
    protected serviceName?: string
  ) {}

  protected get<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    if (this.serviceName) {
      return this.client.getFromService<T>(this.serviceName, path, config)
    }
    return this.client.get<T>(path, config)
  }

  protected post<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    if (this.serviceName) {
      return this.client.postToService<T>(this.serviceName, path, data, config)
    }
    return this.client.post<T>(path, data, config)
  }

  protected put<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    if (this.serviceName) {
      return this.client.putToService<T>(this.serviceName, path, data, config)
    }
    return this.client.put<T>(path, data, config)
  }

  protected patch<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    if (this.serviceName) {
      return this.client.patchToService<T>(this.serviceName, path, data, config)
    }
    return this.client.patch<T>(path, data, config)
  }

  protected delete<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    if (this.serviceName) {
      return this.client.deleteFromService<T>(this.serviceName, path, config)
    }
    return this.client.delete<T>(path, config)
  }

  protected getFromService<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    if (!this.serviceName) {
      throw new Error('Service name not specified for this API module')
    }
    return this.client.getFromService<T>(this.serviceName, path, config)
  }

  protected postToService<T>(path: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    if (!this.serviceName) {
      throw new Error('Service name not specified for this API module')
    }
    return this.client.postToService<T>(this.serviceName, path, data, config)
  }
}
