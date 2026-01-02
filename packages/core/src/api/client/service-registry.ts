import type { ServiceConfig } from '../../types'

export class ServiceRegistry {
  private services: Map<string, ServiceConfig> = new Map()
  private defaultService = 'default'

  constructor(services?: ServiceConfig[], defaultService?: string) {
    if (services) {
      services.forEach(service => this.registerService(service))
    }
    if (defaultService) {
      this.defaultService = defaultService
    }
  }

  registerService(config: ServiceConfig): void {
    if (!config.name) {
      throw new Error('Service name is required')
    }
    if (!config.baseURL) {
      throw new Error('Service baseURL is required')
    }
    this.services.set(config.name, config)
  }

  getService(name: string): ServiceConfig | undefined {
    return this.services.get(name)
  }

  getServiceBaseUrl(name: string): string {
    const service = this.services.get(name)
    if (!service) {
      throw new Error(`Service '${name}' not found in registry`)
    }
    return service.baseURL
  }

  getDefaultService(): ServiceConfig | undefined {
    return this.services.get(this.defaultService)
  }

  setDefaultService(name: string): void {
    if (!this.services.has(name)) {
      throw new Error(`Cannot set default service: '${name}' not found in registry`)
    }
    this.defaultService = name
  }

  getAllServices(): ServiceConfig[] {
    return Array.from(this.services.values())
  }

  hasService(name: string): boolean {
    return this.services.has(name)
  }

  removeService(name: string): boolean {
    return this.services.delete(name)
  }

  clear(): void {
    this.services.clear()
  }
}
